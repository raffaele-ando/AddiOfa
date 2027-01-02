#!/usr/bin/env python3
"""Fotografa ogni elemento di ogni schermata e misura il sistema di design dal DOM.

  python3 tools/revisione-ux/elementi.py <URL_base> <cartella> [--solo a,b] [--larghezze 400,1280] [--solo-misure]

Usa le schermate di scatta.py, più quelle con dati ricchi (utente avanti nello studio) e gli stati aperti (fogli, risposte).
Scrive: pagine/<schermo>-<larg>-<tema>.png (2x, ritagliata al contenuto), tavole/<tipo>-<tema>.png (ogni componente ritagliato),
misure.json (valori usati, con esempi) e difetti.json (contrasto, tocco < 44 px, testo tagliato, fuori scala, scorrimento orizzontale).
Lavora con 4 processi.
"""
import argparse, collections, json, os, re, sys, time
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import scatta as S

RADICE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
G = 86400000


def seme_ricco():
    """Utente a metà strada: risposte, simulazioni (superate e no), sfide vinte e perse, attività di 20 giorni."""
    ora = int(time.time() * 1000)
    testo = open(f'{RADICE}/app/src/data/questions.ts', encoding='utf-8').read()
    ids = list(dict.fromkeys(re.findall(r'"?\bid"?: ?["\']([^"\']+)["\']', testo)))
    st = S.stato_seme(True, True)
    for i, q in enumerate(ids[:420]):
        bene = i % 4 != 0
        st['stats'][q] = {'correct': 3 if bene else 1, 'incorrect': 0 if bene else 3, 'lastSeen': ora - (i % 18) * G, 'box': 4 if bene else 1,
                          'easiness': 2.5, 'interval': 12 if bene else 1, 'lastResponseTimeMs': 6000 + (i % 9) * 700, 'lastQuality': 5 if bene else 1}
    st['history'] = [{'id': f'sim-{k}', 'date': ora - (12 - 2 * k) * G, 'score': p, 'passed': p >= 25, 'timeSpentSeconds': 780 - k * 10,
                      'categoryStats': {}, 'questionLogs': [], 'answers': {q: 0 for q in ids[k * 30:k * 30 + 30]}, 'questionIds': ids[k * 30:k * 30 + 30]}
                     for k, p in enumerate([17, 21, 24, 26, 28])]
    st['streak'] = 9
    giorno = lambda n: time.strftime('%Y-%m-%d', time.localtime(ora / 1000 - n * 86400))
    st['dailyActivity'] = {giorno(n): 10 + (n * 7) % 25 for n in range(20) if n not in (6, 13)}
    st['dailyTimeSpent'] = {giorno(n): (12 + (n * 5) % 20) * 60 for n in range(20) if n not in (6, 13)}
    def sfida(n, tipo, ruolo, c, avv=None):
        v = {'id': f'{tipo}:s{n}:{ruolo}', 'tipo': tipo, 'ruolo': ruolo, 'seme': f's{n}', 'quando': ora - n * G, 'nome': 'Mario', 'corrette': c, 'totale': 10,
             'secondi': 150 + n, 'ids': ids[:10], 'risposte': [0] * 10}
        if avv: v['avversario'] = {'id': avv[0], 'nome': avv[0], 'corrette': avv[1], 'totale': 10, 'secondi': 170}
        return v
    st['extra'].update({'sfide-profilo': {'id': 'io', 'nome': 'Mario'}, 'sfide-storico': [
        sfida(1, 'giorno', 'solo', 8), sfida(2, 'duello', 'sfidante', 9, ('Giulia', 7)), sfida(3, 'duello', 'sfidato', 5, ('Marco', 8)), sfida(4, 'duello', 'sfidante', 7)]})
    return st


S.SEMI['ricco'] = seme_ricco()


def v(nome, *passi, seme='ricco'):
    return dict(nome=nome, seme=seme, passi=list(passi), nota='')


