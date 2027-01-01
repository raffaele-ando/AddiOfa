#!/usr/bin/env python3
"""Disegna le illustrazioni piatte fatte in casa (sfide, community, registrazione, rete) (chiara e scura) nello stile piatto del kit blu.
Uso: python3 tools/disegna-sfide.py  (scrive in grafica/brand/disegni/kit-blu/illustrazioni e nella copia dell'app)."""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = [f'{R}/grafica/brand/disegni/kit-blu/illustrazioni', f'{R}/app/src/brand/essenziali/disegni/kit-blu/illustrazioni']
C = dict(foglio='#F8FAFE', filo='#BFD4FA', blu='#4B8EFE', scuro='#2563EB', medio='#81B2FD', chiaro='#AFCCF9', tenue='#DCE8FE', lampo='#2563EB', anello='#F8FAFE', ambra='#FFC75C', ambra2='#FDB43A', bianco='#F8FAFE', verde='#00A453')
S = dict(foglio='#3A3A3D', filo='#6A6A70', blu='#4B8EFE', scuro='#2F6FF0', medio='#81B2FD', chiaro='#AFCCF9', tenue='#48484C', lampo='#81B2FD', anello='#0A0A0C', ambra='#FFC75C', ambra2='#F5B045', bianco='#F5F5F7', verde='#4CCE7B')


def stella(cx, cy, r, col):
    """Stella a cinque punte morbide: il tratto dello stesso colore arrotonda gli angoli."""
    from math import cos, sin, pi
    p = ' '.join(f'{cx + (r if i % 2 == 0 else r * .5) * sin(i * pi / 5):.1f},{cy - (r if i % 2 == 0 else r * .5) * cos(i * pi / 5):.1f}' for i in range(10))
    return f'<polygon points="{p}" fill="{col}" stroke="{col}" stroke-width="5" stroke-linejoin="round"/>'


def persona(cx, cy, r, disco, corpo, k, id):
    """Mezzo busto in un disco: testa e spalle ritagliate dal bordo."""
    return (f'<clipPath id="{id}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath><circle cx="{cx}" cy="{cy}" r="{r}" fill="{disco}"/>'
            f'<g clip-path="url(#{id})"><circle cx="{cx}" cy="{cy - r * .2:.1f}" r="{r * .34:.1f}" fill="{corpo}"/><ellipse cx="{cx}" cy="{cy + r * .88:.1f}" rx="{r * .66:.1f}" ry="{r * .62:.1f}" fill="{corpo}"/></g><circle cx="{cx}" cy="{cy}" r="{r - 1.5}" fill="none" stroke="{disco}" stroke-width="3"/>')


def raggi(cx, y, k):
    return (f'<g stroke="{k["ambra"]}" stroke-width="6" stroke-linecap="round"><path d="M{cx} {y + 15}V{y}"/><path d="m{cx - 25} {y + 19}-6-11"/><path d="m{cx + 25} {y + 19} 6-11"/></g>')


def sfida_giorno(k):
    return 150, 150, (raggi(75, 7, k) + f'<rect x="27" y="38" width="96" height="104" rx="12" fill="{k["foglio"]}" stroke="{k["filo"]}" stroke-width="1.6"/>'
        f'<path d="M27 66V50a12 12 0 0 1 12-12h72a12 12 0 0 1 12 12v16Z" fill="{k["blu"]}"/>'
        f'<rect x="48" y="30" width="8" height="20" rx="4" fill="{k["scuro"]}"/><rect x="94" y="30" width="8" height="20" rx="4" fill="{k["scuro"]}"/>' + stella(75, 105, 22, k['ambra']))


def duello(k):
    return 180, 130, (persona(52, 70, 40, k['blu'], k['bianco'], k, 'a') + persona(128, 70, 40, k['ambra'], k['bianco'], k, 'b')
        + f'<circle cx="90" cy="70" r="19" fill="{k["foglio"]}" stroke="{k["filo"]}" stroke-width="1.6"/><path d="M93 58 83 72h7l-3 11 10-14h-7Z" fill="{k["lampo"]}" stroke="{k["lampo"]}" stroke-width="2" stroke-linejoin="round"/>'
        f'<g stroke="{k["medio"]}" stroke-width="5" stroke-linecap="round"><path d="M90 26V14"/><path d="m74 29-5-10"/><path d="m106 29 5-10"/></g>')


def community(k):
    return 180, 130, (persona(42, 78, 30, k['chiaro'], k['bianco'], k, 'a') + persona(138, 78, 30, k['ambra'], k['bianco'], k, 'b')
        + f'<circle cx="90" cy="74" r="45" fill="{k["anello"]}"/>' + persona(90, 74, 41, k['blu'], k['bianco'], k, 'c')
        + f'<rect x="112" y="14" width="50" height="32" rx="10" fill="{k["scuro"]}"/><path d="M122 42v13l13-11Z" fill="{k["scuro"]}"/><g fill="{k["bianco"]}"><circle cx="126" cy="30" r="3.4"/><circle cx="137" cy="30" r="3.4"/><circle cx="148" cy="30" r="3.4"/></g>')


