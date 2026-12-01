#!/usr/bin/env python3
"""Build Pico puppet assets from the episode 5 Remotion rig (rig.tsx).

Porting PERSIS bentuk/warna SVG dari rig.tsx — bukan gambar AI, bukan desain
ulang. Pico episode 5 & 6: wajah putih bulat, mata hitam besar, hoodie hitam,
jeans biru, sneakers putih.

Render: SVG -> PNG transparan via Chromium headless
  /home/hatch/chromium-linux-test/chrome-linux/chrome
  (--default-background-color=00000000 agar alpha asli).

Output: ~/workspace/video-pipeline/puppet/
  svg/    - file SVG sumber tiap aset
  parts/  - PNG transparan tiap bagian
  pico-model-sheet.png, README-puppet.md
"""
import math
import os
import subprocess
from pathlib import Path

OUT = Path('/home/hatch/workspace/video-pipeline/puppet')
SVG = OUT / 'svg'
PARTS = OUT / 'parts'
CHROME = '/home/hatch/chromium-linux-test/chrome-linux/chrome'
FONT_BLACK = '/usr/share/fonts/truetype/noto/NotoSans-Black.ttf'
FONT_BOLD = '/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf'

# ---- Palette: PAL.pico di rig.tsx ----
SKIN = '#f4f6fb'       # wajah / tangan
HOODIE = '#17171c'     # hood + hoodie + lengan
PANTS = '#3d5f93'      # jeans
PANTS_DARK = '#35557f'  # jeans kaki jauh (profil) — varian gelap PANTS
SHOE = '#ffffff'
SHOE_LINE = '#9aa3b5'
SOLE = '#c7ccd6'
HAND_LINE = '#b9c0d0'
HOOD_LINE = '#050507'
HOODIE_LINE = '#0b0b0f'
POCKET = '#222228'
STRING = '#3a3a44'
EYE = '#0d0d12'
BROW = '#2a2a30'
MOUTH_C = '#2a2a30'
BLUSH = '#ff9fb0'
SWEAT = '#7fd0ff'
INNER = '#1c1c22'

# ---- PICO_D di rig.tsx ----
THIGH, SHIN, FOOT, HIPW = 46, 44, 11, 18
TORSO_H, SHW, UPPER, FORE, HAND, LIMBW, LEGW = 95, 40, 40, 38, 12, 21, 25


def pt(x, y, a, L):
    return (x + math.sin(a) * L, y + math.cos(a) * L)


