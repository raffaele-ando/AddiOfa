# Pausa: da dove si riprende

Chiesta dall'utente il 23/12/2026. Il sito pubblico è ancora la versione precedente a questa revisione; tutto il lavoro è sul branch `claude/folder-review-h3xnww`.

## Fatto
- Giro 1 di revisione: esiti in `REGISTRO.md`.
- Quattro correzioni dopo il ricontrollo a 360 px (badge, Andamento, barra corallo, «Mostra tutti»). 320 test passati, 0 falliti, 4 saltati; build ok.

## A metà
- Giro 2, tre revisori nuovi: note e stato in fondo a `giro-2-griglia.md`, `giro-2-colore.md`, `giro-2-illustrazioni.md`. Guardano la build ferma del commit «Design: titolo dei badge a tre righe…» sulla porta 4183.
- Controllo automatico a 768 e 1280 px: interrotto, va rifatto da capo sulla build corretta.

## Prossimi passi, in ordine
1. Se la build ferma non c'è più: `cd app && npm run build`, copiarla fuori da `dist` e servirla sulla 4183.
2. I tre revisori riprendono dalla loro sezione «Stato» (o tre nuovi, con le stesse note) e finiscono le schermate mancanti.
3. Controllo automatico con `tools/revisione-ux/elementi.py` a 360, 400, 768 e 1280 px, chiaro e scuro.
4. Guardare le tavole a 1280 px e il resto del tema scuro a 400 px.
5. Correggere i difetti alti e medi, aggiornare `REGISTRO.md`, ripetere con revisori nuovi finché restano zero alti e medi.
6. `npm run check`, unione a `main` (già autorizzata), attesa di Cloudflare, prova sul sito.
7. Artifact con prima e dopo delle schermate, tavola dei componenti e delle illustrazioni.

## Aggiornamento: ripresa
Prima del giro 2 è cambiato il colore: tema scuro grigio, un solo rosso, giallo e verde puliti, barre dei dati in blu (regole in `docs/design/SISTEMA.md`). Le catture si fanno una volta sola, una larghezza per volta: il «non raggiunta» veniva da più catture insieme.
