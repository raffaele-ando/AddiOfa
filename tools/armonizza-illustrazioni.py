#!/usr/bin/env python3
"""Ultimo passo di `npm run grafica:sync`: porta il kit blu a una sola tavolozza (docs/design/SISTEMA.md).
- niente ardesia, navy spento o viola: diventano i blu del kit; una sola tinta di rosso-corallo per il rischio, cremisi per l'errore;
- i fogli bianchi hanno un filo azzurro visibile anche su fondo chiaro e sulla tinta.
Idempotente. Tocca solo la copia dell'app."""
import glob, os, re
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'app/src/brand/essenziali/disegni/kit-blu/')
def hsl(h):
    import colorsys
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)); return colorsys.rgb_to_hls(r, g, b)
CHIARI = {'#D8E5FF': '#BFD4FA', '#D9E5FE': '#BFD4FA'}   # filo dei fogli
for f in sorted(glob.glob(D + '*/*.svg')):
    if '/sfere/' in f: continue
    t = o = open(f, encoding='utf-8').read(); scuro = '.scuro' in f
    def m(x):
        c = x.group(0).upper(); h, l, s = hsl(c); g = h * 360
        if 245 < g < 300 and s > .25: return '#4B8EFE' if l < .8 else '#DCE8FE'                       # viola
        if not scuro:
            if c in CHIARI: return CHIARI[c]
            if 195 < g < 245 and s < .45 and l < .5: return '#2F5FC4' if l > .25 else '#1E3A8A'          # ardesia e navy
            if s < .2 and .6 < l < .93: return '#BCCBE6'                                                 # grigi
        return x.group(0)
    t = re.sub(r'#[0-9A-Fa-f]{6}\b', m, t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('armonizzata', os.path.relpath(f, D))
