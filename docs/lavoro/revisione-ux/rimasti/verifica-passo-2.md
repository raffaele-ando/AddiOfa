# Rimasti, passo 2: verifica

Verifica senza contesto, dopo `correzioni-passo-2.md` (R10), di tutte le voci di `correzioni-passo-1.md` e `correzioni-passo-2.md` e delle voci non corrette dei giri 1 e 2 che rimandano a esse, riprodotte nell'app attuale.
Server: `npm run build` poi `vite preview --port 4311`; Playwright + Chromium. Schermate in `scratchpad/ux/rimasti/` (prefisso `w-` per quelle di questa verifica).

## Registro (voce, esito, prova)

### R10 (G1-53, G2-65) un solo indicatore a semicerchio; estremità dell'arco sotto il pallino — chiusa
Prova: build nuova, 390x844 e 1280x800, chiaro e scuro, ingrandimento 4×: Home con probabilità 4 % e `?vista=simulazione-dettaglio&id=h1` con 0, 1, 2, 3, 15, 30 esatte. Da 0 a 2/30 (e Home 4 %) c'è solo il pallino con anello sulla traccia, nessun tratto colorato sotto: sporge solo la fine tonda della traccia, nel colore della traccia, come a 0. Da 3/30 l'arco colorato parte dal fondo e arriva al pallino senza «8». Etichette accessibili corrette («1 risposte esatte su 30. Soglia: 25…»). Console pulita, niente scorrimento orizzontale. `w-r10-home-390-dark.png`, `w-r10-dett{0,1,2,3,15,30}-{390,1280}-{light,dark}.png`.
Nota minore (non un difetto della voce): l'etichetta accessibile dice «1 risposte esatte» al singolare.

### R1 (G2-24) dalla landing si salta «Se non superi…» — chiusa
Prova (390 e 1280, chiaro e scuro): landing → «Inizia il test»: primo passo con «Arrivi al test», «Se non superi» assente; Indietro → `http://localhost:4311/`. `w-r1-primo-passo-*.png`.

### R2 (G2-18, G1-8) passo corso/anno ridisegnato — chiusa
Prova (4 combinazioni): elenco dei corsi `overflow-y: visible`, scrollHeight = clientHeight (882 px a 390, 862 a 1280): scorre con la pagina; anno nello stesso passo, pillole spente prima del corso e accese dopo.

### R3 (G2-28, G1-11, G1-80, G2-9) argomenti deboli nella Home, toccabili nel risultato — chiusa
Prova (4 combinazioni): risultato con 3 argomenti toccabili, il tocco apre la lezione (es. «Used to … Lezione 23 di 31»); tornati alla Home c'è «Dal test di livello».

### R15 + R26 (G1-15, G1-18/62, G1-81, G2-89, G2-91, G2-107) ripresa dopo una ricarica — chiusa
Prova (4 combinazioni): simulazione alla domanda 3 con 2 risposte → F5 → stessa domanda, 14:59 → 14:57; foglio «Risposte 2 Saltate 1 Da vedere 27»; X → Esci → chiave tolta, F5 → Home. Sfida del giorno: F5 → stessa domanda, 5:00 → 4:58. Allenamento «Domanda 3 di 10» → F5 → «Domanda 3 di 10»; Esc → dialogo; Esci → chiave tolta. Test di livello: Esc → Home, F5 → Home.

### R5 (G1-42/84, G2-47/106) un solo quiz per sfida e simulazione — chiusa
Prova (4 combinazioni): sfida con pillola e foglio come la simulazione, 0 puntini «Vai alla domanda N».

### R6 (G2-51, G2-79) un solo modulo per i dati personali — chiusa
Prova (4 combinazioni): Profilo → «Modifica i tuoi dati»; Project ID → stessa vista `?vista=profilo-modifica`.

### R7 (G2-81, G2-56) una sola esportazione e una sola cancellazione — chiusa
Prova (4 combinazioni): Project ID ha solo «Esporta o cancella i tuoi dati» → Impostazioni; nessun «Esporta»/«Cancella dal dispositivo» in Project ID.

### R8 (G2-52) una sola schermata Argomenti — chiusa
Prova (4 combinazioni): ATLAS → Argomenti come Progressi («Solido», niente «Da 85»).

### R13 (G1-88) selettore di data dell'app in Obiettivi — chiusa
Prova (4 combinazioni): 0 `select`; fuoco su «Sabato 28 novembre 2026, oggi», → e ↓ → «Domenica 6 dicembre 2026»; scelto un giorno → «Mancano 45 giorni».

### R16 (G2-15) Segnala dalla domanda — chiusa
Prova (4 combinazioni): 30 link «Segnala…» nel dettaglio, il primo apre Segnala con la domanda scelta; dall'allenamento Segnala → Indietro → stessa domanda con l'esito.

### R9 (G1-33/34/35/36, G2-62/63) impaginazione coerente su tablet e computer — chiusa
Prova: 10 viste a 768x1024 e 1280x800, chiaro e scuro: colonna 720 px a 768 e 960 px a 1280 in tutte; titolo a 25/33 px (61/69 dopo Indietro); barra in alto a 1280, in basso a 768; niente scorrimento orizzontale.

