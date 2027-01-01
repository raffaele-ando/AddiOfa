#!/usr/bin/env python3
"""Ultimo passo di `npm run grafica:sync`: porta il kit blu a una sola tavolozza (docs/design/SISTEMA.md).
- niente ardesia, navy spento o viola: diventano i blu del kit; un solo rosso e un solo verde, gli stessi dell'app;
- nel tema scuro fogli e ombre sono grigi neutri, come le card;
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
        if (g < 28 or g > 335) and s > .4 and .35 < l < .8: return ('#F26A64' if l < .79 else '#FFA39B') if scuro else ('#D73337' if l < .66 else '#F28B82')   # un solo rosso
        if 140 < g < 180 and s > .3 and .2 < l < .75: return '#4CCE7B' if scuro else '#00A453'         # un solo verde
        if scuro and 200 < g < 245 and s < .47 and l < .56: v = f'{round(l * 255):02X}'; return f'#{v}{v}{v}'   # tema scuro: fogli e ombre grigi, mai blu notte
        if not scuro:
            if c in CHIARI: return CHIARI[c]
            if 195 < g < 245 and s < .45 and l < .5: return '#2F5FC4' if l > .25 else '#1E3A8A'          # ardesia e navy
            if s < .2 and .6 < l < .93: return '#BCCBE6'                                                 # grigi
        return x.group(0)
    t = re.sub(r'#[0-9A-Fa-f]{6}\b', m, t)
    n = os.path.basename(f).split('.')[0]
    if not scuro: t = re.sub('stroke="#(DBE5F9|E0EAFD)"', 'stroke="#BFD4FA"', t)   # filo dei fogli visibile anche sul fondo
    if n == 'mancato-superamento' and not scuro: t = t.replace('id="lembo" fill="#F8FAFE"', 'id="lembo" fill="#AFCCF9"')
    if n in ('studio-inglese', 'piano-studi-bloccato'): t = re.sub('#6E98E2|#719DEF|#6D97E1', '#4B8EFE', t, flags=re.I)   # il blu del kit
    if n == 'celebrazione': t = re.sub('#D73337|#F28B82|#F26A64', '#81B2FD', t, flags=re.I)   # una vittoria non ha rosso
    if scuro: t = re.sub(r'(id="distintivo-bordo"[^>]*fill=")#[0-9A-Fa-f]{6}', r'\1#121214', t)   # l'anello del bollino è un ritaglio nero, non un bordo grigio
    if scuro and (n.startswith('documento-') or n == 'accesso-bloccato'): t = re.sub(r'(<circle[^>]*fill=")#3A3A3A', r'\1#121214', t, flags=re.I)
    if n in ('ricerca-scintille', 'ricerca') and scuro: t = re.sub('#839ED7', '#4B8EFE', re.sub('#8098CA', '#316FF4', t, flags=re.I), flags=re.I)   # il blu del kit, non lavanda
    if n == 'attesa-caricamento':   # il corallo è il rischio: la clessidra è blu come «attesa»
        t = re.sub(r'#[0-9A-Fa-f]{6}\b', lambda x: ('#2B3C62' if hsl(x.group(0))[1] < .45 else '#4B8EFE' if hsl(x.group(0))[1] < .64 else '#81B2FD' if hsl(x.group(0))[1] < .8 else '#D1DEF9') if hsl(x.group(0))[2] > .15 and hsl(x.group(0))[0] * 360 < 45 else x.group(0), t)
    if n == 'quiz-test':            # la risposta scelta è blu: rossa sembrava sbagliata
        t = re.sub('#EC4764|#EF7D88', '#3B7EFC', t, flags=re.I); t = re.sub('(id="risposta-3-casella" fill=")#[0-9A-F]{6}', r'\1#7097E2', t)
    if n == 'quiz-test-lista':      # lettere leggibili e ordine A, spunta, C, D
        t = re.sub('(id="risposta-[abc]-casella"[^>]*fill=")#[0-9A-F]{6}', r'\1#CFE0FD', t); t = re.sub('(id="risposta-[abc]-lettera" fill=")#[0-9A-F]{6}', r'\1#2563EB', t)
        c = re.search('id="risposta-c-lettera"[^>]* d="([^"]+)"', t).group(1); LETTERA_D = 'M-33.6 4.54v-9.09h3.3q2.1 0 3.3 1.2t1.2 3.34-1.2 3.35-3.3 1.2Zm2.1-1.8h1.1q1.3 0 1.9-.7t.6-2.05-.6-2.04-1.9-.7h-1.1Z'
        if c != LETTERA_D:
            t = re.sub('(id="risposta-b-lettera"[^>]* d=")[^"]+', lambda x: x.group(1) + c, t); t = re.sub('(id="risposta-c-lettera"[^>]* d=")[^"]+', lambda x: x.group(1) + LETTERA_D, t)
    if n == 'messaggi-supporto' and not scuro: t = t.replace('id="fumetto-bianco-sagoma" fill="#F8FAFE" stroke="#E0EAFD"', 'id="fumetto-bianco-sagoma" fill="#DCE8FE" stroke="#AFCCF9"')
    if t != o: open(f, 'w', encoding='utf-8').write(t); print('armonizzata', os.path.relpath(f, D))

# margini: ogni riquadro a filo del disegno (2 px), così le illustrazioni si allineano al testo e pesano uguale alla stessa misura
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox']); g = b.new_page()
    for f in sorted(glob.glob(D + '*/*.svg')):
        if '/sfere/' in f or f.endswith('.scuro.svg'): continue
        t = open(f, encoding='utf-8').read(); g.set_content('<body style="margin:0">' + t[t.index('<svg'):])
        # ingombro vero, tratti compresi: disegna largo e cerca i pixel non trasparenti
        x, y, w, h = g.evaluate("""async () => { const s = document.querySelector('svg'), v = s.viewBox.baseVal, m = 12, k = 4;
          s.setAttribute('viewBox', `${v.x - m} ${v.y - m} ${v.width + 2 * m} ${v.height + 2 * m}`); const W = Math.round((v.width + 2 * m) * k), H = Math.round((v.height + 2 * m) * k); s.setAttribute('width', W); s.setAttribute('height', H);
          const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(s)); await i.decode();
          const c = new OffscreenCanvas(W, H), q = c.getContext('2d'); q.drawImage(i, 0, 0, W, H); const d = q.getImageData(0, 0, W, H).data; let a = W, b = H, e = 0, f = 0;
          for (let r = 0; r < H; r++) for (let o = 0; o < W; o++) if (d[(r * W + o) * 4 + 3] > 40) { a = Math.min(a, o); b = Math.min(b, r); e = Math.max(e, o); f = Math.max(f, r); }
          return [v.x - m + a / k, v.y - m + b / k, (e - a) / k, (f - b) / k]; }""")
        x, y, w, h = round(x - 2), round(y - 2), round(w + 4), round(h + 4)
        for q in (f, f[:-4] + '.scuro.svg'):
            if not os.path.exists(q): continue
            t = open(q, encoding='utf-8').read(); i = t.index('<svg'); j = t.index('>', i); s = t[i:j]
            ora = [float(v) for v in re.search(r'viewBox="([^"]*)"', s).group(1).split()]
            if max(abs(a - b) for a, b in zip(ora, (x, y, w, h))) <= 1.5: continue   # già a filo: niente deriva a ogni passata
            s = re.sub(r' width="[^"]*"', f' width="{w}"', s, count=1); s = re.sub(r' height="[^"]*"', f' height="{h}"', s, count=1); s = re.sub(r'viewBox="[^"]*"', f'viewBox="{x} {y} {w} {h}"', s)
            if s != t[i:j]: open(q, 'w', encoding='utf-8').write(t[:i] + s + t[j:])
    b.close()
