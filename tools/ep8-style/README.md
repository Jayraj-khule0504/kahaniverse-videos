# EP8-style renderer (KahaniVerse · महाभारत के योद्धा)

House look since EP8: forest tree line + big sun, banded skies, diagonal light rays,
sparkles, flat characters, Poppins Hindi captions with gold keywords, title card,
question card and "अगला भाग" end card. Everything is drawn in code — no paid generation.

- `prep.py EP` — takes the existing narration MP3, speeds it 1.12×, caps pauses, aligns
  script phrases (`scripts.py`) to the speech, synthesizes a tanpura/pad/drum bed,
  mixes to −15 LUFS → `build/epNN/mix.m4a` + `data.json` (caption timings).
- `engine.js` — shared look, characters, props, captions, cards.
- `epNN.js` — one scene per script paragraph, synced to caption times.
- `node run2.js NN preview|video|cover` (needs Playwright + Chromium).
- `ep09_render.html` — the standalone EP9 rebuild.