EXTRA = [
    v('ricco-home', ('vai', '/')), v('ricco-esercizi', ('vai', '/'), ('clicca', 'Esercizi')), v('ricco-sfide', ('vai', '/'), ('clicca', 'Sfide')),
    v('ricco-amici', ('vai', '/?vista=amici')), v('ricco-classifica', ('vai', '/?vista=classifica')), v('ricco-percorso', ('vai', '/?vista=percorso')),
    v('ricco-lezione', ('vai', '/?vista=lezione-dettaglio&id=present-simple')), v('ricco-simulazioni', ('vai', '/?vista=simulazioni')),
    v('ricco-sim-superata', ('vai', '/?vista=simulazione-dettaglio&id=sim-4')), v('ricco-progressi', ('vai', '/?vista=progressi')),
    v('ricco-progressi-argomenti', ('vai', '/?vista=progressi'), ('scheda', 'Argomenti')), v('ricco-progressi-calendario', ('vai', '/?vista=progressi'), ('scheda', 'Calendario')),
    v('ricco-profilo', ('vai', '/?vista=profilo')), v('ricco-badge', ('vai', '/?vista=badge')), v('ricco-obiettivi', ('vai', '/?vista=obiettivi')),
    v('ricco-atlas', ('vai', '/?vista=atlas-analisi')), v('foglio-stima', ('vai', '/'), ('etichetta', 'stima|calcol|probabilit')),
    v('foglio-sfide', ('vai', '/'), ('clicca', 'Sfide'), ('etichetta', 'Informazioni|Come funzion')),
    v('teoria-lezione', ('vai', '/?vista=lezione-dettaglio&id=present-simple'), ('clicca_contiene', 'Teoria')),
    v('risposta-data', ('vai', '/'), ('clicca', 'Esercizi'), ('clicca_contiene', 'Continua l’allenamento'), ('attendi', 700), ('rispondi',)),
    v('sfida-gioco', ('vai', '/'), ('clicca', 'Sfide'), ('clicca_contiene', 'Gioca la sfida'), ('attendi', 700), seme='pieno'),
    v('conferma-uscita', ('vai', '/'), ('clicca_contiene', 'Fai un’altra simulazione'), ('attendi', 1200), ('rispondi_uno',), ('etichetta', '^(Esci|Chiudi|Interrompi|Abbandona)'), seme='pieno'),
    v('onboarding-2', ('vai', '/?landing'), ('clicca_contiene', 'Inizia il test'), ('attendi', 400), ('clicca_contiene', 'Continua|Inizia|Avanti'), seme=None),
]
SCHERMI = [s for s in S.SCHERMI if not s['nome'].endswith('-scorrimento') and s['nome'] != 'teoria'] + EXTRA

