# Giro 3 · Illustrazioni e icone (build :4186)

**Conteggio: 0 alti, 3 medi, 15 bassi.**

## Stato
**Visto**
- Tavole: i 38 disegni nominati nel codice (240 e 96 px, #FFFFFF e #272829) e 148 icone in uso, ingrandite.
- 400 px: tutte le 60 schermate, chiaro e scuro. 1280: tutte e 60, solo chiaro. 360: otto schermate con disegni, chiaro.
- Dal vivo a 400, due temi: registrazione dalla scuola ai termini, fine allenamento, sfida del giorno finita (3/10 e 8/10), duello vinto, perso e in attesa, stati vuoti (progressi, ATLAS, condividi, frasi), ricerca senza risultati, offline con service worker, conferma di consegna, resto della landing (telefoni dei passi solo in chiaro; 1280 solo in chiaro).

**Non visto**
- 768 px; 1280 scuro; 360 scuro e le altre schermate a 360.
- Caricamenti, errori (domande o consegna non riuscite), pari, sfida ricevuta e «Hai già giocato», segnalazione preparata, simulazione appena superata, primo passo «Se non superi», lezione imparata: giudicati solo da disegno e codice.

## Gruppo A · Tavola dei disegni
- [bassa] celebrazione-tavola-chiaro/scuro: un coriandolo rosso #D73337 su un disegno di vittoria; il rosso vale solo rischio → azzurro #81B2FD (kit-blu/illustrazioni/celebrazione.svg e .scuro)
- [bassa] cappello-laurea-orologio-tavola-scuro: filo di luce che sporge di qualche pixel a sinistra del tocco → accorciarlo (cappello-laurea-orologio.scuro.svg)

## Gruppo B · Schermate 400 chiaro (prima metà)
- [bassa] foglio-stima-400-chiaro: stesso righello per la domanda in testa e per «Soglia 25 su 30» subito sotto → toglierlo dalla domanda (app/src/components/FoglioStima.tsx r. 88)
- [bassa] home e frasi-400-chiaro: «Da ripassare» ha il triangolo di pericolo in Home e le frecce circolari in Frasi → stessa icona, o parola diversa in Home (home/Stima.tsx r. 24, studio/Frasi.tsx r. 21)
- [bassa] profilo e badge-400-chiaro: i badge 7, 14 e 31 giorni sono tre calendari affiancati quasi uguali; frecce di sincronizzazione e angolo piegato non dicono nulla → il numero dentro il calendario (registro/badge.json, profilo/badge.ts r. 221-223)
- [bassa] noi-400-chiaro: coppa d'oro con raggi sopra «Non attiva su questo sito»: festeggia una cosa che non c'è → nessun disegno, o coppa senza raggi (progetto/Noi.tsx r. 62)
- [bassa] progressi-400-chiaro: in legenda «Vicina alla soglia» e «Sotto soglia» hanno lo stesso righello, cambia solo il colore → croce o freccia in giù per «Sotto» (profilo/PanoramicaProgressi.tsx r. 148-149)

## Gruppo C · Schermate 400 (seconda metà del chiaro, tutto lo scuro)
- [media] simulazione-dettaglio e ricco-sim-superata-400-chiaro/scuro: «Correzioni non salvate» ha il foglio con l'orologio, lo stesso di «sto calcolando» (CalcoloRisultato, consegna): dice «arrivano», invece non arriveranno mai → nessun disegno (solo testo) o un foglio senza orologio (studio/SimulazioneDettaglio.tsx r. 125)
- [bassa] lezione-400-chiaro/scuro: «Verifica · domande imparate» ha lo scudo con la spunta, segno di sicurezza → icona `risposte` o `stato-imparata` (studio/LezioneDettaglio.tsx r. 84)
- [bassa] sfida-accetta e simulazione-dettaglio-400-chiaro: filo dei fogli #DBE5F9 su #F5F6F8, circa 1,2:1: il foglio si legge solo grazie alle righe → #BFD4FA, come `piano-superamento` e `tutela` (documento-errore, documento-completato, documento-in-corso, superamento, quiz-test, piano-studi-bloccato .svg)
- [bassa] landing-400-chiaro, «Sotto 25 su 30»: la piega del foglio è bianca su card bianca e l'angolo sembra strappato → piega #AFCCF9 (illustrazioni/mancato-superamento.svg)

Va bene, 400 scuro: nessun disegno sparisce, fogli grigi leggibili, rosso e verde uguali a quelli dell'app; disegni solo dove servono (nessuno in righe, impostazioni, domande).
Chiusi dal giro 2: icona del duello (spade nelle righe, persona con «+» solo su «Sfida un amico»), croce unica per «sbagliata», icona di «Per argomento», icona Community, «Fai un'altra simulazione».

## Gruppo D · Schermate 1280 chiaro
Guardate tutte e 60. Nessun difetto nuovo di disegni o icone: stesse misure del telefono, nessun ritaglio, nessun disegno sgranato.

## Gruppo E · Dal vivo
- [media] fine-allenamento-400-chiaro/scuro: con 2 risposte giuste su 10 compaiono fiocco e coriandoli; il disegno è fisso, qualunque sia il risultato. La sfida del giorno con 8/10 invece non ha nessun disegno (serve 25/30, cioè 9 su 10): si festeggia il 2 e non l'8 → una regola sola: festa da una soglia in su in entrambe, sotto la soglia `documento-completato` o niente (components/LearnMode.tsx r. 714, sfide/SfidaRisultato.tsx r. 92 e 117)
- [media] condividi-vuoto-400-chiaro: `messaggi` ha il fumetto centrale quasi del colore del fondo (#ECF2FE su #F5F6F8) e le sue righe grigio ardesia #758099, tono vietato da SISTEMA.md; a 96 px è alto circa 38 px e sembra tre pezzi staccati → usare `messaggi-supporto`, o rifare il disegno con filo #BFD4FA, righe #AFCCF9 e più altezza (sfide/Condividi.tsx r. 19, kit-blu/stati/messaggi.svg)
- [bassa] frasi-preferite-vuoto-400-chiaro: lampadina (consiglio) sopra «Nessuna preferita»; il testo parla di una stella → stella, o solo testo (studio/Frasi.tsx r. 28)
- [bassa] frasi-imparate-vuoto-400-chiaro: foglio con l'orologio anche qui, e nel codice per «Non inviata»: lo stesso segno del calcolo in corso → solo testo (studio/Frasi.tsx r. 30, servizi/Segnala.tsx r. 86)
- [bassa] fine-allenamento-400-chiaro/scuro: l'orologio di «Tempo» è ambra, ma il tempo qui non è un esito → neutro, come in Progressi e nei risultati (components/LearnMode.tsx r. 734)
- [bassa] duello-in-attesa-400 e tavola: due clessidre diverse, `attesa` (vetro azzurro, basi con riflesso) e `attesa-caricamento` (vetro bianco, basi piatte), per lo stesso significato → una sola (sfide/SfidaRisultato.tsx r. 117, SfidaAccetta.tsx r. 82)
- [bassa] onboarding-2-400-chiaro/scuro: `studio-inglese` è in prospettiva, con fili sottili e blu spento #6E98E2; gli altri passi sono piatti e in #4B8EFE. Stesso blu spento in `piano-studi-bloccato` (#719DEF) → almeno portare il blu a #4B8EFE (kit-blu/illustrazioni)

## Controllato e scartato
- Offline senza disegno: succede solo se il service worker non è ancora attivo; con la cache pronta il disegno c'è in entrambi i temi.
- Passo «Che corso frequenti?» senza disegno: giusto, è un elenco lungo con ricerca.

## Va bene
- Registrazione: scuola, tocco, megafono e tutela hanno stesso stile, peso e misura, e si capiscono subito.
- Icone: un solo kit, stesso spessore; nessun file condiviso da due nomi. Spunta, croce e trattino uguali ovunque.
- Duello vinto e perso: disegni giusti, la sconfitta non è punita. Uscita dalla simulazione: rosso coerente con l'azione.
- Misure 72 e 96 rispettate dove controllate; nessun ritaglio. Home, impostazioni e domande senza disegni: giusto.
