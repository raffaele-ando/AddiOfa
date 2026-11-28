# Correzioni, passo 2

## R10 (G1-53, G2-65): estremità dell'arco sotto il pallino con valori bassi

- **Esito:** corretto.
- **Cosa:** in `Misuratore.tsx` l'arco colorato non si disegna finché è più corto del pallino (lunghezza dell'arco < diametro dell'anello, 2 × 17,45; cioè sotto circa il 7,9 %, per esempio 4 % in Home, 1/30 e 2/30). Il valore lo porta il pallino colorato; sotto l'anello resta solo la fine tonda della traccia, nel colore della traccia, quindi niente più «8». Da 3/30 in su l'arco colorato c'è come prima. Il raggio dell'anello è ora la costante `ANELLO`.
- **File toccati:** `app/src/components/home/Misuratore.tsx`.
- **Verifica:** build, `vite preview` sulla porta 4310, Chromium a 390 e 1280 px, tema chiaro e scuro: Home con lo stato di prova (4 %) e `?vista=simulazione-dettaglio&id=h1` con 0, 1, 2, 3 e 4 risposte esatte; ingrandimenti a 4× (`p2-r10-homeZ-*`, `p2-r10-dett{1,2,3}Z-*`) e schermate intere (`p2-r10-*`) nella cartella `scratchpad/ux/rimasti`. Zero errori in console, nessuno scorrimento orizzontale. `npm run lint`, `npm test` (0 falliti) e `npm run build` passano.
