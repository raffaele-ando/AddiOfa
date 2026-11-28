# Rimasti, passo 1: correzioni

Voci con esito «non corretto», «corretto in parte» (parte mancante) o rimandate nei giri 1 e 2 (`giro-1/correzioni.md`, `giro-2/correzioni.md`). Le decisioni dell'autore elencate nel compito si applicano senza lasciarle «da decidere».
Server di prova: `vite preview --port 4310`, Playwright + Chromium. Schermate in `scratchpad/ux/rimasti/`.

## Elenco (R = rimasto)

- R1 (G2-24) chi arriva dalla landing salta «Se non superi…».
- R2 (G2-18, G1-8) passo corso/anno ridisegnato: elenco che non scorre dentro la pagina, anno nello stesso passo.
- R3 (G2-28, G1-11, G1-80, G2-9) argomenti deboli del test nella Home; argomenti del risultato toccabili verso la lezione.
- R4 (G2-36, G2-37) esito e dettaglio della simulazione con la stessa struttura; quota per livello nella composizione.
- R5 (G1-42/84, G2-47/106) un solo quiz per sfida e simulazione: navigazione a pillola con foglio nella sfida.
- R6 (G2-51, G2-79) un solo modulo per i dati personali (Modifica profilo / Project ID → Modifica i dati).
- R7 (G2-81, G2-56) una sola esportazione e una sola cancellazione.
- R8 (G2-52) due schermate Argomenti (Progressi e ATLAS).
- R9 (G1-33/34/35/36, G2-62/63) impaginazione coerente su tablet e computer, larghezza da 768 px.
- R10 (G1-53, G2-65) un solo indicatore a semicerchio.
- R11 (G2-68, G2-78) pulsanti in basso non fissi su schermi alti.
- R12 (G1-37, G2-73) una sola regola di sfondo delle schede.
- R13 (G1-88) selettore di data dell'app in Obiettivi.
- R14 (G1-61) spiegazioni che citano suggerimenti tolti (q253, q258, q259, q261…).
- R15 (G1-18/62, G1-81, G2-89, G2-91, G2-107) sfida, simulazione (e allenamento) riprendono dopo una ricarica; avvio «Test di livello»: Esc e ricarica.
- R16 (G2-15) Segnala: codice/pulsante della domanda nella correzione.
- R17 (G2-26/66, G1-50) spazio da riempire disegnato allo stesso modo nel test e altrove.
- R18 (G2-86/87/88, G1-75) fuoco sul titolo dopo il cambio di schermata (riepilogo allenamento, risultato simulazione).
- R19 (G2-67/101) prima pressione di Invio sull'email.
- R20 (G2-25) passi d'iscrizione senza indicazione di quanti ne mancano.
- R21 (G2-53) titolo di stato «In attesa di collegamento».
- R22 (G2-55) badge accuratezza «10/100».
- R23 (G2-70) carte «Cos'è l'OFA»: freccia verso la carta blu.
- R24 (G1-89) selettore dell'argomento alto 37 px nella teoria.
- R25 (G1-14/43, G2-F6) nome non precompilato nella sfida.
- R26 (G1-15) sfida del giorno lasciata a metà rigiocabile.
- R27 (G1-47) pagina Iscrizioni: resta com'è (decisione dell'autore).
- R28 (G1-79) consenso «comunicazioni»: chiuso nel giro 2 (voce 2), testo della casella.
- R29 (G1-65) «Verifica con un link»: chiuso nel giro 2 (voce 7).

## Registro

