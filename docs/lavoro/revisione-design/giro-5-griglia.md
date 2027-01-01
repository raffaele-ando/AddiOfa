# Giro 5: griglia, spazi, cornici, allineamenti, tipografia, gerarchia e larghezze

Build 127.0.0.1:4191, catture `g6-*` e flussi dal vivo. Misure in px CSS, lette dal DOM o dai pixel. Confronto con `giro-4-*.md` e `REGISTRO.md` fatto dopo la prima passata.

**Conteggio: 1 alto (funzionale, non di design), 6 medi, 9 bassi.**

## Alti
- [alta, funzionale] duello, risultato di un amico aperto dal link-tutte, due temi: si vede «Giulia ha giocato · Pari» ma il risultato non si salva. «Rivedi le risposte» riporta a «Il tuo amico ha giocato?», la sfida resta «In attesa» anche dopo la ricarica, e non entra in Amici né in Classifica. Nella memoria del browser `avversario` resta vuoto, 2 prove dedicate su 2, più i flussi a 400, 360, 768 e 1280. Incollando lo stesso link dentro l'app invece si salva. Causa, letta nel codice: all'avvio l'effetto «Update streak on load» fa `setAppState(updateStreak(appState))` con lo stato vecchio, subito dopo che la schermata ha agganciato la risposta, e la cancella → `setAppState(prev => { const n = updateStreak(prev); saveState(n); return n; })` (app/src/App.tsx)

## Medi
- [media] ricco-progressi-tutte, due temi: nel grafico «Probabilità di superare il test» le date non stanno sotto i loro punti. Scarto di «20 dic»: 35 px su un passo di 54 a 360, 34 su 61 a 400, 26 su 123 a 768, 21 su 159 a 1280; sul telefono la data cade a metà fra due punti. I punti stanno al 4-96 % della larghezza, le etichette sono distribuite con `justify-between` e la prima («Test di livello») è più larga. Diverso dalle etichette estreme di «Andamento» in Home, già lasciate → stessa `left: x(i)%` dei punti, estremi fermati al bordo (screens/extra/profilo/PanoramicaProgressi.tsx, righe 72-74)
- [media] simulazione con 25/30 esatti-tutte, due temi: il segno della soglia attraversa il pallino del misuratore e ne fa un cerchio sbarrato, come un divieto, proprio sul punteggio appena superato → segno disegnato sotto il pallino, o solo fuori dall'arco quando i due punti coincidono (components/home/Misuratore.tsx, usato da esito/MisuratoreEsito.tsx)
- [media] classifica fra amici in parità-tutte: con 7/10 e 0:05 per entrambi il duello dice «Pari», la classifica «La tua posizione 2 su 2» con Giulia prima: decide l'ordine alfabetico → stessa posizione a pari risposte e tempo (lib/sfide/risultati.ts, `costruisciClassifica`; screens/extra/sfide/Classifica.tsx)
- [media] sfida ricevuta («Federica ti sfida»)-tutte: «10 domande · 5 minuti» è centrato fra un titolo e una card allineati a sinistra. A 1280 la riga sta a x 561-719, il titolo a 228, il campo a 209 → a sinistra, come sottotitolo (screens/extra/sfide/SfidaAccetta.tsx, `DatiSfida … text-center`)
- [media] landing-1024-chiaro, riquadro «Un progetto studentesco»: la fine della prima riga («spiegazione in») va sulla facciata chiara, contrasto minimo 2,9:1, il 3,1 % dell'area del testo sotto 4,5:1; a 1100 minimo 3,05 e 1,2 %. A 1280 e in scuro è a posto (minimo 5,35 e 4,88) → testo più stretto o velo più largo fra 1024 e 1180 px (screens/landing/Perche.tsx, riga 49)
- [media] landing-1024, due temi, card «Il test in cifre»: «25 risposte esatte su 30.» è s5 in una colonna di 156 px e va su quattro righe, con «25» e «30.» da soli. A 1100 e 1280 sono due → s4 fino a 1100 px, o anello più piccolo (screens/landing/Perche.tsx, riga 35)

