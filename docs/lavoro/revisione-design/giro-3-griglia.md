# Giro 3: griglia, spazi, cornici, allineamenti, tipografia, gerarchia

App viva su 127.0.0.1:4186, catture `g3-360`, `g3-400`, `g3-768`, `g3-1280`. Misure in px CSS, lette dal DOM o dalla cattura a 2x.

**Conteggio: 0 alti, 12 medi, 20 bassi.**

## Medi
- [media] atlas e ricco-atlas-768/1280-tutti: il misuratore cresce con la card senza un tetto. Il numero misura 93 px a 1280 e 67 px a 768 (36 a 400), «Probabilità stimata» 33 e 24 px: la scala si ferma a 40 (s6). Le righe sotto restano a 12 px e la card occupa mezza schermata → avvolgere in `mx-auto w-full max-w-[340px]`, come in Home (320) (screens/extra/progetto/AtlasAnalisi.tsx, components/home/Misuratore.tsx)
- [media] sfida-gioco-768/1280-tutti: pagina tutta centrata, ma «Inizia la sfida» sta a sinistra: x 320-680 su un asse a 640. La freccia della testata sta 32 px più dentro del pulsante → pulsante a tutta larghezza della colonna stretta (`sm:max-w-none`) o centrato; stessa colonna per testata e piede (screens/extra/sfide/SfidaGioco.tsx)
- [media] segnala-768/1280 e fogli «Ho ricevuto una sfida», «Sfida un amico»-768/1280: pulsante fermo a 360 e allineato a sinistra, nota sotto centrata su tutta la larghezza (Segnala: pulsante x 192-552, nota centrata a 640). Nei fogli larghi 480 il pulsante si ferma 72 px prima del campo → nei fogli pulsante a tutta larghezza; in Segnala nota allineata a sinistra (screens/extra/ui.tsx `Pulsante`, screens/extra/servizi/Segnala.tsx, screens/extra/sfide/Sfide.tsx)
- [media] agora, condividi, simulazione-dettaglio, ricco-esercizi «Per argomento»-768/1280: pulsanti pieni larghi 896 px a 1280, mentre in Esercizi, Sfide, Percorso, Progressi, NOI, Project ID lo stesso pulsante si ferma a 360 → un solo limite, 360; meglio usare `Pulsante` invece di classi scritte a mano (screens/extra/progetto/Agora.tsx, screens/extra/sfide/FoglioCondividi.tsx, components/esito/ComeSeiAndato.tsx, screens/Esercizi.tsx)
- [media] tutte le pagine con la barra in alto-1280: il marchio sta 4 px più in alto delle voci (centro a 27,5 contro 31,5). L'involucro è un blocco alto 36 con dentro un elemento in linea alto 28 → `lg:flex lg:items-center` al posto di `lg:block` (components/Navigazione.tsx, riga 26)
- [media] simulazione-risultato e ricco-sim-superata-tutte: «0/2» mostra comunque un pezzo di barra blu (minimo 3 %: circa 26 px a 1280, 10 a 400). In Percorso, Badge e Progressi lo zero è una barra vuota → minimo solo se `esatte > 0` (components/esito/ComeSeiAndato.tsx, riga 39)
- [media] ricco-badge-tutte: il gruppo «Livello» ha cornice, icona, «Ottenuto», conteggio e barra viola, accanto agli altri gruppi blu e con la spunta blu. SISTEMA.md: viola solo per la sigla A1/A2/B1, «mai una barra»; badge ottenuto = blu → `livello: 'azione'` (screens/extra/profilo/componenti.tsx, `TONO_GRUPPO`)
- [media] ricco-progressi-calendario-tutte: «Risposte per giorno» e «Minuti per giorno» sono a 15/700 con un'icona davanti; le card della scheda Panoramica sono a 19/700 senza icona, come vuole SISTEMA.md. Anche «mercoledì 23 dicembre» è a 15 → s3 e niente icona (screens/extra/profilo/ProgressiCalendario.tsx, righe 42 e 113)
- [media] ricco-esercizi «Per argomento»-400/1280: il menu a tendina «Scegli un argomento» non ha la freccia (`appearance-none` senza sostituto): sembra un'etichetta in un riquadro. Il campo gemello «Scegli la data» la ha → aggiungere `giu` 20 px a destra, con `pr-12` (screens/Esercizi.tsx, riga 134)
- [media] risposta-data-360 e frasi-400: i suffissi si spezzano al trattino, «in -» a fine riga e «ing:» a capo; «con «-» / «ing»». In un'app che insegna proprio quei suffissi si legge male → in `tipografiche()` sostituire il trattino iniziale di suffisso con U+2011 e usare la funzione anche in Frasi (components/esito/testi.ts, screens/extra/studio/Frasi.tsx)
- [media] risposta-data-768-scuro e chiaro: il pannello della correzione e i fili di testata, piede e barra in basso si fermano a 24 px dai due bordi (x 24-744 su 768): il fondo diverso rende evidenti due strisce, sembra un errore → sotto i 1024 px colonna al 100 %. Così il margine delle pagine torna 32 come nella landing: oggi è 56 (index.css, `--colonna`)
- [media] ricco-lezione e teoria-lezione-tutte: la stessa card della lezione successiva è fatta in due modi, su due schermate consecutive: «Lezione successiva», tessera col numero, freccia grigia; oppure «Successiva», niente tessera, freccia blu → un solo componente, quello della lezione (screens/Theory.tsx, riga 215; screens/extra/studio/LezioneDettaglio.tsx, riga 105)