JS = r"""() => {
 const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});
 const rgba=c=>{cx.clearRect(0,0,1,1);cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return[d[0],d[1],d[2],d[3]/255]};
 const su=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
 const L=c=>{const f=x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 const FC=new Map();const K=(a,b)=>{const x=L(a),y=L(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const fondo=e=>{if(FC.has(e))return FC.get(e);const v=fondo0(e);FC.set(e,v);return v};const fondo0=e=>{const s=[];for(let n=e;n;n=n.parentElement){const c=getComputedStyle(n);if(c.backgroundImage!=='none'&&/url|gradient/.test(c.backgroundImage))return null;const b=rgba(c.backgroundColor);if(b[3]>0)s.push(b);if(b[3]===1)break}let r=[255,255,255,1];for(const b of s.reverse())r=su(b,r);return r};
 const opac=e=>{let o=1;for(let n=e;n;n=n.parentElement)o*=+getComputedStyle(n).opacity;return o};
 const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none'&&opac(e)>.05&&r.bottom>0&&r.top<innerHeight};
 const txt=e=>(e.innerText||e.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,48);
 const M=[],D=[],E=[];const m=(t,val,e)=>M.push([t,String(val),txt(e)]);const d=(t,info,e)=>D.push({t,info,testo:txt(e),cls:(e.className?.baseVal??e.className??'').toString().slice(0,110)});
 for(const e of document.querySelectorAll('#root *, body > .fixed, body > .fixed *')){
  if(!vis(e)||e.closest('[data-telefono]'))continue;const c=getComputedStyle(e),r=e.getBoundingClientRect(),tag=e.tagName;
  if(e.closest('svg')&&tag!=='svg')continue;
  const proprio=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());
  if(proprio){const px=parseFloat(c.fontSize),lh=c.lineHeight==='normal'?0:parseFloat(c.lineHeight);m('testo',px+'/'+lh+' '+c.fontWeight,e);
   const b=fondo(e);if(b&&!e.closest('[disabled],[aria-disabled=true]')){const o=opac(e);let f=rgba(c.color);f=su([f[0],f[1],f[2],f[3]*o],b);const k=K(f,b),big=px>=24||(px>=18.6&&+c.fontWeight>=700);if(k<(big?3:4.5)&&!e.closest('.sr-only'))d('contrasto',k.toFixed(2)+' a '+px+'px',e)}
   if(e.scrollWidth>e.clientWidth+1&&c.overflowX==='hidden'&&c.display!=='inline')d('testo-tagliato',e.scrollWidth-e.clientWidth,e);}
  if(tag==='svg'&&r.width<72)m('icona',Math.round(r.width*10)/10,e.parentElement);
  if(tag==='BUTTON'||tag==='A'||e.getAttribute('role')==='tab'){if((r.height<43.5||r.width<43.5)&&c.display!=='inline'){const af=getComputedStyle(e,'::after');if(!(af.position==='absolute'&&af.content!=='none'))d('tocco',Math.round(r.width)+'x'+Math.round(r.height),e)}
   const pieno=rgba(c.backgroundColor)[3]>.5;const tipo=pieno&&r.width>120&&r.height<120&&r.height>30?(b=>{const a=rgba(c.backgroundColor);return a.slice(0,3).join()===rgba(getComputedStyle(document.documentElement).getPropertyValue('--color-azione')).slice(0,3).join()?'pulsante-pieno':null})():null;
   if(tipo){m('pulsante-pieno','h'+Math.round(r.height)+' r'+c.borderTopLeftRadius+' '+c.fontSize,e);E.push(['pulsanti',r.x,r.y,r.width,r.height])}
   else if(r.width>120&&parseFloat(c.borderTopWidth)>0&&r.height<64&&c.textAlign!=='left'){m('pulsante-bordo','h'+Math.round(r.height)+' r'+c.borderTopLeftRadius+' '+c.fontSize,e);E.push(['pulsanti',r.x,r.y,r.width,r.height])}}
  const bordo=parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderLeftWidth)>0;
  if(r.width>140&&r.height>=48&&bordo&&rgba(c.borderTopColor)[3]>0){m('cornice','r'+c.borderTopLeftRadius+' b'+c.borderTopWidth+' p'+c.paddingLeft+'/'+c.paddingTop+(/rgba?\([^)]*[1-9.]+\)[^,]*[1-9]/.test(c.boxShadow)&&c.boxShadow!=='none'&&!/^rgba\(0, 0, 0, 0\)( 0px)+(, rgba\(0, 0, 0, 0\)( 0px)+)*$/.test(c.boxShadow)?' ombra':''),e);if(!e.parentElement.closest('[data-visto]')){e.setAttribute('data-visto','');E.push(['card',r.x,r.y,r.width,r.height])}}
  if(!bordo&&Math.abs(r.width-r.height)<1&&r.width>=28&&r.width<=80&&rgba(c.backgroundColor)[3]>0&&e.querySelector('svg')||(!bordo&&Math.abs(r.width-r.height)<1&&r.width>=28&&r.width<=80&&rgba(c.backgroundColor)[3]>0&&proprio)){m('tessera',Math.round(r.width)+' r'+c.borderTopLeftRadius,e)}
  if(/^H[1-4]$/.test(tag)){m('titolo',tag+' '+c.fontSize+'/'+c.lineHeight+' '+c.fontWeight,e);E.push(['titoli',r.x,r.y,r.width,r.height])}
  if(tag==='IMG'&&r.width>30){m('immagine',(e.currentSrc.match(/([^/]+?)(-[\w-]{8})?\.\w+$/)||[])[1]+' '+Math.round(r.width)+'x'+Math.round(r.height),e.closest('div'));E.push(['illustrazioni',r.x,r.y,r.width,r.height])}
  if(c.display.includes('flex')||c.display.includes('grid')){for(const g of[c.rowGap,c.columnGap])if(g!=='normal'&&parseFloat(g)>0)m('gap',g,e)}
  if(e.children.length||proprio)for(const p of['paddingTop','paddingBottom','paddingLeft','paddingRight','marginTop'])if(parseFloat(c[p])>0)m(p.slice(0,3)==='mar'?'margine':'padding',c[p],e);
 }
 // margine della pagina: x minima di titoli e cornici
 const xs=[...document.querySelectorAll('h1,h2,[data-visto]')].filter(vis).map(e=>Math.round(e.getBoundingClientRect().x));if(xs.length)m('margine-pagina',Math.min(...xs),document.querySelector('h1,h2')||document.body);
 if(document.documentElement.scrollWidth>innerWidth)d('scorrimento-orizzontale',document.documentElement.scrollWidth,document.body);
 let fine=0;for(const e of document.querySelectorAll('#root *, body > .fixed, body > .fixed *')){if(!vis(e))continue;const t=e.children.length===0?e.getBoundingClientRect():null;if(t&&t.bottom<innerHeight-90)fine=Math.max(fine,t.bottom)}
 return {M,D,E,fine:innerHeight<1000?innerHeight:Math.min(innerHeight,Math.max(500,Math.ceil(fine)+30))};
}"""


