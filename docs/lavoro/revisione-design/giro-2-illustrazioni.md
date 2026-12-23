# Giro 2 · Illustrazioni e icone

**IN PAUSA su richiesta dell'utente. Nessun giudizio visivo ancora dato:** tavole e catture sono fatte in parte, ma le immagini non sono state ancora aperte. Difetti confermati finora: 0.

## Indizi (da riverificare tutti)
Vengono da misure del riquadro e dalla lettura del codice, non dall'occhio. Non sono difetti finché non si vedono sullo schermo.

- [da riverificare, forse bassa] due clessidre diverse: `attesa-caricamento` (caricamenti: LearnMode r. 255, ExamMode r. 371, SfidaGioco r. 202) con inchiostro 39x66 a 96 px, `attesa` (SfidaRisultato r. 117, SfidaAccetta r. 82) 49x82 → se si vede la differenza, un solo disegno.
- [da riverificare, forse bassa] peso ottico diverso a parità di 96 px: `progressi-statistiche` 63x54 e `messaggi` 89x38 contro `documento-in-corso` 87x86 e `documento-completato` 82x87 → uniformare i riquadri dei disegni.
- [da riverificare, forse bassa] fine attività con due disegni di festa: `celebrazione` (duello vinto, sfide/comuni.tsx r. 119) e `celebrazione-fiocco` (fine allenamento, LearnMode r. 714; sfida del giorno alta, SfidaRisultato r. 117) → decidere se la distinzione si capisce.
- [da riverificare] icona `duello` = `user-round-plus` («aggiungi utente»): usata anche su «Accetta la sfida» (SfidaAccetta r. 125) e «Inizia» (SfidaGioco r. 257), dove non si aggiunge nessuno.
- [da riverificare] `ricerca-scintille` (lente, vuol dire «nessun risultato») anche per «Nessuna preferita» e «Nessuna frase imparata» (Frasi.tsx r. 28 e 30) e «Correzioni non salvate» (SimulazioneDettaglio r. 125), dove nessuno ha cercato.
- [da riverificare] `documento-completato` in SfidaAccetta r. 93: controllare quale stato dice e se il disegno è giusto.
- [da riverificare] `successo` (coppa) in tre posti: NOI, Classifica vuota (Classifica.tsx r. 69), StatistichePezzi r. 46: una coppa su uno stato vuoto può sembrare un premio.

