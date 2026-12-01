# Pico Puppet — Aset Karakter (Episode 5 & 6)

Pico sebagai puppet yang dipakai ulang: satu model sheet + bagian-bagian PNG
transparan. Dibuat **persis dari rig Remotion episode 5**
(`~/workspace/video-pipeline/episode-05/remotion/src/rig.tsx`) — bukan gambar
AI, bukan desain ulang. Pico episode 5 & 6: wajah putih bulat, mata hitam
besar, hoodie hitam, jeans biru, sneakers putih.

## Isi folder

| File | Ukuran | Isi |
|---|---|---|
| `pico-model-sheet.png` | 2400×2100 | Referensi: tampak depan/samping/belakang + 8 ekspresi + strip WARNA |
| `build_puppet.py` | — | Kode sumber yang menggambar Pico (portingan rig.tsx) + render PNG |
| `build_sheet.py` | — | Kode sumber penyusun model sheet |
| `svg/` | — | File SVG sumber tiap aset (28 file) |
| `parts/pico-kepala.png` | 880×820 | Kepala utuh (hood + wajah + mata normal + mulut netral + blush) |
| `parts/pico-mata-normal.png` | 464×352 | Sepasang mata normal (tanpa alis) |
| `parts/pico-mata-senang.png` | 464×352 | Mata senang (sedikit sipit + alis tipis) |
| `parts/pico-mata-kaget.png` | 464×352 | Mata kaget (besar + alis V) |
| `parts/pico-mata-marah.png` | 464×352 | Mata marah (alis V, ujung dalam ke bawah) |
| `parts/pico-mata-sedih.png` | 464×352 | Mata sedih (alis Λ, ujung dalam ke atas) |
| `parts/pico-mata-tutup.png` | 464×352 | Mata tertutup (garis lengkung, untuk kedip/tidur) |
| `parts/pico-mulut-senyum.png` | 208×168 | Mulut senyum lebar |
| `parts/pico-mulut-terbuka.png` | 208×168 | Mulut "O" terbuka (kaget/syok) |
| `parts/pico-mulut-datar.png` | 208×168 | Mulut datar |
| `parts/pico-mulut-kecil.png` | 208×168 | Mulut senyum kecil |
| `parts/pico-mulut-sedih.png` | 208×168 | Mulut cemberut |
| `parts/pico-badan.png` | 440×480 | Badan: hoodie hitam + saku + tali + ban pinggang jeans |
| `parts/pico-tangan-kiri.png` | 264×432 | Lengan + tangan kiri (pose lurus ke bawah) |
| `parts/pico-tangan-kanan.png` | 264×432 | Lengan + tangan kanan (pose lurus ke bawah) |
| `parts/pico-kaki-kiri.png` | 320×500 | Kaki kiri: jeans + sneakers putih |
| `parts/pico-kaki-kanan.png` | 320×500 | Kaki kanan: jeans + sneakers putih |

Semua PNG di `parts/` transparan (RGBA, alpha asli) — siap tempel di atas
background apa pun.

## Ekspresi (parameter rig di `build_puppet.py`)

| Ekspresi | eye | brow | mouth | blush | sweat | Catatan |
|---|---|---|---|---|---|---|
| netral | 1 | 0 | 0 | 0.4 | 0 | Senyum tipis bawaan rig |
| senang | 0.8 | 0.2 | 0.95 | 0.9 | 0 | Mata sedikit sipit, blush kuat |
| kaget | 1.35 | 0.6 | 1.2 | 0.2 | 0.5 | Mulut "O", tetes keringat |
| nangis | 0.75 | 0.7 | -0.7 | 0.3 | 0 | + air mata di bawah mata |
| marah | 0.85 | 0.9 | -0.6 | 0 | 0 | Alis V, cemberut |
| mikir | 1 | 0.35 | 0.1 | 0.3 | 0 | Pupil ke atas (pupY -0.6) |
| syok | 1.5 | 1.0 | 1.6 | 0.1 | 1 | Kaget yang lebih kuat: mata & mulut lebih besar, keringat penuh |
| sedih | 0.8 | -0.7 | -0.8 | 0.2 | 0 | Alis Λ, cemberut |

**Aturan alis di rig (penting — sempat ketukar):** `brow` positif = alis
bentuk V, ujung dalam ke bawah = marah/tegas. `brow` negatif = alis bentuk
Λ, ujung dalam ke atas = sedih/khawatir. Sudah diverifikasi terhadap
pemakaian di `scenesA/B/C.tsx` episode 5 (mis. hook kaget: eye 1.5,
mouth 1.2, brow -0.6).

## Titik tempel (anchor, dalam piksel PNG)

- **Kepala** (`pico-kepala.png` 880×820): tengah wajah (440, 476); garis
  mata di y=447; leher (bawah hood) di (440, 760).
- **Badan** (`pico-badan.png` 440×480): tengah leher (220, 44); bahu kiri
  (60, 60), bahu kanan (380, 60); pinggang kiri (148, 400), pinggang
  kanan (292, 400).
- **Mata** (`pico-mata-*.png` 464×352): pusat mata kiri (130, 207), kanan
  (334, 207). Tempel di kepala dengan offset (+208, +240) dari kiri-atas
  kepala — atau samakan pusat matanya dengan pusat mata kepala (338, 447)
  dan (542, 447).
