/**
 * SUGOINATOR — UI Controller, Chord Engine, Auto-Arp & Zero-Stuck-Note Keyboard
 * - Collegato agli 8 preset Digicore/Hyperpop/Kawaii e alle macro relative (BRIGHT, DESTROY, SPACE, MOVEMENT).
 * - Ignora e.repeat, traccia tutte le sorgenti note in Map/Set e rilascia tutto su blur/visibilitychange.
 * - Oscilloscopio eco a 30fps attivo solo quando ci sono voci che suonano.
 */
(function (global) {
  "use strict";

  const { PRESETS, clonePatch } = global.SugoinatorPresets;
  const { SugoinatorEngine } = global.SugoinatorDSP;

  const presetKeys = Object.keys(PRESETS);
  let currentPresetKey = presetKeys[0];
  const engine = new SugoinatorEngine(clonePatch(currentPresetKey));
  const USER_PRESETS_KEY = "sugoinator2.userPresets.v1";
  let userPresets = {};
  try { userPresets = JSON.parse(localStorage.getItem(USER_PRESETS_KEY) || "{}"); } catch (_) { userPresets = {}; }

  function getPreset(key) {
    return PRESETS[key] || userPresets[key] || PRESETS[presetKeys[0]];
  }
  function cloneAnyPreset(key) {
    return JSON.parse(JSON.stringify(getPreset(key)));
  }
  function persistUserPresets() {
    try { localStorage.setItem(USER_PRESETS_KEY, JSON.stringify(userPresets)); } catch (_) {}
  }
  function setPresetStatus(text) {
    const el = document.getElementById("presetStatus");
    if (el) el.textContent = text;
  }

  let baseOctave = 3; // C3 = MIDI 48
  let chordMode = "mono";
  let arpEnabled = false;
  let arpRate = "1/16";
  let bpm = 150;
  let syncEnabled = true;
  let keyRoot = 9; // A
  let scaleName = "minor";
  let recordTimer = null;
  let recordCountdown = null;
  let demoTimer = null;
  let demoTimeouts = [];
  let midiAccess = null;
  let sustainPedal = false;
  const midiHeld = new Set();
  const midiSustained = new Set();

  // Tracciamento sorgenti attive -> zero note incastrate
  const activeSources = new Map(); // sourceId -> number[] (MIDI notes)
  const noteRefCount = new Map();  // midiNote -> conteggio sorgenti attive
  const heldKeyCodes = new Set();

  // Stato Auto-Arp
  let arpTimer = null;
  let arpStep = 0;
  let currentArpMidi = null;

  const CHORD_INTERVALS = {
    mono: [0],
    kawaii_maj7: [0, 4, 7, 11],
    emo_min9: [0, 3, 7, 10, 14],
    power_5th: [0, 7, 12]
  };

  const ARP_INTERVAL_MS = {
    "1/8": 214,
    "1/16": 107,
    "1/32": 54
  };

  const SCALES = {
    off: null,
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    majorPent: [0, 2, 4, 7, 9],
    minorPent: [0, 3, 5, 7, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10]
  };

  function quantizeToScale(midi) {
    const scale = SCALES[scaleName];
    if (!scale) return midi;
    let best = midi;
    let bestDistance = Infinity;
    for (let candidate = midi - 6; candidate <= midi + 6; candidate++) {
      const pc = ((candidate - keyRoot) % 12 + 12) % 12;
      if (!scale.includes(pc)) continue;
      const distance = Math.abs(candidate - midi);
      if (distance < bestDistance) { best = candidate; bestDistance = distance; }
    }
    return best;
  }

  function arpIntervalMs() {
    if (!syncEnabled) return ARP_INTERVAL_MS[arpRate] || 107;
    const beatMs = 60000 / bpm;
    return { "1/8": beatMs / 2, "1/16": beatMs / 4, "1/32": beatMs / 8 }[arpRate] || beatMs / 4;
  }

  function restartArpIfActive() {
    if (!arpEnabled || activeSources.size === 0) return;
    stopArp();
    startOrUpdateArp();
  }

  const KEY_TO_SEMITONE = {
    KeyA: 0,  // C
    KeyW: 1,  // C#
    KeyS: 2,  // D
    KeyE: 3,  // D#
    KeyD: 4,  // E
    KeyF: 5,  // F
    KeyT: 6,  // F#
    KeyG: 7,  // G
    KeyY: 8,  // G#
    KeyH: 9,  // A
    KeyU: 10, // A#
    KeyJ: 11, // B
    KeyK: 12, // C+1
    KeyO: 13, // C#+1
    KeyL: 14, // D+1
    KeyP: 15, // D#+1
    Semicolon: 16, // E+1
    Quote: 17      // F+1
  };

  /* ==================== NOTE & CHORD ENGINE ==================== */
  function expandChord(rootMidi) {
    if (engine.patch && engine.patch.mono) return [rootMidi];
    const intervals = CHORD_INTERVALS[chordMode] || [0];
    return intervals.map((iv) => Math.min(108, rootMidi + iv));
  }

  function incrementMidi(midi, chordSize = 1, velocity = 0.88) {
    const prev = noteRefCount.get(midi) || 0;
    noteRefCount.set(midi, prev + 1);
    if (prev === 0) {
      const vel = chordSize > 1 ? velocity / Math.sqrt(chordSize) : velocity;
      engine.noteOn(midi, vel);
    }
  }

  function decrementMidi(midi) {
    const prev = noteRefCount.get(midi) || 0;
    if (prev <= 1) {
      noteRefCount.delete(midi);
      engine.noteOff(midi);
    } else {
      noteRefCount.set(midi, prev - 1);
    }
  }

  function triggerSourceOn(sourceId, rootMidi, velocity = 0.88) {
    if (activeSources.has(sourceId)) return;
    const notes = expandChord(quantizeToScale(rootMidi));
    activeSources.set(sourceId, notes);

    if (arpEnabled) {
      startOrUpdateArp();
    } else {
      for (const m of notes) incrementMidi(m, notes.length, velocity);
    }
    refreshKeyboardHighlights();
  }

  function triggerSourceOff(sourceId) {
    const notes = activeSources.get(sourceId);
    if (!notes) return;
    activeSources.delete(sourceId);

    if (arpEnabled) {
      if (activeSources.size === 0) {
        stopArp();
      }
    } else {
      for (const m of notes) decrementMidi(m);
    }
    refreshKeyboardHighlights();
  }

  function startOrUpdateArp() {
    if (arpTimer !== null) return;
    arpStep = 0;

    const tick = () => {
      if (!arpEnabled || activeSources.size === 0) {
        stopArp();
        return;
      }

      if (currentArpMidi !== null) {
        engine.noteOff(currentArpMidi);
        currentArpMidi = null;
      }

      const poolSet = new Set();
      for (const notes of activeSources.values()) {
        for (const n of notes) poolSet.add(n);
      }
      const pool = Array.from(poolSet).sort((a, b) => a - b);
      if (pool.length === 0) {
        stopArp();
        return;
      }

      const baseNote = pool[arpStep % pool.length];
      const octCycle = [0, 12, 0, 24, 12, 0, 12, 24];
      const chaosJump = octCycle[arpStep % octCycle.length];
      const nextMidi = Math.min(108, baseNote + chaosJump);

      currentArpMidi = nextMidi;
      engine.noteOn(nextMidi, 0.90);
      arpStep++;
      refreshKeyboardHighlights();
    };

    tick();
    arpTimer = setInterval(tick, arpIntervalMs());
  }

  function stopArp() {
    if (arpTimer !== null) {
      clearInterval(arpTimer);
      arpTimer = null;
    }
    if (currentArpMidi !== null) {
      engine.noteOff(currentArpMidi);
      currentArpMidi = null;
    }
    arpStep = 0;
  }

  function fullPanicReset() {
    stopDemo();
    stopArp();
    activeSources.clear();
    noteRefCount.clear();
    heldKeyCodes.clear();

    ["glitch", "nightcore", "laser"].forEach((pad) => {
      engine.setMomentaryPad(pad, false);
    });
    document.querySelectorAll(".arcade-pad").forEach((el) => el.classList.remove("active"));

    engine.panic();
    refreshKeyboardHighlights();
  }

  function refreshKeyboardHighlights() {
    const activeSemis = new Set();
    const baseMidi = (baseOctave + 1) * 12;

    for (const notes of activeSources.values()) {
      for (const m of notes) {
        const semi = m - baseMidi;
        if (semi >= 0 && semi < 24) activeSemis.add(semi);
      }
    }
    if (currentArpMidi !== null) {
      const semi = (currentArpMidi - baseMidi) % 24;
      if (semi >= 0) activeSemis.add(semi);
    }

    document.querySelectorAll("#pianoKeyboard [data-semi]").forEach((el) => {
      const semi = Number(el.dataset.semi);
      el.classList.toggle("active", activeSemis.has(semi));
      const scale = SCALES[scaleName];
      const pc = (((baseMidi + semi - keyRoot) % 12) + 12) % 12;
      el.classList.toggle("out-of-scale", Boolean(scale && !scale.includes(pc)));
    });
  }

  /* ==================== PARAMETER HELPERS & WAVEFORM PREVIEWS ==================== */
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function formatValue(val, unit, step) {
    if (unit === "%") return `${Math.round(val * 100)}%`;
    if (unit === "ms") return `${Math.round(val * 1000)}ms`;
    if (unit === "dB") return `${Number(val).toFixed(1)}dB`;
    if (unit === "Hz") {
      return val >= 1000 ? `${(val / 1000).toFixed(1)}k` : `${Math.round(val)}Hz`;
    }
    if (unit === "s") return `${Number(val).toFixed(val < 0.1 ? 3 : 2)}s`;
    if (step && Number(step) >= 1) return `${Math.round(val)}${unit || ""}`;
    return `${Number(val).toFixed(1)}${unit || ""}`;
  }

  function valueToNorm(val, min, max, curve) {
    const clamped = Math.max(min, Math.min(max, val));
    if (curve === "log" && min > 0) {
      return Math.log(clamped / min) / Math.log(max / min);
    }
    return (clamped - min) / (max - min);
  }

  function normToValue(norm, min, max, curve, step) {
    const n = Math.max(0, Math.min(1, norm));
    let raw = curve === "log" && min > 0
      ? min * Math.pow(max / min, n)
      : min + n * (max - min);
    if (step) {
      const s = Number(step);
      raw = Math.round(raw / s) * s;
    }
    return raw;
  }

  function evalWaveSample(type, phase01) {
    const p = ((phase01 % 1) + 1) % 1;
    if (type === "square") return p < 0.5 ? 0.85 : -0.85;
    if (type === "triangle") return p < 0.25 ? p * 4 : p < 0.75 ? 2 - p * 4 : p * 4 - 4;
    if (type === "sawtooth") return 2 * p - 1;
    return Math.sin(p * Math.PI * 2);
  }

  function renderWavePreviews() {
    const advPanel = document.getElementById("advPanel");
    if (!advPanel || advPanel.classList.contains("hidden")) return;

    const oscCanvas = document.getElementById("oscWaveCanvas");
    if (oscCanvas) {
      const ctx2d = oscCanvas.getContext("2d");
      const w = oscCanvas.width;
      const h = oscCanvas.height;
      const osc = engine.patch.osc;

      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = "rgba(255,255,255,0.12)";
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h / 2);
      ctx2d.lineTo(w, h / 2);
      ctx2d.stroke();

      const amp = (h / 2) - 5;
      if (osc.subLevel > 0.01) {
        ctx2d.strokeStyle = "#ff2a85";
        ctx2d.lineWidth = 1.4;
        ctx2d.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const s = evalWaveSample(osc.subWaveform, x / w) * osc.subLevel;
          const y = h / 2 - s * amp;
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }

      ctx2d.strokeStyle = "#00f0ff";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const s = evalWaveSample(osc.waveform, (x / w) * 2);
        const y = h / 2 - s * amp;
        if (x === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      const oscLbl = document.getElementById("oscWaveLabel");
      const subLbl = document.getElementById("subWaveLabel");
      if (oscLbl) oscLbl.textContent = `OSC: ${osc.waveform.toUpperCase()} (${osc.unisonVoices}v)`;
      if (subLbl) subLbl.textContent = `SUB: ${osc.subWaveform.toUpperCase()} (${Math.round(osc.subLevel * 100)}%)`;
    }

    const lfoCanvas = document.getElementById("lfoWaveCanvas");
    if (lfoCanvas) {
      const ctx2d = lfoCanvas.getContext("2d");
      const w = lfoCanvas.width;
      const h = lfoCanvas.height;
      const lfo = engine.patch.lfo;

      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = "#b8ff00";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const s = evalWaveSample(lfo.shape, (x / w) * 2);
        const y = h / 2 - s * ((h / 2) - 4);
        if (x === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();

      const lfoLbl = document.getElementById("lfoWaveLabel");
      if (lfoLbl) lfoLbl.textContent = `LFO: ${lfo.shape.toUpperCase()} • ${Number(lfo.rate).toFixed(1)}Hz`;
    }
  }

  function syncUIFromPatch() {
    document.querySelectorAll(".knob-control[data-param]").forEach((el) => {
      const path = el.dataset.param;
      const min = Number(el.dataset.min);
      const max = Number(el.dataset.max);
      const curve = el.dataset.curve || "linear";
      const step = el.dataset.step;
      const unit = el.dataset.unit || "";

      const val = getNestedValue(engine.patch, path);
      if (val === undefined) return;

      const norm = valueToNorm(val, min, max, curve);
      const deg = -135 + norm * 270;
      const indicator = el.querySelector(".knob-indicator");
      const readout = el.querySelector(".knob-value");
      if (indicator) indicator.style.transform = `rotate(${deg}deg)`;
      if (readout) readout.textContent = formatValue(val, unit, step);
    });

    document.querySelectorAll("select[data-param]").forEach((sel) => {
      const val = getNestedValue(engine.patch, sel.dataset.param);
      if (val !== undefined) sel.value = String(val);
    });

    document.querySelectorAll("input[type='checkbox'][data-param]").forEach((chk) => {
      const val = getNestedValue(engine.patch, chk.dataset.param);
      chk.checked = Boolean(val);
    });

    renderWavePreviews();
  }

  /* ==================== CONTROLS SETUP ==================== */
  function setupKnobsAndControls() {
    document.querySelectorAll(".knob-control[data-param]").forEach((el) => {
      const path = el.dataset.param;
      const min = Number(el.dataset.min);
      const max = Number(el.dataset.max);
      const curve = el.dataset.curve || "linear";
      const step = el.dataset.step;
      const defVal = Number(el.dataset.default);

      let startY = 0;
      let startNorm = 0;

      const onPointerMove = (e) => {
        const sensitivity = e.shiftKey ? 420 : 150;
        const deltaNorm = (startY - e.clientY) / sensitivity;
        const newVal = normToValue(startNorm + deltaNorm, min, max, curve, step);
        engine.setParameter(path, newVal);
        if (path.startsWith("macros.")) clearVariationHighlight();
        syncUIFromPatch();
      };

      const onPointerUp = () => {
        el.classList.remove("dragging");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        startY = e.clientY;
        const curVal = getNestedValue(engine.patch, path);
        startNorm = valueToNorm(curVal !== undefined ? curVal : defVal, min, max, curve);
        el.classList.add("dragging");
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);
      });

      el.addEventListener("wheel", (e) => {
        e.preventDefault();
        const curVal = getNestedValue(engine.patch, path);
        const curNorm = valueToNorm(curVal !== undefined ? curVal : defVal, min, max, curve);
        const delta = e.deltaY < 0 ? 0.035 : -0.035;
        const newVal = normToValue(curNorm + delta, min, max, curve, step);
        engine.setParameter(path, newVal);
        if (path.startsWith("macros.")) clearVariationHighlight();
        syncUIFromPatch();
      }, { passive: false });

      el.addEventListener("dblclick", () => {
        if (!Number.isNaN(defVal)) {
          engine.setParameter(path, defVal);
          syncUIFromPatch();
        }
      });
    });

    document.querySelectorAll("select[data-param]").forEach((sel) => {
      sel.addEventListener("change", () => {
        engine.setParameter(sel.dataset.param, sel.value);
        sel.blur();
        renderWavePreviews();
      });
    });

    document.querySelectorAll("input[type='checkbox'][data-param]").forEach((chk) => {
      chk.addEventListener("change", () => {
        engine.setParameter(chk.dataset.param, chk.checked);
        chk.blur();
      });
    });

    const oscCanvas = document.getElementById("oscWaveCanvas");
    if (oscCanvas) {
      const waves = ["sawtooth", "square", "triangle", "sine"];
      oscCanvas.addEventListener("click", () => {
        const next = waves[(waves.indexOf(engine.patch.osc.waveform) + 1) % waves.length];
        engine.setParameter("osc.waveform", next);
        syncUIFromPatch();
      });
    }

    const lfoCanvas = document.getElementById("lfoWaveCanvas");
    if (lfoCanvas) {
      const shapes = ["sine", "triangle", "square", "sawtooth"];
      lfoCanvas.addEventListener("click", () => {
        const next = shapes[(shapes.indexOf(engine.patch.lfo.shape) + 1) % shapes.length];
        engine.setParameter("lfo.shape", next);
        syncUIFromPatch();
      });
    }
  }


  function clearVariationHighlight() {
    document.querySelectorAll(".variation-btn").forEach((btn) => btn.classList.remove("active"));
  }

  function applyPreset(key) {
    currentPresetKey = key;
    const preset = getPreset(key);
    fullPanicReset();
    engine.loadPatch(cloneAnyPreset(key));

    const rec = preset.recommended || {};
    if (rec.chordMode) {
      chordMode = rec.chordMode;
      const chordSelect = document.getElementById("chordModeSelect");
      if (chordSelect) chordSelect.value = chordMode;
    }
    if (rec.octave) {
      baseOctave = rec.octave;
      const octDisplay = document.getElementById("octaveDisplay");
      if (octDisplay) octDisplay.textContent = `OCT ${baseOctave}`;
      refreshKeyboardHighlights();
    }

    if (rec.bpm) {
      bpm = rec.bpm;
      engine.setBpm(bpm);
      const bpmInput = document.getElementById("bpmInput");
      if (bpmInput) bpmInput.value = String(bpm);
    }

    const info = document.getElementById("presetInfo");
    if (info) {
      const bits = [preset.role, preset.description].filter(Boolean);
      if (rec.bpm) bits.push(`BPM consigliato: ${rec.bpm}`);
      info.textContent = bits.join(" — ");
    }

    document.querySelectorAll(".preset-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.preset === key);
    });
    clearVariationHighlight();
    const originalBtn = document.querySelector('[data-variation="original"]');
    if (originalBtn) originalBtn.classList.add("active");
    syncUIFromPatch();
  }

  function setupPresetsEasyAndPads() {
    const presetSelect = document.getElementById("presetSelect");
    if (presetSelect) {
      presetSelect.innerHTML = "";
      Object.entries({ ...PRESETS, ...userPresets }).forEach(([key, preset]) => {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = preset.role ? `${preset.name} · ${preset.role}` : preset.name;
        presetSelect.appendChild(opt);
      });
      presetSelect.value = currentPresetKey;

      presetSelect.addEventListener("change", () => {
        presetSelect.blur();
        applyPreset(presetSelect.value);
      });

      document.querySelectorAll(".variation-btn[data-variation]").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.blur();
          engine.setMacroVariation(btn.dataset.variation);
          clearVariationHighlight();
          btn.classList.add("active");
          syncUIFromPatch();
        });
      });

      applyPreset(currentPresetKey);
    }

    // Mode toggle (EASY <-> ADVANCED)
    const easyBtn = document.getElementById("modeEasyBtn");
    const advBtn = document.getElementById("modeAdvBtn");
    const easyPanel = document.getElementById("easyPanel");
    const advPanel = document.getElementById("advPanel");

    if (easyBtn && advBtn && easyPanel && advPanel) {
      easyBtn.addEventListener("click", () => {
        easyBtn.blur();
        easyBtn.classList.add("active");
        advBtn.classList.remove("active");
        easyPanel.classList.remove("hidden");
        advPanel.classList.add("hidden");
        syncUIFromPatch();
      });

      advBtn.addEventListener("click", () => {
        advBtn.blur();
        advBtn.classList.add("active");
        easyBtn.classList.remove("active");
        advPanel.classList.remove("hidden");
        easyPanel.classList.add("hidden");
        syncUIFromPatch();
      });
    }

    // PANIC button
    const panicBtn = document.getElementById("panicBtn");
    if (panicBtn) {
      panicBtn.addEventListener("click", () => {
        panicBtn.blur();
        fullPanicReset();
      });
    }

    // Chord Mode selector
    const chordSelect = document.getElementById("chordModeSelect");
    if (chordSelect) {
      chordSelect.addEventListener("change", () => {
        chordMode = chordSelect.value;
        chordSelect.blur();
      });
    }

    // Auto-Arp / Chaos toggle & rate
    const arpToggleBtn = document.getElementById("arpToggleBtn");
    const arpRateSelect = document.getElementById("arpRateSelect");

    if (arpToggleBtn && arpRateSelect) {
      arpToggleBtn.addEventListener("click", () => {
        arpToggleBtn.blur();
        arpEnabled = !arpEnabled;
        arpToggleBtn.classList.toggle("active", arpEnabled);
        arpToggleBtn.setAttribute("aria-pressed", String(arpEnabled));
        arpToggleBtn.textContent = arpEnabled ? "ON" : "OFF";

        stopArp();
        for (const m of noteRefCount.keys()) engine.noteOff(m);
        noteRefCount.clear();

        if (arpEnabled && activeSources.size > 0) {
          startOrUpdateArp();
        } else if (!arpEnabled && activeSources.size > 0) {
          for (const notes of activeSources.values()) {
            for (const m of notes) incrementMidi(m, notes.length, velocity);
          }
        }
      });

      arpRateSelect.addEventListener("change", () => {
        arpRate = arpRateSelect.value;
        arpRateSelect.blur();
        if (arpEnabled && arpTimer !== null) {
          stopArp();
          startOrUpdateArp();
        }
      });
    }

    // 3 Momentary Arcade Pads
    document.querySelectorAll(".arcade-pad[data-pad]").forEach((btn) => {
      const padName = btn.dataset.pad;

      const pressPad = (e) => {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        btn.classList.add("active");
        engine.initAudio();
        engine.setMomentaryPad(padName, true);
      };

      const releasePad = () => {
        if (!btn.classList.contains("active")) return;
        btn.classList.remove("active");
        engine.setMomentaryPad(padName, false);
      };

      btn.addEventListener("pointerdown", pressPad);
      btn.addEventListener("pointerup", releasePad);
      btn.addEventListener("pointerleave", releasePad);
      btn.addEventListener("pointercancel", releasePad);
    });
  }

  /* ==================== PLAYABLE PIANO KEYBOARD ==================== */
  function buildKeyboard() {
    const container = document.getElementById("pianoKeyboard");
    if (!container) return;
    container.innerHTML = "";

    const whiteSemitones = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23];
    const blackDefs = [
      { semi: 1, leftPct: (1 / 14) * 100 },
      { semi: 3, leftPct: (2 / 14) * 100 },
      { semi: 6, leftPct: (4 / 14) * 100 },
      { semi: 8, leftPct: (5 / 14) * 100 },
      { semi: 10, leftPct: (6 / 14) * 100 },
      { semi: 13, leftPct: (8 / 14) * 100 },
      { semi: 15, leftPct: (9 / 14) * 100 },
      { semi: 18, leftPct: (11 / 14) * 100 },
      { semi: 20, leftPct: (12 / 14) * 100 },
      { semi: 22, leftPct: (13 / 14) * 100 }
    ];

    const keyLabels = {
      0: "A", 1: "W", 2: "S", 3: "E", 4: "D", 5: "F", 6: "T",
      7: "G", 8: "Y", 9: "H", 10: "U", 11: "J", 12: "K", 13: "O",
      14: "L", 15: "P", 16: ";", 17: "'"
    };

    let isPointerDown = false;
    const releaseAllMouseKeys = () => {
      isPointerDown = false;
      for (const sourceId of Array.from(activeSources.keys())) {
        if (sourceId.startsWith("mouse:")) {
          triggerSourceOff(sourceId);
        }
      }
    };

    window.addEventListener("pointerup", releaseAllMouseKeys);
    window.addEventListener("pointercancel", releaseAllMouseKeys);

    const bindKeyEvents = (el, semi) => {
      const sourceId = `mouse:${semi}`;

      const onEnterOrDown = () => {
        const midi = (baseOctave + 1) * 12 + semi;
        triggerSourceOn(sourceId, midi);
      };

      const onLeaveOrUp = () => {
        triggerSourceOff(sourceId);
      };

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        if (el.hasPointerCapture && el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
        isPointerDown = true;
        onEnterOrDown();
      });

      el.addEventListener("pointerenter", () => {
        if (isPointerDown) onEnterOrDown();
      });

      el.addEventListener("pointerleave", onLeaveOrUp);
      el.addEventListener("pointerup", onLeaveOrUp);
      el.addEventListener("pointercancel", onLeaveOrUp);
    };

    whiteSemitones.forEach((semi) => {
      const key = document.createElement("div");
      key.className = "key-white";
      key.dataset.semi = String(semi);
      key.textContent = keyLabels[semi] || "";
      bindKeyEvents(key, semi);
      container.appendChild(key);
    });

    blackDefs.forEach((b) => {
      const key = document.createElement("div");
      key.className = "key-black";
      key.dataset.semi = String(b.semi);
      key.style.left = `${b.leftPct}%`;
      key.textContent = keyLabels[b.semi] || "";
      bindKeyEvents(key, b.semi);
      container.appendChild(key);
    });
  }

  function setupComputerKeyboard() {
    const octDisplay = document.getElementById("octaveDisplay");
    const updateOctave = (delta) => {
      baseOctave = Math.max(1, Math.min(6, baseOctave + delta));
      if (octDisplay) octDisplay.textContent = `OCT ${baseOctave}`;
      refreshKeyboardHighlights();
    };

    const downBtn = document.getElementById("octaveDownBtn");
    const upBtn = document.getElementById("octaveUpBtn");
    if (downBtn) downBtn.addEventListener("click", () => { downBtn.blur(); updateOctave(-1); });
    if (upBtn) upBtn.addEventListener("click", () => { upBtn.blur(); updateOctave(1); });

    window.addEventListener("blur", fullPanicReset);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) fullPanicReset();
    });

    const PAD_SHORTCUTS = {
      Digit1: { id: "padGlitch", name: "glitch" },
      Digit2: { id: "padNightcore", name: "nightcore" },
      Digit3: { id: "padLaser", name: "laser" }
    };

    window.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      const isTextInput =
        e.target.tagName === "TEXTAREA" ||
        (e.target.tagName === "INPUT" && e.target.type !== "checkbox");
      if (isTextInput) return;

      if (e.code === "KeyZ") {
        e.preventDefault();
        updateOctave(-1);
        return;
      }
      if (e.code === "KeyX") {
        e.preventDefault();
        updateOctave(1);
        return;
      }

      if (e.code in PAD_SHORTCUTS && !heldKeyCodes.has(e.code)) {
        e.preventDefault();
        heldKeyCodes.add(e.code);
        const padInfo = PAD_SHORTCUTS[e.code];
        const btn = document.getElementById(padInfo.id);
        if (btn) btn.classList.add("active");
        engine.initAudio();
        engine.setMomentaryPad(padInfo.name, true);
        return;
      }

      if (e.code in KEY_TO_SEMITONE && !heldKeyCodes.has(e.code)) {
        e.preventDefault();
        heldKeyCodes.add(e.code);
        const semi = KEY_TO_SEMITONE[e.code];
        const midi = (baseOctave + 1) * 12 + semi;
        triggerSourceOn(`key:${e.code}`, midi);
      }
    });

    window.addEventListener("keyup", (e) => {
      heldKeyCodes.delete(e.code);

      if (e.code in PAD_SHORTCUTS) {
        const padInfo = PAD_SHORTCUTS[e.code];
        const btn = document.getElementById(padInfo.id);
        if (btn) btn.classList.remove("active");
        engine.setMomentaryPad(padInfo.name, false);
        return;
      }

      if (e.code in KEY_TO_SEMITONE) {
        triggerSourceOff(`key:${e.code}`);
      }
    });
  }

  /* ==================== ECO 30FPS OSCILLOSCOPE (ACTIVE-ONLY) ==================== */
  function startEcoVisualizer() {
    const canvas = document.getElementById("scopeCanvas");
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    const buffer = new Uint8Array(256);
    const voiceBadge = document.getElementById("voiceCountDisplay");
    const limiterBadge = document.getElementById("limiterLed");

    const FPS_INTERVAL = 1000 / 30;
    let lastRenderTime = 0;
    let wasIdleDrawn = false;
    let lastVoiceCount = -1;
    let lastLimiting = false;

    function drawFlatIdleLine() {
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      ctx2d.strokeStyle = "rgba(0, 240, 255, 0.25)";
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(0, canvas.height / 2);
      ctx2d.lineTo(canvas.width, canvas.height / 2);
      ctx2d.stroke();
    }

    drawFlatIdleLine();

    function loop(now) {
      requestAnimationFrame(loop);
      if (now - lastRenderTime < FPS_INTERVAL) return;
      lastRenderTime = now;

      const activeCount = engine.getActiveVoiceCount();
      if (voiceBadge && activeCount !== lastVoiceCount) {
        lastVoiceCount = activeCount;
        voiceBadge.textContent = `POLY: ${activeCount}/10`;
      }

      const isLimiting = engine.getLimiterReduction() < -0.5;
      if (limiterBadge && isLimiting !== lastLimiting) {
        lastLimiting = isLimiting;
        limiterBadge.classList.toggle("limiting", isLimiting);
        limiterBadge.textContent = isLimiting ? "LIMITER: ACTIVE" : "LIMITER: SAFE";
      }

      if (activeCount === 0) {
        if (!wasIdleDrawn) {
          drawFlatIdleLine();
          wasIdleDrawn = true;
        }
        return;
      }

      wasIdleDrawn = false;
      engine.getWaveformData(buffer);

      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      ctx2d.strokeStyle = "#00f0ff";
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();

      const sliceWidth = canvas.width / buffer.length;
      let x = 0;
      for (let i = 0; i < buffer.length; i++) {
        const y = ((buffer[i] / 128.0) * canvas.height) / 2;
        if (i === 0) ctx2d.moveTo(x, y);
        else ctx2d.lineTo(x, y);
        x += sliceWidth;
      }
      ctx2d.stroke();
    }

    requestAnimationFrame(loop);
  }



  const DEMO_PATTERNS = {
    kawaiiBubble: [[0,0,2],[2,3,2],[4,7,2],[6,12,2],[8,10,2],[10,7,2],[12,3,2],[14,7,2],[16,0,2],[18,3,2],[20,7,2],[22,15,2],[24,12,2],[26,10,2],[28,7,4]],
    crystalToy: [[0,12,6],[6,7,4],[10,15,6],[16,12,6],[22,10,4],[26,7,6]],
    futuristicSaw: [[0,0,7],[8,3,7],[16,7,7],[24,10,4],[28,7,4]],
    bitCrushedGameboy: [[0,12,1],[2,12,1],[4,15,1],[6,12,1],[8,10,1],[10,12,1],[12,19,1],[14,15,1],[16,12,1],[18,12,1],[20,15,1],[22,17,1],[24,19,3],[28,15,3]],
    blown808: [[0,0,5],[6,0,3],[10,3,3],[16,0,5],[22,-2,3],[26,0,3],[29,5,3]],
    cyberReese: [[0,0,14],[16,-4,14]],
    animeMaj7Cloud: [[0,0,15],[16,-4,15]],
    nostalgiaBell: [[0,12,8],[8,10,6],[14,7,6],[20,3,6],[26,0,6]],
    emoGuitarPluck: [[0,0,4],[4,3,4],[8,7,4],[12,10,4],[16,12,4],[20,10,4],[24,7,4],[28,3,4]],
    toyPiano: [[0,12,5],[6,10,5],[12,7,5],[18,10,5],[24,12,7]],
    digitalRainArp: [[0,12,1],[2,15,1],[4,19,1],[6,15,1],[8,12,1],[10,17,1],[12,22,1],[14,19,1],[16,12,1],[18,15,1],[20,19,1],[22,24,1],[24,22,1],[26,19,1],[28,15,3]],
    formantLead: [[0,0,7],[8,3,7],[16,7,7],[24,12,7]],
    screamoLead: [[0,0,5],[6,0,3],[10,6,5],[16,7,5],[22,6,3],[26,3,5]],
    supersawChords: [[0,0,7],[8,-4,7],[16,-2,7],[24,0,7]],
    emoMin9Pad: [[0,0,15],[16,-4,15]],
    dreamStrings: [[0,0,15],[16,-2,15]],
    raveStab: [[0,0,3],[6,0,3],[12,0,3],[16,3,3],[22,0,3],[28,5,3]],
    lofiChords: [[0,0,11],[12,-4,11],[24,-2,7]],
    cleanSub808: [[0,0,7],[10,0,5],[16,0,7],[26,3,5]],
    longDistorted808: [[0,0,13],[16,-2,13]],
    bouncyBass: [[0,0,3],[4,0,2],[7,3,2],[10,0,3],[16,0,3],[20,5,2],[23,3,2],[26,0,5]],
    fmBass: [[0,0,6],[8,0,3],[12,6,3],[16,0,6],[24,-2,6]],
    glitchStab: [[0,12,2],[7,19,2],[14,15,2],[21,24,2],[28,12,3]],
    riserFx: [[0,-12,31]]
  };

  function stopDemo() {
    if (demoTimer) clearInterval(demoTimer);
    demoTimer = null;
    demoTimeouts.forEach((id) => clearTimeout(id));
    demoTimeouts = [];
    [...activeSources.keys()].filter((id) => id.startsWith("demo:")).forEach((id) => triggerSourceOff(id));
    const btn = document.getElementById("demoBtn");
    if (btn) { btn.textContent = "▶ DEMO"; btn.classList.remove("active"); }
  }

  function playDemo() {
    if (demoTimer) { stopDemo(); return; }
    engine.initAudio();
    const pattern = DEMO_PATTERNS[currentPresetKey] || DEMO_PATTERNS.kawaiiBubble;
    const stepMs = 60000 / bpm / 4;
    const rootMidi = (baseOctave + 1) * 12 + keyRoot;
    let step = 0;
    const btn = document.getElementById("demoBtn");
    if (btn) { btn.textContent = "■ STOP DEMO"; btn.classList.add("active"); }
    const tick = () => {
      pattern.filter(([eventStep]) => eventStep === step).forEach(([, semi, len], index) => {
        const sourceId = `demo:${step}:${index}`;
        triggerSourceOn(sourceId, rootMidi + semi, 0.9);
        demoTimeouts.push(setTimeout(() => triggerSourceOff(sourceId), Math.max(60, len * stepMs - 20)));
      });
      step = (step + 1) % 32;
    };
    tick();
    demoTimer = setInterval(tick, stepMs);
  }

  function presetFilterGroup(preset) {
    const role = (preset.role || "").toLowerCase();
    if (role.includes("basso")) return "bass";
    if (role.includes("accordi")) return "chords";
    if (role.includes("lead")) return "lead";
    return "melody";
  }

  function setupPresetBrowser() {
    const container = document.getElementById("presetCards");
    if (!container) return;
    container.innerHTML = "";
    Object.entries({ ...PRESETS, ...userPresets }).forEach(([key, preset]) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preset-card";
      card.dataset.preset = key;
      card.dataset.group = key.startsWith("user:") ? "user" : presetFilterGroup(preset);
      const rec = preset.recommended || {};
      card.innerHTML = `<span class="card-role"></span><span class="card-name"></span><span class="card-desc"></span><span class="card-meta"></span>`;
      card.querySelector(".card-role").textContent = preset.role || preset.category || "";
      card.querySelector(".card-name").textContent = preset.name;
      card.querySelector(".card-desc").textContent = preset.description || "";
      card.querySelector(".card-meta").textContent = `${rec.bpm || bpm} BPM · OCT ${rec.octave || baseOctave} · doppio click = demo`;
      card.classList.toggle("selected", key === currentPresetKey);
      card.addEventListener("click", () => {
        const select = document.getElementById("presetSelect");
        if (select) select.value = key;
        applyPreset(key);
      });
      card.addEventListener("dblclick", () => {
        const select = document.getElementById("presetSelect");
        if (select) select.value = key;
        applyPreset(key);
        playDemo();
      });
      if (key.startsWith("user:")) {
        const del = document.createElement("span");
        del.className = "card-delete";
        del.textContent = "×";
        del.title = "Elimina variante";
        del.addEventListener("click", (event) => {
          event.stopPropagation();
          delete userPresets[key];
          persistUserPresets();
          setupPresetBrowser();
          setPresetStatus(`Variante eliminata: ${preset.name}`);
        });
        card.appendChild(del);
      }
      container.appendChild(card);
    });

    document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        document.querySelectorAll(".preset-card").forEach((card) => {
          card.style.display = filter === "all" || card.dataset.group === filter ? "" : "none";
        });
        btn.blur();
      });
    });

    const demoBtn = document.getElementById("demoBtn");
    if (demoBtn) demoBtn.addEventListener("click", () => { demoBtn.blur(); playDemo(); });
  }

  function setupMidi() {
    const btn = document.getElementById("midiBtn");
    const status = document.getElementById("midiStatus");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      btn.blur();
      if (!navigator.requestMIDIAccess) {
        if (status) status.textContent = "MIDI non supportato da questo browser: prova Chrome o Edge.";
        return;
      }
      try {
        midiAccess = await navigator.requestMIDIAccess();
        const connectInputs = () => {
          const inputs = [...midiAccess.inputs.values()];
          inputs.forEach((input) => { input.onmidimessage = handleMidiMessage; });
          if (status) status.textContent = inputs.length
            ? `MIDI collegato: ${inputs.map((input) => input.name || "dispositivo MIDI").join(", ")}`
            : "MIDI attivo, ma nessuna tastiera rilevata. Collegala e riprova.";
          btn.classList.toggle("active", inputs.length > 0);
        };
        midiAccess.onstatechange = connectInputs;
        connectInputs();
      } catch (_) {
        if (status) status.textContent = "Accesso MIDI negato o non disponibile.";
      }
    });
  }

  function handleMidiMessage(event) {
    const [statusByte, data1, data2] = event.data;
    const command = statusByte & 0xf0;
    if (command === 0x90 && data2 > 0) {
      midiHeld.add(data1);
      midiSustained.delete(data1);
      triggerSourceOn(`midi:${data1}`, data1, Math.max(0.15, data2 / 127));
    } else if (command === 0x80 || (command === 0x90 && data2 === 0)) {
      midiHeld.delete(data1);
      if (sustainPedal) midiSustained.add(data1);
      else triggerSourceOff(`midi:${data1}`);
    } else if (command === 0xb0 && data1 === 64) {
      sustainPedal = data2 >= 64;
      if (!sustainPedal) {
        midiSustained.forEach((note) => { if (!midiHeld.has(note)) triggerSourceOff(`midi:${note}`); });
        midiSustained.clear();
      }
    }
  }


  function currentPatchSnapshot(name) {
    const patch = JSON.parse(JSON.stringify(engine.patch));
    patch.name = name || patch.name || "Variante";
    patch.role = "Le mie varianti";
    patch.description = "Variante personale salvata in Sugoinator 2.";
    patch.recommended = { octave: baseOctave, chordMode, bpm };
    return patch;
  }

  function encodeSharePayload() {
    const payload = {
      v: 1,
      patch: currentPatchSnapshot(document.getElementById("presetNameInput")?.value.trim() || engine.patch.name),
      bpm, keyRoot, scaleName, chordMode, baseOctave
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeSharePayload(encoded) {
    const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function isValidPatch(patch) {
    return Boolean(patch && patch.osc && patch.fx && patch.macros && patch.filter && patch.ampEnv);
  }

  function applySharedPayload(payload) {
    if (!payload || !isValidPatch(payload.patch)) return false;
    const key = `user:shared-${Date.now()}`;
    userPresets[key] = payload.patch;
    persistUserPresets();
    if (payload.bpm) bpm = payload.bpm;
    if (typeof payload.keyRoot === "number") keyRoot = payload.keyRoot;
    if (payload.scaleName) scaleName = payload.scaleName;
    setupPresetBrowser();
    const keySelect = document.getElementById("keySelect");
    const scaleSelect = document.getElementById("scaleSelect");
    if (keySelect) keySelect.value = String(keyRoot);
    if (scaleSelect) scaleSelect.value = scaleName;
    applyPreset(key);
    setPresetStatus(`Preset condiviso caricato e salvato in Le mie: ${payload.patch.name || "Variante"}`);
    return true;
  }

  function setupPresetSaving() {
    const nameInput = document.getElementById("presetNameInput");
    const saveBtn = document.getElementById("savePresetBtn");
    const shareBtn = document.getElementById("sharePresetBtn");
    const exportBtn = document.getElementById("exportPresetBtn");
    const importBtn = document.getElementById("importPresetBtn");
    const importFile = document.getElementById("importPresetFile");

    if (saveBtn) saveBtn.addEventListener("click", () => {
      const name = nameInput?.value.trim() || `${engine.patch.name || "Preset"} variante`;
      const key = `user:${Date.now()}`;
      userPresets[key] = currentPatchSnapshot(name);
      persistUserPresets();
      setupPresetBrowser();
      document.querySelectorAll(".preset-card").forEach((card) => {
        card.classList.toggle("selected", card.dataset.preset === key);
      });
      currentPresetKey = key;
      setPresetStatus(`Variante salvata in questo browser: ${name}`);
      saveBtn.blur();
    });

    if (shareBtn) shareBtn.addEventListener("click", async () => {
      const url = `${location.origin}${location.pathname}#preset=${encodeSharePayload()}`;
      try {
        await navigator.clipboard.writeText(url);
        setPresetStatus("Link di condivisione copiato: chi lo apre carica questo preset.");
      } catch (_) {
        setPresetStatus(`Copia questo link: ${url}`);
      }
      shareBtn.blur();
    });

    if (exportBtn) exportBtn.addEventListener("click", () => {
      const name = nameInput?.value.trim() || engine.patch.name || "preset";
      const blob = new Blob([JSON.stringify(currentPatchSnapshot(name), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${name.replace(/[^a-z0-9]+/gi, "-")}.sugoinator.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setPresetStatus(`Preset esportato: ${link.download}`);
      exportBtn.blur();
    });

    if (importBtn && importFile) {
      importBtn.addEventListener("click", () => { importBtn.blur(); importFile.click(); });
      importFile.addEventListener("change", async () => {
        const file = importFile.files?.[0];
        if (!file) return;
        try {
          const patch = JSON.parse(await file.text());
          if (!isValidPatch(patch)) throw new Error("invalid");
          const key = `user:${Date.now()}`;
          userPresets[key] = { ...patch, role: "Le mie varianti" };
          persistUserPresets();
          setupPresetBrowser();
          applyPreset(key);
          setPresetStatus(`Preset importato: ${patch.name || file.name}`);
        } catch (_) {
          setPresetStatus("File non valido: serve un preset JSON di Sugoinator 2.");
        }
        importFile.value = "";
      });
    }

    if (location.hash.startsWith("#preset=")) {
      try { applySharedPayload(decodeSharePayload(location.hash.slice("#preset=".length))); }
      catch (_) { setPresetStatus("Link preset non valido o danneggiato."); }
    }
  }

  function encodeWav({ sampleRate, left, right }) {
    const frames = Math.min(left.length, right.length);
    const buffer = new ArrayBuffer(44 + frames * 4);
    const view = new DataView(buffer);
    const writeText = (offset, text) => {
      for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
    };
    writeText(0, "RIFF"); view.setUint32(4, 36 + frames * 4, true);
    writeText(8, "WAVE"); writeText(12, "fmt ");
    view.setUint32(16, 16, true); view.setUint16(20, 1, true);
    view.setUint16(22, 2, true); view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 4, true); view.setUint16(32, 4, true);
    view.setUint16(34, 16, true); writeText(36, "data");
    view.setUint32(40, frames * 4, true);
    let offset = 44;
    for (let i = 0; i < frames; i++) {
      [left[i], right[i]].forEach((sample) => {
        const clamped = Math.max(-1, Math.min(1, sample));
        view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
        offset += 2;
      });
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function setupTransport() {
    const bpmInput = document.getElementById("bpmInput");
    const syncBtn = document.getElementById("syncToggleBtn");
    const keySelect = document.getElementById("keySelect");
    const scaleSelect = document.getElementById("scaleSelect");
    const recordBtn = document.getElementById("recordBtn");
    const barsSelect = document.getElementById("recordBarsSelect");
    const status = document.getElementById("recordStatus");
    const keyNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    engine.setBpm(bpm);
    engine.setSyncEnabled(syncEnabled);

    if (bpmInput) bpmInput.addEventListener("change", () => {
      bpm = Math.max(60, Math.min(220, Number(bpmInput.value) || 150));
      bpmInput.value = String(bpm);
      engine.setBpm(bpm);
      restartArpIfActive();
      bpmInput.blur();
    });

    if (syncBtn) syncBtn.addEventListener("click", () => {
      syncEnabled = !syncEnabled;
      engine.setSyncEnabled(syncEnabled);
      syncBtn.textContent = syncEnabled ? "SYNC ON" : "SYNC OFF";
      syncBtn.classList.toggle("active", syncEnabled);
      syncBtn.setAttribute("aria-pressed", String(syncEnabled));
      restartArpIfActive();
      syncBtn.blur();
    });

    if (keySelect) keySelect.addEventListener("change", () => {
      keyRoot = Number(keySelect.value);
      refreshKeyboardHighlights();
      keySelect.blur();
    });

    if (scaleSelect) scaleSelect.addEventListener("change", () => {
      scaleName = scaleSelect.value;
      refreshKeyboardHighlights();
      scaleSelect.blur();
    });

    const finishRecording = () => {
      if (recordTimer) clearTimeout(recordTimer);
      if (recordCountdown) clearInterval(recordCountdown);
      recordTimer = null; recordCountdown = null;
      const audio = engine.stopRecording();
      if (recordBtn) {
        recordBtn.classList.remove("recording");
        recordBtn.textContent = "● REC LOOP";
      }
      if (!audio || audio.left.length === 0) {
        if (status) status.textContent = "Nessun audio registrato.";
        return;
      }
      const presetName = (getPreset(currentPresetKey)?.name || "preset").replace(/[^a-z0-9]+/gi, "-");
      const filename = `Sugoinator2-${presetName}-${bpm}bpm-${keyNames[keyRoot]}-${scaleName}.wav`;
      const url = URL.createObjectURL(encodeWav(audio));
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (status) status.textContent = `WAV esportato: ${filename}`;
    };

    if (recordBtn) recordBtn.addEventListener("click", () => {
      recordBtn.blur();
      if (engine.recording) { finishRecording(); return; }
      const bars = Number(barsSelect?.value || 4);
      const durationMs = bars * 4 * (60000 / bpm);
      if (!engine.startRecording()) return;
      recordBtn.classList.add("recording");
      recordBtn.textContent = "■ STOP";
      const startedAt = Date.now();
      const updateStatus = () => {
        const remaining = Math.max(0, durationMs - (Date.now() - startedAt));
        if (status) status.textContent = `Registrazione loop: ${(remaining / 1000).toFixed(1)}s — suona ora`;
      };
      updateStatus();
      recordCountdown = setInterval(updateStatus, 100);
      recordTimer = setTimeout(finishRecording, durationMs);
    });
  }

  // Bootstrap
  setupPresetsEasyAndPads();
  setupPresetBrowser();
  setupPresetSaving();
  setupMidi();
  setupTransport();
  setupKnobsAndControls();
  buildKeyboard();
  setupComputerKeyboard();
  syncUIFromPatch();
  startEcoVisualizer();
})(window);
