# Giro 4 · Illustrazioni e icone (build :4188) — concluso

**Conteggio: 0 alti, 1 medio, 7 bassi aperti.** Tutti i difetti della prima parte sono corretti e confermati a schermo.

## Stato
**Visto**
- Tavole: 34 disegni usati a 170 px su #FFFFFF e #272829; 148 icone in uso con il loro nome, a 48 px.
- 400 px: le 60 schermate in chiaro e scuro (build precedente); sulla build nuova riviste nei due temi le pagine corrette, più la parte bassa delle pagine lunghe in chiaro.
- 1280: tutte e 60 in chiaro, più la landing intera. 360: venti schermate con disegni o icone, due temi. 768: dodici, due temi.
- Dal vivo a 400, due temi: registrazione completa, «Se non superi», test di livello fino al risultato (10, 7 e 2 giuste), fine allenamento (10/10 e 2/10), sfida del giorno (9, 6, 3), simulazione superata, sfida ricevuta, già giocata e propria, duello in attesa, pari, vinto e perso, segnalazione pronta, lezione imparata, stati vuoti e non trovati, ricerche vuote, offline con cache pronta, landing intera con i telefoni dei passi.

**Non visto**
- Errori di caricamento (domande, consegna, correzioni): le domande sono già dentro l'app e bloccare la rete non li provoca. Usano `documento-errore`, visto in «Link non valido».
- Attese di caricamento (clessidra, «Preparo le domande»): passano troppo in fretta. La clessidra è stata vista nel duello in attesa.
- 1280 scuro; 360 e 768 nelle schermate senza disegni; parte bassa delle pagine lunghe in scuro.

