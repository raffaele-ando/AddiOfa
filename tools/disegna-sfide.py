#!/usr/bin/env python3
"""Disegna le tre illustrazioni delle sfide e della community (chiara e scura) nello stile piatto del kit blu.
Uso: python3 tools/disegna-sfide.py  (scrive in grafica/brand/disegni/kit-blu/illustrazioni e nella copia dell'app)."""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEST = [f'{R}/grafica/brand/disegni/kit-blu/illustrazioni', f'{R}/app/src/brand/essenziali/disegni/kit-blu/illustrazioni']
C = dict(foglio='#F8FAFE', filo='#BFD4FA', blu='#4B8EFE', scuro='#2563EB', medio='#81B2FD', chiaro='#AFCCF9', tenue='#DCE8FE', ambra='#FFC75C', ambra2='#FDB43A', bianco='#F8FAFE')
S = dict(foglio='#24304D', filo='#4A6090', blu='#4B8EFE', scuro='#2F6FF0', medio='#81B2FD', chiaro='#AFCCF9', tenue='#364669', ambra='#FFC75C', ambra2='#F5B045', bianco='#F1F5FD')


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
        + f'<circle cx="90" cy="70" r="19" fill="{k["foglio"]}" stroke="{k["filo"]}" stroke-width="1.6"/><path d="M93 58 83 72h7l-3 11 10-14h-7Z" fill="{k["scuro"]}" stroke="{k["scuro"]}" stroke-width="2" stroke-linejoin="round"/>'
        f'<g stroke="{k["medio"]}" stroke-width="5" stroke-linecap="round"><path d="M90 26V14"/><path d="m74 29-5-10"/><path d="m106 29 5-10"/></g>')


def community(k):
    return 180, 130, (persona(42, 78, 30, k['chiaro'], k['bianco'], k, 'a') + persona(138, 78, 30, k['ambra'], k['bianco'], k, 'b')
        + f'<circle cx="90" cy="74" r="45" fill="{k["foglio"]}"/>' + persona(90, 74, 41, k['blu'], k['bianco'], k, 'c')
        + f'<rect x="112" y="14" width="50" height="32" rx="10" fill="{k["scuro"]}"/><path d="M122 42v13l13-11Z" fill="{k["scuro"]}"/><g fill="{k["bianco"]}"><circle cx="126" cy="30" r="3.4"/><circle cx="137" cy="30" r="3.4"/><circle cx="148" cy="30" r="3.4"/></g>')


for nome, f in dict([('sfida-giorno', sfida_giorno), ('duello', duello), ('community', community)]).items():
    for suff, k in (('', C), ('.scuro', S)):
        w, h, corpo = f(k)
        for d in DEST:
            open(f'{d}/{nome}{suff}.svg', 'w', encoding='utf-8').write(f'<!--appiattito:v1--><!--ricolorato:v1--><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{corpo}</svg>\n')
print('ok')