def f(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return s if s not in ('-0', '') else '0'


# ---- mouth() di rig.tsx (talk=0 untuk semua aset statis) ----
def mouth_svg(cx, cy, m, col=MOUTH_C):
    if m >= 0.98:  # mulut "O" kaget/syok
        k = min(1.6, m)
        return (f'<ellipse cx="{f(cx)}" cy="{f(cy + 3)}" rx="{f(7 * k)}" '
                f'ry="{f(9 * k)}" fill="{col}" />')
    if m < -0.3:  # cemberut
        return (f'<path d="M{f(cx - 11)},{f(cy + 6)} Q{f(cx)},{f(cy - 4 * -m)} '
                f'{f(cx + 11)},{f(cy + 6)}" stroke="{col}" stroke-width="3.5" '
                f'fill="none" stroke-linecap="round" />')
    smile = 3 + max(0, m) * 9
    return (f'<path d="M{f(cx - 11)},{f(cy)} Q{f(cx)},{f(cy + smile)} '
            f'{f(cx + 11)},{f(cy)}" stroke="{col}" stroke-width="3.5" '
            f'fill="none" stroke-linecap="round" />')


def eyes_svg(p, tx=0, closed=False):
    """Sepasang mata (rig: elips + highlight + alis). eyeOpen=1 (statis)."""
    eye, pupX, pupY, brow = p['eye'], p.get('pupX', 0), p.get('pupY', 0), p['brow']
    out = []
    if closed:
        for sd in (-1, 1):
            ex = tx + sd * 21 + pupX * 4
            eyy = -56 + pupY * 4
            out.append(
                f'<path d="M{f(ex - 11)},{f(eyy)} Q{f(ex)},{f(eyy + 6)} '
                f'{f(ex + 11)},{f(eyy)}" stroke="{EYE}" stroke-width="4.5" '
                f'fill="none" stroke-linecap="round" />')
        return ''.join(out)
    ey = max(0.08, eye)
    eyeRy = 15.5 * ey * (0.85 if brow < -0.3 else 1)
    for sd in (-1, 1):
        ex = tx + sd * 21 + pupX * 4
        eyy = -56 + pupY * 4
        out.append(
            f'<ellipse cx="{f(ex)}" cy="{f(eyy)}" '
            f'rx="{f(12.5 * min(1.35, eye))}" ry="{f(eyeRy)}" fill="{EYE}" />')
        if ey > 0.3:
            out.append(
                f'<circle cx="{f(ex - 4 + pupX * 2)}" cy="{f(eyy - eyeRy * 0.45)}" '
                f'r="{f(3.6 * min(1.3, eye))}" fill="#fff" />')
        if abs(brow) > 0.05:
            out.append(
                f'<line x1="{f(ex - 11)}" y1="{f(eyy - eyeRy - 9 + sd * brow * 6)}" '
                f'x2="{f(ex + 11)}" y2="{f(eyy - eyeRy - 9 - sd * brow * 6)}" '
                f'stroke="{BROW}" stroke-width="4" stroke-linecap="round" '
                f'opacity="{f(min(1, abs(brow) * 2))}" />')
    return ''.join(out)


def head_svg(p, tx=0):
    """head() Pico di rig.tsx, koordinat lokal kepala (sebelum scale 1.22)."""
    parts = []
    # hood
    parts.append(
        f'<path d="M-70,-50 C-82,-140 82,-140 70,-50 C66,-8 40,10 0,10 '
        f'C-40,10 -66,-8 -70,-50 Z" fill="{HOODIE}" stroke="{HOOD_LINE}" '
        f'stroke-width="2" />')
    # bayangan dalam hood + wajah
    parts.append(
        f'<ellipse cx="{f(tx * 0.7)}" cy="-52" rx="60" ry="54" fill="{INNER}" />')
    parts.append(
        f'<ellipse cx="{f(tx)}" cy="-50" rx="55" ry="49" fill="{SKIN}" />')
    parts.append(
        f'<ellipse cx="{f(tx - 8)}" cy="-62" rx="30" ry="18" fill="#ffffff" '
        f'opacity="0.65" />')
    # mata + alis
    parts.append(eyes_svg(p, tx))
    # blush
    parts.append(
        f'<ellipse cx="{f(tx - 32)}" cy="-36" rx="8" ry="4.5" fill="{BLUSH}" '
        f'opacity="{f(p["blush"])}" />')
    parts.append(
        f'<ellipse cx="{f(tx + 32)}" cy="-36" rx="8" ry="4.5" fill="{BLUSH}" '
        f'opacity="{f(p["blush"])}" />')
    # mulut
    parts.append(mouth_svg(tx, -30, p['mouth']))
    # keringat (rig: tetes di sisi kanan kepala)
    if p.get('sweat', 0) > 0.01:
        parts.append(
            f'<path d="M{f(tx + 46)},-80 q7,12 0,18 q-7,-6 0,-18 Z" '
            f'fill="{SWEAT}" opacity="{f(p["sweat"])}" />')
    # air mata (TAMBAHAN untuk nangis — rig tidak punya; bentuk tetes sama
    # seperti keringat rig, di bawah kedua mata)
    if p.get('tears'):
        for sd in (-1, 1):
            ex = tx + sd * 21
            parts.append(
                f'<path d="M{f(ex)},-34 q6,9 0,14 q-6,-5 0,-14 Z" '
                f'fill="{SWEAT}" opacity="0.95" />')
    return ''.join(parts)


def torso_svg():
    """torso() Pico di rig.tsx (hoodie + saku + tali + ban pinggang)."""
    return ''.join([
        f'<rect x="-36" y="-6" width="72" height="22" rx="10" fill="{PANTS}" />',
        f'<path d="M-38,10 C-46,-30 -50,-77 -36,-95 L36,-95 C50,-77 46,-30 '
        f'38,10 Z" fill="{HOODIE}" stroke="{HOODIE_LINE}" stroke-width="2" />',
        f'<path d="M-22,-22 Q0,-14 22,-22 L18,-2 Q0,4 -18,-2 Z" fill="{POCKET}" />',
        f'<line x1="-6" y1="-91" x2="-8" y2="-57" stroke="{STRING}" '
        f'stroke-width="3" stroke-linecap="round" />',
        f'<line x1="6" y1="-91" x2="8" y2="-57" stroke="{STRING}" '
        f'stroke-width="3" stroke-linecap="round" />',
    ])


def leg_svg(side):
    """leg() Pico, pose BASE (lLh=0.04 / lRh=-0.04, lutut lurus)."""
    ang = 0.04 if side == 'L' else -0.04
    hip = (-HIPW, 0) if side == 'L' else (HIPW, 0)
    knee = pt(hip[0], hip[1], ang, THIGH)
    ank = pt(knee[0], knee[1], ang, SHIN)
    rot = (ang * 0.35 * 180) / math.pi
    return ''.join([
        f'<path d="M{f(hip[0])},{f(hip[1])} L{f(knee[0])},{f(knee[1])} '
        f'L{f(ank[0])},{f(ank[1])}" stroke="{PANTS}" stroke-width="{LEGW}" '
        f'stroke-linecap="round" stroke-linejoin="round" fill="none" />',
        f'<g transform="translate({f(ank[0])},{f(ank[1])}) rotate({f(rot)})">',
        f'<ellipse cx="9" cy="{f(FOOT * 0.45)}" rx="21" ry="{f(FOOT * 0.9)}" '
        f'fill="{SHOE}" stroke="{SHOE_LINE}" stroke-width="2.5" />',
        f'<rect x="-11" y="{f(FOOT * 0.75)}" width="41" height="4" rx="2" '
        f'fill="{SOLE}" /></g>',
    ])


def arm_svg(side):
    """arm() Pico, pose BASE (aLs=-0.12/aLe=-0.15, aRs=0.12/aRe=0.15)."""
    if side == 'L':
        sh, aS, aE = (-SHW, -TORSO_H + 10), -0.12, -0.15
    else:
        sh, aS, aE = (SHW, -TORSO_H + 10), 0.12, 0.15
    el = pt(sh[0], sh[1], aS, UPPER)
    hd = pt(el[0], el[1], aS + aE, FORE)
    return ''.join([
        f'<path d="M{f(sh[0])},{f(sh[1])} L{f(el[0])},{f(el[1])} '
        f'L{f(hd[0])},{f(hd[1])}" stroke="{HOODIE}" stroke-width="{LIMBW}" '
        f'stroke-linecap="round" stroke-linejoin="round" fill="none" />',
        f'<circle cx="{f(hd[0])}" cy="{f(hd[1])}" r="{HAND}" fill="{SKIN}" '
        f'stroke="{HAND_LINE}" stroke-width="2" />',
    ])


# ---- Ekspresi: param rig (eye, brow, mouth, blush, sweat, pupX/Y, tears) ----
EXPR = {
    'netral': dict(eye=1, brow=0, mouth=0, blush=0.4, sweat=0),
    'senang': dict(eye=0.8, brow=0.2, mouth=0.95, blush=0.9, sweat=0),
    'kaget': dict(eye=1.35, brow=0.6, mouth=1.2, blush=0.2, sweat=0.5),
    'nangis': dict(eye=0.75, brow=0.7, mouth=-0.7, blush=0.3, sweat=0, tears=True),
    'marah': dict(eye=0.85, brow=0.9, mouth=-0.6, blush=0, sweat=0),
    'mikir': dict(eye=1, brow=0.35, mouth=0.1, blush=0.3, sweat=0, pupY=-0.6),
    'syok': dict(eye=1.5, brow=1.0, mouth=1.6, blush=0.1, sweat=1),
    'sedih': dict(eye=0.8, brow=-0.7, mouth=-0.8, blush=0.2, sweat=0),
}
EXPR_LABEL = {
    'senang': 'SENANG', 'kaget': 'KAGET', 'nangis': 'NANGIS', 'marah': 'MARAH',
    'mikir': 'MIKIR', 'syok': 'SYOK', 'netral': 'NETRAL', 'sedih': 'SEDIH',
}


# ---- Tampak samping & belakang ----
# Rig Remotion hanya punya tampak depan. Samping/belakang di bawah ini DITURUNKAN
# dari bentuk + palet yang sama (bukan dari rig) — didokumentasikan di README.
# Samping digambar ulang sebagai profil beneran: kaki tumpang tindih (tanpa
# celah pinggul), sepatu menghadap depan, wajah di dalam bukaan hood.
def head_side_svg():
    """Profil menghadap kanan: hood membulat, bukaan wajah di sisi depan.

    Wajah DI DALAM bukaan: elips wajah = bentuk bukaan itu sendiri, lalu
    lipatan hood (crescent gelap) menutupi sepertiga kiri wajah sehingga
    wajah terbaca tersembunyi di balik hood — bukan oval putih yang
    ditempel di pinggir hood.
    """
    return ''.join([
        # siluet hood profil (punggung kiri membulat, depan kanan ke dagu)
        f'<path d="M-58,-50 C-70,-136 30,-142 52,-58 C58,-28 52,-4 38,4 '
        f'C20,10 -20,10 -40,6 C-52,-2 -56,-22 -58,-50 Z" '
        f'fill="{HOODIE}" stroke="{HOOD_LINE}" stroke-width="2" />',
        # bayangan dalam bukaan (cincin gelap di sekeliling wajah)
        f'<ellipse cx="18" cy="-52" rx="33" ry="46" fill="{INNER}" />',
        # wajah = elips bukaan
        f'<ellipse cx="20" cy="-52" rx="30" ry="42" fill="{SKIN}" />',
        f'<ellipse cx="13" cy="-62" rx="20" ry="12" fill="#ffffff" '
        f'opacity="0.65" />',
        # tepi bukaan: rim hood (busur gelap selebar rata di tepi kiri bukaan,
        # ujung membulat — BUKAN crescent isi, supaya tidak jadi bilah)
        f'<path d="M20,-94 A30,42 0 0 0 20,-10" stroke="{HOODIE}" '
        f'stroke-width="9" fill="none" stroke-linecap="round" />',
        # 1 mata + alis pendek + blush + senyum kecil (di dalam bukaan)
        f'<ellipse cx="30" cy="-56" rx="10" ry="13.5" fill="{EYE}" />',
        f'<circle cx="26" cy="-61" r="3.2" fill="#fff" />',
        f'<line x1="21" y1="-76" x2="35" y2="-74" stroke="{BROW}" '
        f'stroke-width="4" stroke-linecap="round" />',
        f'<ellipse cx="39" cy="-38" rx="6.5" ry="4" fill="{BLUSH}" '
        f'opacity="0.4" />',
        f'<path d="M27,-28 Q34,-23 41,-28" stroke="{MOUTH_C}" '
        f'stroke-width="3.5" fill="none" stroke-linecap="round" />',
    ])


def head_back_svg():
    """Belakang kepala: hood polos tanpa wajah + jahitan tengah."""
    return ''.join([
        f'<path d="M-70,-50 C-82,-140 82,-140 70,-50 C66,-8 40,10 0,10 '
        f'C-40,10 -66,-8 -70,-50 Z" fill="{HOODIE}" stroke="{HOOD_LINE}" '
        f'stroke-width="2" />',
        f'<line x1="0" y1="-135" x2="0" y2="-55" stroke="#000000" '
        f'stroke-width="3" opacity="0.25" />',
        f'<path d="M-24,-118 Q0,-102 24,-118" stroke="#000000" stroke-width="3" '
        f'fill="none" opacity="0.25" />',
    ])


def torso_side_svg():
    """Hoodie profil menghadap kanan: punggung membulat, dada sedikit maju,
    saku + tali tetap kelihatan dari samping. BUKAN squash torso depan."""
    return ''.join([
        # siluet hoodie profil
        f'<path d="M-14,-95 C-26,-78 -28,-38 -24,12 L20,12 C24,-28 22,-68 '
        f'12,-95 Z" fill="{HOODIE}" stroke="{HOODIE_LINE}" stroke-width="2" />',
        # saku kanguru (sisi depan bawah)
        f'<path d="M0,-24 C10,-20 16,-16 16,-8 L14,4 C8,8 2,7 0,1 '
        f'C-2,-8 -2,-16 0,-24 Z" fill="{POCKET}" />',
        # tali hoodie (menggantung di dada)
        f'<line x1="7" y1="-92" x2="5" y2="-60" stroke="{STRING}" '
        f'stroke-width="3" stroke-linecap="round" />',
        f'<line x1="13" y1="-92" x2="15" y2="-60" stroke="{STRING}" '
        f'stroke-width="3" stroke-linecap="round" />',
    ])


def shoe_side_svg():
    """Sneakers profil menghadap kanan (ujung depan di +x)."""
    return ''.join([
        f'<path d="M-13,6 L-13,-1 Q-12,-7 -5,-7 L8,-7 Q22,-7 26,-1 '
        f'Q28,3 25,6 Z" fill="{SHOE}" stroke="{SHOE_LINE}" '
        f'stroke-width="2.5" />',
        f'<rect x="-13" y="6" width="40" height="4" rx="2" fill="{SOLE}" />',
    ])


def leg_side_svg():
    """Dua kaki profil menghadap kanan, TUMPANG TINDIH (tanpa celah pinggul).

    Kaki jauh (belakang): jeans lebih gelap, offset ke belakang.
    Kaki depan: jeans biasa. Blok pinggul menyatukan keduanya; hem hoodie
    menutupi sambungan atas. Kedua sepatu menghadap depan, yang jauh
    sedikit di belakang.
    """
    parts = []
    # blok pinggul (di balik torso, tampak di bawah hem sebagai jeans)
    parts.append(
        f'<rect x="-16" y="-2" width="34" height="20" rx="7" '
        f'fill="{PANTS}" />')
    # kaki jauh (belakang, lebih gelap) + sepatunya
    parts.append(
        f'<path d="M-2,6 L-4,80" stroke="{PANTS_DARK}" '
        f'stroke-width="24" stroke-linecap="round" fill="none" />')
    parts.append(
        f'<g transform="translate(-4,88)">{shoe_side_svg()}</g>')
    # kaki depan + sepatunya
    parts.append(
        f'<path d="M8,6 L8,82" stroke="{PANTS}" stroke-width="24" '
        f'stroke-linecap="round" fill="none" />')
    parts.append(
        f'<g transform="translate(8,90)">{shoe_side_svg()}</g>')
    return ''.join(parts)


def torso_back_svg():
    """Belakang badan: hoodie polos (tanpa saku/tali) + jahitan tengah."""
    return ''.join([
        f'<rect x="-36" y="-6" width="72" height="22" rx="10" fill="{PANTS}" />',
        f'<path d="M-38,10 C-46,-30 -50,-77 -36,-95 L36,-95 C50,-77 46,-30 '
        f'38,10 Z" fill="{HOODIE}" stroke="{HOODIE_LINE}" stroke-width="2" />',
        f'<line x1="0" y1="-90" x2="0" y2="0" stroke="#000000" '
        f'stroke-width="2" opacity="0.15" />',
    ])


def full_body_svg(view='front', expr='netral'):
    """Satu badan utuh Pico, koordinat torso-space rig (pinggang y=0)."""
    p = EXPR[expr]
    if view == 'front':
        head = f'<g transform="translate(0,-89) scale(1.22)">{head_svg(p)}</g>'
        torso = torso_svg()
        legs = leg_svg('L') + leg_svg('R')
        arms = arm_svg('L') + arm_svg('R')
        return ('<g>' + legs + arms + torso + head + '</g>',
                (-120, -270, 240, 385))
    if view == 'side':
        head = (f'<g transform="translate(0,-89) scale(1.22)">'
                f'{head_side_svg()}</g>')
        torso = torso_side_svg()
        legs = leg_side_svg()
        # lengan dekat (1 buah, di sisi depan badan); yang jauh disembunyikan
        sh, aS, aE = (24, -85), 0.12, 0.15
        el = pt(sh[0], sh[1], aS, UPPER)
        hd = pt(el[0], el[1], aS + aE, FORE)
        arm = ''.join([
            f'<path d="M{f(sh[0])},{f(sh[1])} L{f(el[0])},{f(el[1])} '
            f'L{f(hd[0])},{f(hd[1])}" stroke="{HOODIE}" '
            f'stroke-width="{LIMBW}" stroke-linecap="round" '
            f'stroke-linejoin="round" fill="none" />',
            f'<circle cx="{f(hd[0])}" cy="{f(hd[1])}" r="{HAND}" '
            f'fill="{SKIN}" stroke="{HAND_LINE}" stroke-width="2" />',
        ])
        return ('<g>' + legs + arm + torso + head + '</g>',
                (-120, -270, 240, 385))
    # back
    head = (f'<g transform="translate(0,-89) scale(1.22)">'
            f'{head_back_svg()}</g>')
    torso = torso_back_svg()
    legs = leg_svg('L') + leg_svg('R')
    arms = arm_svg('L') + arm_svg('R')
    return ('<g>' + legs + arms + torso + head + '</g>',
            (-120, -270, 240, 385))


# ---- Emit SVG ----
def svg_doc(inner, vb):
    x, y, w, h = vb
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" '
            f'width="{w}" height="{h}">{inner}</svg>')