## Bassi
- [bassa] ricco-esercizi, Richiamo-tutte: «Suggerimento» è a 16 px, «Mostra le opzioni» accanto a 15 → s2 (components/LearnMode.tsx, riga 541)
- [bassa] pagine extra-tutte: stacco sotto la testata 12 in FAQ, Badge, Progressi, Obiettivi, Profilo, Segnala; 16 in Frasi, Percorso, Simulazioni, Esercizi; 8 in Condividi: il contenuto salta di 4 px da una pagina all'altra → 16 ovunque
- [bassa] foglio-stima e foglio-sfide-768/1280: larghezza 576 contro 480, spazio interno 16 contro 24; nella stima le tessere sono 36 e non 40 → stesso guscio `FoglioInfo` (components/FoglioStima.tsx)
- [bassa] offline e stato-vuoto contro amici, classifica e sfida-accetta: pulsanti dello stato vuoto 352-372 oppure 320. A 360 px quello da 320 manca il margine di 4 px per lato → un solo valore, a tutta larghezza sul telefono (screens/extra/servizi/StatoPagina.tsx, screens/extra/ui.tsx `Vuoto`)
- [bassa] esito e dettaglio della simulazione-tutte: dopo «21/30» viene il verdetto e solo dopo «risposte esatte», che è l'unità del numero; la riga sotto sta a 4-8 px → numero, unità, verdetto; 12 px prima della riga (components/esito/MisuratoreEsito.tsx)
- [bassa] esito e dettaglio della simulazione-tutte: «Soglia 25» quasi tocca il suo segno (circa 1 px) → 4 px (components/home/Misuratore.tsx)
- [bassa] simulazione-risultato contro ricco-sim-superata: 16 px fra le card nel primo, 12 nel secondo → 12 (components/esito/EsitoSimulazione.tsx)
- [bassa] teoria-lezione contro lezione: riga sotto il titolo a 12 px in una, a 15 con l'orologio nell'altra → una sola (screens/Theory.tsx)
- [bassa] lezione, teoria, percorso-chiaro: la pillola viola «A1» quasi non si stacca dal fondo pagina, quindi la sigla pare rientrata di 8-12 px rispetto a titolo e card → pillola più visibile o senza spazio interno
- [bassa] percorso-tutte: la barra di «5 di 6» è 8 px più lunga delle altre, perché la larghezza dipende dal numero → larghezza fissa per il conteggio (screens/extra/studio/Percorso.tsx)
- [bassa] profilo-400/768/1280, community-400: «Milano.» da sola sull'ultima riga; a 1280 c'è spazio per una riga sola → `text-balance`, come già nel piè di pagina della landing (screens/extra/profilo/Profilo.tsx)
- [bassa] ricco-sfide-360/400: «Duello con Marco · 20 dic · / 2:33» si spezza in mezzo a data e ora → spazi non separabili o togliere l'ora sotto i 400 px (screens/extra/sfide/Sfide.tsx)
- [bassa] profilo-modifica-tutte: il nome sta in una riga senza etichetta, sotto un campo che la ha; «Corso di studi» e «Che scuola frequenti?» sono due titoli s3 uno sotto l'altro → etichetta «Nome»; domanda a s2/600 (screens/extra/profilo/ProfiloModifica.tsx)
- [bassa] simulazione-risultato-768/1280: i filtri delle correzioni restano due per riga, 443 px l'uno; in FAQ e Frasi sono pillole larghe quanto il testo → in riga da 600 px (components/esito/CorrezioniComplete.tsx)
- [bassa] obiettivi, foglio Data del test-tutte: «Il giorno con il cerchio è oggi», ma il segno è un quadrato arrotondato → «con il bordo», o cerchi come nel calendario di Progressi (screens/extra/profilo/CampoData.tsx, riga 93)
- [bassa] ricco-progressi-360/400: l'etichetta scura «74%» sul grafico sporge di circa 5-10 px oltre il margine interno della card → fermarla al bordo (screens/extra/profilo/PanoramicaProgressi.tsx)
- [bassa] ricco-home, Andamento-tutte: la prima e l'ultima etichetta non stanno sotto il loro punto (a 768 circa 30 px di scarto), le altre sì → centrare tutte (components/home/GraficoStime.tsx)
- [bassa] controlli segmentati-tutte: raggio 12 fuori e 12 dentro con 4 px di stacco; SISTEMA.md chiede 8 dentro (screens/extra/ui.tsx `Segmenti`)
- [bassa] landing-768/1280: spazio interno delle card 16, 24, 32 e 48 a seconda della sezione; a 1280 la colonna destra comincia a 560 nelle domande e a 569 in «Un progetto studentesco» → due valori e una sola griglia (screens/landing/Faq.tsx, Perche.tsx, CtaFinale.tsx)
- [bassa] barra in alto e piè di pagina della landing-1280: il cerchio del profilo finisce a 1084 e il contenuto a 1088; «Cookie» finisce a 1196 e il contenuto a 1208 → compensare lo spazio interno con un margine negativo (components/Navigazione.tsx, screens/landing/PiePagina.tsx)