## Stato
**Fatto**
- Lette le regole (SISTEMA.md, aggiornamento di ILLUSTRAZIONI.md), il giro 1 e REGISTRO.md.
- Trovato dove il codice usa ogni disegno: 36 nomi usati, più `mondo-globo` (raggiungibile solo come parametro di StatoVuoto.tsx).
- Generate le tavole di tutti i 37 disegni, chiaro e scuro, e misurato l'inchiostro a 96 px. **Non ancora guardate.**
- Catture complete a 400 e 1280 px, chiaro e scuro: `sfide`, `amici`. Parziali: `sfida-accetta`, `esercizi`. **Non ancora guardate.** La serie è stata fermata a metà: le altre schermate del gruppo vanno rilanciate. `esercizi` risulta «NON-RAGGIUNTA» in 3 catture su 4: causa non indagata (può essere lo strumento o il carico, non per forza l'app).

**Da guardare**
- Disegni: tutti i 37, ingranditi e a 96 px.
- Icone: tutte. Letta solo la prima parte di `nomi.generato.ts` (fino a «percorso-corso»); mancano il resto, la tavola delle icone e la ricerca dei loro usi.
- Schermate: tutte. Con dati e vuote: home, esercizi, sfide, amici, classifica, condividi, sfida-accetta, sfida-gioco, percorso, lezione, frasi, prontuario, simulazioni, dettaglio ed esito, progressi, profilo, badge, obiettivi, impostazioni, faq, segnala, community, noi, agora, project-id, atlas, stato-vuoto, offline, onboarding e registrazione, landing, conferma-uscita.
- Punti dove un disegno manca o è di troppo.

**Prossimo passo**
1. Aprire `tav0.png` … `tav3.png` e `tav-96.png` in `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-illustrazioni` (si rifanno con `python3 tav.py` da quella cartella).
2. Guardare le catture già fatte in `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-illustrazioni/g1/pagine`, poi rilanciare `elementi.py` con 3 o 4 schermate alla volta (10 insieme superano i 2 minuti), cominciando da `esercizi,sfida-accetta,community,agora`.
3. Fare la tavola delle icone, poi confermare o togliere ogni indizio qui sopra.

---
# Ripresa (build :4184, disegni nuovi, scuro neutro)
Da qui in giù vale questo; gli indizi sopra vengono sciolti nell'elenco finale.

## Gruppo A · I 37 disegni su tavola (165 e 96 px, chiaro #FFF e scuro #1C1C1E)
A posto: nessun SVG rotto o tagliato, un solo rosso (#D92D20 / #FF6B60), un solo verde, fogli grigi leggibili in scuro.
- [bassa] cappello-laurea-orologio, scuro: il filo di luce sul bordo del tocco sporge a sinistra di qualche pixel oltre la sagoma → accorciarlo (cappello-laurea-orologio.scuro.svg)
- [bassa] due tocchi diversi: `laurea` nappa gialla a destra, `cappello-laurea-orologio` nappa blu a sinistra con bottone e filo di luce → rifare il secondo sul primo
- [bassa] bandiera: rossa in `studio-inglese`, tutta blu in `simulazione-esame` → stessa bandiera
- [bassa] `celebrazione`: un coriandolo rosso, colore riservato al rischio → blu o giallo

---

# Seguito del giro 2 (build con tema grigio, copiato dalle note del revisore)

# Giro 2 · Illustrazioni e icone (da copiare in docs/lavoro/revisione-design/giro-2-illustrazioni.md)

La modalità piano è scattata a metà revisione: nel file del repository c'è solo il «Gruppo A». Qui c'è l'elenco completo. Il lavoro restante è in fondo.

## Medi (3) · visti sulla cattura e ritrovati nel codice
- [media] sfide-400/1280-chiaro, amici e classifica: icona `duello` = persona con «+» («aggiungi utente») anche nelle righe di duelli già giocati («9 – 7 · Duello con Giulia»); nel codice anche su «Accetta la sfida» e «Inizia» → tenerla solo su «Sfida un amico»; un'altra icona (due persone, o spade) per il duello (Sfide.tsx r. 23, SfidaGioco.tsx r. 257 e 287, SfidaAccetta.tsx r. 125, registro icone)
- [media] simulazione-risultato-400-chiaro, risposta-data-400-chiaro: «sbagliata» ha due segni nella stessa schermata: `x` nuda (tessera, badge, «Sbagliata») e `circle-x` (filtro «Sbagliate», «La tua», riga scelta), accanto a una spunta sempre nuda → `x` ovunque (CorrezioniComplete.tsx r. 18 e 124, studio/comune.tsx r. 84, CheatSheet.tsx r. 40, landing/TelefonoPassi.tsx r. 91)
- [media] esercizi-400-chiaro: «Punti deboli» (mirino) e «Per argomento» (bersaglio) sono due bersagli nella stessa griglia; il bersaglio è anche il disegno di Obiettivi e non dice «argomento» → per «Per argomento» un'icona di elenco o libro (Esercizi.tsx r. 126, TelefonoPassi.tsx r. 44, registro icone)

## Bassi (18)
Già nel file del repository (4): filo di luce che sporge in `cappello-laurea-orologio.scuro`; due tocchi diversi; bandiera con e senza rosso; coriandolo rosso in `celebrazione`.
- due clessidre (`attesa-caricamento`, `attesa`), stesso significato, vetro e basi diversi → tenerne una
- peso ottico a 96 px: `messaggi` 89x38 e `progressi-statistiche` 63x54 contro `documento-*` circa 85x87 → uniformare i riquadri
- `quiz-test` e `documento-*`, chiaro: filo #DBE5F9 quasi invisibile sul fondo #F7F9FD (vista in sfida-accetta) → #BFD4FA, come `piano-superamento`
- `messaggi`: righe grigio ardesia, vietate da SISTEMA.md → azzurro
- `celebrazione-fiocco`: un fiocco da regalo per la fine di un allenamento è vago accanto a `celebrazione` → un solo disegno di festa
- ricco-sim-superata-400: lente su «Correzioni non salvate», nessuno ha cercato → foglio vuoto o solo testo (SimulazioneDettaglio.tsx r. 125)
- lente anche su «Nessuna preferita» e «Nessuna frase imparata» (solo codice, Frasi.tsx r. 28 e 30) → disegno neutro o solo testo
- «Fai un'altra simulazione»: appunti in Home, freccia che torna nel risultato → `simulazioni` in entrambi
- «Da ripassare»: triangolo di pericolo in Home, frecce circolari in Frasi → parola o icona diversa
- icona Community = organigramma, il disegno mostra persone → icona di persone
- foglio-stima: stesso righello per la domanda iniziale e per «Soglia 25 su 30» → toglierlo dalla domanda
- badge 7, 14 e 31 giorni: tre calendari quasi uguali → il numero nel calendario
- coppa con raggi sopra «Non attiva su questo sito» (NOI) e «Nessuna classifica per ora» → versione senza raggi o nessun disegno
- tre puntini per «In attesa» e «non inviata»: sembrano un menu → orologio

## I 7 indizi di prima
1. Due clessidre: confermato, basso. 2. Peso ottico: confermato, basso. 3. Due feste: confermato, basso. 4. Icona `duello`: confermato, medio. 5. Lente: confermato, basso (visto solo «Correzioni non salvate»). 6. `documento-completato` in SfidaAccetta: NON è un difetto, dice «Hai già giocato» (solo codice). 7. Coppa: basso in NOI e Classifica; in StatistichePezzi.tsx non conta, lo usa solo StatsMode.tsx, che nessuno importa.

## Va bene
Una sola famiglia; un rosso e un verde; fogli grigi leggibili in scuro. 178 icone dello stesso kit, nessun file usato da due nomi. Giusti e ben posti: landing (quattro carte), Percorso, Simulazioni, Obiettivi, Sfida del giorno, Community, Agorà, offline, uscita dalla simulazione, primi passi dell'onboarding. Home senza disegni: giusta. Nessun punto importante dove un disegno manchi, fra le schermate viste.

## Non visto
- 1280: solo landing, ricco-sfide, test iniziale (chiaro) e community (scuro). 360 e 768: niente.
- Scuro a 400: tavola dei disegni, landing, home, amici, obiettivi, impostazioni e simulazione superata; il resto solo in chiaro.
- Metà bassa della landing; passi della registrazione dopo l'email; fine allenamento, caricamenti, errori, duello vinto o perso, «Hai già giocato»: giudicati da disegno e codice.
- Non aperte a 400: allenamento, faq, prontuario, legale, profilo-modifica, badge e profilo con dati, progressi per argomento, iscrizioni-admin.

## Passi quando si può scrivere
1. Copiare questo testo nel file del repository.
2. Guardare 1280, 768 e 360, e le schermate non aperte.
3. Con Playwright: resto della landing, passi della registrazione, esiti dei duelli.
