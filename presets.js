/**
 * SUGOINATOR - Digicore / Hyperpop / Kawaii Signature Presets (Pure JSON State)
 * 8 preset "apri e suona" ribilanciati per il mix: meno aria, delay e larghezza di default.
 * Le macro sono relative e centrate a 0.5: al centro suona il preset originale.
 */
(function (global) {
  "use strict";

  const PRESETS = {
    kawaiiBubble: {
      name: "Kawaii Bubble",
      category: "Pluck",
      description: "Pluck bubble per melodie e arp kawaii, già pulito sotto.",
      role: "Melodia / Arp",
      recommended: { octave: 4, chordMode: "mono", bpm: 150 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "sawtooth",
        unisonVoices: 3,
        unisonDetune: 22,
        subLevel: 0.28,
        subOctave: 0,
        subWaveform: "triangle",
        pitchEnvAmt: 24,
        noiseLevel: 0.03,
        fmAmount: 0.08,
        fmRatio: 2.0,
        pitchEnvDecay: 0.020
      },
      glide: { time: 0.012 },
      ampEnv: { attack: 0.002, decay: 0.23, sustain: 0.05, release: 0.21 },
      filter: { type: "lowpass", cutoff: 2200, resonance: 4.8 },
      filterEnv: { amount: 7200, decay: 0.16 },
      lfo: { shape: "sine", rate: 5.0, filterDepth: 0, pitchDepth: 0 },
      fx: {
        crushBits: 13,
        crushMix: 0.10,
        driveAmount: 0.22,
        driveType: "soft",
        driveMix: 0.16,
        airBoost: 6.0,
        haasMs: 7,
        glitchRate: 16,
        glitchMix: 0.0,
        delayTime: 0.24,
        delayFeedback: 0.28,
        reverbMix: 0.1,
        delayMix: 0.18
      },
      master: { volume: 0.76 }
    },

    crystalToy: {
      name: "Crystal Toy",
      category: "Bell Pluck",
      description: "Toy bell luminosa per topline e arpeggi delicati.",
      role: "Melodia / Arp",
      recommended: { octave: 4, chordMode: "mono", bpm: 145 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "triangle",
        unisonVoices: 3,
        unisonDetune: 18,
        subLevel: 0.3,
        subOctave: 2,
        subWaveform: "sine",
        pitchEnvAmt: 12,
        noiseLevel: 0.02,
        fmAmount: 0.28,
        fmRatio: 3.01,
        pitchEnvDecay: 0.012
      },
      glide: { time: 0.0 },
      ampEnv: { attack: 0.002, decay: 0.34, sustain: 0.0, release: 0.38 },
      filter: { type: "lowpass", cutoff: 6800, resonance: 6.4 },
      filterEnv: { amount: 5200, decay: 0.14 },
      lfo: { shape: "sine", rate: 6.0, filterDepth: 120, pitchDepth: 4 },
      fx: {
        crushBits: 12,
        crushMix: 0.1,
        driveAmount: 0.18,
        driveType: "soft",
        driveMix: 0.14,
        airBoost: 7.0,
        haasMs: 7,
        glitchRate: 32,
        glitchMix: 0.0,
        delayTime: 0.22,
        delayFeedback: 0.3,
        reverbMix: 0.16,
        delayMix: 0.2
      },
      master: { volume: 0.78 }
    },

    futuristicSaw: {
      name: "Futuristic Saw",
      category: "Lead",
      description: "Lead saw moderno per hook e melodie principali.",
      role: "Lead",
      recommended: { octave: 3, chordMode: "mono", bpm: 150 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "sawtooth",
        unisonVoices: 4,
        unisonDetune: 34,
        subLevel: 0.18,
        subOctave: -1,
        subWaveform: "square",
        pitchEnvAmt: 3,
        noiseLevel: 0.05,
        fmAmount: 0.05,
        fmRatio: 2.0,
        pitchEnvDecay: 0.018
      },
      glide: { time: 0.075 },
      ampEnv: { attack: 0.006, decay: 0.30, sustain: 0.88, release: 0.26 },
      filter: { type: "lowpass", cutoff: 8800, resonance: 3.2 },
      filterEnv: { amount: 3200, decay: 0.22 },
      lfo: { shape: "sine", rate: 5.6, filterDepth: 110, pitchDepth: 8 },
      fx: {
        crushBits: 12,
        crushMix: 0.12,
        driveAmount: 0.42,
        driveType: "soft",
        driveMix: 0.26,
        airBoost: 5.0,
        haasMs: 7,
        glitchRate: 24,
        glitchMix: 0.0,
        delayTime: 0.26,
        delayFeedback: 0.34,
        reverbMix: 0.08,
        delayMix: 0.18
      },
      master: { volume: 0.75 }
    },

    bitCrushedGameboy: {
      name: "Bit-Crushed Gameboy",
      category: "Chiptune Lead",
      description: "Lead chiptune sporco per hook arcade e drop glitch.",
      role: "Lead / FX",
      recommended: { octave: 4, chordMode: "mono", bpm: 160 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "square",
        unisonVoices: 2,
        unisonDetune: 14,
        subLevel: 0.34,
        subOctave: 1,
        subWaveform: "square",
        pitchEnvAmt: 12,
        noiseLevel: 0.12,
        fmAmount: 0.1,
        fmRatio: 1.0,
        pitchEnvDecay: 0.014
      },
      glide: { time: 0.035 },
      ampEnv: { attack: 0.002, decay: 0.28, sustain: 0.76, release: 0.18 },
      filter: { type: "lowpass", cutoff: 3800, resonance: 7.8 },
      filterEnv: { amount: 4600, decay: 0.20 },
      lfo: { shape: "square", rate: 12.0, filterDepth: 0, pitchDepth: 8 },
      fx: {
        crushBits: 6,
        crushMix: 0.48,
        driveAmount: 0.54,
        driveType: "hard",
        driveMix: 0.34,
        airBoost: 4.0,
        haasMs: 5,
        glitchRate: 32,
        glitchMix: 0.0,
        delayTime: 0.18,
        delayFeedback: 0.30,
        reverbMix: 0.05,
        delayMix: 0.14
      },
      master: { volume: 0.74 }
    },

    blown808: {
      name: "Blown 808",
      category: "808 Bass",
      description: "808 mono con pitch drop e armoniche distorte, sub solido.",
      role: "Basso",
      recommended: { octave: 2, chordMode: "mono", bpm: 140 },
      mono: true,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "sine",
        unisonVoices: 1,
        unisonDetune: 0,
        subLevel: 0.55,
        subOctave: -1,
        subWaveform: "triangle",
        pitchEnvAmt: 24,
        noiseLevel: 0.0,
        fmAmount: 0.0,
        fmRatio: 1.0,
        pitchEnvDecay: 0.048
      },
      glide: { time: 0.090 },
      ampEnv: { attack: 0.003, decay: 1.1, sustain: 0.82, release: 0.24 },
      filter: { type: "lowpass", cutoff: 540, resonance: 5.2 },
      filterEnv: { amount: 1600, decay: 0.18 },
      lfo: { shape: "sine", rate: 2.0, filterDepth: 0, pitchDepth: 0 },
      fx: {
        crushBits: 8,
        crushMix: 0.14,
        driveAmount: 0.86,
        driveType: "fold",
        driveMix: 0.55,
        airBoost: 1.0,
        haasMs: 0,
        glitchRate: 16,
        glitchMix: 0.0,
        delayTime: 0.18,
        delayFeedback: 0.10,
        reverbMix: 0.0,
        delayMix: 0.0
      },
      master: { volume: 0.78 }
    },

    cyberReese: {
      name: "Cyber Reese",
      category: "Reese Bass",
      description: "Reese bass in movimento per drop e sezioni aggressive.",
      role: "Basso",
      recommended: { octave: 2, chordMode: "mono", bpm: 150 },
      mono: true,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "sawtooth",
        unisonVoices: 4,
        unisonDetune: 44,
        subLevel: 0.55,
        subOctave: -1,
        subWaveform: "sine",
        pitchEnvAmt: 0,
        noiseLevel: 0.04,
        fmAmount: 0.04,
        fmRatio: 1.5,
        pitchEnvDecay: 0.030
      },
      glide: { time: 0.085 },
      ampEnv: { attack: 0.010, decay: 0.45, sustain: 0.90, release: 0.25 },
      filter: { type: "lowpass", cutoff: 1150, resonance: 6.2 },
      filterEnv: { amount: 1400, decay: 0.35 },
      lfo: { shape: "triangle", rate: 2.4, filterDepth: 780, pitchDepth: 5 },
      fx: {
        crushBits: 10,
        crushMix: 0.18,
        driveAmount: 0.56,
        driveType: "hard",
        driveMix: 0.4,
        airBoost: 3.5,
        haasMs: 2,
        glitchRate: 16,
        glitchMix: 0.0,
        delayTime: 0.22,
        delayFeedback: 0.12,
        reverbMix: 0.03,
        delayMix: 0.05
      },
      master: { volume: 0.76 }
    },

    animeMaj7Cloud: {
      name: "Anime Maj7 Cloud",
      category: "Pad / Chord",
      description: "Pad morbido per accordi anime e progressioni emotive.",
      role: "Accordi / Pad",
      recommended: { octave: 3, chordMode: "kawaii_maj7", bpm: 135 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "sawtooth",
        unisonVoices: 4,
        unisonDetune: 48,
        subLevel: 0.18,
        subOctave: 1,
        subWaveform: "triangle",
        pitchEnvAmt: 0,
        noiseLevel: 0.02,
        fmAmount: 0.06,
        fmRatio: 2.0,
        pitchEnvDecay: 0.040
      },
      glide: { time: 0.050 },
      ampEnv: { attack: 0.22, decay: 0.60, sustain: 0.86, release: 0.75 },
      filter: { type: "lowpass", cutoff: 2400, resonance: 3.6 },
      filterEnv: { amount: 2200, decay: 0.65 },
      lfo: { shape: "sine", rate: 1.8, filterDepth: 520, pitchDepth: 9 },
      fx: {
        crushBits: 11,
        crushMix: 0.14,
        driveAmount: 0.24,
        driveType: "soft",
        driveMix: 0.18,
        airBoost: 6.5,
        haasMs: 8,
        glitchRate: 16,
        glitchMix: 0.0,
        delayTime: 0.33,
        delayFeedback: 0.34,
        reverbMix: 0.22,
        delayMix: 0.28
      },
      master: { volume: 0.74 }
    },

    nostalgiaBell: {
      name: "Nostalgia Bell",
      category: "Bell",
      description: "Campana nostalgica per melodie emotive e intro.",
      role: "Melodia",
      recommended: { octave: 4, chordMode: "mono", bpm: 130 },
      mono: false,
      macros: { bright: 0.5, destroy: 0.5, space: 0.5, movement: 0.5 },
      osc: {
        waveform: "triangle",
        unisonVoices: 3,
        unisonDetune: 20,
        subLevel: 0.26,
        subOctave: 2,
        subWaveform: "sine",
        pitchEnvAmt: 12,
        noiseLevel: 0.015,
        fmAmount: 0.42,
        fmRatio: 2.76,
        pitchEnvDecay: 0.015
      },
      glide: { time: 0.0 },
      ampEnv: { attack: 0.002, decay: 0.88, sustain: 0.05, release: 0.95 },
      filter: { type: "lowpass", cutoff: 9600, resonance: 5.8 },
      filterEnv: { amount: 4400, decay: 0.35 },
      lfo: { shape: "sine", rate: 6.2, filterDepth: 220, pitchDepth: 7 },
      fx: {
        crushBits: 10,
        crushMix: 0.18,
        driveAmount: 0.20,
        driveType: "soft",
        driveMix: 0.15,
        airBoost: 6.5,
        haasMs: 7,
        glitchRate: 32,
        glitchMix: 0.0,
        delayTime: 0.29,
        delayFeedback: 0.34,
        reverbMix: 0.2,
        delayMix: 0.26
      },
      master: { volume: 0.76 }
    }
  };

  function clonePatch(key) {
    const firstKey = Object.keys(PRESETS)[0];
    const src = PRESETS[key] || PRESETS[firstKey];
    return JSON.parse(JSON.stringify(src));
  }

  global.SugoinatorPresets = {
    PRESETS,
    clonePatch
  };
})(window);
