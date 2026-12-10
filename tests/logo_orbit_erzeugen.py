# Orbit-Marke nach Referenzbild (Spezifikation Kapitel 2): vier aufsteigende Tasten mit Kerbe, gekippter Orbit-Ring
import os, subprocess, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/kt-app'
TOP = [('#C25776', '#FFE9F8'), ('#76349E', '#FDF3FF'), ('#542CC7', '#FBF4FD'), ('#3239CA', '#FCFAFD')]
# Raster 216 x 116 (Hüllrechteck des Rings im Referenz-Splash), Tasten x 82..167
BX, BW, GAP, TOPS, BOT, NOTCH = 72, 17, 6, [59, 50, 41, 32], 100, 15

def key_path(x, top):
    # obere Taste schmaler (2 je Seite), unten volle Breite; Oberkante rechts 2 höher, Ecken rund
    l, r, n = x + 1.1, x + BW - 1.1, BOT - NOTCH
    return (f'M{l} {top + 4} Q{l} {top + 1} {l + 3} {top + 0.8} L{r - 3} {top - 1.2} Q{r} {top - 1.5} {r} {top + 2} '
            f'L{r} {n} L{x + BW} {n} L{x + BW} {BOT - 3} Q{x + BW} {BOT} {x + BW - 3} {BOT} L{x + 3} {BOT} Q{x} {BOT} {x} {BOT - 3} L{x} {n} L{l} {n} Z')

def mark(pid='om', ring=True, mono=False, anim=False):
    d = ['<defs>']
    if not mono:
        for i, (a, b) in enumerate(TOP):
            d.append(f'<linearGradient id="{pid}-k{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{a}"/><stop offset=".55" stop-color="{b}" stop-opacity=".96"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>')
        d.append(f'<linearGradient id="{pid}-r" gradientUnits="userSpaceOnUse" x1="20" y1="100" x2="200" y2="10"><stop offset="0" stop-color="#FEE383"/><stop offset=".18" stop-color="#FEBE3D"/><stop offset=".33" stop-color="#FEAB26"/><stop offset=".48" stop-color="#FE9982"/><stop offset=".66" stop-color="#F17DFA"/><stop offset=".84" stop-color="#75EBFD"/><stop offset="1" stop-color="#2CDFFD"/></linearGradient>')
        d.append(f'<filter id="{pid}-g" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    d.append(f'<clipPath id="{pid}-f"><path d="M0 70 L120 116 L0 116 Z M0 40 L95 116 L0 116 Z"/></clipPath></defs>')
    rc = 'currentColor' if mono else f'url(#{pid}-r)'
    flt = '' if mono else f' filter="url(#{pid}-g)"'
    ell = '<ellipse cx="108" cy="58" rx="104" ry="40" transform="rotate(-25 108 58)" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"{e}/>'
    cls = ' class="om-ring"' if anim else ''
    if ring: d.append(f'<g{cls} opacity=".95"{flt}>' + ell.format(c=rc, w=3.2, e=' pathLength="100"' if anim else '') + '</g>')
    for i, t in enumerate(TOPS):
        x = BX + i * (BW + GAP)
        fill = 'currentColor' if mono else f'url(#{pid}-k{i})'
        c2 = f' class="om-key om-k{i}"' if anim else ''
        d.append(f'<path{c2} d="{key_path(x, t)}" fill="{fill}"/>')
    if ring: d.append(f'<g class="om-front"{flt}>' + ell.format(c=rc, w=3.6, e=' pathLength="100" stroke-dasharray="30 70" stroke-dashoffset="-13"') + '</g>')
    return ''.join(d)

def svg(inner, vb='0 0 216 116', extra=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}>{inner}</svg>'

def icon(pid='oi', maskable=False):
    pad = 0 if maskable else 0
    bg = (f'<defs><radialGradient id="{pid}-bg" cx=".3" cy=".85" r="1.1"><stop offset="0" stop-color="#5A2A8A"/><stop offset=".45" stop-color="#1E0E48"/><stop offset="1" stop-color="#0B0720"/></radialGradient>'
          f'<radialGradient id="{pid}-o" cx=".2" cy="1" r=".7"><stop offset="0" stop-color="#FF8A2B" stop-opacity=".55"/><stop offset="1" stop-color="#FF8A2B" stop-opacity="0"/></radialGradient>'
          f'<radialGradient id="{pid}-b" cx=".9" cy=".2" r=".6"><stop offset="0" stop-color="#3A8BFF" stop-opacity=".4"/><stop offset="1" stop-color="#3A8BFF" stop-opacity="0"/></radialGradient></defs>')
    rx = 0 if maskable else 230
    body = (bg + f'<rect width="1024" height="1024" rx="{rx}" fill="url(#{pid}-bg)"/><rect width="1024" height="1024" rx="{rx}" fill="url(#{pid}-o)"/><rect width="1024" height="1024" rx="{rx}" fill="url(#{pid}-b)"/>')
    if not maskable: body += f'<rect x="6" y="6" width="1012" height="1012" rx="{rx - 6}" fill="none" stroke="#A97BFF" stroke-opacity=".55" stroke-width="8"/>'
    sc = 3.6 if maskable else 4.2
    tx, ty = 512 - 108 * sc - 0 * sc + 10, 512 - 58 * sc + 10
    body += f'<g transform="translate({tx:.1f} {ty:.1f}) scale({sc})">{mark(pid + "m")}</g>'
    return svg(body, '0 0 1024 1024')

if __name__ == '__main__':
    os.makedirs(OUT + '/logo', exist_ok=True)
    open(OUT + '/logo/orbit-mark.svg', 'w').write(svg(mark('om')))
    open(OUT + '/logo/orbit-mark-mono.svg', 'w').write(svg(mark('omm', mono=True), extra=' color="#FFFFFF"'))
    open(OUT + '/logo/orbit-mark-nav.svg', 'w').write(svg(mark('omn', ring=False), '76 26 100 80'))
    open(OUT + '/logo/app-icon.svg', 'w').write(icon('ai'))
    open(OUT + '/logo/app-icon-maskable.svg', 'w').write(icon('am', True))
    open(OUT + '/favicon.svg', 'w').write(icon('fv'))
    def png(src, dst, size): subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', OUT + '/' + dst, OUT + '/' + src], check=True)
    for s in (192, 512): png('logo/app-icon.svg', f'icon-{s}.png', s); png('logo/app-icon-maskable.svg', f'icon-maskable-{s}.png', s)
    png('logo/app-icon.svg', 'apple-touch-icon.png', 180); png('logo/app-icon.svg', 'favicon-32.png', 32)
    subprocess.run(['rsvg-convert', '-w', '512', '-h', '512', '-b', 'none', '-o', OUT + '/icon-mono-512.png', OUT + '/logo/orbit-mark-mono.svg'], check=True)
    print('ok')
