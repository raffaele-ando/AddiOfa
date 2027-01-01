# Giro 5: griglia, spazi, tipografia, gerarchia (build 4191)

## Difetti (in corso di verifica)
- [media] progressi-tutte-chiaro/scuro: nel grafico «Probabilità di superare il test» le date non stanno sotto i punti (`justify-between` contro punti al 4-96%) → stesse x dei punti (PanoramicaProgressi.tsx)

- [alta, funzionale] sfida-accetta-tutte: aprendo dal link il risultato di un amico si vede «Giulia ha giocato · Pari» ma il risultato non si salva (2 prove su 2): «Rivedi le risposte» riporta a «In attesa», anche dopo la ricarica. Incollando lo stesso link nell'app si salva. Causa: all'avvio `updateStreak(appState)` scrive lo stato vecchio sopra quello appena aggiornato dalla schermata → `setAppState(prev => …)` (App.tsx, effetto «Update streak on load», circa riga 220)

## Stato
Visto: catture g6 400 chiaro e 1280 scuro; flussi a 400 chiaro in parte. Da vedere: 360 scuro, 768 chiaro, 1024, flussi alle altre larghezze.
