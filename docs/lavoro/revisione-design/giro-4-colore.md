# Giro 4: colore, contrasto, tema chiaro e scuro, stati

**Finita.** Chiaro sulla build 4188 (catture g5), scuro con i neri nuovi sulla 4190 (catture e prove rifatte). Ogni difetto è verificato due volte, a schermo o con una misura e nel codice.

Conteggio aperti: **0 alti, 4 medi, 9 bassi.** Un quinto medio è nato nella 4188 ed è già corretto nella 4190.

## Medi aperti
- [media] profilo-modifica, 400 e 1280, due temi: dopo «Salva» senza consenso, l'avviso rosso «Per salvare serve accettare termini e privacy.» resta anche a casella spuntata, e resta pure quando il vero errore è l'email → azzerare `errore` quando cambia il consenso e all'inizio di `salva` (screens/extra/profilo/ProfiloModifica.tsx:39-46)
- [media] profilo-modifica-400, due temi: con l'email errata e il consenso dato, «Salva» sembra non fare niente: il messaggio compare fuori dallo schermo, 95 px sopra il bordo (a 1280 si vede) → portare il fuoco sul campo, come fa già la registrazione (ProfiloModifica.tsx:46; modello `continuaEmail` in components/Onboarding.tsx)
- [media] tutta l'app-1280, due temi: al passaggio del mouse card e righe restano uguali, #FFFFFF → #FFFFFF in chiaro e #1B1B1E → #1C1C1F in scuro (1,01:1), mentre risposte, scelte e pulsanti del quiz passano a `linea` (1,28:1 e 1,38:1). In più, in chiaro le tinte azzurre virano al ciano (#E3EDFF → #ECF6FF). Sulle card nere anche il premuto è debole: #1B1B1E → #202024, 1,06:1 (era 1,12:1 con i grigi) → al passaggio scurire in chiaro (circa `brightness(.96)`) e schiarire di più in scuro (circa `1.4`), tenendo il premuto più forte del passaggio (brand/brand.css:16-19)
- [media] landing-1024-chiaro, riquadro finale: «Iscriviti senza fare il test» finisce sulla foto chiara, 2,2:1 sulle ultime lettere (servono 4,5); la frase sopra scende a 3,1:1, e a 1100 px a 4,1:1. Da 1180 px in su e a 360, 400 e 768 è a posto; in scuro pure → foto larga il 68% solo da `xl:`, oppure sfumatura più lunga (screens/landing/CtaFinale.tsx:15)

## Medio già corretto
- [media] simulazione-risultato-400, due temi (solo 4188): «Senza risposta» a capo dentro la pillola del filtro. Nella 4190 sta su una riga (visto in scuro a 400; in chiaro non rivisto)

## Bassi aperti
- [bassa] landing-1024-chiaro: fra «con l'OFA di inglese.» e la foto il contrasto scende sotto 3:1 su circa l'1% dei punti; si legge → velo poco più esteso (screens/landing/Hero.tsx)
- [bassa] fascia media: tre icone per lo stesso esito, barre in Home, triangolo nel test di livello, righello nelle simulazioni; le parole coincidono → una sola icona (components/home/Stima.tsx:26, components/Onboarding.tsx MESSAGGI)
- [bassa] test di livello in fascia media, chiaro, 400 e 1280: il triangolo è nero, mentre arco e icone delle altre fasce hanno il loro colore; SISTEMA vuole l'ambra nel segno → `text-medio` per l'icona (components/Onboarding.tsx:86)
- [bassa] simulazione-risultato, due temi: «N domande senza risposta. Contano come errori.» è ambra, ma «Senza risposta» è grigio nella tessera, nel filtro e nelle correzioni → fondo `superficie-2` e testo normale (components/esito/RiepilogoEsito.tsx:34)
- [bassa] sfida del giorno a tempo scaduto, 400 e 1280, due temi: «5:00 / 5:00» senza il segno «Scaduto», che la simulazione mostra → stessa `RigaTempo` (screens/extra/sfide/SfidaRisultato.tsx, components/esito/TessereEsito.tsx:33)
- [bassa] obiettivi, scelta della data, due temi: l'anello di «oggi» è 2,09:1 in chiaro e 2,77:1 in scuro, sotto i 3:1, e la nota rimanda proprio al bordo → `azione` pieno (screens/extra/profilo/CampoData.tsx:87; già annotato nel giro 3)
- [bassa] profilo-modifica, due temi: senza consenso la casella resta grigia, mentre il campo email diventa rosso → bordo `errore` sulla casella (screens/extra/progetto/registrazione.tsx, `CasellaConsenso`; già nel giro 3)
- [bassa] ATLAS Piano e foglio della stima, chiaro: card azzurra per una frase senza azione → `superficie-2`, come già in scuro (progetto/AtlasAnalisi.tsx:164, components/FoglioStima.tsx:87; già nel giro 3)
- [bassa] profilo e NOI: lo stesso dato è «miglior prova» e «miglior simulazione» → «miglior simulazione» (Profilo.tsx, Noi.tsx)

