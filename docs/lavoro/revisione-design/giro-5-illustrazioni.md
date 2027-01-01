# Giro 5: illustrazioni e icone (build 4191), concluso

**Conteggio: 0 alti, 2 medi, 6 bassi.**

## Medi
- [media] fine-allenamento, sfida-del-giorno e sfida-già-giocata-400/1280-chiaro/scuro: con 2/10, 3/10 e 5/10 compare il bersaglio con la freccia piantata nel centro, cioè «hai fatto centro», su un risultato sotto la soglia. Provato dal vivo con 2, 3 e 6 giuste su 10, e con una sfida già giocata a 5/10. Inoltre lo stesso disegno in Obiettivi vuol dire «Superare il test» → sotto 25/30 nessun disegno (il numero basta), oppure `quiz-test-lista` (components/LearnMode.tsx r. 714, sfide/SfidaRisultato.tsx r. 117, sfide/SfidaAccetta.tsx r. 93)
- [media] community-tutte-scuro e offline-400/1280-scuro: l'anello #3C3C3C che stacca l'avatar centrale e il bollino della rete doveva sembrare un ritaglio sul fondo; ora che il fondo è #0A0A0C (1,8:1) si legge come un bordo grigio sporco attorno al cerchio. Si vede bene nella Community, dove il disegno è a 160. In chiaro l'anello è del colore del fondo e funziona. Questi tre disegni stanno solo sul fondo della pagina, senza foglio sotto → anello #0A0A0C (illustrazioni/community.scuro.svg, rete-assente.scuro.svg, rete-presente.scuro.svg e tools/disegna-sfide.py, dove l'anello usa il colore `foglio`: gli serve un colore suo, `fondo`)

## Bassi
- [bassa] link-non-valido, niente-da-ripassare, termini-e-privacy, landing «Sotto 25 su 30»-scuro: stesso anello grigio (#3A3A3A o #3C3C3C) attorno al bollino o allo scudo, dove esce dal foglio. È sottile e in parte appoggia sul foglio → colore della superficie sotto; questi disegni stanno sia sul fondo sia nelle card, quindi va scelto un valore unico, per esempio #141416 (stati/documento-*.scuro.svg, illustrazioni/mancato-superamento, superamento e tutela .scuro.svg)
- [bassa] tavola-scuro: i fogli hanno due dialetti. Righe di testo grigie #6F6F6F nella maggior parte, blu in `mancato-superamento` e `verifica-utente`, celeste acceso #AFCCF9 in `tutela`; anche il foglio cambia (#464646 o #3A3A3A/#3C3C3C) → una sola coppia foglio e righe (tools/armonizza-illustrazioni.py)
- [bassa] frasi-400/1280-chiaro/scuro: dei tre filtri vuoti solo «Da ripassare» ha il disegno; «Preferite» e «Imparate» no, e il blocco salta di circa 110 px passando dall'uno all'altro → tutti e tre senza disegno, perché stanno sotto i filtri (studio/Frasi.tsx r. 27-31)
- [bassa] ricco-home-400/1280-chiaro/scuro: nella card principale «Fai una simulazione» e «Fai il test di livello» hanno il triangolo di «studia»; in tutta l'app le stesse azioni hanno `simulazioni` e `diagnostico`, anche poco più sotto nella stessa Home → icona secondo l'azione (components/home/Cta.tsx r. 17)
- [bassa] fine-allenamento 10/10-400-chiaro/scuro: «Da riprendere 0» tiene l'icona rossa anche se non c'è nulla da riprendere → neutra quando il numero è 0 (components/LearnMode.tsx, seconda tessera)
- [bassa, fuori tema] landing-passi-scuro: il passo sotto il mouse ha lo stesso fondo di quello scelto, perché in scuro `azione-tinta` e `superficie-2` sono entrambi #2B2B2E; sembrano scelti in due, e li distingue solo il numero pieno → un fondo più tenue al passaggio (screens/landing/Passi.tsx r. 34)

## Va bene
- I fogli grigi non spariscono: 2,1:1 sul fondo e 1,8:1 sulla card, con il filo #6F6F6F a 3,9:1 e 3,4:1. Sono grigi neutri, non seppia.
- Corretti rispetto al giro 4: lente in blu pieno, fulmine del duello (5,1:1), segnalazione pronta con i fumetti, «Manda per email» con la busta, ripasso al posto della freccia in «Si parte da qui».
- I tre esiti del test di livello (spunta, righello, frecce del ripasso) hanno icona e colore uguali nel risultato e nella Home.
- Duelli: vinto, perso, pari e in attesa si distinguono, e chi perde non è punito. Iscrizione: un disegno chiaro per passo; il passo del corso non ne ha perché l'elenco è lungo.
- Icone: un solo kit, stesso spessore, nessuna icona condivisa da due nomi. Nessun disegno nelle righe, nelle impostazioni o durante una domanda. Nessuno tagliato o sgranato.

## Lasciati apposta, non contati
Calendari dei badge, filo di luce del tocco, globo nella sede, peso di `progressi-statistiche`, lezione imparata senza parole (REGISTRO.md).

## Stato
**Visto**
- Tavole: i 34 disegni usati più `mondo-globo` (che compare solo nei commenti del codice) su #FFFFFF, #1B1B1E e #0A0A0C; tutte le 178 icone del registro con il loro nome (178 disegni diversi).
- 400 chiaro e scuro: tutte le schermate delle catture, tranne la pagina legale (solo testo); Percorso, Frasi e Risultato fin dove arriva la cattura.
- 1280 scuro: tutte, tranne frasi, prontuario, domande frequenti e pagina legale; landing intera.
- 360 scuro: 12 schermate. 768 scuro: 8 schermate.
- Dal vivo a 400, due temi: test di livello con iscrizione fino al risultato (10/10 solo chiaro, 9/10 e 8/10 nei due temi, 5/10 e 1/10 solo scuro), fine allenamento 10/10 e 2/10, sfida del giorno 9, 6 e 3, duelli vinto, perso, pari, in attesa, ricevuto, già giocato e proprio, segnalazione pronta, lezione imparata, simulazione superata, stati vuoti e non trovati, offline, landing con i telefoni dei passi.
- Solo scuro: iscrizione separata (fino al corso), «Se non superi», avvio del test.

**Non visto**
- Errori di caricamento (domande, consegna, correzioni): bloccare i file non li provoca. Il loro disegno è quello di «Link non valido».
- Attese («Preparo le domande», clessidra, foglio con l'orologio): passano troppo in fretta. Viste solo in tavola.
- 360 e 768 in chiaro; NOI e Project ID collegati.
