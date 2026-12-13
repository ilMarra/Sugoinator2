/**
 * SUGOINATOR - Digicore / Hyperpop / Kawaii Signature Presets (Pure JSON State)
 * 24 preset "apri e suona" ribilanciati per il mix: meno aria, delay e larghezza di default.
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
    },
    emoGuitarPluck: {
      "name": "Emo Guitar Pluck",
      "category": "Melodia",
      "description": "Pluck tipo chitarra emo per melodie malinconiche e arpeggi.",
      "role": "Melodia",
      "recommended": {
        "octave": 3,
        "chordMode": "mono",
        "bpm": 140
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "triangle",
        "unisonVoices": 2,
        "unisonDetune": 8,
        "subLevel": 0.12,
        "subOctave": 0,
        "subWaveform": "triangle",
        "pitchEnvAmt": 2,
        "noiseLevel": 0.05,
        "fmAmount": 0.12,
        "fmRatio": 2,
        "pitchEnvDecay": 0.02
      },
      "glide": {
        "time": 0.012
      },
      "ampEnv": {
        "attack": 0.002,
        "decay": 0.42,
        "sustain": 0.08,
        "release": 0.35
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 3200,
        "resonance": 4.8
      },
      "filterEnv": {
        "amount": 7200,
        "decay": 0.16
      },
      "lfo": {
        "shape": "sine",
        "rate": 5,
        "filterDepth": 0,
        "pitchDepth": 0
      },
      "fx": {
        "crushBits": 13,
        "crushMix": 0.1,
        "driveAmount": 0.22,
        "driveType": "soft",
        "driveMix": 0.28,
        "airBoost": 4.5,
        "haasMs": 7,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.24,
        "delayFeedback": 0.28,
        "reverbMix": 0.14,
        "delayMix": 0.16
      },
      "master": {
        "volume": 0.76
      }
    },
    toyPiano: {
      "name": "Toy Piano",
      "category": "Melodia",
      "description": "Pianino giocattolo dolce per melodie semplici e immediate.",
      "role": "Melodia",
      "recommended": {
        "octave": 4,
        "chordMode": "mono",
        "bpm": 135
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "triangle",
        "unisonVoices": 1,
        "unisonDetune": 0,
        "subLevel": 0.22,
        "subOctave": 1,
        "subWaveform": "sine",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.02,
        "fmAmount": 0.18,
        "fmRatio": 2,
        "pitchEnvDecay": 0.012
      },
      "glide": {
        "time": 0
      },
      "ampEnv": {
        "attack": 0.002,
        "decay": 0.55,
        "sustain": 0,
        "release": 0.5
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 5200,
        "resonance": 6.4
      },
      "filterEnv": {
        "amount": 5200,
        "decay": 0.14
      },
      "lfo": {
        "shape": "sine",
        "rate": 6,
        "filterDepth": 120,
        "pitchDepth": 4
      },
      "fx": {
        "crushBits": 12,
        "crushMix": 0.04,
        "driveAmount": 0.18,
        "driveType": "soft",
        "driveMix": 0.06,
        "airBoost": 5,
        "haasMs": 7,
        "glitchRate": 32,
        "glitchMix": 0,
        "delayTime": 0.22,
        "delayFeedback": 0.3,
        "reverbMix": 0.12,
        "delayMix": 0.12
      },
      "master": {
        "volume": 0.78
      }
    },
    digitalRainArp: {
      "name": "Digital Rain Arp",
      "category": "Melodia / Arp",
      "description": "Arp digitale brillante per pattern veloci e scintillanti.",
      "role": "Melodia / Arp",
      "recommended": {
        "octave": 4,
        "chordMode": "mono",
        "bpm": 160
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "square",
        "unisonVoices": 2,
        "unisonDetune": 12,
        "subLevel": 0.08,
        "subOctave": 2,
        "subWaveform": "sine",
        "pitchEnvAmt": 12,
        "noiseLevel": 0.04,
        "fmAmount": 0.28,
        "fmRatio": 3.01,
        "pitchEnvDecay": 0.012
      },
      "glide": {
        "time": 0
      },
      "ampEnv": {
        "attack": 0.002,
        "decay": 0.16,
        "sustain": 0,
        "release": 0.18
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 6500,
        "resonance": 6.4
      },
      "filterEnv": {
        "amount": 5200,
        "decay": 0.14
      },
      "lfo": {
        "shape": "sine",
        "rate": 6,
        "filterDepth": 120,
        "pitchDepth": 4
      },
      "fx": {
        "crushBits": 10,
        "crushMix": 0.22,
        "driveAmount": 0.18,
        "driveType": "soft",
        "driveMix": 0.14,
        "airBoost": 7,
        "haasMs": 7,
        "glitchRate": 32,
        "glitchMix": 0,
        "delayTime": 0.22,
        "delayFeedback": 0.3,
        "reverbMix": 0.1,
        "delayMix": 0.24
      },
      "master": {
        "volume": 0.78
      }
    },
    formantLead: {
      "name": "Formant Lead",
      "category": "Lead",
      "description": "Lead vocale sintetico per hook in stile vocaloid.",
      "role": "Lead",
      "recommended": {
        "octave": 4,
        "chordMode": "mono",
        "bpm": 150
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 2,
        "unisonDetune": 10,
        "subLevel": 0.05,
        "subOctave": -1,
        "subWaveform": "square",
        "pitchEnvAmt": 3,
        "noiseLevel": 0.05,
        "fmAmount": 0.22,
        "fmRatio": 1.5,
        "pitchEnvDecay": 0.018
      },
      "glide": {
        "time": 0.075
      },
      "ampEnv": {
        "attack": 0.02,
        "decay": 0.3,
        "sustain": 0.82,
        "release": 0.26
      },
      "filter": {
        "type": "bandpass",
        "cutoff": 1400,
        "resonance": 7
      },
      "filterEnv": {
        "amount": 1800,
        "decay": 0.22
      },
      "lfo": {
        "shape": "sine",
        "rate": 5.8,
        "filterDepth": 500,
        "pitchDepth": 18
      },
      "fx": {
        "crushBits": 12,
        "crushMix": 0.12,
        "driveAmount": 0.42,
        "driveType": "soft",
        "driveMix": 0.18,
        "airBoost": 6,
        "haasMs": 7,
        "glitchRate": 24,
        "glitchMix": 0,
        "delayTime": 0.26,
        "delayFeedback": 0.34,
        "reverbMix": 0.12,
        "delayMix": 0.16
      },
      "master": {
        "volume": 0.75
      }
    },
    screamoLead: {
      "name": "Screamo Lead",
      "category": "Lead",
      "description": "Lead aggressivo e distorto per drop e ritornelli estremi.",
      "role": "Lead",
      "recommended": {
        "octave": 3,
        "chordMode": "mono",
        "bpm": 160
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 4,
        "unisonDetune": 38,
        "subLevel": 0.1,
        "subOctave": -1,
        "subWaveform": "square",
        "pitchEnvAmt": 3,
        "noiseLevel": 0.08,
        "fmAmount": 0.15,
        "fmRatio": 2,
        "pitchEnvDecay": 0.018
      },
      "glide": {
        "time": 0.075
      },
      "ampEnv": {
        "attack": 0.006,
        "decay": 0.3,
        "sustain": 0.88,
        "release": 0.26
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 5200,
        "resonance": 3.2
      },
      "filterEnv": {
        "amount": 3200,
        "decay": 0.22
      },
      "lfo": {
        "shape": "sine",
        "rate": 5.6,
        "filterDepth": 110,
        "pitchDepth": 8
      },
      "fx": {
        "crushBits": 8,
        "crushMix": 0.3,
        "driveAmount": 0.75,
        "driveType": "hard",
        "driveMix": 0.52,
        "airBoost": 5,
        "haasMs": 7,
        "glitchRate": 24,
        "glitchMix": 0,
        "delayTime": 0.26,
        "delayFeedback": 0.34,
        "reverbMix": 0.08,
        "delayMix": 0.12
      },
      "master": {
        "volume": 0.72
      }
    },
    supersawChords: {
      "name": "Supersaw Chords",
      "category": "Accordi",
      "description": "Supersaw larga per accordi hyperpop e ritornelli luminosi.",
      "role": "Accordi",
      "recommended": {
        "octave": 3,
        "chordMode": "kawaii_maj7",
        "bpm": 150
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 4,
        "unisonDetune": 52,
        "subLevel": 0.1,
        "subOctave": 1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.02,
        "fmAmount": 0.06,
        "fmRatio": 2,
        "pitchEnvDecay": 0.04
      },
      "glide": {
        "time": 0.05
      },
      "ampEnv": {
        "attack": 0.015,
        "decay": 0.35,
        "sustain": 0.78,
        "release": 0.35
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 6800,
        "resonance": 3.6
      },
      "filterEnv": {
        "amount": 1200,
        "decay": 0.65
      },
      "lfo": {
        "shape": "sine",
        "rate": 1.8,
        "filterDepth": 520,
        "pitchDepth": 9
      },
      "fx": {
        "crushBits": 11,
        "crushMix": 0.14,
        "driveAmount": 0.24,
        "driveType": "soft",
        "driveMix": 0.2,
        "airBoost": 6,
        "haasMs": 9,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.33,
        "delayFeedback": 0.34,
        "reverbMix": 0.12,
        "delayMix": 0.14
      },
      "master": {
        "volume": 0.74
      }
    },
    emoMin9Pad: {
      "name": "Emo Min9 Pad",
      "category": "Accordi / Pad",
      "description": "Pad scuro ed emotivo per progressioni emo a un dito.",
      "role": "Accordi / Pad",
      "recommended": {
        "octave": 3,
        "chordMode": "emo_min9",
        "bpm": 135
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 4,
        "unisonDetune": 36,
        "subLevel": 0.16,
        "subOctave": 1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.02,
        "fmAmount": 0.06,
        "fmRatio": 2,
        "pitchEnvDecay": 0.04
      },
      "glide": {
        "time": 0.05
      },
      "ampEnv": {
        "attack": 0.35,
        "decay": 0.6,
        "sustain": 0.86,
        "release": 0.9
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 1800,
        "resonance": 3.6
      },
      "filterEnv": {
        "amount": 2200,
        "decay": 0.65
      },
      "lfo": {
        "shape": "sine",
        "rate": 1.8,
        "filterDepth": 520,
        "pitchDepth": 9
      },
      "fx": {
        "crushBits": 11,
        "crushMix": 0.14,
        "driveAmount": 0.24,
        "driveType": "soft",
        "driveMix": 0.18,
        "airBoost": 4,
        "haasMs": 8,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.33,
        "delayFeedback": 0.34,
        "reverbMix": 0.26,
        "delayMix": 0.24
      },
      "master": {
        "volume": 0.74
      }
    },
    dreamStrings: {
      "name": "Dream Strings",
      "category": "Accordi / Pad",
      "description": "Archi sognanti e morbidi per intro e sezioni emotive.",
      "role": "Accordi / Pad",
      "recommended": {
        "octave": 3,
        "chordMode": "kawaii_maj7",
        "bpm": 130
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 4,
        "unisonDetune": 28,
        "subLevel": 0.08,
        "subOctave": 1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.03,
        "fmAmount": 0.06,
        "fmRatio": 2,
        "pitchEnvDecay": 0.04
      },
      "glide": {
        "time": 0.05
      },
      "ampEnv": {
        "attack": 0.45,
        "decay": 0.6,
        "sustain": 0.88,
        "release": 1.1
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 3400,
        "resonance": 3.6
      },
      "filterEnv": {
        "amount": 2200,
        "decay": 0.65
      },
      "lfo": {
        "shape": "sine",
        "rate": 0.7,
        "filterDepth": 350,
        "pitchDepth": 9
      },
      "fx": {
        "crushBits": 11,
        "crushMix": 0.03,
        "driveAmount": 0.24,
        "driveType": "soft",
        "driveMix": 0.05,
        "airBoost": 5,
        "haasMs": 8,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.33,
        "delayFeedback": 0.34,
        "reverbMix": 0.3,
        "delayMix": 0.18
      },
      "master": {
        "volume": 0.74
      }
    },
    raveStab: {
      "name": "Rave Stab",
      "category": "Accordi",
      "description": "Stab rave corto e incisivo per drop e break.",
      "role": "Accordi",
      "recommended": {
        "octave": 3,
        "chordMode": "power_5th",
        "bpm": 155
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 4,
        "unisonDetune": 30,
        "subLevel": 0.14,
        "subOctave": -1,
        "subWaveform": "square",
        "pitchEnvAmt": 7,
        "noiseLevel": 0.05,
        "fmAmount": 0.05,
        "fmRatio": 2,
        "pitchEnvDecay": 0.018
      },
      "glide": {
        "time": 0.075
      },
      "ampEnv": {
        "attack": 0.003,
        "decay": 0.22,
        "sustain": 0.05,
        "release": 0.18
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 4800,
        "resonance": 3.2
      },
      "filterEnv": {
        "amount": 3600,
        "decay": 0.22
      },
      "lfo": {
        "shape": "sine",
        "rate": 5.6,
        "filterDepth": 110,
        "pitchDepth": 8
      },
      "fx": {
        "crushBits": 12,
        "crushMix": 0.12,
        "driveAmount": 0.42,
        "driveType": "soft",
        "driveMix": 0.34,
        "airBoost": 5.5,
        "haasMs": 7,
        "glitchRate": 24,
        "glitchMix": 0,
        "delayTime": 0.26,
        "delayFeedback": 0.34,
        "reverbMix": 0.08,
        "delayMix": 0.1
      },
      "master": {
        "volume": 0.75
      }
    },
    lofiChords: {
      "name": "Lo-Fi Chords",
      "category": "Accordi",
      "description": "Accordi caldi e polverosi per loop malinconici.",
      "role": "Accordi",
      "recommended": {
        "octave": 3,
        "chordMode": "emo_min9",
        "bpm": 120
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "triangle",
        "unisonVoices": 2,
        "unisonDetune": 14,
        "subLevel": 0.18,
        "subOctave": 1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.06,
        "fmAmount": 0.06,
        "fmRatio": 2,
        "pitchEnvDecay": 0.04
      },
      "glide": {
        "time": 0.05
      },
      "ampEnv": {
        "attack": 0.04,
        "decay": 0.6,
        "sustain": 0.72,
        "release": 0.75
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 1600,
        "resonance": 3.6
      },
      "filterEnv": {
        "amount": 2200,
        "decay": 0.65
      },
      "lfo": {
        "shape": "sine",
        "rate": 0.9,
        "filterDepth": 520,
        "pitchDepth": 10
      },
      "fx": {
        "crushBits": 10,
        "crushMix": 0.24,
        "driveAmount": 0.24,
        "driveType": "soft",
        "driveMix": 0.22,
        "airBoost": 1.5,
        "haasMs": 4,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.33,
        "delayFeedback": 0.34,
        "reverbMix": 0.18,
        "delayMix": 0.12
      },
      "master": {
        "volume": 0.74
      }
    },
    cleanSub808: {
      "name": "Clean Sub 808",
      "category": "Basso",
      "description": "808 pulita e profonda, pronta da mettere sotto qualsiasi mix.",
      "role": "Basso",
      "recommended": {
        "octave": 2,
        "chordMode": "mono",
        "bpm": 140
      },
      "mono": true,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sine",
        "unisonVoices": 1,
        "unisonDetune": 0,
        "subLevel": 0.35,
        "subOctave": -1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 24,
        "noiseLevel": 0,
        "fmAmount": 0,
        "fmRatio": 1,
        "pitchEnvDecay": 0.048
      },
      "glide": {
        "time": 0.09
      },
      "ampEnv": {
        "attack": 0.003,
        "decay": 1.3,
        "sustain": 0.9,
        "release": 0.3
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 420,
        "resonance": 5.2
      },
      "filterEnv": {
        "amount": 1600,
        "decay": 0.18
      },
      "lfo": {
        "shape": "sine",
        "rate": 2,
        "filterDepth": 0,
        "pitchDepth": 0
      },
      "fx": {
        "crushBits": 8,
        "crushMix": 0,
        "driveAmount": 0.08,
        "driveType": "fold",
        "driveMix": 0.05,
        "airBoost": 0,
        "haasMs": 0,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.18,
        "delayFeedback": 0.1,
        "reverbMix": 0,
        "delayMix": 0
      },
      "master": {
        "volume": 0.8
      }
    },
    longDistorted808: {
      "name": "Long Distorted 808",
      "category": "Basso",
      "description": "808 lunga e satura per drop pesanti e code infinite.",
      "role": "Basso",
      "recommended": {
        "octave": 2,
        "chordMode": "mono",
        "bpm": 145
      },
      "mono": true,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sine",
        "unisonVoices": 1,
        "unisonDetune": 0,
        "subLevel": 0.55,
        "subOctave": -1,
        "subWaveform": "triangle",
        "pitchEnvAmt": 24,
        "noiseLevel": 0,
        "fmAmount": 0,
        "fmRatio": 1,
        "pitchEnvDecay": 0.048
      },
      "glide": {
        "time": 0.06
      },
      "ampEnv": {
        "attack": 0.003,
        "decay": 1.8,
        "sustain": 0.92,
        "release": 0.45
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 540,
        "resonance": 5.2
      },
      "filterEnv": {
        "amount": 1600,
        "decay": 0.18
      },
      "lfo": {
        "shape": "sine",
        "rate": 2,
        "filterDepth": 0,
        "pitchDepth": 0
      },
      "fx": {
        "crushBits": 8,
        "crushMix": 0.2,
        "driveAmount": 0.92,
        "driveType": "fold",
        "driveMix": 0.62,
        "airBoost": 1,
        "haasMs": 0,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.18,
        "delayFeedback": 0.1,
        "reverbMix": 0,
        "delayMix": 0
      },
      "master": {
        "volume": 0.76
      }
    },
    bouncyBass: {
      "name": "Bouncy Bass",
      "category": "Basso",
      "description": "Basso elastico e saltellante per groove hyperpop.",
      "role": "Basso",
      "recommended": {
        "octave": 2,
        "chordMode": "mono",
        "bpm": 150
      },
      "mono": true,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "square",
        "unisonVoices": 2,
        "unisonDetune": 10,
        "subLevel": 0.55,
        "subOctave": -1,
        "subWaveform": "sine",
        "pitchEnvAmt": 12,
        "noiseLevel": 0.04,
        "fmAmount": 0.04,
        "fmRatio": 1.5,
        "pitchEnvDecay": 0.03
      },
      "glide": {
        "time": 0.085
      },
      "ampEnv": {
        "attack": 0.01,
        "decay": 0.28,
        "sustain": 0.35,
        "release": 0.25
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 1500,
        "resonance": 6.2
      },
      "filterEnv": {
        "amount": 2600,
        "decay": 0.35
      },
      "lfo": {
        "shape": "triangle",
        "rate": 2.4,
        "filterDepth": 250,
        "pitchDepth": 5
      },
      "fx": {
        "crushBits": 10,
        "crushMix": 0.18,
        "driveAmount": 0.56,
        "driveType": "hard",
        "driveMix": 0.3,
        "airBoost": 3.5,
        "haasMs": 0,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.22,
        "delayFeedback": 0.12,
        "reverbMix": 0.02,
        "delayMix": 0.03
      },
      "master": {
        "volume": 0.76
      }
    },
    fmBass: {
      "name": "FM Bass",
      "category": "Basso",
      "description": "Basso FM metallico per drop digitali e aggressivi.",
      "role": "Basso",
      "recommended": {
        "octave": 2,
        "chordMode": "mono",
        "bpm": 155
      },
      "mono": true,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sine",
        "unisonVoices": 1,
        "unisonDetune": 0,
        "subLevel": 0.45,
        "subOctave": -1,
        "subWaveform": "sine",
        "pitchEnvAmt": 0,
        "noiseLevel": 0.04,
        "fmAmount": 0.65,
        "fmRatio": 2.01,
        "pitchEnvDecay": 0.03
      },
      "glide": {
        "time": 0.085
      },
      "ampEnv": {
        "attack": 0.01,
        "decay": 0.5,
        "sustain": 0.72,
        "release": 0.25
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 2200,
        "resonance": 6.2
      },
      "filterEnv": {
        "amount": 1400,
        "decay": 0.35
      },
      "lfo": {
        "shape": "triangle",
        "rate": 2.4,
        "filterDepth": 780,
        "pitchDepth": 5
      },
      "fx": {
        "crushBits": 10,
        "crushMix": 0.12,
        "driveAmount": 0.56,
        "driveType": "hard",
        "driveMix": 0.34,
        "airBoost": 3.5,
        "haasMs": 0,
        "glitchRate": 16,
        "glitchMix": 0,
        "delayTime": 0.22,
        "delayFeedback": 0.12,
        "reverbMix": 0.02,
        "delayMix": 0.02
      },
      "master": {
        "volume": 0.76
      }
    },
    glitchStab: {
      "name": "Glitch Stab",
      "category": "Lead / FX",
      "description": "Stab glitch corto per fill, transizioni e accenti digitali.",
      "role": "Lead / FX",
      "recommended": {
        "octave": 4,
        "chordMode": "mono",
        "bpm": 160
      },
      "mono": false,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "square",
        "unisonVoices": 2,
        "unisonDetune": 14,
        "subLevel": 0.34,
        "subOctave": 1,
        "subWaveform": "square",
        "pitchEnvAmt": 18,
        "noiseLevel": 0.12,
        "fmAmount": 0.1,
        "fmRatio": 1,
        "pitchEnvDecay": 0.014
      },
      "glide": {
        "time": 0.035
      },
      "ampEnv": {
        "attack": 0.002,
        "decay": 0.12,
        "sustain": 0,
        "release": 0.1
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 3800,
        "resonance": 7.8
      },
      "filterEnv": {
        "amount": 4600,
        "decay": 0.2
      },
      "lfo": {
        "shape": "square",
        "rate": 12,
        "filterDepth": 0,
        "pitchDepth": 8
      },
      "fx": {
        "crushBits": 5,
        "crushMix": 0.58,
        "driveAmount": 0.54,
        "driveType": "hard",
        "driveMix": 0.34,
        "airBoost": 4,
        "haasMs": 5,
        "glitchRate": 32,
        "glitchMix": 0.55,
        "delayTime": 0.18,
        "delayFeedback": 0.3,
        "reverbMix": 0.06,
        "delayMix": 0.18
      },
      "master": {
        "volume": 0.74
      }
    },
    riserFx: {
      "name": "Riser FX",
      "category": "Lead / FX",
      "description": "Riser rumoroso per build-up: tieni premuta una nota bassa.",
      "role": "Lead / FX",
      "recommended": {
        "octave": 3,
        "chordMode": "mono",
        "bpm": 150
      },
      "mono": true,
      "macros": {
        "bright": 0.5,
        "destroy": 0.5,
        "space": 0.5,
        "movement": 0.5
      },
      "osc": {
        "waveform": "sawtooth",
        "unisonVoices": 3,
        "unisonDetune": 45,
        "subLevel": 0,
        "subOctave": -1,
        "subWaveform": "square",
        "pitchEnvAmt": 24,
        "noiseLevel": 0.32,
        "fmAmount": 0.05,
        "fmRatio": 2,
        "pitchEnvDecay": 0.2
      },
      "glide": {
        "time": 0.075
      },
      "ampEnv": {
        "attack": 0.8,
        "decay": 1.2,
        "sustain": 0.85,
        "release": 0.4
      },
      "filter": {
        "type": "lowpass",
        "cutoff": 900,
        "resonance": 3.2
      },
      "filterEnv": {
        "amount": 7000,
        "decay": 1.4
      },
      "lfo": {
        "shape": "sine",
        "rate": 5.6,
        "filterDepth": 110,
        "pitchDepth": 8
      },
      "fx": {
        "crushBits": 12,
        "crushMix": 0.12,
        "driveAmount": 0.42,
        "driveType": "soft",
        "driveMix": 0.3,
        "airBoost": 7,
        "haasMs": 9,
        "glitchRate": 24,
        "glitchMix": 0,
        "delayTime": 0.26,
        "delayFeedback": 0.34,
        "reverbMix": 0.24,
        "delayMix": 0.2
      },
      "master": {
        "volume": 0.7
      }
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
