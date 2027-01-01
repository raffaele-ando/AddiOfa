# Giro 5: colore, contrasto, temi, stati (build 4191)

**Finita.** Aperti: **1 alto, 5 medi, 10 bassi.** Il tema scuro da fermo è pulito; i difetti stanno quasi tutti negli stati (fuoco, mouse, premuto).
Misure dal vivo in Chromium: pixel prima/dopo su 730 controlli a 1280 (chiaro e scuro), tocco simulato a 400.

## Alto
- [alta] fuoco da tastiera, 400 e 1280, due temi: l'anello **non si vede per niente** (0 pixel cambiati, con `:focus-visible` attivo) sulle righe sole dentro una card: «Community» in Profilo, «L'email per le novità» in Agorà, gli amici in Sfide; anche le domande della landing. Nelle liste a più righe restano solo due linee sopra e sotto (Impostazioni, Percorso, Project ID, Sfide), e una sola sulla prima riga. Causa: anello staccato di 2 px verso l'esterno dentro un contenitore `overflow-hidden`; il valore calcolato è giusto, per questo il giro 4 lo dava presente. WCAG 2.4.7 → `outline-offset: -2px` (con il raggio della card) sulle righe di lista (screens/extra/ui.tsx:252 e 284, sfide/Amici.tsx:33-34, studio/Percorso.tsx:29 e 105, landing/Faq.tsx:39)

## Medi
- [media] tocco su telefono, 400, due temi: nessun segno del premuto (0 pixel; anche il lampo del browser è spento, `tap-highlight` trasparente) su risposte del quiz e della simulazione, «Consegna», «Domanda N di 30», frecce, «Vedi le correzioni», «Fai un'altra simulazione», tutti i pulsanti dell'ingresso e della landing, filtri e stella di Frasi, «Resta» ed «Esci». Le card della Home invece reagiscono → stessa classe `brand-premibile` (o stesso velo) ai pulsanti che oggi hanno solo `hover:` (components/ui.tsx:96, 111, 151, 185; quiz/QuizInCorso.tsx; LearnMode.tsx; ConfirmDialog.tsx:33; studio/Frasi.tsx; landing)
- [media] passaggio del mouse, scuro, 1280, tutte le card con tessera o pillola: il velo porta la card a #29292C e la tessera è #2B2B2E, 1,03:1 (da ferma 1,22:1): la tessera dell'icona, il numero della lezione, l'avatar e la pillola «Vicina alla soglia» **spariscono**; premuto, la tessera diventa più scura della card. In chiaro succede alle tessere grigie (1,05:1), non alle azzurre → in scuro tessere e pillole con un bianco trasparente (circa `rgb(255 255 255 / .08)`), così salgono insieme alla card; in alternativa il velo sopra tutto, con uno pseudo-elemento (brand/brand.css:17-25)
- [media] passaggio e premuto, 400 e 1280, due temi: **riquadri strani**. Il velo ha spigoli vivi e tocca il testo in «Il prossimo badge» (profilo/Badge.tsx:66), «Per argomento» (PanoramicaProgressi.tsx:174), elenco degli argomenti e «Mostra tutti» (ProgressiArgomenti.tsx:20 e 81; stesso pulsante nel risultato della simulazione) → margine negativo e spazio interno uguali (`-mx-2 px-2 rounded-xl`), oppure velo fino ai bordi della card
- [media] Home «Le tue aree», 400 e 1280, due temi: sulla prima e sull'ultima riga il velo esce dagli angoli tondi della card; anche l'anello di fuoco è quadrato → raggio 16 alla prima e all'ultima riga, non `overflow-hidden` che taglierebbe il fuoco (components/home/Aree.tsx:45 e 75)
- [media] passaggio del mouse, 1280, due temi: lo stesso pulsante blu reagisce in due modi. Quasi niente (1,07:1 chiaro, 1,06:1 scuro) su «Continua l'allenamento» e «Fai una simulazione» in Home, «Apri su Instagram», «Copia il link», «Torna indietro»; netto (1,29 e 1,24:1) su «Continua l'allenamento» in Esercizi e «Gioca la sfida». Nessuna reazione su «Resta» ed «Esci» → `hover:bg-azione-scuro` su ogni pulsante pieno, `errore` più scuro su «Esci», velo su «Resta» (home/Cta.tsx, progetto/Agora.tsx:22, sfide/FoglioCondividi.tsx:90, servizi/StatoPagina.tsx:55, servizi/Segnala.tsx:45, ConfirmDialog.tsx)