## Bassi
- [bassa] landing-1024, fascia dei vantaggi: «30 domande, 15 minuti» finisce a circa 9 px dal filo che la divide dalla voce dopo, dall'altra parte ce ne sono 32; «Ripassa i tuoi errori» va su due righe, le altre no → `lg:pl-5` e spazio a destra (screens/landing/Vantaggi.tsx)
- [bassa] foglio «Condividi»-tutte: sotto «Copia il link» restano 45 px sul telefono e 53 da 768 in su, contro 24 ai lati → togliere la riga vuota riservata all'avviso (screens/extra/sfide/FoglioCondividi.tsx)
- [bassa] classifica con due persone-tutte: «Il podio compare…» parte 4 px più a destra di titoli e card (20 contro 16 a 360, 196 contro 192 a 1280) → togliere il margine (screens/extra/sfide/Classifica.tsx)
- [bassa] profilo-modifica con il corso aperto-tutte: «Corso di studi» (700) e «Che scuola frequenti?» (600) hanno lo stesso corpo s3 a 12 px: due titoli dello stesso livello → la domanda in s2 (screens/extra/progetto/registrazione.tsx)
- [bassa] profilo-modifica-360/400: la scuola scelta è tagliata («Scuola di Ingegneria Industriale e dell'In…») → lasciarla andare a capo o usare la sigla (registrazione.tsx, riga 296)
- [bassa] profilo-modifica e condividi-400: 24 px fra le sezioni invece di 32; in Condividi «Il link» ha 16 sopra e 12 sotto, «Il messaggio che mandi» 8 sotto: la prossimità non si legge → 32 fra sezioni, 8 fra etichetta e campo (ProfiloModifica.tsx, Condividi.tsx)
- [bassa] quiz di simulazione e sfida-768/1280: le frecce in basso stanno 12 px dentro la colonna (a 1280 icone x 348 e 932, colonna 336-944), la X in alto è a filo (334) → stesso margine negativo della testata (components/quiz/QuizInCorso.tsx)
- [bassa] risultato del test di livello con esito basso-1024×768: «Vai alla tua Home» resta sotto la piega; a 360 e 400 è fisso in fondo → piede fisso anche sulle finestre basse (components/Onboarding.tsx)
- [bassa] dialogo «Vuoi consegnare ora?»-360: «Torna alle domande» va su due righe e i due pulsanti diventano alti 66 px invece di 48 → etichetta più corta o pulsanti in colonna (components/ConfirmDialog.tsx, ExamMode.tsx)

## Cosa va bene
- `difetti.json` vuoto a 360, 400, 768 e 1280. Nei flussi dal vivo nessuno scorrimento orizzontale e nessun errore in console.
- Margini 16 e 32, griglie a due e tre colonne, card e pulsanti coerenti in tutte le schermate. Colonna stretta uguale in quiz e fine allenamento.
- Iscrizione, griglia delle domande, dialogo di consegna, ATLAS nelle tre schede, calendario a 7 e 30 giorni: ordinati alle larghezze viste.
- Corretti del giro 4 confermati: campo «Cerca il tuo corso» senza rettangolo, pulsanti di fine allenamento a filo delle card, fogli della landing al centro, «Senza risposta» su una riga a 360.

## Stato
- **Catture viste:** tutte le schermate a 1280 scuro, 360 scuro, 400 chiaro, 768 chiaro.
- **Dal vivo:** 400 chiaro, 360 scuro, 1280 scuro: landing e fogli, iscrizione, test con 10/10 e 1/10, allenamento, sfida del giorno, duello in attesa e in parità, simulazione con griglia e consegna, modifica dei dati, Progressi e ATLAS. 768 chiaro: stessi flussi; per Progressi e ATLAS si sono guardate le catture, le schede «Argomenti» e «Piano» di ATLAS solo con i controlli automatici. 1024 chiaro: landing e fogli, test basso, allenamento, simulazione, duelli, Progressi, ATLAS.
- **Non visto:** i fogli della landing a 768; a 1024 le schermate fuori dai flussi, il test con esito buono e il tema scuro (qui solo le misure della landing); «Modifica i tuoi dati» salvata con successo; NOI collegata e Project ID con accesso (servono ATLAS); area iscrizioni con password; l'altro tema di ogni larghezza.
