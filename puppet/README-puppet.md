# Pico Puppet — Reusable Character Asset (Episodes 5 & 6)

Pico as a reusable puppet: one model sheet + separated transparent PNG parts.
Built **exactly from the episode 5 Remotion rig**
(`episode-05/remotion/src/rig.tsx`) — no AI images, no redesign. Pico in
episodes 5 & 6: round white face, big black eyes, black hoodie, blue jeans,
white sneakers.

## Contents

| File | Size | Contents |
|---|---|---|
| `pico-model-sheet.png` | 2400×2100 | Reference: front / side / back views + 8 expressions + COLOR strip |
| `build_puppet.py` | — | Source code that draws Pico (port of rig.tsx) + renders PNGs |
| `build_sheet.py` | — | Source code that assembles the model sheet |
| `svg/` | — | Source SVG file for each asset (28 files) |
| `parts/pico-kepala.png` | 880×820 | Whole head (hood + face + normal eyes + neutral mouth + blush) |
| `parts/pico-mata-normal.png` | 464×352 | Pair of normal eyes (no brows) |
| `parts/pico-mata-senang.png` | 464×352 | Happy eyes (slightly squinted + thin brows) |
| `parts/pico-mata-kaget.png` | 464×352 | Surprised eyes (big + V brows) |
| `parts/pico-mata-marah.png` | 464×352 | Angry eyes (V brows, inner ends down) |
| `parts/pico-mata-sedih.png` | 464×352 | Sad eyes (Λ brows, inner ends up) |
| `parts/pico-mata-tutup.png` | 464×352 | Closed eyes (curved lines, for blinks / sleeping) |
| `parts/pico-mulut-senyum.png` | 208×168 | Wide smile mouth |
| `parts/pico-mulut-terbuka.png` | 208×168 | Open "O" mouth (surprised / shocked) |
| `parts/pico-mulut-datar.png` | 208×168 | Flat mouth |
| `parts/pico-mulut-kecil.png` | 208×168 | Small smile mouth |
| `parts/pico-mulut-sedih.png` | 208×168 | Pouting mouth |
| `parts/pico-badan.png` | 440×480 | Body: black hoodie + pocket + drawstrings + jeans waistband |
| `parts/pico-tangan-kiri.png` | 264×432 | Left arm + hand (straight down pose) |
| `parts/pico-tangan-kanan.png` | 264×432 | Right arm + hand (straight down pose) |
| `parts/pico-kaki-kiri.png` | 320×500 | Left leg: jeans + white sneaker |
| `parts/pico-kaki-kanan.png` | 320×500 | Right leg: jeans + white sneaker |

All PNGs in `parts/` are transparent (RGBA, real alpha) — ready to layer over
any background.

## Expressions (rig parameters in `build_puppet.py`)

| Expression | eye | brow | mouth | blush | sweat | Notes |
|---|---|---|---|---|---|---|
| netral (neutral) | 1 | 0 | 0 | 0.4 | 0 | Rig's default slight smile |
| senang (happy) | 0.8 | 0.2 | 0.95 | 0.9 | 0 | Eyes slightly squinted, strong blush |
| kaget (surprised) | 1.35 | 0.6 | 1.2 | 0.2 | 0.5 | "O" mouth, sweat drop |
| nangis (crying) | 0.75 | 0.7 | -0.7 | 0.3 | 0 | + tears under the eyes |
| marah (angry) | 0.85 | 0.9 | -0.6 | 0 | 0 | V brows, pout |
| mikir (thinking) | 1 | 0.35 | 0.1 | 0.3 | 0 | Pupils up (pupY -0.6) |
| syok (shocked) | 1.5 | 1.0 | 1.6 | 0.1 | 1 | Stronger surprise: bigger eyes & mouth, full sweat |
| sedih (sad) | 0.8 | -0.7 | -0.8 | 0.2 | 0 | Λ brows, pout |

**Brow rule in the rig (important — they were once swapped):** positive
`brow` = V-shaped brows, inner ends down = angry / firm. Negative `brow` =
Λ-shaped brows, inner ends up = sad / worried. Verified against usage in
episode 5 `scenesA/B/C.tsx` (e.g. the surprised hook: eye 1.5, mouth 1.2,
brow -0.6).

## Anchor points (in PNG pixels)

- **Head** (`pico-kepala.png` 880×820): face center (440, 476); eye line at
  y=447; neck (bottom of hood) at (440, 760).
- **Body** (`pico-badan.png` 440×480): neck center (220, 44); left shoulder
  (60, 60), right shoulder (380, 60); left waist (148, 400), right waist
  (292, 400).
