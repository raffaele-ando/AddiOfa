# Giro 2: colore, contrasto, tema scuro, stati

Lavoro in pausa su richiesta dell'utente. Difetti confermati finora: 0 alti, 0 medi, 0 bassi.

## Difetti
- [bassa, da riverificare] ricco-home-400-scuro: il banner «In linea» ha fondo #1E3647 (grigio-azzurro, misurato sull'immagine), mentre la tinta della fascia alta nel sistema è #032F25 (`alto-tinta`); in chiaro è verde come le altre → stessa tinta delle altre fasce in scuro, se il confronto con le pillole «Superata» lo conferma (causa trovata nel codice: components/home/Stima.tsx:24-27, `dark:bg-[color-mix(… 12%, superficie-2)]` al posto di `alto-tinta`, `medio-tinta`, `basso-tinta`; vale per tutte e quattro le fasce). Prova: una sola misura; manca il confronto con gli altri banner e pillole in scuro.

Letto finora solo ricco-home: per il resto a posto a occhio (livelli viola, barre ambra 50/85, soglia 70 % etichettata nel grafico, stessa gerarchia nei due temi). Da riguardare insieme a home e a 1280.

## Stato

**Letto:** `SISTEMA.md`, `elementi.py`, `giro-1-colore.md`, `REGISTRO.md` (inizio), token in `app/src/index.css`.

**Guardato:** ricco-home a 400 px, chiaro e scuro. In chiaro solo fino a «Simulazione» (sotto manca «Andamento»); in scuro per intero, fino alla barra in basso.

**Catturato ma non ancora guardato** (cartella `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-colore`, può sparire con la sessione):
- `a/`: ricco-esercizi, solo a 400.
- `g1/`: landing, test-iniziale, home, completa-profilo, esercizi, prontuario, a 400 e 1280 nei due temi. Mancano esercizi-400-chiaro e esercizi-1280-scuro (non raggiunte).
- `g2/`: frasi, allenamento, sfide, classifica, amici, condividi, a 400 e 1280 nei due temi.
- Misura automatica del contrasto su questi due gruppi e su `a/`: nessun testo sotto soglia fra quelli misurabili (fondo pieno). Non vale per il testo sopra la foto della landing.

**Da catturare e guardare:** gruppi 3-10 di `lancia.sh` (sfida-accetta, lezione, percorso, simulazioni, simulazione-dettaglio, simulazione-esame, simulazione-risultato, progressi, profilo, profilo-modifica, obiettivi, badge, impostazioni, faq, segnala, community, noi, agora, project-id, atlas, stato-vuoto, offline, avvio, iscrizioni-admin, legale-privacy; tutte le altre ricco-*; foglio-stima, foglio-sfide, teoria-lezione, risposta-data, sfida-gioco, conferma-uscita, onboarding-2), 400 e 1280, due temi. Il gruppo 3 era partito ed è stato fermato senza risultati.

**Schermate non raggiunte per caso:** ricco-sfide-400 (due temi), esercizi-400-chiaro, esercizi-1280-scuro. Il pulsante risulta «non visibile», ma nella foto di ricco-sfide-400-scuro la barra in basso c'è: probabile attesa troppo breve dello strumento, non un difetto dell'app (non verificato). Si ripetono da sole.

**Stati, tutti da provare:** fuoco con Tab, premuto, spento, scelto, risposta giusta e sbagliata, campi con errore, fogli e finestre aperte; intera landing con lo scorrimento e contrasto del testo sulla foto misurato dai pixel.

**Prossimo passo:** guardare le immagini di `g1/` e `g2/` (chiaro e scuro affiancati), scrivere i difetti, ripetere le quattro non raggiunte, poi riprendere `lancia.sh` dal gruppo 3, infine gli stati. Ricontrollare anche che gli alti e medi del giro 1 siano davvero chiusi.

---

# Seguito del giro 2 (build con tema grigio, copiato dalle note del revisore)

# Revisione colore, giro 2: risultati parziali e piano per finire

La modalità piano è scattata a metà lavoro: `docs/lavoro/revisione-design/giro-2-colore.md` NON è aggiornato (contiene ancora le note della vecchia build). Le righe qui sotto vanno copiate lì. Build: 4184. Serie a 400 px: 120 viste, 0 difetti automatici (contrasto, console, non raggiunte).

