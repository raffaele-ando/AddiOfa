# Giro 6: griglia, allineamenti, tipografia, larghezze, funzionamento (build 4193)

## Difetti
- [alta] profilo-modifica-tutte-entrambi: il corso cambiato va perso se si tocca «Fatto». Cambia → Scuola del Design, Bovisa, Triennale, Design della Comunicazione, 2° → «Fatto»: la scheda torna a mostrare Ingegneria Fisica; «Salva» tiene Ingegneria Fisica, anche dopo la ricarica. Salvando senza toccare «Fatto» invece funziona (provato a 400 chiaro e a 1280 scuro). Causa: «Fatto» mette `cambiaPercorso` a false e sia `salva` sia la scheda riepilogo usano le nuove scelte solo se è true → dopo «Fatto» mostrare e salvare `form.percorso` quando è completo, per esempio con uno stato `nuovoPercorso` separato dall'apertura del selettore (`app/src/screens/extra/profilo/ProfiloModifica.tsx`)
- [media] profilo-modifica-tutte-entrambi: con il cambio di corso a metà (scelta solo la scuola nuova) «Salva» chiude la pagina e tiene il corso vecchio senza dire nulla (verificato due volte) → fermarsi con «Completa il corso o annulla il cambio» accanto al selettore (stesso file)
- [media] allenamento-tutte-entrambi: ricaricando dopo aver letto l'esito di una domanda (prima di «Avanti») si riparte dalla stessa domanda, con la risposta già vista: conta due volte nei progressi (giuste 2 → 3 sulla stessa domanda) e il riepilogo finale dice «6/11» su una sessione da 10 (verificato due volte) → salvare l'indice della domanda successiva appena c'è l'esito, oppure ignorare un secondo esito con lo stesso id (`app/src/components/LearnMode.tsx`, effetto che chiama `scriviSalvato`, `indice: currentIndex`)
- [media] sfida-gioco-tutte-entrambi: durante un duello l'indietro del browser esce senza chiedere nulla e le risposte si perdono (5 date, rientrando il duello ha un altro seme e riparte da 0); la X dell'app invece chiede «Uscire dalla sfida?». Nella sfida del giorno si riprende da dove si era, ma il tempo intanto corre (verificato due volte) → trattare `sfida-gioco` in corso come allenamento e simulazione: rimettere la voce e aprire lo stesso dialogo (`app/src/App.tsx`, `indietroBrowser`; `SfidaGioco.tsx`, ascolto di EVENTO_INDIETRO)
- [bassa, da riverificare] foglio Condividi aperto sul risultato del duello, 400 chiaro: l'indietro del browser lascia la pagina (arriva alla Home) invece di chiudere il foglio; visto una volta, dopo una ricarica → chiudere prima il foglio (`app/src/App.tsx`, `indietroBrowser`)
- [bassa, da riverificare] sfida-gioco, sfida-risultato, 400 chiaro: dopo una ricarica l'indietro del browser porta alla Home e non a Sfide, perché la pila delle schermate si perde → ripiegare sulla scheda di appartenenza (`app/src/App.tsx`, `indietro`)
- [bassa, da riverificare] sfida-accetta, 400 chiaro: ricaricando prima di accettare si perde l'invito e si finisce alla Home; bisogna riaprire il link (`app/src/App.tsx`, `replaceState` che toglie `sfida`; può essere voluto)
- [bassa, da riverificare] sfida-risultato, 400 chiaro: con 4/10 contro 4/10 dice «Ha vinto Mario» senza spiegare che decide il tempo (0:06 contro 0:05); la regola sta solo in «Regole» (`app/src/screens/extra/sfide/SfidaRisultato.tsx`)
- [bassa, da riverificare] dialoghi di uscita, 400 chiaro: simulazione centrata con disegno, sfida e allenamento a sinistra senza disegno; «Esci» rosso nei primi due, blu nell'allenamento (`ConfirmDialog` e chi lo usa)
- [bassa, da riverificare] onboarding, 400 chiaro: «Come ci hai conosciuto?» non ha la freccia nelle righe, scuola, sede e laurea sì, anche se tutte portano avanti al tocco (`app/src/screens/extra/progetto/registrazione.tsx`)

## Stato
Giro interrotto su richiesta dell'utente: NON è una conferma completa.

**Visto dal vivo, a 400 px in chiaro** (nessun errore in console negli script arrivati alla fine):
- landing → test di livello → risultato → Home, con email sbagliata, indietro e ricarica a metà;
- allenamento completo; simulazione con 4 domande saltate, ricarica, indietro, consegna e correzioni (le prime sei);
- sfida del giorno; duello lanciato, aperto da amico nuovo e già iscritto, risposta aperta da link, pari, amici, classifica a pari merito in due, link proprio e link rotto;
- modifica dei dati con errori e poi salvata; cambio di corso (anche a 1280 scuro, solo il funzionamento).

**Visto solo in parte:** Obiettivi, Impostazioni e Frasi aperte e lette come testo; calendario della data aperto, scelta della data non conclusa.

**Non visto:**
- le catture `g8-*`: nessuna guardata; letti solo i `difetti.json`, vuoti a 360, 400, 768 e 1280. Quindi griglia, allineamenti e tipografia non sono stati controllati a 1280, nel tema scuro, né a 360, 768 e 1024;
- data del test, minuti e probabilità salvati dopo la ricarica; frasi preferite; tema e suoni; esporta, importa e cancella;
- indietro del browser in lezioni, progressi, badge, aiuto, pagine legali; classifica con podio e parità in tre;
- confronto con `giro-5-*.md` e `REGISTRO.md`: non fatto, quindi qualche voce può essere già nota o lasciata apposta;
- NOI con classifica collegata e Project ID con accesso (servono ATLAS).

**Conteggio:** 1 alto, 3 medi, 6 bassi (tutti i bassi da riverificare).