- **Eyes** (`pico-mata-*.png` 464×352): left eye center (130, 207), right eye
  center (334, 207). Place on the head with offset (+208, +240) from the
  head's top-left — or align the eye centers with the head's eye centers
  (338, 447) and (542, 447).
- **Mouth** (`pico-mulut-*.png` 208×168): mouth center (104, 70). Place on
  the head with offset (+336, +504) from the head's top-left — the head's
  mouth center is at (440, 574).
- **Left arm** (264×432): shoulder (152, 52); hand (92, 358).
  **Right arm**: shoulder (112, 52); hand (172, 358).
- **Left leg** (320×500): waist (88, 40); ankle (102, 400).
  **Right leg**: waist (232, 40); ankle (218, 400).

## How to use

**CapCut (manual):** Import all PNGs into one project, layer them (body at
the bottom, then legs, arms, head, eyes, mouth on top), place them at the
anchor points above, lock each layer's position, then animate with keyframes
(move / rotate / scale per layer) and swap the eye / mouth files per scene
for expressions. Good for Shorts and quick videos.

**Alight Motion (manual):** Same as CapCut, but use groups (parenting): make
the head the parent of eyes + mouth so they move together, and the body the
parent of arms + legs. Use the graph editor for smooth keyframes (ease
in/out).

**Cartoon Animator (Reallusion):** Import `pico-kepala.png` +
`pico-badan.png` + arms / legs as separate sprites, set pivots at the anchor
points (neck, shoulders, waist, ankles), then build the 2D bone rig inside
Cartoon Animator. Use the eye / mouth variants as sprite swaps for
expressions and lip-sync.

**Adobe Character Animator:** Build a puppet from `parts/` with a folder
structure (Head > Eyes / Mouth, Body > Arms / Legs), tag layers by name
(`pico-mata-*` as eye views, `pico-mulut-*` as visemes), then record face
movement + voice via webcam / microphone for real-time animation.

## How to re-render from code

```bash
cd puppet
python3 build_puppet.py   # writes SVGs to svg/ + renders PNGs to parts/
python3 build_sheet.py    # reassembles pico-model-sheet.png
```

Rendering uses headless Chromium with a transparent background. Change the
expression parameters in the `EXPR` dict in `build_puppet.py` and re-run —
all assets update consistently.

## Color palette (exactly as in the rig)

| Color | Hex | Used for |
|---|---|---|
| Hoodie | `#17171c` | Hood + hoodie + sleeves |
| Hood shadow | `#1c1c22` | Inside of the hood |
| Pocket | `#222228` | Hoodie pocket |
| Brows & mouth | `#2a2a30` | Brows, mouth lines |
| Hoodie drawstrings | `#3a3a44` | Hoodie drawstrings |
| Face & hands | `#f4f6fb` | Face, hands |
| Pure black | `#000000` | Shadows / seams |
| Eyes | `#0d0d12` | Eyeballs |
| Jeans | `#3d5f93` | Pants |
| Sneakers | `#ffffff` | Shoes |
| Soles | `#c7ccd6` | Shoe soles |
| Hand outline | `#b9c0d0` | Hand outlines |
| Shoe outline | `#9aa3b5` | Shoe outlines |
| Blush | `#ff9fb0` | Blushing cheeks |
| Tears | `#7fd0ff` | Tears & sweat |

## Method notes (honest)

- Front: 1:1 port of `rig.tsx` (shapes + colors + expression parameters).
  Matched against episode 6 frames.
- Side: **redrawn as a profile view** — the Remotion rig only has a front
  view. Rounded hood with the face opening on the front side (face inside
  the opening, framed by the hood rim); profile torso (rounded back, chest
  slightly forward, pocket + drawstrings still visible); both legs
  OVERLAPPING with no hip gap (far leg in darker jeans `#35557f`, a shading
  variant of Jeans — not in the COLOR strip); both shoes facing forward,
  the far one slightly behind; one visible arm. (Revised 1 Dec 2026: the
  first version had separated legs with a gap at the hip, which looked
  broken — now fixed.)
- Back: **derivative** — plain hood + center seam. The vertical line on the
  back is the hoodie seam, not a defect.
- Tears (crying) and closed eyes: **additions** — the rig has no such shapes
  (blinking in the rig only shrinks the eyes to dots). The tear shape is the
  same as the rig's sweat drop.
- No AI images in this folder. Every pixel comes from the SVG code in
  `build_puppet.py`.