def write_svg(name, inner, vb):
    p = SVG / f'{name}.svg'
    p.write_text(svg_doc(inner, vb), encoding='utf-8')
    return p


def build_svgs():
    out = {}
    # kepala tiap ekspresi (dengan scale 1.22 seperti rig)
    for name, p in EXPR.items():
        inner = f'<g transform="scale(1.22)">{head_svg(p)}</g>'
        out[f'head-{name}'] = write_svg(f'head-{name}', inner,
                                        (-110, -180, 220, 205))
    # mata saja (dengan scale 1.22 agar seukuran dengan kepala)
    eye_variants = {
        'normal': dict(EXPR['netral']),
        'senang': dict(EXPR['senang']),
        'kaget': dict(EXPR['kaget']),
        'marah': dict(EXPR['marah']),
        'sedih': dict(EXPR['sedih']),
    }
    for name, p in eye_variants.items():
        inner = f'<g transform="scale(1.22)">{eyes_svg(p)}</g>'
        out[f'eyes-{name}'] = write_svg(f'eyes-{name}', inner,
                                        (-58, -120, 116, 88))
    inner = f'<g transform="scale(1.22)">{eyes_svg(EXPR["netral"], closed=True)}</g>'
    out['eyes-tutup'] = write_svg('eyes-tutup', inner, (-58, -120, 116, 88))
    # mulut saja (dengan scale 1.22)
    mouths = {'senyum': 0.9, 'terbuka': 1.2, 'datar': 0, 'kecil': 0.4,
              'sedih': -0.7}
    for name, m in mouths.items():
        inner = (f'<g transform="scale(1.22)">'
                 f'{mouth_svg(0, -30, m)}</g>')
        out[f'mouth-{name}'] = write_svg(f'mouth-{name}', inner,
                                         (-26, -54, 52, 42))
    # kepala netral (aset utama)
    inner = f'<g transform="scale(1.22)">{head_svg(EXPR["netral"])}</g>'
    out['head'] = write_svg('head', inner, (-110, -180, 220, 205))
    # badan, tangan, kaki
    out['torso'] = write_svg('torso', torso_svg(), (-55, -100, 110, 120))
    out['arm-L'] = write_svg('arm-L', arm_svg('L'), (-78, -98, 66, 108))
    out['arm-R'] = write_svg('arm-R', arm_svg('R'), (12, -98, 66, 108))
    out['leg-L'] = write_svg('leg-L', leg_svg('L'), (-40, -10, 80, 125))
    out['leg-R'] = write_svg('leg-R', leg_svg('R'), (-40, -10, 80, 125))
    # badan utuh 3 tampak
    for view in ('front', 'side', 'back'):
        inner, vb = full_body_svg(view)
        out[f'body-{view}'] = write_svg(f'body-{view}', inner, vb)
    return out