## Cosa va bene
- Margine 16 sul telefono rispettato ovunque; nessuno scorrimento orizzontale; nessun testo tagliato senza modo di leggerlo (Frasi e correzioni si aprono).
- Titoli di pagina, titoli di sezione, card a raggio 16 e filo da 1 px, righe con tessera 40: uguali quasi ovunque. Home a due colonne su computer ben allineata.
- Quiz, simulazione, onboarding, conferme e foglio della griglia: ordinati a tutte le larghezze, gerarchia chiara.
- Corretti dal giro 2: cornice della striscia dei vantaggi, telefono dell'hero dentro il margine, «Milano.» nel piè di pagina della landing.

## Stato
- Visto: tutte le 60 schermate a 400 (chiaro), 1280 (scuro), 360 (scuro), 768 (chiaro; risposta-data in scuro, perché la cattura chiara non è riuscita).
- Vista: landing intera a 400 e 768 chiaro, 360 e 1280 scuro, scorrendo con Playwright.
- Fogli e stati aperti a 400 scuro e 1280 chiaro: menu della landing (400), badge, data del test, info obiettivi, regole, griglia delle domande, conferma di cancellazione, sfida ricevuta, sfida un amico, amico aperto, scelta della scuola, per argomento, punti deboli, richiamo, ATLAS argomenti e piano. Foglio stima, regole delle sfide e conferma di uscita a tutte le larghezze.
- Non visto: «Dettagli» di ATLAS aperto, «Se non lo superi» e le altre domande della landing aperte, passi dell'iscrizione dopo l'email, risultato del test di livello, risultato di una sfida, fine di un allenamento, statistiche dettagliate (StatsMode), Termini e Cookie, legale-privacy oltre la sezione 5, prontuario, frasi e percorso oltre circa 2500 px, periodo di 30 giorni nel calendario.
