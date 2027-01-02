# Registro dei difetti: revisione di design

Note complete dei revisori in `giro-1-griglia.md`, `giro-1-colore.md`, `giro-1-illustrazioni.md`. Qui l'esito di ogni difetto di gravità alta o media.

## Giro 1: 6 difetti alti, 65 medi (alcuni segnalati da due revisori)

**Corretti:** gli alti e i medi, tranne quelli sotto. Il ricontrollo sulle catture a 360 px ne ha trovato uno dato per chiuso e invece aperto («Prima domanda…» tagliato nei Badge), più tre nati dopo: etichette 84 % e 70 % sovrapposte in «Andamento», numero sulla barra corallo a 4,23:1, «Mostra tutti gli argomenti» con due aspetti. Ora sono corretti.

**Lasciati, con il motivo**
- *Due rossi per la croce*: superato. Su richiesta dell'utente c'è un solo rosso, e il tema scuro è grigio (vedi `docs/design/SISTEMA.md`).
- *Passo della sede nella registrazione con il globo*: resta, è l'unico disegno che dice «dove».
- *Barra del tempo larga quanto la colonna su computer*: resta come filo della testata; ora è grigia, non compete con l'avanzamento.
- *Titolo di riga a peso 700 nelle domande frequenti e nei moduli*: resta 600 per le righe toccabili, 700 per titoli e pulsanti (SISTEMA.md).

**Bassi:** corretti quelli su icone ambigue (dadi, RAM, nastro), margini dei disegni, «da 5 %» verde, contatori blu non toccabili, bordi delle scelte, tempo ambra nella landing. Gli altri restano annotati nei file dei revisori.

## Giri 2 e 3
Il giro 2 è stato interrotto dal cambio di colori (scelta dell'utente: palette «Grafite») e ripreso: 0 alti, 7 medi, tutti corretti. Il giro 3, con revisori nuovi sulla palette definitiva: 0 alti, 24 medi (12 griglia, 9 colore, 3 illustrazioni), tutti corretti; dei 49 bassi circa 30 corretti.

**Bassi lasciati, con il motivo**
- *Badge 7, 14 e 31 giorni con tre calendari simili*: il kit di icone non ha un calendario con il numero; il numero è scritto sotto.
- *Barra della probabilità blu in Profilo e Obiettivi*: lì è avanzamento verso l'obiettivo, non un esito.
- *Pillola del livello poco staccata dal fondo in chiaro*, *peso ottico di `progressi-statistiche`*, *prospettiva di `studio-inglese`*, *filo di luce del tocco in scuro*, *spazi interni della landing a 768 e 1280*, *etichette estreme di «Andamento»*, *ordine unità/verdetto nel misuratore*: rifiniture, non cambiano la lettura.

## Giro 4
0 alti, 13 medi (7 griglia, 5 colore, 1 illustrazioni), tutti corretti; dei 27 bassi circa 20 corretti. Durante il giro l'utente ha scelto il nero al posto del grigio nel tema scuro. Bassi lasciati: larghezza della domanda nel test di livello (640 contro 608 a schermo largo), menu della landing a 768, date su due righe nel foglio «Se non lo superi», parole sole a fine riga nella landing a 768, disegno senza parole nella lezione imparata.

## Giro 5
2 alti e 13 medi, tutti corretti: il risultato di un duello aperto da link andava perso (difetto di funzionamento, già presente sul sito) e l'anello del fuoco tagliato dalle card; poi 6 medi di griglia, 5 di colore, 2 di illustrazioni. Gli stati dei pulsanti ora hanno una regola sola in `brand.css`, controllata da una prova. Bassi lasciati: due grigi nei fogli scuri, triangolo «play» sulla card principale della Home, sigla del livello poco staccata dal fondo in chiaro, due titoli dello stesso corpo in Modifica dati, piede non fisso a 1024×768 nel risultato del test.

## Giro 6 e chiusura
Revisori fermati dall'utente a metà giro. Trovati 2 alti e 8 medi, tutti corretti: il cambio di corso che andava perso con «Fatto», il fuoco invisibile nelle domande della landing, la domanda ripetuta dopo una ricarica, l'uscita dalla sfida senza conferma, gli stati di alcuni pulsanti. I tre difetti di funzionamento sono stati riprodotti prima e riprovati dopo. `tools/revisione-ux/stati.py` prova mouse, fuoco e cursore su tutti i pulsanti visibili. Non provati: telefoni veri, lettori di schermo veri, app installata, ATLAS e accesso Google collegati.