# ---- Rasterize SVG -> PNG transparan via Chromium headless ----
def render_png(svg_path, png_path, scale=4):
    from PIL import Image
    import re
    txt = svg_path.read_text(encoding='utf-8')
    m = re.search(r'viewBox="([\d\-. ]+)"', txt)
    x, y, w, h = [float(v) for v in m.group(1).split()]
    W, H = int(w * scale), int(h * scale)
    html = (f'<!DOCTYPE html><html><head><style>'
            f'html,body{{margin:0;padding:0;background:transparent}}'
            f'svg{{display:block;width:{W}px;height:{H}px}}</style></head>'
            f'<body>{txt}</body></html>')
    html_path = svg_path.with_suffix('.html')
    html_path.write_text(html, encoding='utf-8')
    subprocess.run(
        [CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
         '--hide-scrollbars', f'--window-size={W},{H}',
         '--default-background-color=00000000',
         f'--screenshot={png_path}', f'file://{html_path}'],
        check=True, capture_output=True, timeout=120)
    im = Image.open(png_path)
    assert im.mode == 'RGBA', f'{png_path} bukan RGBA'
    return im


def main():
    SVG.mkdir(parents=True, exist_ok=True)
    PARTS.mkdir(parents=True, exist_ok=True)
    svgs = build_svgs()
    print(f'{len(svgs)} SVG ditulis')
    mapping = {
        'head': 'pico-kepala.png',
        'eyes-normal': 'pico-mata-normal.png',
        'eyes-senang': 'pico-mata-senang.png',
        'eyes-kaget': 'pico-mata-kaget.png',
        'eyes-marah': 'pico-mata-marah.png',
        'eyes-sedih': 'pico-mata-sedih.png',
        'eyes-tutup': 'pico-mata-tutup.png',
        'mouth-senyum': 'pico-mulut-senyum.png',
        'mouth-terbuka': 'pico-mulut-terbuka.png',
        'mouth-datar': 'pico-mulut-datar.png',
        'mouth-kecil': 'pico-mulut-kecil.png',
        'mouth-sedih': 'pico-mulut-sedih.png',
        'arm-L': 'pico-tangan-kiri.png',
        'arm-R': 'pico-tangan-kanan.png',
        'torso': 'pico-badan.png',
        'leg-L': 'pico-kaki-kiri.png',
        'leg-R': 'pico-kaki-kanan.png',
    }
    for key, fname in mapping.items():
        render_png(svgs[key], PARTS / fname, scale=4)
        print(' ', fname)
    # badan utuh (untuk model sheet) — render di resolusi lebih rendah
    bodies = {}
    for view in ('front', 'side', 'back'):
        bodies[view] = render_png(svgs[f'body-{view}'],
                                  OUT / f'body-{view}.png', scale=3)
        print(' ', f'body-{view}.png', bodies[view].size)
    heads = {}
    for name in EXPR:
        heads[name] = render_png(svgs[f'head-{name}'],
                                 OUT / f'head-{name}.png', scale=3)
    print('render selesai')
    return bodies, heads


if __name__ == '__main__':
    main()