BR = []
# schermate a tutta altezza (pulsante in fondo, illustrazione che riempie): si guardano alla misura vera del telefono
INTERE = {'test-iniziale', 'completa-profilo', 'allenamento', 'risposta-data', 'sfida-gioco', 'simulazione-esame', 'conferma-uscita', 'stato-vuoto', 'offline', 'avvio', 'onboarding-2', 'foglio-stima', 'foglio-sfide'}


def esegui(a):
    base, out, sc, larg, nt, tema, misure = a
    from playwright.sync_api import sync_playwright
    err = []
    if not BR:  # un browser per processo, riusato
        BR.append(sync_playwright().start().chromium.launch(executable_path=S.ESEGUIBILE, args=['--no-sandbox']))
    b = BR[0]
    if True:
        ctx = b.new_context(viewport={'width': larg, 'height': (844 if larg < 700 else 900) if sc['nome'] in INTERE else (2600 if larg < 700 else 1900)}, device_scale_factor=2)
        seme = S.SEMI.get(sc['seme'])
        ctx.add_init_script(f"try{{localStorage.setItem('theme','{tema}');" + (f"if(!localStorage.getItem('{S.CHIAVE_STATO}'))localStorage.setItem('{S.CHIAVE_STATO}',{json.dumps(json.dumps(seme))});" if seme else '') + "}catch(e){}")
        ctx.add_init_script(f"document.addEventListener('DOMContentLoaded',()=>{{const s=document.createElement('style');s.textContent={json.dumps(S.STILE_FERMO)};document.head.appendChild(s)}})")
        p = ctx.new_page(); nome = f"{sc['nome']}-{larg}-{nt}"
        p.on('console', lambda m: err.append(m.text[:200]) if m.type == 'error' else None); p.on('pageerror', lambda e: err.append('ECC ' + str(e)[:200]))
        r = {'nome': nome, 'M': [], 'D': [], 'E': []}
        try:
            for x in sc['passi']:
                if x[0] == 'vai': p.goto(base.rstrip('/') + x[1], wait_until='load', timeout=30000); p.wait_for_timeout(500)
                elif x[0] == 'scheda': p.get_by_text(x[1], exact=True).first.click(); p.wait_for_timeout(400)
                elif x[0] == 'etichetta': p.get_by_role('button', name=re.compile(x[1], re.I)).filter(visible=True).first.click(timeout=4000); p.wait_for_timeout(500)
                elif x[0] == 'clicca_contiene' and '|' in x[1]: p.get_by_role('button', name=re.compile(x[1], re.I)).filter(visible=True).first.click(timeout=4000); p.wait_for_timeout(500)
                elif x[0] == 'rispondi_uno': p.locator('main button').filter(visible=True).first.click(timeout=4000); p.wait_for_timeout(300)
                elif x[0] == 'rispondi':
                    p.locator('button', has_text=re.compile('^A')).filter(visible=True).first.click(timeout=4000); p.wait_for_timeout(200)
                    p.get_by_role('button', name=re.compile('Sicuro')).first.click(timeout=4000); p.wait_for_timeout(500)
                else: S.passo(p, x)
            p.mouse.move(0, 0); p.wait_for_timeout(200)
            r.update(p.evaluate(JS))
            if not misure: p.screenshot(path=f"{out}/pagine/{nome}.png")
        except Exception as e:
            r['mancata'] = str(e).splitlines()[0][:200]; p.screenshot(path=f"{out}/pagine/NON-RAGGIUNTA-{nome}.png")
        r['err'] = err; ctx.close()
    return r