## Difetti confermati (immagine + codice)
- [media] esercizi, sfide, simulazioni, ricco-classifica, ricco-badge-400-scuro: bordo blu sulle card in evidenza (misurato #415883 su #1C1C1E in Esercizi); SISTEMA: «nel tema scuro nessun fondo, tinta o bordo è blu» → bordo `linea`; il blu resta a scelta e fuoco (screens/Esercizi.tsx:100, screens/extra/ui.tsx:87, servizi/componenti.tsx:50)
- [media] ricco-progressi (e ricco-badge) contro ricco-sim-superata, simulazione-risultato e home, entrambi i temi: la barra di A1/A2/B1 è viola in Progressi e Badge, blu in Risultato e home; la regola nuova vuole blu tutte le barre dei dati → barra blu, viola solo pillola e icona (profilo/PanoramicaProgressi.tsx:209, profilo/Profilo.tsx:123, gruppo livello nei Badge)
- [media] ricco-simulazioni e home-400-scuro: la fascia media perde il giallo: 24 e 21 su 30 sono bianchi con pillola grigia e icona bianca, mentre 28 è verde e 17 rosso; in Progressi le stesse prove sono barre gialle. In home manca anche in chiaro → icona della pillola su punto pieno `medio-pieno`/`medio-su`, come il banner della home (studio/Simulazioni.tsx:29, home/Simulazione.tsx:41-43)
- [bassa] ricco-percorso-400-entrambi: «Imparata» verde, ma non è un esito secondo SISTEMA → blu pieno con spunta (studio/Percorso.tsx:15)
- [bassa] ricco-badge-400-scuro: «Ottenuto» blu con spunta verde, due colori per uno stato → spunta blu (profilo/Badge.tsx)
- [bassa] ricco-progressi-400-chiaro: la legenda «Sotto soglia» è grigia, le barre a cui si riferisce sono rosse e gialle → un punto rosso e uno giallo in legenda (PanoramicaProgressi.tsx)
- [bassa] esercizi, sfide, simulazioni-400-chiaro: card in evidenza con fondo azzurro; l'indicazione «card sempre neutre» la esclude, SISTEMA vieta solo i colori d'esito → decidere e scriverlo in SISTEMA
- [bassa] allenamento-400-entrambi (nessuna risposta scelta): pulsanti di sicurezza spenti ma barrette ancora blu → `testo-tenue` da spenti (LearnMode.tsx)

## Da riverificare a schermo (visti solo nel codice)
- [media?] calendario: giorno scelto e non studiato = solo cerchio tinta (1,19:1 in scuro), senza anello → anello come negli altri casi (ProgressiCalendario.tsx:102-106)
- [media?] NOI con classifica collegata: il 3º posto è rosso pieno, il 1º usa `medio` e non `oro` → rosso solo agli esiti (progetto/Noi.tsx:26)
- [media?] landing scura: bordo blu nel passo scelto e nella carta «Con AddiOFA» (landing/Passi.tsx:34, landing/SeNonSuperi.tsx:56)
- [bassa?] griglia dell'esame: «Saltata» usa oro e tinta gialla, che non è un esito né un premio (QuizInCorso.tsx:109,121)

## A posto a 400 px
Guardate in coppia: test-iniziale, completa-profilo, prontuario, frasi, amici, condividi, sfida-accetta, lezione, simulazione-esame, simulazione-dettaglio. Solo scuro: calendario, ricco-progressi-argomenti, ricco-atlas, ricco-obiettivi, foglio-stima, conferma-uscita, segnala, onboarding-2, teoria-lezione. Solo chiaro: project-id. Risposta giusta/sbagliata nei due temi: si distingue bene (bordo, cerchio pieno, icona, parola).

## Passi per finire
1. Copiare queste righe in `giro-2-colore.md`.
2. Guardare le altre schermate a 400: profilo, profilo-modifica, impostazioni, faq, community, noi, agora, atlas, stato-vuoto, offline, avvio, iscrizioni-admin, legale-privacy, obiettivi, badge, foglio-sfide, sfida-gioco, ricco-home, ricco-esercizi, ricco-amici, ricco-lezione, ricco-profilo, e il tema mancante di quelle viste in uno solo.
3. Guardare le serie 1280, 360 e 768.
4. Landing intera scorrendo con Playwright, contrasto sulla foto misurato dai pixel.
5. Stati: fuoco con Tab, premuto, spento, scelto, errori dei campi, timer giallo e rosso, fogli e finestre; e i quattro «da riverificare».
6. Controllare che gli alti e i medi del giro 1 siano chiusi; conteggio finale.
