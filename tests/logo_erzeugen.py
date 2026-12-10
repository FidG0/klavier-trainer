# Resonance Mark: erzeugt alle Logo-Dateien aus einer Geometrie
import os, subprocess
OUT = '/home/claude/kt-app'
BG, SURF, PRI, PRIL, TXT, LEFT, RIGHT = '#08070E', '#141121', '#A478FF', '#CEB8FF', '#F5F0E8', '#FFAC52', '#43BAFF'
X0, KW, NK = 16.0, 64.0 / 7, 7
def geo():
    keys = [(X0 + i * KW + 0.7, 56, KW - 1.4, 30) for i in range(NK)]
    blacks = [(X0 + b * KW - 2.8, 56, 5.6, 18) for b in (1, 2, 4, 5, 6)]
    line = (12, 51, 72, 3)
    cL, cR = X0 + 1.5 * KW, X0 + 5.5 * KW
    notes = [(cL - 4, 22, 8, 27.5, 'L'), (cR - 4, 13, 8, 36.5, 'R')]
    return keys, blacks, line, notes, (cL, cR)
def mark(mode='color', pid='rm'):
    keys, blacks, line, notes, (cL, cR) = geo()
    d = []
    if mode == 'color':
        d.append(f'<defs><linearGradient id="{pid}-ln" x1="0" x2="1"><stop offset="0" stop-color="{LEFT}"/><stop offset=".5" stop-color="{PRI}"/><stop offset="1" stop-color="{RIGHT}"/></linearGradient>'
                 f'<linearGradient id="{pid}-nl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{LEFT}" stop-opacity=".35"/><stop offset=".7" stop-color="{LEFT}"/><stop offset="1" stop-color="#FFD9A8"/></linearGradient>'
                 f'<linearGradient id="{pid}-nr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{RIGHT}" stop-opacity=".35"/><stop offset=".7" stop-color="{RIGHT}"/><stop offset="1" stop-color="#BFE7FF"/></linearGradient>'
                 f'<linearGradient id="{pid}-k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9D4CC"/></linearGradient>'
                 f'<mask id="{pid}-m"><rect width="96" height="96" fill="#fff"/>' + ''.join(f'<rect x="{x-1:.2f}" y="{y-1}" width="{w+2:.2f}" height="{h+1}" rx="1.8" fill="#000"/>' for x, y, w, h in blacks) + '</mask></defs>')
        kf, lf, nl, nr, tl, tr, bf = f'url(#{pid}-k)', f'url(#{pid}-ln)', f'url(#{pid}-nl)', f'url(#{pid}-nr)', LEFT, RIGHT, '#1D172C'
    else:
        d.append(f'<defs><mask id="{pid}-m"><rect width="96" height="96" fill="#fff"/>' + ''.join(f'<rect x="{x-1:.2f}" y="{y-1}" width="{w+2:.2f}" height="{h+1}" rx="1.8" fill="#000"/>' for x, y, w, h in blacks) + '</mask></defs>')
        kf = lf = nl = nr = tl = tr = bf = 'currentColor'
    d.append(f'<g class="rm-lanes" opacity=".38"><rect x="{cL-0.6:.2f}" y="4" width="1.2" height="16" rx=".6" fill="{tl}"/><rect x="{cR-0.6:.2f}" y="3" width="1.2" height="8" rx=".6" fill="{tr}"/></g>')
    d.append(f'<g class="rm-keys" mask="url(#{pid}-m)">' + ''.join(f'<rect x="{x:.2f}" y="{y}" width="{w:.2f}" height="{h}" rx="2.2" fill="{kf}"/>' for x, y, w, h in keys) + '</g>')
    if mode == 'color': d.append('<g class="rm-black">' + ''.join(f'<rect x="{x:.2f}" y="{y}" width="{w:.2f}" height="{h}" rx="1.4" fill="{bf}"/>' for x, y, w, h in blacks) + '</g>')
    x, y, w, h = line
    d.append(f'<rect class="rm-line" x="{x}" y="{y}" width="{w}" height="{h}" rx="1.5" fill="{lf}"/>')
    for x, y, w, h, s in notes:
        d.append(f'<rect class="rm-note{s}" x="{x:.2f}" y="{y}" width="{w}" height="{h}" rx="4" fill="{nl if s == "L" else nr}"/>')
    return ''.join(d)
def nav_mark(pid='rn'):
    # klein: nur drei breite Tasten, Linie und zwei Noten, ab 16 px lesbar
    d = [f'<defs><linearGradient id="{pid}-ln" x1="0" x2="1"><stop offset="0" stop-color="{LEFT}"/><stop offset=".5" stop-color="{PRI}"/><stop offset="1" stop-color="{RIGHT}"/></linearGradient></defs>']
    d += [f'<rect x="{14 + i*23:.1f}" y="58" width="20" height="28" rx="4" fill="{TXT}"/>' for i in range(3)]
    d += [f'<rect x="{30 + i*23:.1f}" y="58" width="11" height="16" rx="2.5" fill="{BG}"/>' for i in range(2)]
    d.append(f'<rect x="10" y="50" width="76" height="5" rx="2.5" fill="url(#{pid}-ln)"/>')
    d.append(f'<rect x="21" y="20" width="12" height="26" rx="6" fill="{LEFT}"/><rect x="63" y="10" width="12" height="36" rx="6" fill="{RIGHT}"/>')
    return ''.join(d)