def tavole(out, ris):
    """Ogni componente ritagliato, raccolto per tipo e tema."""
    from PIL import Image, ImageDraw
    per = collections.defaultdict(list); visti = set()
    for r in ris:
        if 'fine' not in r or not os.path.exists(f"{out}/pagine/{r['nome']}.png"): continue
        img = Image.open(f"{out}/pagine/{r['nome']}.png").convert('RGB'); tema = r['nome'].rsplit('-', 1)[1]; larg = int(r['nome'].rsplit('-', 2)[1])
        if larg == 400:
            for t, x, y, w, h in r['E']:
                c = img.crop((max(0, int(x * 2) - 8), max(0, int(y * 2) - 8), int((x + w) * 2) + 8, int((y + h) * 2) + 8)); k = (t, tema, c.resize((24, 24)).tobytes())
                if k in visti or c.height > 900: continue
                visti.add(k); per[(t, tema)].append((c, r['nome'][:-len(tema) - 5]))
        img.crop((0, 0, img.width, int(r['fine'] * 2))).save(f"{out}/pagine/{r['nome']}.png")
    for (t, tema), L in per.items():
        fondo, inch = ((247, 249, 253), (90, 90, 90)) if tema == 'chiaro' else ((10, 16, 31), (170, 170, 170)); W = 3200; pezzo = 0; x = y = riga = 0; tav = Image.new('RGB', (W, 2800), fondo); d = ImageDraw.Draw(tav)
        for c, n in L:
            if x + c.width > W: x, y, riga = 0, y + riga + 34, 0
            if y + c.height + 30 > 2800: tav.save(f"{out}/tavole/{t}-{tema}-{pezzo}.png"); pezzo += 1; x = y = riga = 0; tav = Image.new('RGB', (W, 2800), fondo); d = ImageDraw.Draw(tav)
            d.text((x + 8, y + 2), n, fill=inch, font_size=20); tav.paste(c, (x, y + 28)); x += c.width + 24; riga = max(riga, c.height + 28)
        tav.crop((0, 0, W, min(2800, y + riga + 20))).save(f"{out}/tavole/{t}-{tema}-{pezzo}.png")


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('base'); ap.add_argument('out'); ap.add_argument('--solo', default=''); ap.add_argument('--larghezze', default='400,1280'); ap.add_argument('--solo-misure', action='store_true'); a = ap.parse_args()
    for c in ('pagine', 'tavole'): os.makedirs(f'{a.out}/{c}', exist_ok=True)
    f = set(filter(None, a.solo.split(',')))
    lav = [(a.base, a.out, s, int(l), nt, t, a.solo_misure) for s in SCHERMI if not f or s['nome'] in f for l in a.larghezze.split(',') for nt, t in S.TEMI]
    with ProcessPoolExecutor(4) as ex: ris = list(ex.map(esegui, lav))
    M = collections.defaultdict(lambda: collections.defaultdict(list)); D = {}
    for r in ris:
        sch, larg, tema = r['nome'].rsplit('-', 2)
        for t, val, tx in r['M']: M[t][val].append(f'{sch}: {tx}')
        for d in r['D']: D.setdefault((d['t'], str(d['info']), d['testo'], d['cls']), []).append(r['nome'])
        for e in r['err']: D.setdefault(('console', '', e, ''), []).append(r['nome'])
        if 'mancata' in r: D.setdefault(('schermata-non-raggiunta', '', r['mancata'], ''), []).append(r['nome'])
    json.dump({t: {k: {'n': len(x), 'es': list(dict.fromkeys(x))[:6]} for k, x in sorted(vv.items(), key=lambda q: -len(q[1]))} for t, vv in M.items()}, open(f'{a.out}/misure.json', 'w'), ensure_ascii=False, indent=1)
    dif = [{'tipo': k[0], 'info': k[1], 'testo': k[2], 'classi': k[3], 'dove': x} for k, x in D.items()]
    json.dump(dif, open(f'{a.out}/difetti.json', 'w'), ensure_ascii=False, indent=1)
    if not a.solo_misure: tavole(a.out, ris)
    print(len(lav), 'viste;', dict(collections.Counter(d['tipo'] for d in dif)))


if __name__ == '__main__': main()