### R11 (G2-68, G2-78) pulsanti in basso non fissi su schermi alti — chiusa
Prova: «Modifica i tuoi dati»: Salva a 1348 px (390) e 1313 px (1280), dopo i campi, nel flusso della pagina, non fisso.

### R4 (G2-36, G2-37) esito e dettaglio con la stessa struttura; quota per livello — chiusa
Prova (4 combinazioni): stessi blocchi nello stesso ordine (titolo → «Vedi le correzioni» → «Fai un'altra simulazione» → «Come sei andato» → «Mostra tutti…» → «Correzioni»); livelli dell'esito «A1 su 9, A2 su 7, B1 su 14»; fuoco su «Risultato» dopo la consegna.

### R5 bis foglio delle domande nella finestra — chiusa
Prova: foglio a 390x844, 768x1024, 1280x800, 1280x720: nessuno scorrimento interno (scrollHeight 493 = clientHeight 493), ultimo pulsante 32 px sopra il bordo.

### R12 (G1-37, G2-73) una sola regola di sfondo — chiusa
Prova: `w-r9-percorso-1280-light.png` (fondo grigio-azzurro, carte bianche col filo), `w-r9-lezione-dettaglio-768-dark.png` (blu notte, carte col filo), Sfide uguale.

### R14 (G1-61) spiegazioni che citano suggerimenti tolti — chiusa
Prova: q253 («next to me»), q258, q259, q261 («over there») coerenti con il testo della domanda in `app/src/data/questions.ts`; 0 «suggeriment»; `npm run contenuti:valida`: 0 errori, 4 avvisi noti (duplicate).

### R17 (G2-26/66, G1-50) spazio da completare disegnato allo stesso modo — chiusa
Prova (390 chiaro): tratti disegnati e 0 «___» in dettaglio (30/30), allenamento, sfida, Segnala.

### R18 (G2-86/87/88, G1-75) fuoco sul titolo dopo il cambio di schermata — chiusa
Prova (4 combinazioni): fine allenamento → fuoco su H2 «Sessione completata»; consegna simulazione → «Risultato».

### R19 (G2-67/101) un Invio sull'email — chiusa
Prova: un solo Invio → «Domanda 3 di 10», il passo email sparisce (390 chiaro e scuro).

### R20 (G2-25) contatore dei passi d'iscrizione — chiusa
Prova: «Su di te · 1 di 7» … «Su di te · 7 di 7» (`w-r28-consenso-390-light.png`).

### R21 (G2-53) «In attesa di collegamento» — chiusa
Prova: in Project ID non c'è più (stato invio: False/True come al passo 1).

### R22 (G2-55) badge con unità — chiusa
Prova: «0/100 risposte», «0/300 min».

### R23 (G2-70) carte «Cos'è l'OFA» senza freccia — chiusa
Prova: `w-r23-ofa-1024-light.png` (e 1280, scuro): cinque carte affiancate senza freccia.

### R24 (G1-89) selettore alto 37 px nella teoria — chiusa (non riproducibile)
Prova: teoria aperta dalla lezione a 390: 0 controlli visibili con lato < 44 px.

### R25 (G1-14/43, G2-F6) nome non precompilato nella sfida — chiusa (motivo vero)
Prova: campo vuoto con segnaposto «Anche un soprannome»; l'Informativa chiede un nome di fantasia nei link.

### R27 (G1-47) pagina Iscrizioni — chiusa (decisione dell'autore)
Prova: `?vista=admin` mostra «Iscrizioni», password, «Scarica tutte le iscrizioni»: resta com'è.

### R28 (G1-79) consenso unico — chiusa
Prova: `w-r28-consenso-390-light.png`: una casella, non preselezionata, testo «…include le email con le novità all'indirizzo che indichi»; Continua spento con la riga d'aiuto.

### R29 (G1-65) «Verifica con un link» — chiusa
Prova: 0 pulsanti «Verifica», 0 richieste a identitytoolkit.

### R11 bis «Da dove parti» — chiusa
Prova: Continua a 742/918/694 px (390/768/1280), nessun antenato fisso.

## Controlli generali
- Scorrimento orizzontale: giro delle viste a 360, 390, 768, 1280, chiaro e scuro: nessuna con `scrollWidth > clientWidth`; a 360 e 768 nessun elemento oltre il bordo.
- Console: zero errori in tutte le prove, tranne una volta «The script has an unsupported MIME type ('text/html')» (×2) all'avvio di una simulazione a 390 chiaro; ripetuto lo stesso percorso 7 volte con registrazione delle risposte: non si ripresenta, nessun .js servito come HTML. Probabile registrazione del service worker in un contesto appena aperto; da tenere d'occhio, non riprodotto.
- Nessuna animazione decorativa né parola vietata trovata nei `.tsx` (`animate-bounce/pulse/ping`, «beta», «In arrivo», «Sblocca»).
- `npm run lint`: passa. `npm test`: 318, 314 superate, 0 fallite, 4 saltate. `npm run contenuti:valida`: 0 errori, 4 avvisi. Build: passa.
- Non provato: dispositivi reali, lettori di schermo, PWA installata, ATLAS/Google collegati, `npm run check` completo dalla radice.

## Esito
Chiuse tutte le voci: R1–R29 (R10 ora chiusa dopo il passo 2; R24 non riproducibile, R25 e R27 con motivo/decisione). Nessuna voce aperta. Server di prova chiuso alla fine.