## Bassi
- [bassa] simulazione-esame-1280, due temi: «Domanda precedente» spenta si colora al passaggio del mouse → `disabled:hover:bg-transparent` (quiz/QuizInCorso.tsx)
- [bassa] risposte, 1280, due temi: il passaggio è più forte (1,35 e 1,27:1) di quello delle card (1,18 e 1,10:1) → un solo velo per tutto
- [bassa] testi-link senza reazione al mouse: «Spiegazione», «Come li usiamo», «Riprova questa domanda», «Dettagli», «Indice», interruttore «Suoni», righe e stella di Frasi → stesso velo o sottolineatura
- [bassa] progressi, «Ultime simulazioni», due temi: nella legenda «Vicina alla soglia» è grigio tenue, mentre «Superata» e «Sotto la soglia» hanno il colore dell'esito; altrove la stessa parola è ambra in scuro e nera in chiaro → `text-medio-testo` (profilo/PanoramicaProgressi.tsx:153)
- [bassa] scuro, 400 e 1280: la traccia vuota delle barre ha due grigi, `tacca` in Home e nel risultato, più scura in Badge, Percorso, Progressi, Obiettivi → una sola (home/comune.tsx:31, home/Aree.tsx:30, extra/ui.tsx:171)
- [bassa] percorso, chiaro: la traccia vuota sulla card azzurra è 1,08:1, quasi invisibile con 0 lezioni → `tacca` su fondo azzurro
- [bassa] percorso e lezione, chiaro: la pillola A1/A2/B1 sul fondo è 1,03:1, la forma sparisce e la sigla sembra rientrata (già lasciato nel registro; resta vero)
- [bassa] calendario dei progressi, due temi: il giorno scelto ha l'anello nero (bianco in scuro), mentre la scelta altrove è blu; in «Data del test» l'anello blu è invece «oggi» → stesso codice nei due calendari (ProgressiCalendario.tsx:103-106, CampoData.tsx:87)
- [bassa] stesso cestino, due colori: «Togli» rosso negli amici, «Elimina» grigio nelle segnalazioni → rosso in tutti e due (servizi/Segnala.tsx:168)
- [bassa] foglio del badge, due temi: «Ottenuto» è nero, nella card è blu → `text-azione-testo` (profilo/Badge.tsx:105)

## A posto
- **Nero**: nessun residuo dei grigi vecchi né blu nei fondi, in tutte le schermate, nei fogli, nei disegni, nei grafici e nella landing intera. Card e fondo si separano grazie al filo; nessun bianco che abbaglia.
- **Contrasto del testo**: 0 difetti automatici a 400 e 1280, due temi. Landing con il testo misurato sopra le foto a 360, 400, 768, 1024, 1280 e 1440 in chiaro, 1280 e 1440 in scuro, più 360-1024 in scuro fino a dove è arrivata la prova: nessun testo vero sotto soglia (i valori bassi trovati sono i telefoni disegnati, coperti uno dall'altro, e testi dentro domande chiuse). Corretto il difetto a 1024 del giro 4.
- **Tempo**: grigio, ambra, rosso; «Tempo scaduto» e «Scaduto» leggibili.
- **Risposte**: scelta blu, giusta verde con spunta, sbagliata rossa con croce, spente leggibili. **Errori di campo**: bordo e frase rossi, anello blu attorno, fuoco sul campo.
- **Mouse e premuto ben fatti**: schede, filtri, pulsanti tondi, testi-link con freccia, pulsanti secondari, card senza tessera.
- Stessa icona e parola per simulazione, teoria, sfida, superata e sotto la soglia.

## Stato
- **Visto:** 60 schermate a 400 e 1280, chiaro e scuro (a 1280 in gran parte in formato ridotto); landing intera alle due larghezze e nei due temi; dal vivo a 400: tempo, errori, risposte, fogli di badge, data, conferme, griglia delle domande, segnalazione; mouse a 1280 su tutte le schermate; fuoco a 400 e 1280.
- **Non visto:** NOI con classifica e Project ID con accesso (servono ATLAS); 360 e 768 fuori dalla landing; giorno già scelto nella data del test; menu aperto della landing; risultato di una sfida a tempo scaduto.
