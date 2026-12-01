#!/usr/bin/env python3
"""Compose pico-model-sheet.png (2400x2100) from the rendered body/head PNGs.

Bagian: TAMPAK (depan/samping/belakang) + EKSPRESI (8 kepala) + WARNA
(palette strip — hex HARUS sama persis dengan build_puppet.py / rig.tsx).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path('/home/hatch/workspace/video-pipeline/puppet')
FONT_BLACK = '/usr/share/fonts/truetype/noto/NotoSans-Black.ttf'
FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'

W, H = 2400, 2100
BG = (244, 244, 247, 255)
INK = (23, 23, 28, 255)
GRAY = (90, 90, 100, 255)
ACCENT = (61, 95, 147, 255)  # jeans blue

# (nama, hex) — HARUS sama persis dengan build_puppet.py
PALETTE = [
    ('Hoodie', '#17171c'),
    ('Bayangan hood', '#1c1c22'),
    ('Saku', '#222228'),
    ('Alis & mulut', '#2a2a30'),
    ('Tali hoodie', '#3a3a44'),
    ('Wajah & tangan', '#f4f6fb'),
    ('Hitam pekat', '#000000'),
    ('Mata', '#0d0d12'),
    ('Jeans', '#3d5f93'),
    ('Sneakers', '#ffffff'),
    ('Sol', '#c7ccd6'),
    ('Garis tangan', '#b9c0d0'),
    ('Garis sepatu', '#9aa3b5'),
    ('Blush', '#ff9fb0'),
    ('Air mata', '#7fd0ff'),
]


def font(path, size):
    return ImageFont.truetype(path, size)


def label(draw, cx, y, text, fnt, color=INK):
    box = draw.textbbox((0, 0), text, font=fnt)
    tw = box[2] - box[0]
    draw.text((cx - tw / 2, y), text, font=fnt, fill=color)


def main():
    sheet = Image.new('RGBA', (W, H), BG)
    d = ImageDraw.Draw(sheet)
    f_title = font(FONT_BLACK, 72)
    f_sub = font(FONT_BOLD, 30)
    f_section = font(FONT_BLACK, 34)
    f_label = font(FONT_BLACK, 40)
    f_foot = font(FONT_BOLD, 26)
    f_swatch_name = font(FONT_BOLD, 21)
    f_swatch_hex = font(FONT_BLACK, 23)

    label(d, W // 2, 50, 'PICO \u2014 MODEL SHEET', f_title)
    label(d, W // 2, 140, 'Sesuai episode 5 & 6  \u2022  Rig Remotion  '
          '\u2022  Hoodie hitam  \u2022  Jeans biru  \u2022  Sneakers putih',
          f_sub, GRAY)
    d.line([(120, 205), (W - 120, 205)], fill=(200, 200, 210, 255), width=3)

    # ---- Row 1: tampak depan / samping / belakang ----
    label(d, W // 2, 225, 'TAMPAK', f_section, ACCENT)
    bodies = {v: Image.open(OUT / f'body-{v}.png')
              for v in ('front', 'side', 'back')}
    cols = [400, 1200, 2000]
    names = ['DEPAN', 'SAMPING', 'BELAKANG']
    body_h = 540
    for (view, name), cx in zip(zip(('front', 'side', 'back'), names), cols):
        img = bodies[view]
        w = int(body_h * img.width / img.height)
        img = img.resize((w, body_h), Image.LANCZOS)
        sheet.paste(img, (cx - w // 2, 275), img)
        label(d, cx, 830, name, f_label)

    # ---- Row 2-3: ekspresi (kepala) ----
    label(d, W // 2, 905, 'EKSPRESI', f_section, ACCENT)
    order = [('senang', 'SENANG'), ('kaget', 'KAGET'),
             ('nangis', 'NANGIS'), ('marah', 'MARAH'),
             ('mikir', 'MIKIR'), ('syok', 'SYOK'),
             ('netral', 'NETRAL'), ('sedih', 'SEDIH')]
    xs = [300, 900, 1500, 2100]
    head_w = 330
    for i, (name, lab) in enumerate(order):
        row, col = divmod(i, 4)
        top = 955 if row == 0 else 1330
        img = Image.open(OUT / f'head-{name}.png')
        h = int(head_w * img.height / img.width)
        img = img.resize((head_w, h), Image.LANCZOS)
        sheet.paste(img, (xs[col] - head_w // 2, top), img)
        label(d, xs[col], top + h + 8, lab, f_label)

    # ---- WARNA: palette strip ----
    label(d, W // 2, 1745, 'WARNA', f_section, ACCENT)
    n = len(PALETTE)
    margin = 60
    gap = 8
    cell = (W - 2 * margin - (n - 1) * gap) // n
    top = 1805
    sw_h = 92
    for i, (name, hx) in enumerate(PALETTE):
        x0 = margin + i * (cell + gap)
        cx = x0 + cell // 2
        r, g, b = int(hx[1:3], 16), int(hx[3:5], 16), int(hx[5:7], 16)
        d.rounded_rectangle([x0, top, x0 + cell, top + sw_h], radius=10,
                            fill=(r, g, b, 255),
                            outline=(150, 150, 165, 255), width=2)
        label(d, cx, top + sw_h + 10, name, f_swatch_name)
        label(d, cx, top + sw_h + 38, hx, f_swatch_hex)

    # ---- Footer ----
    label(d, W // 2, 2035,
          'Parts: pico-kepala.png  \u2022  pico-mata-*.png  \u2022  '
          'pico-mulut-*.png  \u2022  pico-badan.png  \u2022  '
          'pico-tangan-*.png  \u2022  pico-kaki-*.png  \u2014  lihat README-puppet.md',
          f_foot, GRAY)

    sheet.convert('RGB').save(OUT / 'pico-model-sheet.png')
    print('model sheet saved', sheet.size)


if __name__ == '__main__':
    main()