def scuola(k):
    """L'ateneo: frontone, colonne, gradini, bandiera (nessun marchio vero)."""
    col = ''.join(f'<rect x="{x}" y="66" width="11" height="42" rx="3" fill="{k["bianco"]}"/>' for x in (43, 66, 93, 116))
    return 170, 140, (f'<path d="M85 34V12" stroke="{k["scuro"]}" stroke-width="4" stroke-linecap="round"/><path d="M87 12h24l-6 7 6 7H87Z" fill="{k["ambra"]}" stroke="{k["ambra"]}" stroke-width="2" stroke-linejoin="round"/>'
        f'<rect x="33" y="60" width="104" height="54" rx="4" fill="{k["medio"]}"/>{col}<path d="M85 34 142 60H28Z" fill="{k["blu"]}" stroke="{k["blu"]}" stroke-width="6" stroke-linejoin="round"/><circle cx="85" cy="51" r="5.5" fill="{k["bianco"]}"/>'
        f'<rect x="24" y="110" width="122" height="10" rx="4" fill="{k["scuro"]}"/><rect x="14" y="121" width="142" height="11" rx="5" fill="{k["blu"]}"/>')


def laurea(k):
    """Il tocco da solo, senza orologio: il livello di studi."""
    return 170, 130, (f'<path d="M45 62v30c0 14 80 14 80 0V62Z" fill="{k["scuro"]}" stroke="{k["scuro"]}" stroke-width="4" stroke-linejoin="round"/>'
        f'<path d="M85 22 156 52 85 82 14 52Z" fill="{k["blu"]}" stroke="{k["blu"]}" stroke-width="8" stroke-linejoin="round"/><circle cx="85" cy="51" r="4.5" fill="{k["bianco"]}"/>'
        f'<path d="M85 51 146 62v32" fill="none" stroke="{k["ambra"]}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="139" y="92" width="14" height="24" rx="5" fill="{k["ambra"]}"/>')


def megafono(k):
    """Come ci hai conosciuto: il passaparola."""
    return 170, 130, (f'<path d="M62 84h20l7 30a7 7 0 0 1-7 8H72a7 7 0 0 1-7-6Z" fill="{k["scuro"]}"/><path d="M34 44h36L122 16v94L70 84H34a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10Z" fill="{k["blu"]}" stroke="{k["blu"]}" stroke-width="6" stroke-linejoin="round"/>'
        f'<path d="M34 44h30v40H34a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10Z" fill="{k["medio"]}"/><rect x="117" y="10" width="13" height="106" rx="6.5" fill="{k["bianco"]}" stroke="{k["filo"]}" stroke-width="1.6"/>'
        f'<g stroke="{k["ambra"]}" stroke-width="6" stroke-linecap="round"><path d="M144 63h14"/><path d="m142 40 12-8"/><path d="m142 86 12 8"/></g>')


def tutela(k):
    """Termini e privacy: il documento con lo scudo. Niente interruttori né spunte: non deve sembrare un consenso già dato."""
    righe = ''.join(f'<rect x="38" y="{y}" width="{w}" height="7" rx="3.5" fill="{k["chiaro"]}"/>' for y, w in ((34, 52), (50, 52), (66, 34), (82, 26)))
    return 150, 140, (f'<rect x="22" y="12" width="84" height="112" rx="10" fill="{k["foglio"]}" stroke="{k["filo"]}" stroke-width="1.6"/>{righe}'
        f'<path d="M101 60c10 8 20 10 30 10v22c0 20-14 32-30 38-16-6-30-18-30-38V70c10 0 20-2 30-10Z" fill="{k["blu"]}" stroke="{k["anello"]}" stroke-width="5" stroke-linejoin="round"/>'
        f'<circle cx="101" cy="90" r="6.5" fill="{k["bianco"]}"/><path d="M101 92v14" stroke="{k["bianco"]}" stroke-width="6" stroke-linecap="round"/>')


def _rete(k, segno, disco):
    archi = ''.join(f'<path d="M{75 - r} {92 - r * .55:.1f}Q75 {92 - r * 1.35:.1f} {75 + r} {92 - r * .55:.1f}" fill="none" stroke="{c}" stroke-width="11" stroke-linecap="round"/>' for r, c in ((20, k['blu']), (38, k['medio']), (56, k['chiaro'])))
    return 150, 125, f'{archi}<circle cx="75" cy="97" r="9" fill="{k["scuro"]}"/><circle cx="116" cy="94" r="21" fill="{disco}" stroke="{k["anello"]}" stroke-width="4"/>{segno}'


def rete_assente(k):
    return _rete(k, f'<path d="m108 86 16 16M124 86l-16 16" stroke="{k["bianco"]}" stroke-width="5" stroke-linecap="round"/>', k['ambra2'])


def rete_presente(k):
    return _rete(k, f'<path d="m107 94 6.5 6.5L126 88" fill="none" stroke="{k["bianco"]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', k['verde'])


for nome, f in dict([('sfida-giorno', sfida_giorno), ('duello', duello), ('community', community), ('scuola', scuola), ('laurea', laurea), ('megafono', megafono), ('tutela', tutela), ('rete-assente', rete_assente), ('rete-presente', rete_presente)]).items():
    for suff, k in (('', C), ('.scuro', S)):
        w, h, corpo = f(k)
        for d in DEST:
            open(f'{d}/{nome}{suff}.svg', 'w', encoding='utf-8').write(f'<!--appiattito:v1--><!--ricolorato:v1--><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{corpo}</svg>\n')
print('ok')