### R14 spiegazioni con suggerimenti tolti — corretto
Cercato in tutte le spiegazioni («suggeriment», «parentes», «indicazion», «hint», «dice '»): solo q253, q258, q259, q261 citavano il suggerimento tolto. Riscritte nella fonte con il contesto che la frase dà ora («next to me», «over there») o con «l'unico singolare/plurale tra le opzioni».
File: `contenuti/spiegazioni/q241-q330.json`, rigenerato `app/src/data/questions.ts` (`npm run contenuti`: 613 domande).
Verifica: `npm run contenuti:valida` 0 errori (4 avvisi già presenti, duplicate); `grep suggeriment app/src/data/questions.ts` → 0.

### R1 chi arriva dalla landing salta «Se non superi…» — corretto
`cammino` ha l'opzione `senzaPain`; App apre il percorso con `daLanding` solo dalla landing (Home e «Test di livello» no). Il primo passo diventa «Arrivi al test…», con la freccia che torna alla landing; dopo una ricarica la sequenza resta la stessa (`daLanding` salvato in `addiofa_percorso_in_corso`).
File: `app/src/components/funnel-logica.ts`, `app/src/components/Onboarding.tsx`, `app/src/App.tsx`.
Verifica: Playwright (`t_percorso.py`) a 390 e 1280, chiaro e scuro: landing → «Inizia il test» → primo testo «Arrivi al test» (nessun «Se non superi»); Indietro → landing. Console pulita, niente scorrimento orizzontale.

### R2 passo corso/anno ridisegnato — corretto
`ElencoCorsi` non ha più un riquadro che scorre: l'elenco scorre con la pagina, il campo «Cerca il tuo corso» resta attaccato in alto (sticky); tolta l'illustrazione del passo. L'anno sta nello stesso passo, fermo nel piè di pagina: le pillole ci sono sempre (spente e tratteggiate finché manca il corso, con «Prima scegli il corso» accanto alla domanda), quindi la schermata non cambia forma. `Segmenti` ha la prop `disabled`.
File: `app/src/screens/extra/progetto/registrazione.tsx`, `app/src/components/ui.tsx`, `app/src/components/Onboarding.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: `overflow-y` dell'elenco «visible» (scrollHeight = clientHeight, 882 px), «Non trovo il mio corso» raggiungibile scorrendo la pagina e non coperto; anni [spenti] → dopo il corso [accesi]; tocco sull'anno → passo dopo. Schermate `r2-corso-prima-390-light.png`, `r2-corso-scelto-390-dark.png`.

### R3 argomenti del test nella Home e toccabili nel risultato — corretto
Il risultato del test salva `argomentiDeboli` (grammarTopic, dal più sbagliato). Nel risultato ogni argomento è un pulsante che salva il risultato e apre la sua lezione (Indietro → Home), con la riga «Tocca un argomento per aprire la sua lezione. Li ritrovi anche nella Home.». Nella Home una sezione «Dal test di livello» (stesse righe di «Prossima lezione», al massimo tre, sparisce quando sono imparati) sopra «Prossima lezione».
File: `app/src/types.ts`, `app/src/components/Onboarding.tsx`, `app/src/App.tsx`, `app/src/components/Menu.tsx`, `app/src/components/home/Lezione.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: 3 argomenti toccabili; tocco → lezione dell'argomento (es. «Deduzione, Lezione 26 di 31»); Indietro → Home con «Dal test di livello». Schermate `r3-risultato-390-light.png`, `r3-home-1280-dark.png`.

### R10 un solo indicatore a semicerchio — corretto
L'indicatore della Home (`components/home/Misuratore.tsx`) è l'unico: ha in più `testo` (numero al posto della percentuale), `soglia` (segno che attraversa l'arco con «Soglia 25» appena fuori) e `ariaLabel`. Lo usano la Home, il risultato del test di livello (prima: arco grigio a 220° con «<1%» enorme), l'esito e il dettaglio di una simulazione (`MisuratoreEsito` ora è un involucro: «21/30», etichetta colorata «Superata»/«Sotto la soglia», colore dell'esito). Anche `Misuratore` del Brand Kit e il vecchio `Indicatore` disegnano lo stesso componente. Tolto il bollino doppio sotto l'arco dell'esito (l'esito è scritto sotto il numero).
File: `app/src/components/home/Misuratore.tsx`, `app/src/components/esito/MisuratoreEsito.tsx`, `app/src/components/esito/RiepilogoEsito.tsx`, `app/src/components/Onboarding.tsx`, `app/src/brand/componenti.tsx`, `app/src/components/home/Indicatore.tsx`.
Verifica: Playwright 360/390/1280 chiaro e scuro: dettaglio `r10-dettaglio-360-light.png`, esito `r4-esito-1280-light.png`, risultato del test `r3-risultato-*.png`; console pulita, niente scorrimento orizzontale.

### R4 esito e dettaglio della simulazione con la stessa struttura; quota per livello — corretto
Nuovo `components/esito/ComeSeiAndato.tsx`: «Come sei andato» con «Per livello» (A1, A2, B1) e «Per argomento, dal più debole» (5, poi «Mostra tutti i N argomenti»), e `AzioniEsito` («Vedi le correzioni», «Fai un'altra simulazione»). Esito e dettaglio ora hanno lo stesso ordine: riepilogo con misuratore → tessere → confronto → azioni → come sei andato → correzioni. Il dettaglio ricava livelli e argomenti dai log (o dal banco per i salvataggi senza livello). «Rifai la simulazione» (che avviava altre 30 domande) si chiama «Fai un'altra simulazione».
Quota per livello: `selectExamQuestions` usa `quotePerLivello` (proporzioni del banco, resti più grandi: oggi 9 A1, 7 A2, 14 B1), senza toccare il testo delle domande; prova unitaria nuova in `tests/unit/diagnostico.test.ts`.
File: `app/src/components/esito/ComeSeiAndato.tsx` (nuovo), `app/src/components/esito/EsitoSimulazione.tsx`, `app/src/screens/extra/studio/SimulazioneDettaglio.tsx`, `app/src/lib/exam.ts`, `app/tests/unit/diagnostico.test.ts`.
Verifica: Playwright (`t_sim.py`) 390/1280 chiaro/scuro: dettaglio e esito contengono le stesse sezioni (Come sei andato, Per livello, Per argomento, Vedi le correzioni, Fai un'altra simulazione, Soglia 25); livelli dell'esito «A1 su 9, A2 su 7, B1 su 14» in tutte e 4 le prove; `npm test` 314 superate.

### R5 un solo quiz per sfida e simulazione — corretto
Nuovo `components/quiz/QuizInCorso.tsx`: testata (Esci, tempo, Consegna), barra «N risposte su M», domanda con `OpzioneRisposta` A–D, frecce e pillola «Domanda N di M» che apre il foglio con la griglia (Risposte / Saltate / Da vedere, tessere da 48 px, Consegna). La simulazione e le sfide (giorno e duello) usano lo stesso componente: niente più puntini da 18 px né opzioni disegnate a parte nella sfida; la sfida tiene anche le domande viste (saltate). Nella sfida una riga sopra la domanda dice il tipo («Sfida del giorno», «Duello con…»).
File: `app/src/components/quiz/QuizInCorso.tsx` (nuovo), `app/src/components/ExamMode.tsx`, `app/src/screens/extra/sfide/SfidaGioco.tsx`.
Verifica: Playwright (`t_ripresa.py`) 390/1280 chiaro/scuro: nella sfida 0 elementi «Vai alla domanda N», pillola «Domanda 2 di 10» → foglio con griglia 5x2 (`r5-sfida-griglia-390-dark.png`); simulazione con griglia «Risposte 2 Saltate 1 Da vedere 27» (`r15-sim-griglia-*.png`). Console pulita.

### R15 sfida, simulazione e allenamento riprendono dopo una ricarica; avvio del test: Esc e ricarica — corretto
Simulazione: il provider ha `fotografaExam`/`riprendiExam` (id, inizio, ordine delle opzioni per domanda); ExamMode salva in `addiofa_simulazione_in_corso` foto, scadenza, risposte, domanda, viste e tempi a ogni risposta e cambio di domanda; App riapre la simulazione dopo una ricarica e il tempo continua dalla stessa scadenza (se è passata, si consegna da sola). Sfida: `addiofa_sfida_in_corso` (domande dal seme, risposte, scadenza, domanda, viste). Allenamento: `addiofa_allenamento_in_corso` (modalità, filtro, domande con l'ordine delle opzioni, domanda, riepilogo fin qui). Tutte e tre si tolgono alla consegna/fine e uscendo con la X; «Cancella i dati» le toglie. Tolti i `beforeunload` (non si perde più niente). Avvio «Test di livello» dalla Home: Esc sulla prima schermata torna alla Home (con un foglio aperto lo chiude il foglio); la ricarica porta alla Home.
File: `app/src/access/provider.ts`, `app/src/access/localProvider.ts`, `app/src/components/ExamMode.tsx`, `app/src/screens/extra/sfide/SfidaGioco.tsx`, `app/src/components/LearnMode.tsx`, `app/src/App.tsx`, `app/src/screens/Impostazioni.tsx`, `app/src/components/Onboarding.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: simulazione con 2 risposte sulla domanda 3 → F5 → stessa domanda, tempo 14:57 (prima 14:59), «2 risposte»; X → Esci → chiave tolta, F5 → Home. Sfida del giorno con 1 risposta → F5 → stessa domanda, 4:58, «1 risposta su 10». Allenamento «Domanda 3 di 10» → F5 → «Domanda 3 di 10»; Esc → dialogo; Esci → chiave tolta. Avvio test: Esc → Home; F5 → Home. Console pulita.

### R18 fuoco sul titolo dopo il cambio di schermata — corretto
Il risultato della simulazione porta il fuoco su «Risultato» (`EsitoSimulazione`), il riepilogo dell'allenamento su «Sessione completata» (`FineSessione` in `LearnMode`); le domande del test di livello lo facevano già.
File: `app/src/components/esito/EsitoSimulazione.tsx`, `app/src/components/LearnMode.tsx`.
Verifica: Playwright dopo la consegna `document.activeElement.textContent` = «Risultato» (4 combinazioni).

### R9 impaginazione coerente su tablet e computer — corretto
Una sola colonna per tutte le schermate (`--colonna` in `index.css`): telefono tutta la finestra, da 640 px 720 px (a 768 px la larghezza si usa: 720 su 768), da 1024 px 960 px per TUTTE le schede (prima solo la Home, le altre 480). Dentro, il contenuto delle pagine riempie la colonna con lo stesso margine (`.contenuto`, `px-6 lg:px-8`): Pagina comune, Esercizi, Sfide, Teoria, Progressi, esito della simulazione. I passi a tutto schermo (test, allenamento, simulazione, sfide, pagine legali) stanno in 640 px al centro (`.contenuto-stretto`, `.px-centrato` in `Screen`). Da 1024 px la barra delle sezioni sale in alto con marchio, Home/Esercizi/Sfide e profilo in TUTTE le schede (prima solo la Home aveva la barra in alto); sotto i 1024 px resta in basso.
File: `app/src/index.css`, `app/src/components/Layout.tsx`, `app/src/components/Navigazione.tsx`, `app/src/components/Menu.tsx`, `app/src/App.tsx`, `app/src/screens/extra/ui.tsx` (Pagina, TestataScheda), `app/src/components/ui.tsx` (Screen), `app/src/screens/Esercizi.tsx`, `app/src/screens/extra/sfide/scheda.tsx`, `app/src/screens/Theory.tsx`, `app/src/components/StatsMode.tsx`, `app/src/components/esito/EsitoSimulazione.tsx`, `app/src/components/LearnMode.tsx`, `app/src/components/quiz/QuizInCorso.tsx`, `app/src/screens/extra/sfide/SfidaGioco.tsx`.
Verifica: Playwright (`t_layout.py`) a 768x1024 e 1280x800, chiaro e scuro, 10 viste (Home, Esercizi, Sfide, Percorso, Lezione, Profilo, dettaglio simulazione, Impostazioni, Progressi, Frasi): colonna 720 px a 768 e 960 px a 1280 in tutte; titolo delle schede a 25 px (768) / 33 px (1280) dal bordo della colonna (dopo la freccia 61/69); barra in alto (y=0) a 1280 in tutte, in basso a 768; console pulita, niente scorrimento orizzontale. Schermate `r9-*-768-*.png`, `r9-*-1280-*.png`.

### R12 una sola regola di sfondo — corretto
Tutte le pagine hanno il fondo grigio-azzurro (`bg-fondo`) con le carte bianche col filo (`bg-superficie border-linea`): Pagina comune (prima bianca senza `velata`: Lezione, Percorso, Simulazioni, Frasi…), Home, Esercizi, Sfide, Teoria, esito; le carte grigie (`superficie-2`) di Percorso, Lezione, Simulazioni, esito/dettaglio, Esercizi e `Carta` di `home/comune` diventano bianche col filo.
File: `app/src/screens/extra/ui.tsx`, `app/src/components/home/comune.tsx`, `app/src/screens/extra/studio/{comune,Percorso,LezioneDettaglio,Simulazioni}.tsx`, `app/src/components/esito/{RiepilogoEsito,TessereEsito,ConfrontoPrecedente,CorrezioniComplete,ComeSeiAndato,EsitoSimulazione}.tsx`, `app/src/screens/Esercizi.tsx`, `app/src/components/Menu.tsx`, `app/src/screens/Theory.tsx`, `app/src/components/Layout.tsx`.
Verifica: stesse prove di R9; schermate `r9-percorso-1280-light.png`, `r9-lezione-dettaglio-768-dark.png`, `r9-esercizi-1280-light.png`.

### R11 pulsanti in basso non fissi su schermi alti — corretto
Nuovo `hooks/useSchermoAlto.ts` (da 640 px di larghezza e 640 di altezza). `Pagina` e `Screen` mettono il piè di pagina subito dopo il contenuto su questi schermi; sul telefono resta fisso. Eccezione voluta: il passo corso/anno (`piedeFisso`), dove l'anno deve restare in vista sotto l'elenco lungo. Il modulo dei dati (R6) ha Salva/Annulla subito sotto i campi.
File: `app/src/hooks/useSchermoAlto.ts` (nuovo), `app/src/screens/extra/ui.tsx`, `app/src/components/ui.tsx`, `app/src/components/Onboarding.tsx`.
Verifica: Playwright Modifica profilo / risultato del test a 1280x800: pulsante subito sotto il contenuto (`r11-modifica-1280-dark.png`, `r3-risultato-1280-*.png` con «Da dove cominciare» visibile sopra i pulsanti); a 390 il pulsante resta in fondo.

### R6 un solo modulo per i dati personali — corretto
«Modifica i tuoi dati» (`ProfiloModifica.tsx`) è ora l'unico modulo: email (con il nome ricavato e la matita), percorso di studi con la cascata dell'iscrizione (scuola, sede, livello, corso, anno), provenienza e consenso. Si apre dal Profilo e da Project ID («Modifica i dati» porta alla stessa schermata `profilo-modifica`). Tolti il campo libero «Corso di studi» e il secondo modulo dentro Project ID. Se l'iscrizione è collegata a un Project ID valgono le stesse regole di prima (email e consensi non si cambiano da qui).
File: `app/src/screens/extra/profilo/ProfiloModifica.tsx`, `app/src/screens/extra/progetto/ProjectId.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: da Profilo → «Modifica i tuoi dati» con Email PoliMi, Corso di studi (cascata), Come ci hai conosciuto; da Project ID → stessa vista (`?vista=profilo-modifica`). `r6-modulo-390-light.png`.

### R7 una sola esportazione e una sola cancellazione — corretto
Restano solo quelle delle Impostazioni («Esporta i tuoi dati: progressi, profilo e iscrizione in un file», «Cancella i dati di questo dispositivo», che toglie anche iscrizione, collegamento e i salvataggi a metà). In Project ID la sezione «Esporta e cancella» spiega che si fanno lì e porta alle Impostazioni; tolti «Esporta» (JSON da copiare) e «Cancella dal dispositivo». Con l'accesso a Project ID resta «Copia i dati su ATLAS» (i dati del server, che le Impostazioni non hanno) accanto a «Elimina Project ID». Allineati Informativa e Cookie (dove si esporta e si cancella).
File: `app/src/screens/extra/progetto/ProjectId.tsx`, `app/src/screens/Impostazioni.tsx`, `app/src/legal/privacy.ts`, `app/src/legal/cookie.ts`.
Verifica: Playwright: Project ID → «Esporta o cancella i tuoi dati» → Impostazioni con «Esporta i tuoi dati»; in Project ID non c'è più «Cancella dal dispositivo». Nota: testo legale toccato, la revisione di un professionista resta consigliata.

### R8 una sola schermata Argomenti — corretto
ATLAS → Argomenti mostra lo stesso componente di Progressi → Argomenti (`ProgressiArgomenti`): stesso radar, stessa legenda («Solido / Da migliorare / Da ripassare»; sparito «Da 85%»), stesso elenco che apre la lezione.
File: `app/src/screens/extra/progetto/AtlasAnalisi.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: ATLAS → Argomenti contiene «Solido» e «Mostra tutti i 31 argomenti», non contiene «Da 85».

### R13 selettore di data dell'app in Obiettivi — corretto
`CampoData` non usa più tre `<select>` nativi: un pulsante con la data scritta in italiano («Venerdì 15 gennaio 2027», o «Scegli la data») apre un foglio dell'app con il calendario del mese (lunedì per primo, giorni da 44 px, oggi con il cerchio, scelto pieno, frecce per il mese; con la tastiera le frecce si muovono fra i giorni). Valore e anni ammessi come prima.
File: `app/src/screens/extra/profilo/CampoData.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro: 0 `select` in Obiettivi; all'apertura fuoco su «Sabato 28 novembre 2026, oggi»; → e ↓ portano a «Domenica 6 dicembre 2026»; scelto un giorno di gennaio → «Mancano 45 giorni». `r13-calendario-390-dark.png`.

### R16 Segnala dalla domanda — corretto
Ogni correzione (esito e dettaglio della simulazione) e il riscontro dell'allenamento hanno «Segnala un errore in questa domanda» (44 px): apre «Segnala un problema» con la domanda già scelta (testo della domanda in vista, tipo «Domanda», segnaposto «Scrivi cosa non torna in questa domanda.»). Dall'allenamento e dall'esito la schermata si apre sopra la sessione (come la teoria): Indietro dell'app o del browser torna alla stessa domanda con l'esito.
File: `app/src/components/esito/CorrezioniComplete.tsx`, `app/src/components/esito/EsitoSimulazione.tsx`, `app/src/components/ExamMode.tsx`, `app/src/components/LearnMode.tsx`, `app/src/screens/extra/studio/SimulazioneDettaglio.tsx`, `app/src/screens/extra/servizi/Segnala.tsx`, `app/src/App.tsx`.
Verifica: Playwright 390/1280 chiaro/scuro (`t_segnala.py`): dettaglio con 30 collegamenti; il primo apre Segnala con `domanda=q…` nell'indirizzo; in allenamento → Segnala → Indietro del browser → stessa «Domanda N di 10» con «Avanti». `r16-segnala-390-light.png`. Console pulita.

### R17 spazio da completare disegnato allo stesso modo — corretto
`TestoDomanda` (in `screens/extra/studio/comune.tsx`, prima `ConVuoto` solo nel test di livello) disegna «_____» come tratto blu con nome accessibile «spazio da completare» ovunque c'è il testo di una domanda: test di livello, allenamento (domanda e riepilogo «Da riprendere»), simulazione e sfide (`QuizInCorso`), correzioni, Segnala. Le opzioni erano già uguali (`OpzioneRisposta`, giro 2).
File: `app/src/screens/extra/studio/comune.tsx`, `app/src/components/Onboarding.tsx`, `app/src/components/LearnMode.tsx`, `app/src/components/quiz/QuizInCorso.tsx`, `app/src/components/esito/CorrezioniComplete.tsx`, `app/src/screens/extra/servizi/Segnala.tsx`.
Verifica: Playwright: nel test il titolo della domanda non contiene più «_____» e ha il tratto; nel dettaglio della simulazione 30 tratti su 30 correzioni.

### R19 prima pressione di Invio sull'email — corretto
Il campo email del percorso sta in un `<form>`: Invio fa come «Continua» (salva e va avanti, oppure mostra l'errore e rimette il fuoco nel campo).
File: `app/src/components/Onboarding.tsx`.
Verifica: Playwright 390 chiaro/scuro: email valida + un solo Invio → passo successivo.

### R20 passi d'iscrizione con il loro contatore — corretto
L'etichetta dei passi «Su di te» dice quanti sono e a che punto si è («Su di te · 1 di 7»), senza cambiare l'ordine del percorso (decisione dell'autore sulle richieste sparse).
File: `app/src/components/Onboarding.tsx`.
Verifica: Playwright: al passo email «Su di te · 1 di 7».

### R21 titolo «In attesa di collegamento» — corretto
Senza gergo: «Salvata su questo dispositivo» quando ATLAS non è collegato, «Da inviare» quando si riprova; il dettaglio resta. Prova unitaria aggiornata.
File: `app/src/lib/progetto/coda.ts`, `app/tests/unit/progetto-coda.test.ts`.
Verifica: Project ID non contiene più «In attesa di collegamento»; `npm test` verde.

### R22 badge con numeri senza unità («10/100») — corretto
I numeri dei badge hanno l'unità accanto: «10/100 risposte» (accuratezza sotto le 100 risposte), «45/80 %» (accuratezza), «8/300 min» (ore di studio).
File: `app/src/lib/profilo/badge.ts`, `app/src/screens/extra/profilo/Badge.tsx`.
Verifica: Playwright Badge: «0/100 risposte», «0/300 min».

### R23 carte «Cos'è l'OFA»: freccia nel solco — corretto
Tolta la freccia che galleggiava fra la quarta carta e la carta blu (a 1024 px e oltre); la carta blu si riconosce già per colore e azione.
File: `app/src/screens/landing/SeNonSuperi.tsx`.

### R24 selettore dell'argomento alto 37 px nella teoria — non riprodotto
Misurati tutti i bersagli visibili della teoria aperta dalla lezione a 390: nessuno sotto i 44 px (le righe dell'elenco della teoria sono `min-h-[56px]`, i chip di livello non sono pulsanti).
Verifica: Playwright, elenco dei controlli con larghezza o altezza < 44: vuoto.

### R25 nome non precompilato nel link di sfida — resta così (regola dell'Informativa)
Non è una mancanza: l'Informativa (§ minori e sfide) chiede un nome di fantasia perché il nome finisce nel link condiviso; il campo lo dice («Il nome che vede il tuo amico», «Anche un soprannome») e ricorda il nome usato l'ultima volta. Precompilare il nome vero dell'iscrizione andrebbe contro quella regola.

### R26 sfida del giorno lasciata a metà — corretto con R15
Ora una sfida interrotta (ricarica, scheda chiusa) riprende dallo stesso punto; uscire con la X resta una scelta esplicita («La partita non viene salvata. Potrai rigiocarla da capo.»).

### R27 pagina Iscrizioni — resta com'è (decisione dell'autore: strumento dell'autore, unica richiesta era separarla).
### R28 consenso «comunicazioni» e R29 «Verifica con un link» — già chiusi nel giro 2 (voci 2 e 7).

### In più (trovato verificando)
- Teoria: tolto il riquadro «1» in alto a destra (ripeteva «Lezione 1 di 31» e sembrava un pulsante, come già nel dettaglio della lezione). File: `app/src/screens/Theory.tsx`.
- Correzioni: numero e spiegazione su `superficie-2` (con le carte ora bianche erano invisibili). File: `app/src/components/esito/CorrezioniComplete.tsx`.
- Da segnalare ai contenuti (non toccato): il testo di q7 contiene apici spaiati («_____ did Anna buy that jacket?' - 'Last Saturday.»).

## Stato finale del passo 1
Tutte le voci R1–R29 hanno un esito: corrette R1–R23, R26 (con R15); R24 non riprodotta (misurata); R25 resta per la regola dell'Informativa sui nomi nei link; R27 per decisione dell'autore; R28–R29 già chiuse nel giro 2.
- `npm --prefix app run lint`: passa. `npm --prefix app test`: 318 prove, 314 superate, 0 fallite, 4 saltate (nuova prova sulla quota per livello). `npm --prefix app run build`: passa. `npm run contenuti:valida`: 0 errori.
- Chromium (Playwright): giro di 27 viste + landing a 360, 390, 768, 1280, chiaro e scuro: zero errori in console, zero scorrimento orizzontale; prove mirate voce per voce (script `t_*.py` nello scratchpad `pw/`).
- Non provato: dispositivi reali, lettori di schermo veri, PWA installata, ATLAS e accesso Google collegati (non configurati: «Copia i dati su ATLAS» non si è potuta provare), `npm run check` completo dalla radice.
