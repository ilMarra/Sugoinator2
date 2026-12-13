# Sugoinator 2

Sintetizzatore web digicore / hyperpop pensato per chi vuole ottenere rapidamente suoni efficaci in produzione, senza dover partire da zero con il sound design.

## Obiettivo

Apri il browser, scegli un preset, suona un'idea e portala nella tua DAW.

Sugoinator 2 nasce come evoluzione separata del progetto originale [Sugoinator](https://github.com/ilMarra/Sugoinator), che resta intatto.

## Stato attuale

La base è stata copiata dal progetto originale; preset, macro, BPM, scala ed export WAV sono implementati:

- interfaccia Easy / Advanced
- 24 preset digicore, hyperpop e kawaii ribilanciati per il mix, con ruolo, descrizione, ottava, chord mode e BPM consigliati
- macro relative Bright / Destroy / Space / Movement, centrate sul preset originale
- varianti rapide Original / Clean / Wide / Destroyed
- BPM con delay, arpeggiatore e glitch sincronizzati
- tonalità e scala bloccabile, con note fuori scala attenuate sulla tastiera
- registrazione loop da 2, 4 o 8 battute ed export WAV stereo
- preset browser a schede con filtri per ruolo
- pattern demo di 2 battute per ogni preset (pulsante DEMO o doppio click sulla scheda)
- ingresso MIDI con velocity e pedale sustain, nei browser compatibili
- salvataggio varianti personali nel browser, condivisione tramite link ed export/import JSON
- motore DSP Web Audio con polifonia a 10 voci e filtro per voce
- oscillatore noise, modulazione FM per bell/toy e riverbero a convoluzione
- high-pass automatico sui preset non-bass per lasciare spazio a 808 e Reese
- chord mode, auto-arp e pad FX momentanei
- nessun framework e nessuna dipendenza esterna

Per aprire la versione attuale è sufficiente servire `index.html` tramite un server statico locale.

## Direzione del progetto

Le priorità sono descritte in [ROADMAP.md](ROADMAP.md). In sintesi:

1. preset più puliti e pronti per il mix;
2. macro relative che non distruggano il carattere del preset;
3. BPM, sincronizzazione, scala bloccabile ed export WAV;
4. preset browser, pattern demo e supporto MIDI;
5. miglioramenti al motore audio.