## Aperti
- [media] sfida-già-giocata-400-chiaro/scuro: «5/10» ha accanto il foglio con la spunta verde grande: dice «riuscito» su un risultato a metà. È la stessa regola appena corretta in fine allenamento e sfida del giorno → stessa logica della sfida del giorno, oppure nessun disegno (sfide/SfidaAccetta.tsx r. 93)
- [bassa] fine-allenamento e sfida-del-giorno-400-chiaro/scuro: con 2/10 e 3/10 compaiono le barre che salgono, che fanno pensare a un miglioramento; è anche il disegno di «Ancora nessun progresso» → sotto la soglia nessun disegno, o `quiz-test-lista` (components/LearnMode.tsx r. 714, sfide/SfidaRisultato.tsx r. 117)
- [bassa] risultato-test-400-chiaro/scuro: con «<1%» e «18%» il messaggio «Si parte da qui» ha una freccia che sale, in rosso: sale e va male insieme. In Home la stessa fascia, «In partenza», ha le frecce del ripasso → una sola icona nei due punti, non rossa se è un invito (components/Onboarding.tsx r. 82, home/Stima.tsx)
- [bassa] segnalazione-pronta-400-chiaro/scuro: «Manda per email» ha la bandierina, uguale a «Un'altra segnalazione» subito sotto → icona `email` (servizi/Segnala.tsx, BloccoTesto)
- [bassa] segnalazione-pronta-400-chiaro/scuro: foglio con l'orologio per «Non inviata», lo stesso di «sto calcolando»: fa pensare che parta da sola → nessun disegno, la pillola e il testo bastano (servizi/Segnala.tsx r. 86)
- [bassa] lezione-imparata-400-chiaro/scuro: nel riquadro finale il disegno è senza parole → titolo «Lezione imparata» sotto il disegno (studio/LezioneDettaglio.tsx r. 95-102)
- [bassa] amici, pari e perso-scuro: il fulmine #2F6FF0 sul disco #3C3C3C ha 2,5:1, sotto i 3:1 → #81B2FD (illustrazioni/duello.scuro.svg e tools/disegna-sfide.py)
- [bassa] stato-vuoto e ricerche-vuote-scuro: la lente `ricerca-scintille` è lavanda grigiastra (#8098CA e #839ED7), fuori dai tre blu del kit; il contrasto è buono → #4B8EFE o #81B2FD (stati/ricerca-scintille.scuro.svg)

## Confermati corretti a schermo
Spunta verde solo se riuscito in fine allenamento e sfida del giorno; lezione imparata in blu; legenda del Percorso tonda; card azzurra del Percorso; spunta semplice sui badge; icona del ripasso nella landing; icona propria per «Traduzione» e per «Frasi utili»; filo dei fogli; `risposte` per la Verifica; «Senza risposta»; nota della Community.

## Scartati
- Filo di luce di `cappello-laurea-orologio` in scuro: è il difetto già lasciato apposta nel registro.

## Va bene
- Nessun disegno sparisce sul fondo, è ritagliato o sgranato, a nessuna larghezza vista. Nessuno in righe, impostazioni o domande.
- Registrazione e duelli: disegni chiari, stesso stile e peso; la sconfitta non è punita. Icone di un solo kit, stesso spessore.

---

# Note della prima parte (build :4187), superate dalle sezioni sopra

**Conteggio provvisorio: 0 alti, 1 medio confermato, 5 bassi confermati, 6 da riverificare.**

## Stato
**Visto**
- Tavole: disegni a 240 px su #FFFFFF e #272829 (a 96 px solo su bianco); 148 icone in uso, ingrandite (nella tavola alcune etichette erano coperte).
- 400 px: tutte le 60 schermate delle catture, chiaro e scuro, in montaggi ridotti (le pagine lunghe solo per i primi 1.500 px circa).

**Catturato dal vivo ma NON ancora guardato** (400 px, cartella `rev4` nello scratchpad)
- Chiaro e scuro: registrazione dalla scuola ai termini (`v-reg-*`), sfida del giorno finita male (`v-sfida-fine-*`), risultati e stati vuoti (`v-altro-*`), duelli, ricerca vuota, conferma di consegna e telefoni dei passi (`v-due-*`).
- Solo chiaro: fine allenamento (`v-all-fine`), sfida ricevuta, già giocata, propria, pari, vinto, perso, versioni diverse, segnalazione pronta, lezione imparata, fine allenamento 10/10 e 5/10, sfida del giorno 9/10 e 6/10 (`e-*`); inizio della landing (`v-land-0/1/2`).

**Da vedere**
- Simulazione appena superata; onboarding completo con «Se non superi»; schermata senza rete con cache pronta; resto della landing, chiaro e scuro.
- Errori di caricamento: il tentativo non ha funzionato (il blocco dei file non ha preso, le domande si sono caricate lo stesso).
- 1280, 360 e 768 px; scuro delle scene `e-*`.

**Prossimo passo:** guardare le catture già fatte, poi `python3 extra.py <chiaro|scuro> simok,onb` in `rev4` (queste due mai provate) e le scene `e-*` in scuro, `vivo.py land` e `off.py`, infine le larghezze mancanti in `g4-*`.

## Confermati
- [media] percorso e ricco-percorso-400-chiaro/scuro: nella legenda l'icona «Imparata» è un ovale blu più alto che largo, con il cerchio spostato in alto; nelle righe sotto è un cerchio → contenitore quadrato di 16 px, senza interlinea (screens/extra/studio/Percorso.tsx r. 86-90: `grid` senza misura con fondo `rounded-full`)
- [bassa] sfida-accetta-400-chiaro e tavola: `documento-errore` ha ancora il filo #E0EAFD, gli altri due fogli di stato #BFD4FA; sul fondo #F5F6F8 il bordo quasi sparisce. Stesso filo in `piano-studi-bloccato` → #BFD4FA (i due .svg; tools/armonizza-illustrazioni.py corregge #DBE5F9, #D8E5FF e #D9E5FE ma non #E0EAFD)
- [bassa] lezione e ricco-lezione-400-chiaro/scuro: «Verifica · domande imparate» ha ancora lo scudo con la spunta, segno di sicurezza → `risposte` o `stato-imparata` (studio/LezioneDettaglio.tsx r. 84; già nel giro 3)
- [bassa] ricco-home ed esercizi-400-chiaro/scuro: la stessa icona `frasi` indica «Frasi utili» e l'area «Traduzione» → un'icona propria per una delle due (components/home/Aree.tsx r. 9, screens/Esercizi.tsx r. 160)
- [bassa] badge e ricco-badge-400-chiaro/scuro: il segno «ottenuto» è un sigillo dentato dentro un cerchio pieno, doppio contorno a misura piccola → spunta semplice nel cerchio (screens/extra/profilo/componenti.tsx, riga da trovare)
- [bassa] landing-400-chiaro/scuro: «Ripassa i tuoi errori» ha il cerchio con «!», segno di avviso; altrove il ripasso ha le frecce circolari → `stato-da-ripassare` (screens/landing, Vantaggi.tsx r. 11)

## Da riverificare
- [media?] fine allenamento e sfida del giorno: sotto 25/30 il disegno è sempre `documento-completato`, con la spunta verde, anche con 2 o 3 su 10; nella sfida sta in una carta di tono «basso». Il verde vale solo per il riuscito. Visto solo nel codice (components/LearnMode.tsx r. 714, sfide/SfidaRisultato.tsx r. 117)
- [media?] lezione imparata: icona, barra e numero sono verdi, ma SISTEMA.md vuole blu la lezione imparata, e in Percorso è blu. Visto solo nel codice (studio/LezioneDettaglio.tsx r. 24, 84, 87, 89)
- [bassa?] duello-scuro: il fulmine blu sul disco grigio scuro sembra poco leggibile; contrasto non misurato (illustrazioni/duello.scuro.svg)
- [bassa?] stato-vuoto-scuro: `ricerca-scintille` ha un blu lavanda spento, diverso dal blu degli altri disegni; colore non misurato (stati/ricerca-scintille.scuro.svg)
- [bassa?] cappello-laurea-orologio, tavola scura: il filo di luce sporge ancora a sinistra del tocco (il registro lascia apposta un difetto simile: controllare che sia lo stesso)
- [bassa?] segnalazione pronta: foglio con l'orologio per «Non inviata», lo stesso disegno del calcolo in corso; nel codice è voluto (servizi/Segnala.tsx r. 86)

## Va bene, per quanto visto
- Nessun disegno sparisce sul fondo scuro a 400 px; nessun disegno in righe, impostazioni o domande.
- Le correzioni del giro 3 su `messaggi`, clessidra unica, «Correzioni non salvate», legenda «Sotto la soglia» e tempo neutro risultano nel codice o nelle catture.

