# Pico — Remotion character rig

Pico is an Indonesian comedy animation series. The main character is Pico:
round white face, big black eyes, black hoodie, jeans, sneakers.

Published episodes built from the code in this repo:

- **Episode 5 — "Pico Cek Struk Belanja, Kaget Lihat Pajak 11%"**
  https://youtu.be/lKREhhNbr1g
- **Episode 6 — "Pico Beli Asuransi 1,8 Juta, Pas Klaim DITOLAK SEMUA!"**
  https://youtu.be/7y6MD3xy22c

## Contents

- `episode-05/` — Remotion project for episode 5. Characters: Pico, Mbak Kasir,
  Pak Tetangga, Satpam. Character code: `src/rig.tsx` (+ `src/lib.ts`,
  `src/common.tsx`, `src/props.tsx`).
- `episode-06/` — Remotion project for episode 6. Characters: Pico, Mas Agen,
  Mbak CS Klaim (plus the episode 5 characters, same rig file).
  Character code: `src/rig.tsx` (+ `src/lib.ts`, `src/common.tsx`,
  `src/props.tsx`, `src/props6.tsx`).

Each episode folder is a self-contained Remotion 4 project (1280x720, 30fps,
composition id `Episode`).

## How to render

```sh
cd episode-05   # or episode-06
npm install
npx remotion render src/index.ts Episode out.mp4
```

Type-check only:

```sh
npm run tsc
```

## Pinned voice config — DO NOT CHANGE

Narration voice for episodes 5 and 6: Gemini TTS voice **Autonoe**,
model `gemini-2.5-flash-preview-tts`. Do NOT use
`gemini-2.5-pro-preview-tts` (limit 0). Do NOT use ElevenLabs (tokens
exhausted). Narration script:
`~/workspace/video-pipeline/episode-03/work/gemini_tts.py`.

## Notes

- Episode scripts (naskah) are intentionally NOT in this repo — this repo
  holds character/animation code only.
- The Pico puppet asset files (model sheet + separated PNG parts) live
  separately — they are built in the animation chat and are not in this
  repo yet.
- This repo is private. The owner can flip it public later if wanted.