def svg(body, vb='0 0 96 96', extra=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{body}</svg>'
def icon(scale=0.86, pid='ri', mask=False):
    # App-Symbol: Obsidian, dezente violette Aura, Zeichen in der Mitte (bei maskable im sicheren Kreis)
    bgdef = (f'<defs><radialGradient id="{pid}-a" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#2A1E4A"/><stop offset=".55" stop-color="{SURF}"/><stop offset="1" stop-color="{BG}"/></radialGradient></defs>')
    rx = 0 if mask else 22
    s = scale; off = 48 * (1 - s)
    return svg(bgdef + f'<rect width="96" height="96" rx="{rx}" fill="url(#{pid}-a)"/>' + f'<g transform="translate({off:.2f} {off + 2:.2f}) scale({s})">' + mark('color', pid + 'm') + '</g>')
files = {
    'logo/resonance-mark.svg': svg(mark()),
    'logo/resonance-mark-mono.svg': svg(mark('mono', 'rmo'), extra=' fill="currentColor" color="#F5F0E8"'),
    'logo/resonance-mark-nav.svg': svg(nav_mark()),
    'logo/app-icon.svg': icon(),
    'logo/app-icon-maskable.svg': icon(0.66, 'rk', True),
    'favicon.svg': svg(nav_mark('fv')),
}
wm = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 96"><g>{mark("color", "rw")}</g>'
      f'<defs><linearGradient id="wmg" x1="0" x2="1"><stop offset="0" stop-color="{TXT}"/><stop offset="1" stop-color="{PRIL}"/></linearGradient></defs>'
      f'<text x="108" y="64" font-family="Cormorant Garamond, Cormorant, Georgia, serif" font-weight="600" font-size="46" letter-spacing="-.5" fill="url(#wmg)">Klavier Trainer</text></svg>')
files['logo/resonance-wordmark.svg'] = wm
for p, s in files.items():
    fp = os.path.join(OUT, p); os.makedirs(os.path.dirname(fp), exist_ok=True); open(fp, 'w').write(s)
def png(src, dst, size, color=None):
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', dst, src], check=True)
png(f'{OUT}/logo/app-icon.svg', f'{OUT}/icon-192.png', 192)
png(f'{OUT}/logo/app-icon.svg', f'{OUT}/icon-512.png', 512)
png(f'{OUT}/logo/app-icon-maskable.svg', f'{OUT}/icon-maskable-192.png', 192)
png(f'{OUT}/logo/app-icon-maskable.svg', f'{OUT}/icon-maskable-512.png', 512)
png(f'{OUT}/logo/app-icon-maskable.svg', f'{OUT}/apple-touch-icon.png', 180)
png(f'{OUT}/favicon.svg', f'{OUT}/favicon-32.png', 32)
# Android-Themensymbol: einfarbig weiß auf transparent, im sicheren Bereich
mono = open(f'{OUT}/logo/resonance-mark-mono.svg').read().replace('color="#F5F0E8"', 'color="#FFFFFF"')
open('/tmp/kt-brand/mono-w.svg', 'w').write(svg(f'<g transform="translate(20.16 22.16) scale(.58)">' + mono.split('>', 1)[1].rsplit('</svg>', 1)[0] + '</g>', extra=' color="#FFFFFF"'))
png('/tmp/kt-brand/mono-w.svg', f'{OUT}/icon-mono-512.png', 512)
print('ok')
# Wortmarke: Schrift (Cormorant Garamond 600, Open Font License) direkt eingebettet, damit sie überall gleich aussieht
import base64
b64 = base64.b64encode(open(f'{OUT}/f-corm-600.woff2', 'rb').read()).decode()
style = f"<style>@font-face{{font-family:'KTCorm';src:url(data:font/woff2;base64,{b64}) format('woff2');font-weight:600}}</style>"
wm = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 96">{style}<g>{mark("color", "rw")}</g>'
      f'<defs><linearGradient id="wmg" x1="110" x2="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{TXT}"/><stop offset="1" stop-color="{PRIL}"/></linearGradient></defs>'
      f'<text x="110" y="64" font-family="KTCorm, Georgia, serif" font-weight="600" font-size="50" fill="url(#wmg)">Klavier Trainer</text></svg>')
open(f'{OUT}/logo/resonance-wordmark.svg', 'w').write(wm)
print('wordmark ok')
