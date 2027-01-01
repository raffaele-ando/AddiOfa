#!/usr/bin/env python3
"""Ogni pulsante visibile di ogni schermata: reagisce al mouse? l'anello del fuoco si vede? il cursore è la mano?
Uso: python3 tools/revisione-ux/stati.py <URL> [--larghezza 1280] [--temi light,dark]   Confronta i pixel, non i valori calcolati."""
import argparse, io, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import elementi as E, scatta as Z
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
V = ['/', '/?vista=profilo', '/?vista=agora', '/?vista=amici', '/?vista=classifica', '/?vista=badge', '/?vista=progressi', '/?vista=percorso', '/?vista=frasi', '/?vista=impostazioni', '/?vista=simulazioni',
     '/?vista=simulazione-dettaglio&id=sim-4', '/?vista=obiettivi', '/?vista=lezione-dettaglio&id=present-simple', '/?vista=segnala', '/?vista=faq', '/?vista=community', '/?vista=projectid', '/?vista=atlas-analisi', '/?vista=condividi', '/?vista=profilo-modifica', 'LANDING']
SEL = 'button:not(:disabled), summary, a[href]'
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('url'); ap.add_argument('--larghezza', type=int, default=1280); ap.add_argument('--temi', default='light,dark'); a = ap.parse_args()
    stato = json.dumps(E.seme_ricco()); visti = set(); guai = []; n = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=Z.ESEGUIBILE, args=['--no-sandbox'])
        for tema in a.temi.split(','):
            c = b.new_context(viewport={'width': a.larghezza, 'height': 900}); g = c.new_page(); g.goto(a.url)
            for v in V:
                land = v == 'LANDING'
                g.evaluate("([k,s,t])=>{localStorage.clear();localStorage.setItem('theme',t);if(s)localStorage.setItem(k,s)}", [Z.CHIAVE_STATO, None if land else stato, tema]); g.goto(a.url + ('/' if land else v)); g.wait_for_timeout(600)
                if land: g.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight+6000;y+=500){document.querySelectorAll('*').forEach(e=>{if(e.scrollHeight>e.clientHeight+50&&getComputedStyle(e).overflowY!='visible')e.scrollTop=y});scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}}")
                for x in g.locator(SEL).element_handles():
                    if not x.is_visible(): continue
                    info = x.evaluate("e=>({c:e.className+'',t:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,30),m:getComputedStyle(e).cursor})"); ch = (tema, info['c'])
                    if ch in visti: continue
                    visti.add(ch); n += 1
                    x.scroll_into_view_if_needed(); g.mouse.move(1, 1); bb = x.bounding_box()
                    if not bb or bb['width'] < 8: continue
                    k = {'x': max(0, bb['x'] - 6), 'y': max(0, bb['y'] - 6), 'width': min(bb['width'] + 12, a.larghezza), 'height': min(bb['height'] + 12, 880)}
                    f = lambda: Image.open(io.BytesIO(g.screenshot(clip=k))).convert('L')
                    d = lambda i, j: sum(ImageChops.difference(i, j).histogram()[3:])
                    g.wait_for_timeout(130); r = f(); g.mouse.move(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2); g.wait_for_timeout(150); h = d(r, f()); g.mouse.move(1, 1); g.wait_for_timeout(130)
                    x.evaluate("e=>e.focus({focusVisible:true,preventScroll:true})"); g.wait_for_timeout(60); q = d(r, f()) / (4 * (bb['width'] + bb['height'])); g.evaluate("document.activeElement.blur()")
                    e = ([] if h > 20 else ['mouse']) + ([] if q > .6 else [f'fuoco {q:.0%}']) + ([] if info['m'] == 'pointer' else ['cursore ' + info['m']])
                    if e: guai.append(f"{tema} {v} «{info['t']}»: {', '.join(e)}")
            c.close()
        b.close()
    print(n, 'tipi di pulsante provati,', len(guai), 'con difetti'); print('\n'.join(guai)); return bool(guai)
if __name__ == '__main__': sys.exit(main())