- **Mulut** (`pico-mulut-*.png` 208×168): pusat mulut (104, 70). Tempel di
  kepala dengan offset (+336, +504) dari kiri-atas kepala — pusat mulut
  kepala ada di (440, 574).
- **Tangan kiri** (264×432): bahu (152, 52); tangan (92, 358).
  **Tangan kanan**: bahu (112, 52); tangan (172, 358).
- **Kaki kiri** (320×500): pinggang (88, 40); pergelangan (102, 400).
  **Kaki kanan**: pinggang (232, 40); pergelangan (218, 400).

## Cara pakai

**CapCut (manual):** Impor semua PNG ke satu proyek, susun berlapis
(badan paling bawah, lalu kaki, tangan, kepala, mata, mulut paling atas),
pasang di titik tempel di atas, kunci posisi tiap layer, lalu animasikan
dengan keyframe (geser/rotasi/scale per layer) dan ganti file mata/mulut
per adegan untuk ekspresi. Cocok untuk Shorts dan video cepat.

**Alight Motion (manual):** Sama seperti CapCut, tapi manfaatkan grup
(parenting): jadikan kepala sebagai parent dari mata + mulut supaya
ketiganya bergerak bersama, dan badan sebagai parent dari tangan + kaki.
Keyframe di graph editor untuk gerakan halus (ease in/out).

**Cartoon Animator (Reallusion):** Impor `pico-kepala.png` +
`pico-badan.png` + tangan/kaki sebagai sprite terpisah, pasang pivot di
titik tempel (leher, bahu, pinggang, pergelangan), lalu buat 2D bone
rig-nya di dalam Cartoon Animator. Mata/mulut varian dipakai sebagai
sprite swap untuk ekspresi dan lip-sync.

**Adobe Character Animator:** Buat puppet dari `parts/` dengan struktur
folder (Head > Eyes/Mouth, Body > Arms/Legs), tag layer sesuai nama
(`pico-mata-*` sebagai tampilan mata, `pico-mulut-*` sebagai viseme),
lalu rekam gerakan wajah + suara lewat webcam/mikrofon untuk animasi
real-time.

## Cara render ulang dari kode

```bash
cd ~/workspace/video-pipeline/puppet
python3 build_puppet.py   # tulis SVG ke svg/ + render PNG ke parts/
python3 build_sheet.py    # susun ulang pico-model-sheet.png
```

Render memakai Chromium headless
(`/home/hatch/chromium-linux-test/chrome-linux/chrome`) dengan background
transparan. Ubah parameter ekspresi di dict `EXPR` di `build_puppet.py`
lalu jalankan ulang — semua aset ikut berubah konsisten.

## Palet warna (sama persis dengan rig)

| Warna | Hex | Dipakai untuk |
|---|---|---|
| Hoodie | `#17171c` | Hood + hoodie + lengan |
| Bayangan hood | `#1c1c22` | Bagian dalam hood |
| Saku | `#222228` | Saku hoodie |
| Alis & mulut | `#2a2a30` | Alis, garis mulut |
| Tali hoodie | `#3a3a44` | Tali hoodie |
| Wajah & tangan | `#f4f6fb` | Wajah, tangan |
| Hitam pekat | `#000000` | Bayangan/seam |
| Mata | `#0d0d12` | Bola mata |
| Jeans | `#3d5f93` | Celana |
| Sneakers | `#ffffff` | Sepatu |
| Sol | `#c7ccd6` | Sol sepatu |
| Garis tangan | `#b9c0d0` | Outline tangan |
| Garis sepatu | `#9aa3b5` | Outline sepatu |
| Blush | `#ff9fb0` | Pipi merona |
| Air mata | `#7fd0ff` | Air mata & keringat |

## Catatan metode (jujur)

- Depan: portingan 1:1 dari `rig.tsx` (bentuk + warna + parameter
  ekspresi). Sudah dicocokkan dengan frame episode 6.
- Samping: **turunan yang digambar ulang sebagai profil** — rig Remotion
  hanya punya tampak depan. Hood membulat dengan bukaan wajah di sisi depan
  (wajah di dalam bukaan, dibingkai rim hood); torso profil (punggung
  membulat, dada sedikit maju, saku + tali tetap kelihatan); kedua kaki
  TUMPANG TINDIH tanpa celah pinggul (kaki jauh jeans lebih gelap `#35557f`,
  varian shading dari Jeans — tidak masuk strip WARNA); kedua sepatu
  menghadap depan, yang jauh sedikit di belakang; satu lengan tampak.
  (Revisi 1 Des 2026: versi pertama kakinya terpisah dengan celah di
  pinggul sehingga tampak cacat — sudah diperbaiki.)
- Belakang: **turunan** — hood polos + jahitan tengah. Garis vertikal di
  belakang itu jahitan hoodie, bukan cacat.
- Air mata (nangis) dan mata tertutup: **tambahan** — rig tidak punya
  bentuknya (blink di rig hanya mengecilkan mata jadi titik). Bentuk
  tetesnya sama dengan tetes keringat rig.
- Tidak ada gambar AI di folder ini. Semua piksel berasal dari kode SVG
  di `build_puppet.py`.
