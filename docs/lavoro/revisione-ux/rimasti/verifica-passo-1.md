# Rimasti, passo 1: verifica

Verifica senza contesto delle voci R1–R29 di `correzioni-passo-1.md` (e delle voci non corrette dei giri 1 e 2 che rimandano a esse), riprodotte nell'app attuale.
Server: `vite preview --port 4311` dopo `npm run build`; Playwright + Chromium. Schermate in `scratchpad/ux/rimasti/` (prefisso `v-` per quelle di questa verifica).

## Registro (voce, esito, prova)

### R1 (G2-24) dalla landing si salta «Se non superi…» — chiusa
Prova: landing → «Inizia il test» a 390 e 1280, chiaro e scuro: primo passo «Arrivi al test», «Se non superi» assente; Indietro → landing (`/`). Console pulita, niente scorrimento orizzontale. `v-r1-primo-passo-*.png`.

### R2 (G2-18, G1-8) passo corso/anno ridisegnato — chiusa
Prova: stesse 4 combinazioni: elenco con `overflow-y: visible` (scrollHeight = clientHeight 882/862 px), scorre con la pagina, ricerca fissa in alto; «In che anno sei?» nello stesso passo, pillole spente con «Prima scegli il corso» → accese dopo il corso; tocco sull'anno → passo dopo. `v-r2-corso-prima-390-light.png`, `v-r2-corso-scelto-1280-dark.png`.

### R3 (G2-28, G1-11, G1-80, G2-9) argomenti del test nella Home e toccabili nel risultato — chiusa
Prova: risultato con 3 argomenti toccabili e riga «Tocca un argomento per aprire la sua lezione»; tocco → lezione dell'argomento (es. «Forma passiva, Lezione 25 di 31»); Indietro → Home con «Dal test di livello» (3 righe sopra «Prossima lezione»). `v-r3-risultato-390-light.png`, `v-r3-home-1280-dark.png`.