## I 4 bassi di prima e le correzioni annunciate
- Confermati a posto: «Senza risposta» al posto di «Vuote», card azzurra del Percorso, legenda del Percorso, lezione imparata in blu, spunta semplice sui badge, icona di «Traduzione», icona del ripasso nella landing, filo dei fogli, nota della Community, disegno di fine allenamento e di sfida senza spunta verde quando il risultato è basso.
- Ancora aperto: le tre icone della fascia media (sopra).

## A posto
- **Tema scuro nero**: nessun residuo dei grigi vecchi né di blu nei fondi. Testo 17,9:1 sul fondo e 15,5:1 sulle card; testo tenue almeno 6,1:1; rosso almeno 4,7:1; ambra, verde, blu e viola almeno 5,8:1; bordo dei campi 4,0:1. Card e fondo si separano (1,15:1, più il filo).
- **Contrasto automatico del testo**: 0 difetti a 360, 400, 768 e 1280 in chiaro; in scuro 0 su tutte le schermate a 400 e 1280 e su 12 a 360 e 768; 0 anche negli stati dal vivo.
- **Test di livello**: rosso al 2%, ambra al 62%, verde all'87%, con parole coerenti anche in Home.
- **Tempo**: grigio, ambra, rosso in simulazione, sfida e allenamento; «Tempo scaduto» e «Scaduto» chiari.
- **Griglia, calendario, correzioni**: ogni stato ha colore e segno (pieno, tratteggiato, contorno, punto, icona).
- **Fuoco da tastiera**: anello sempre presente in 10 schermate, a 400 e 1280, due temi; bianco sui riquadri blu. Premuto visibile in chiaro (1,14-1,19:1) e sui pulsanti in scuro; debole sulle card nere (terzo medio).
- **Senza rete**: la schermata e «Continua a studiare» funzionano. Il disegno manca solo se la rete cade prima che la copia per l'uso offline sia finita.
- Avvisi brevi, finestre di conferma, pulsanti spenti, interruttore spento: leggibili e coerenti.

## Stato
**Visto:** chiaro a 400 e 1280, tutte le schermate; scuro nero a 400 tutte, a 1280 le 12 principali a occhio e le altre con il controllo automatico; 360 e 768 a campione (chiaro: 3 e 2 schermate più la landing; scuro: 12 e 8); landing intera in chiaro alle quattro larghezze e in scuro a 400 e 1280, con il contrasto sulla foto misurato a 360, 400, 768, 1024, 1100, 1180, 1280 e 1440. Stati dal vivo a 400 e 1280 nei due temi.
**Non visto:** NOI con la classifica collegata e Project ID con accesso (servono ATLAS); sfida in corso a tempo ambra e rosso con i neri nuovi (vista con i grigi vecchi; la pillola è quella della simulazione, rivista); stati dal vivo a 360 e 768.
