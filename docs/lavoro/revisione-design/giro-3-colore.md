# Giro 3: colore, contrasto, tema scuro e chiaro, stati

Build 4186, palette «Grafite» (catture g3 dalla 4185, un commit prima). Ogni difetto è verificato due volte: immagine o misura, più codice. «Corretto» = il sorgente è già cambiato durante la revisione (letto nel file, non rivisto a schermo).

Conteggio: 0 alti, 9 medi (4 già corretti nel sorgente, 5 aperti), 14 bassi (3 già corretti, 11 aperti).

## Medi aperti
- [media] ricco-simulazioni, home e simulazione-dettaglio, tutte le larghezze e i temi: «Sotto la soglia» con la stessa icona è ambra per 21 e 24 e rossa per 17; Progressi chiama l'ambra «Vicina alla soglia». Fra le due pillole cambia solo il colore [WCAG 1.4.1] → parola «Vicina alla soglia» per l'ambra ovunque (screens/extra/studio/Simulazioni.tsx:29, components/home/Simulazione.tsx:44, misuratore dell'esito)
- [media] ricco-progressi-calendario, due temi: giorno studiato e non studiato si distinguono per un fondo a 1,18:1 in chiaro e 1,21:1 in scuro e per il colore del numero (2,53:1 e 1,68:1), sotto i 3:1; manca la legenda (il nome accessibile lo dice) → un segno a contrasto, per esempio un punto o il cerchio in `azione`, e una riga di legenda (screens/extra/profilo/ProgressiCalendario.tsx:102)
- [media] landing-chiaro, tutte le larghezze: il riquadro «Un progetto studentesco» ha fondo blu notte #1B2F73, diverso anche dal blu del riquadro finale #123EA8; SISTEMA esclude i fondi blu e non è fra le eccezioni note → fondo neutro, oppure lo stesso blu finale con l'eccezione scritta in SISTEMA (index.css:189, screens/landing/Perche.tsx:45)
- [media] tutta l'app: gli elementi `.brand-premibile` non hanno uno stato premuto. Esiste solo `:hover` con brightness 1,04: card bianca #FFFFFF → #FFFFFF (1,00:1), scura #272829 → #292A2B → `:active` con `superficie-2` sulle card e `azione-scuro` sui pulsanti pieni (brand/brand.css:15-16)
- [media] ambra su dati che non sono esiti, foglio «Se non lo superi» della landing, due temi: le tre scadenze hanno la tinta ambra (in scuro anche il nome della scuola); in Obiettivi le stesse date sono neutre → `superficie-2` e `testo-tenue` (screens/landing/SeNonSuperi.tsx:24-25). Le altre due, tempo medio in Classifica (scuro) e «Tempo» a fine sessione, sono già corrette

## Medi già corretti nel sorgente (da rivedere nella prossima build)
- [media] ricco-badge, due temi: gruppo «Livello» viola in bordo, icona, «Ottenuto» e barra 74/169, blu in Profilo → blu (screens/extra/profilo/componenti.tsx:100)
- [media] obiettivi, badge, ricco-classifica-chiaro: card azzurra su dati senza azione → card neutra (Obiettivi.tsx, Badge.tsx, Classifica.tsx). Resta uguale il caso di ATLAS Piano, sotto fra i bassi
- [media] fine sessione, due temi: «Domande imparate» con barra, numero e icona verdi, blu in Profilo → blu (components/LearnMode.tsx)
- [media] landing-1280-chiaro: «15 minuti.» sulla foto, minimo 3,6:1, mediana 4,5:1, 47% dei punti sotto soglia → `lg:text-testo` (screens/landing/Hero.tsx:34)

## Bassi aperti
- [bassa] ATLAS Piano-400-chiaro: la frase «Il punto più debole è…» sta su card azzurra, ma non è un'azione → neutra (progetto/AtlasAnalisi.tsx:161)
- [bassa] teoria-lezione e foglio-stima, chiaro: consiglio e domanda su riquadro azzurro, riservato all'azione principale → `superficie-2`, come già in scuro (screens/Theory.tsx:197, components/FoglioStima.tsx:87)
- [bassa] ATLAS Piano: «Priorità alta, media, bassa» in rosso, ambra e verde, ma non sono esiti; gli stessi argomenti hanno barre blu → pillole neutre, bastano icona e parola (AtlasAnalisi.tsx:26-32)
- [bassa] ricco-badge-scuro: bordo dei badge ottenuti #3F4D68, azzurrato; SISTEMA: «mai un bordo blu» → `linea` in scuro (Badge.tsx:19; stesso caso, solo da codice, per la propria riga in Classifica.tsx:87 e Noi.tsx:89)
- [bassa] simulazione-risultato: «Senza risposta» è grigio nella tessera e ambra in filtro, pallino e casella; ambra anche «Saltate» nella griglia, con bordo oro → un solo colore (esito/CorrezioniComplete.tsx:19,27,123; quiz/QuizInCorso.tsx:109,121)
- [bassa] simulazione-risultato: il filtro scelto cambia colore (blu Tutte, rosso Sbagliate, ambra Vuote, verde Giuste); la scelta è blu → tutti blu (CorrezioniComplete.tsx:17-20)
- [bassa] profilo e obiettivi: la barra della probabilità è blu al 7% e verde al 74%, ma in home il 7% è rosso → o sempre blu, o `livelloDi` (Obiettivi.tsx:75, Profilo.tsx)
- [bassa] ricco-simulazioni-chiaro: icona ambra su tinta ambra 2,93:1, appena sotto 3; la parola accanto c'è → tinta più chiara (index.css `medio-tinta`)
- [bassa] impostazioni: pomello dell'interruttore 2,15:1 sull'azzurro (scuro, acceso) e 1,5:1 sul grigio (chiaro, spento); lo stato si legge anche dal colore del binario → pomello scuro in tema scuro, binario spento più scuro in chiaro (screens/Impostazioni.tsx:41)
- [bassa] obiettivi, scelta della data: l'anello di «oggi» è `azione/50`, circa 2:1 in chiaro → `azione` pieno (profilo/CampoData.tsx:87)
- [bassa] profilo-modifica: salvando senza consenso, l'errore compare in basso ma la casella resta grigia → bordo `errore` sulla casella (progetto/registrazione.tsx:358)

## Bassi già corretti nel sorgente
- [bassa] ricco-home: linea dell'andamento grigia, blu in Progressi (home/GraficoStime.tsx:74)
- [bassa] ricco-classifica: gradino del primo posto in tinta ambra sotto il bordo oro (Classifica.tsx:33)
- [bassa] simulazione-risultato: 0 su 2 mostrava un puntino blu (esito/ComeSeiAndato.tsx:39)

## A posto
- Contrasto del testo: 0 difetti automatici a 360, 400, 768 e 1280 fuori dalla foto; sulla landing misurato dai pixel alle quattro larghezze, solo il caso sopra.
- Tema scuro: fondi e card tutti grigi neutri, profondità per superfici, scelto e non scelto si distinguono (bordo blu). Nessun residuo di blu notte.
- Timer: grigio, ambra (10 s e 4 min), rosso (2 s e 30 s), testo leggibile in tutti. Risposta giusta e sbagliata: bordo, cerchio, icona e parola.
- Fuoco con Tab: anello di 2 px in `azione`, bianco sui riquadri blu, sempre presente (fino a 22 passi in 12 schermate).
- Calendario: il giorno non studiato scelto ha l'anello. Griglia: risposta piena, saltata tratteggiata, corrente con contorno.
- Errori dei campi, finestre di conferma, pulsanti spenti: chiari e coerenti. Lezione imparata in Percorso: cerchio pieno già nel sorgente.

## Stato
Visto: 400 e 1280, tutte le 60 schermate nei due temi; 360 e 768 a campione (6 schermate ciascuna, più il controllo automatico); landing intera a 400 e 1280; stati dal vivo a 400 nei due temi: timer, griglia, calendario, errori, fuoco, premuto, spento, interruttore, fogli (stima, regole, data, sfida, OFA), conferme, fine sessione, risultato di sfida e duello, ATLAS argomenti e piano, menu, esito del test di livello (fascia bassa), home in fascia media.
Non visto: esito del test di livello in fascia media e alta; NOI con la classifica collegata e Project ID con accesso (servono ATLAS); schermata offline senza rete; avvisi brevi (toast); passaggio del mouse a 1280; stati a 360, 768 e 1280.