### R4 (G2-36, G2-37) esito e dettaglio della simulazione con la stessa struttura; quota per livello — chiusa
Prova: 390/1280 chiaro/scuro. Ordine dei blocchi uguale nei due: misuratore → tessere Giuste/Sbagliate/Senza risposta → (confronto, solo nell'esito) → «Vedi le correzioni» → «Fai un'altra simulazione» → «Come sei andato» (Per livello, Per argomento, «Mostra tutti i N argomenti») → «Correzioni». Livelli dell'esito «A1 su 9, A2 su 7, B1 su 14» in tutte e 4 le prove. `v-r4-dettaglio-full-390-light.png`, `v-r4-esito-full-390-light.png`.

### R5 (G1-42/84, G2-47/106) un solo quiz per sfida e simulazione — chiusa
Prova: sfida del giorno con testata (X, tempo, Consegna), barra «1 risposta su 10», frecce e pillola «Domanda 2 di 10» → foglio con griglia; 0 puntini «Vai alla domanda N». Simulazione: stesso foglio «Risposte 2 Saltate 1 Da vedere 27». Foglio misurato a 390/768/1280x800/1280x720: sta tutto nella finestra (ultimo pulsante 32 px sopra il bordo). `v-r5-sfida-quiz-390-light.png`, `v-r15-sim-griglia-1280-dark.png`.

### R15 (G1-18/62, G1-81, G2-89, G2-91, G2-107) ripresa dopo una ricarica; avvio del test: Esc e ricarica — chiusa
Prova: simulazione con 2 risposte sulla domanda 3 → F5 → stessa domanda, 14:59 → 14:57, «2 risposte su 30» (4 combinazioni); X → Esci → chiave tolta, F5 → Home. Scadenza portata nel passato a mano → F5 → «Risultato» consegnato da solo. Sfida del giorno: 1 risposta → F5 → stessa domanda, «1 risposta su 10», 4:58. Allenamento «Domanda 3 di 10» → F5 → «Domanda 3 di 10»; Esc → dialogo; Esci → chiave tolta (390 e 1280). Avvio «Test di livello» dalla Home: Esc → Home, F5 → Home. Impostazioni → Cancella i dati con una sfida a metà: resta solo lo stato vuoto (`ofa_polimi_app_state`), sessionStorage vuoto.

### R26 (G1-15) sfida del giorno lasciata a metà — chiusa (con R15)
Prova: vedi R15, la sfida interrotta da una ricarica riprende dallo stesso punto.

### R18 (G2-86/87/88, G1-75) fuoco sul titolo dopo il cambio di schermata — chiusa
Prova: dopo la consegna della simulazione `document.activeElement` = «Risultato»; alla fine di un allenamento di 10 domande = H2 «Sessione completata» (390/1280, chiaro/scuro). `v-r18-riepilogo-*.png`.

### R17 (G2-26/66, G1-50) spazio da completare disegnato allo stesso modo — chiusa
Prova (390 chiaro): tratti con nome «spazio da completare» e 0 «___» nel testo: test di livello (titolo senza «_____»), allenamento 1/1, sfida 1/1, Segnala con domanda 1/1, dettaglio della simulazione 30/30.

### R19 (G2-67/101) prima pressione di Invio sull'email — chiusa
Prova: 390 chiaro e scuro, email valida + un solo Invio → il passo email sparisce, si passa alla domanda successiva («Domanda 3 di 10»).

### R20 (G2-25) passi d'iscrizione con contatore — chiusa
Prova: al passo email «Su di te · 1 di 7», al passo corso «Su di te · 6 di 7» (`v-r2-corso-prima-390-light.png`).

### R21 (G2-53) titolo «In attesa di collegamento» — chiusa
Prova: Project ID non contiene «In attesa di collegamento», mostra «Salvata su questo dispositivo» (390 chiaro e scuro).

### R22 (G2-55) badge senza unità — chiusa
Prova: Badge mostra «0/100 risposte», «0/300 min» (390 chiaro e scuro).

### R6 (G2-51, G2-79) un solo modulo per i dati personali — chiusa
Prova: 390/1280 chiaro/scuro: Profilo → «Modifica i tuoi dati» (Email PoliMi con «Da verificare», nome con matita, Corso di studi a cascata con «Cambia», Come ci hai conosciuto); Project ID → «Modifica i dati» apre la stessa vista (`?vista=profilo-modifica`). Nel codice i campi email esistono solo nel percorso d'iscrizione (`Onboarding`/`registrazione`) e in `ProfiloModifica`. `v-r6-modulo-1280-dark.png`.

### R7 (G2-81, G2-56) una sola esportazione e una sola cancellazione — chiusa
Prova: Project ID ha «Esporta o cancella i tuoi dati» che porta alle Impostazioni («Esporta i tuoi dati», «Cancella i dati di questo dispositivo»); niente «Cancella dal dispositivo» né «Esporta» in Project ID (4 combinazioni). Nel codice le sole etichette Esporta/Cancella dati stanno in `Impostazioni.tsx` (più «Elimina Project ID» e «Copia i dati su ATLAS», che sono altre azioni).

### R8 (G2-52) una sola schermata Argomenti — chiusa
Prova: ATLAS → Argomenti mostra «Solido» e «Mostra tutti i 31 argomenti», non «Da 85»; `AtlasAnalisi` e `Progressi` montano lo stesso `ProgressiArgomenti` (4 combinazioni).

### R13 (G1-88) selettore di data dell'app in Obiettivi — chiusa
Prova: 390/1280 chiaro/scuro: 0 `select` in Obiettivi; «Scegli la data» apre il foglio «Data del test» con il calendario (lunedì primo, frecce del mese); fuoco su «Sabato 28 novembre 2026, oggi», → e ↓ → «Domenica 6 dicembre 2026»; scelto un giorno di gennaio → «Mancano 45 giorni». `v-r13-calendario-390-dark.png`.

### R16 (G2-15) Segnala dalla domanda — chiusa
Prova: 390/1280 chiaro/scuro: dettaglio della simulazione con 30 «Segnala un errore…»; il primo apre «Segnala un problema» con la domanda già scelta e il suo testo in vista (`domanda=q…` nell'indirizzo); in allenamento → Segnala → Indietro del browser → stessa «Domanda N di 10» con l'esito. `v-r16-segnala-390-light.png`.

### R9 (G1-33/34/35/36, G2-62/63) impaginazione coerente su tablet e computer — chiusa
Prova: 10 viste (Home, Esercizi, Sfide, Percorso, Lezione, Profilo, dettaglio simulazione, Impostazioni, Progressi, Frasi) a 768x1024 e 1280x800, chiaro e scuro: colonna 720 px a 768 e 960 px a 1280 in tutte; titolo a 25/33 px dal bordo della colonna (61/69 dopo la freccia Indietro); barra delle sezioni in alto (y=0) a 1280 in tutte, in basso a 768; niente scorrimento orizzontale, console pulita. `v-r9-*-768-*.png`, `v-r9-*-1280-*.png`.

### R12 (G1-37, G2-73) una sola regola di sfondo — chiusa
Prova: schermate a 1280 chiaro di Percorso e Sfide e a 768 scuro della Lezione: fondo grigio-azzurro (scuro: blu notte) con carte `superficie` col filo in tutte (Percorso, Lezione, Sfide, Home, Esercizi). `v-r9-percorso-1280-light.png`, `v-r9-sfide-1280-light.png`, `v-r9-lezione-dettaglio-768-dark.png`.

### R11 (G2-68, G2-78) pulsanti in basso non fissi su schermi alti — chiusa
Prova: nessun antenato `fixed`/`sticky` del pulsante a 390, 768x1024 e 1280x800 in «Da dove parti» (Continua subito sotto l'ultima riga d'aiuto) e in «Modifica i tuoi dati» (Salva a 1313 px, dopo i campi, raggiunto scorrendo); risultato del test a 1280x800: «Da dove cominciare» con le righe sopra i pulsanti, che seguono il contenuto. `v-r11-da-dove-parti-768-light.png`, `v-r3-risultato-1280-light.png`.

### R14 (G1-61) spiegazioni che citano suggerimenti tolti — chiusa
Prova: q253 («next to me»), q258, q259 («l'unico plurale tra le opzioni»), q261 («over there») hanno spiegazioni coerenti con il testo della domanda nell'app; 0 «suggeriment» in `app/src/data/questions.ts`; nessuna spiegazione che citi una frase con «___» con parole assenti dal testo della domanda (controllo automatico su 613 domande); controllate a mano anche q100, q102, q148, q154, q156, q219, q260 (testi riscritti). `npm run contenuti:valida`: 0 errori, 4 avvisi già noti (duplicate).

### R23 (G2-70) carte «Cos'è l'OFA»: freccia verso la carta blu — chiusa
Prova: landing a 1024 e 1280, chiaro e scuro, sezione «Cos'è l'OFA di inglese?»: quattro carte e la carta blu affiancate senza freccia nel solco. `v-r23-ofa-1024-light.png`.

### R24 (G1-89) selettore dell'argomento alto 37 px nella teoria — chiusa (non riproducibile)
Prova: teoria aperta dalla lezione a 390 chiaro: elenco di tutti i controlli visibili della pagina con lato < 44 px vuoto; la teoria non ha più un selettore d'argomento (righe dell'elenco `min-h-[56px]`, Precedente/Successiva a tutta larghezza). `v-r24-teoria-390-light.png`.

### R25 (G1-14/43, G2-F6) nome non precompilato nella sfida — chiusa (motivo vero)
Prova: Sfide → «Sfida un amico»: campo vuoto con «Il nome che vede…» e segnaposto «Anche un soprannome». Non precompilare il nome dell'iscrizione segue l'Informativa (nome di fantasia nei link condivisi): motivo valido.

### R27 (G1-47) pagina Iscrizioni — chiusa (decisione dell'autore)
Prova: `?vista=admin` mostra «Iscrizioni», password dell'autore, «Scarica tutte le iscrizioni», riga d'aiuto sulla password; resta com'è.

### R28 (G1-79) consenso «comunicazioni» — chiusa
Prova: percorso a 390 chiaro, passo «Termini e privacy · 7 di 7»: una sola casella, non preselezionata, testo «…include le email con le novità all'indirizzo che indichi»; «Continua» spento con «Spunta «Termini e privacy» per continuare.». `v-r28-consenso-390-light.png`.

### R29 (G1-65) «Verifica con un link» — chiusa
Prova: passo email con indirizzo valido: 0 pulsanti «Verifica», 0 richieste a identitytoolkit in tutto il percorso.

### R10 (G1-53, G2-65) un solo indicatore a semicerchio — aperta (difetto nuovo del componente unico)
Unificazione vista: Home, risultato del test di livello, esito e dettaglio della simulazione disegnano lo stesso `components/home/Misuratore.tsx` (arco, tacche, pallino con anello, «Soglia 25» sull'esito); nel codice i soli semicerchi sono questo e i suoi involucri (`MisuratoreEsito`, `Indicatore`, Brand Kit); il «25/30» della landing è un anello intero, altro disegno.
Cosa manca: con valori bassi ma non nulli (circa 1–6 %: Home al 4 %, esito o dettaglio con 1/30) l'estremità tonda dell'arco colorato (`strokeLinecap="round"`, spessore 25,66) sporge sotto il pallino con anello (r 17,45): si vede un «8» (pallino + mezzo tondo sotto). A 0 % e da 2/30 in su il disegno è pulito.
Come riprodurre: Home a 390 con lo stato di prova (probabilità 4 %) chiaro o scuro, oppure `?vista=simulazione-dettaglio&id=h1` con una simulazione salvata da 1/30. Schermate `v-r10-home-zoom-390-dark.png`, `v-r10-dett1-zoom-390-light.png` (2/30 pulito: `v-r10-dett2-zoom-390-light.png`).
Proposta: sotto la soglia in cui l'arco è più corto del pallino non disegnare l'arco colorato (resta il pallino), oppure far partire l'arco con estremità piatta (`butt`) all'inizio.

## Controlli generali (dopo tutte le voci)
- Scorrimento orizzontale: 27 viste + landing a 360, 390, 768, 1280, chiaro e scuro: nessuna con `scrollWidth > clientWidth`; a 360 e 768 nessun elemento visibile oltre il bordo della finestra senza un contenitore che lo ritagli.
- Console: zero errori in tutte le prove di questa verifica (circa 60 sessioni Chromium).
- Niente animazioni decorative nuove: nel codice dell'app solo `animate-spin` (caricamento) e `brand-gira` del brand; nessuna parola vietata nei testi per l'utente.
- `npm --prefix app run lint`: passa. `npm --prefix app test`: 314 superate, 0 fallite, 4 saltate. `npm run contenuti:valida`: 0 errori. Build: passa.
- Non provato: dispositivi reali, lettori di schermo, PWA installata, ATLAS/Google collegati, `npm run check` completo dalla radice.

## Esito
Chiuse 28 voci su 29 (R1–R9, R11–R29; R24 non riproducibile, R25 e R27 con motivo/decisione). Aperta: R10 (estremità dell'arco sotto il pallino con valori bassi).

Nota (G1-75 resto, anello di fuoco 1 px in allenamento/simulazione): con Tab sulle opzioni `OpzioneRisposta` l'anello è `outline 2px solid`; chiusa insieme a R18. Server di prova chiuso alla fine.
