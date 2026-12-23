# Giro 3: colore, contrasto, tema scuro e chiaro, stati

Build 4186, palette «Grafite» (le catture g3 vengono dalla 4185, un commit prima). Difetti verificati due volte (immagine o DOM, più codice).

## Difetti (in corso di verifica finale)
- [media] ricco-badge-400, due temi: gruppo «Livello» con bordo, «Ottenuto», icone e barra 74/169 viola → SISTEMA: badge ottenuto = blu, viola «mai una barra»; lo stesso 74/169 in Profilo è blu → tono `azione` (screens/extra/profilo/componenti.tsx:100)
- [media] obiettivi, badge, ricco-classifica-400-chiaro: card azzurra su dati senza azione → carta neutra (azzurro solo per l'azione principale)
- [bassa] ricco-home contro ricco-progressi: la linea della stessa probabilità è grigia in home e blu in Progressi → blu in tutte e due (components/home/GraficoStime.tsx)
- [bassa] ricco-classifica: gradino del primo posto con tinta e numero ambra (esito) sotto il bordo oro → oro o neutro (screens/extra/sfide/Classifica.tsx:33)
- [media] ricco-classifica con più di 3 persone, scuro: il tempo medio (2:50) è ambra, dato senza esito → `testo-tenue` (screens/extra/sfide/Classifica.tsx:94)
- [media] fine sessione, due temi: «Domande imparate» con barra, numero e icona verdi, blu in Profilo e Progressi; «Tempo» in tessera ambra, neutro nel Risultato (components/LearnMode.tsx:734-760)
- [media] landing-1280-chiaro: «15 minuti.» sulla foto a 3,6-4,5:1 (screens/landing/Hero)

## Stato
Visto: 400 px, tutte le 60 schermate nei due temi (landing fino ai 4 passi). Stati dal vivo a 400 nei due temi: timer ambra e rosso in allenamento e simulazione, griglia, calendario con giorno non studiato scelto (ha l'anello: a posto), errori dei campi.
1280 tutte nei due temi, 360 e 768 a campione, landing intera, fuoco con Tab (12 schermate).
Da vedere: ATLAS argomenti e piano, amici aperto, scelta data e corso, esito del test di livello, menu.
