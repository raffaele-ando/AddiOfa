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
