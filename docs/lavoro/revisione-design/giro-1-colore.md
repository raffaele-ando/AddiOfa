# Giro 1: colore, contrasto, tema scuro, stati

Misure WCAG calcolate dal DOM (a 400 px, 59 schermate in due temi: nessun testo sotto soglia fra quelli con fondo pieno). «ricco» = profilo pieno di dati.

- [media] ricco-home-400-chiaro+scuro: nella stessa pagina il livello A1 è una pillola viola («Prossima lezione») e una tessera blu («Le tue aree», B1/A2/A1 su azione-tinta); il sistema dice «viola = solo il livello» → tessere B1/A2/A1 in viola-tinta/viola-testo
- [media] ricco-home e home-400-entrambi: grafico «Andamento» con tre righe orizzontali senza valore né etichetta (1,26:1 chiaro, 1,30:1 scuro) e senza la soglia: il punto a 74% si vede ma non si sa rispetto a cosa → scala 0/50/100 a sinistra o solo la riga della soglia 70% con la scritta
- [media] ricco-sim-superata-400-entrambi: gli argomenti con 0/1 hanno la barra tutta grigia, identica a «nessun dato» (Traduzione in home), mentre 1/2 è ambra: i più deboli sono i meno segnalati → moncone minimo corallo (8 px) e numero in basso-testo
- [media] simulazione-dettaglio e sim-superata-400-entrambi: «Senza risposta» usa l'ambra (tinta e icona medio), che è una fascia di risultato → tessera neutra superficie-2 con icona testo-tenue
- [bassa] home-400: tessera icona della card Simulazione su superficie-2 con icona blu, quelle di «Le tue aree» su azione-tinta con la stessa icona blu → una sola regola (blu su azione-tinta; grigio su superficie-2)
- [bassa] home-400-entrambi: «↑ da 5%» in verde dentro il banner corallo «Da migliorare»: due giudizi opposti nello stesso riquadro → variazione in testo-tenue, verde solo quando si cambia fascia
- [media] ricco-simulazioni-400 contro ricco-progressi-400, entrambi: la stessa simulazione da 17/30 è corallo nell'elenco («Sotto la soglia» su basso-tinta) e ambra nel grafico «Ultime simulazioni» → una sola funzione punteggio→tono per elenco, dettaglio, home e grafico
- [alta] home-400 contro ricco-progressi-argomenti e ATLAS (scheda Argomenti), entrambi: «Da migliorare» è corallo in home (banner al 7%, e aree deboli in home/Aree.tsx:39) e ambra in Progressi e ATLAS (dove il corallo si chiama «Da ripassare») → una parola per colore: corallo «Da ripassare», ambra «Da migliorare»
- [media] ricco-progressi-400 contro ricco-home/ricco-atlas-400: la stessa serie della probabilità è tutta blu con numero navy in Progressi, a punti corallo/verde-acqua con numero verde in Home e ATLAS → stesso codice colore nei due grafici (linea neutra, ultimo punto nel colore della fascia)
- [media] ricco-progressi-argomenti-400-entrambi: nel radar il poligono tratteggiato (soglia 85%) non è spiegato né in legenda né sul grafico → etichetta «85%» sulla linea o voce «- - Solido da 85%» in legenda
- [bassa] ricco-progressi contro ricco-simulazioni: stesso esito «sotto soglia» con triangolo d'allarme in un posto e righello nell'altro → una sola icona
- [bassa] ricco-progressi-calendario contro panoramica: le stesse tre statistiche hanno l'icona in tessera tinta in una scheda e nuda nell'altra → tessera ovunque
- [bassa] ricco-simulazioni-400-scuro: i cerchi delle tre icone spariscono (superficie su superficie, 1,00:1) mentre in chiaro sono bianchi su tinta → in scuro usare superficie-2 o azione-tinta
- [ok] ricco-atlas-400-entrambi: a posto (numeri 5,3:1 o più, stessa gerarchia nei due temi)
- [ok] ricco-progressi-calendario-400-entrambi: giorni attivi, oggi e giorni futuri distinti anche senza colore (peso, cerchio, anello)
- [media] ricco-sfide, ricco-amici, community, project-id-400-entrambi: l'ambra segna «In attesa», «Non attivo», «Non verificata», che non sono fasce di risultato → pillola neutra (superficie-2, testo-tenue) con icona orologio/punti
- [media] ricco-sfide/community/project-id contro ricco-simulazioni/progressi-argomenti, scuro: due tipi di pillola di stato; le prime su superficie-2 grigio-blu, le seconde su tinta satura (#032F25, #332606, #3D1C10) → una sola resa scura per tutte
- [media] ricco-profilo-400 contro ricco-progressi-400: la barra del livello è viola in Profilo e Badge, blu in «Per livello» di Progressi → viola ovunque si parla di A1/A2/B1
- [media] ricco-classifica-400-scuro: il gradino del primo posto perde l'oro (stesso superficie-2 del 2° e 3°), in chiaro è medio-tinta → medio-tinta anche in scuro
- [bassa] conferma-uscita-400-entrambi: triangolo corallo e pulsante «Esci» cremisi uno sotto l'altro, due rossi quasi uguali (1,23:1 fra i due) per lo stesso avviso → illustrazione e pulsante nella stessa tinta, o illustrazione neutra blu
- [bassa] ricco-badge-400-entrambi: «Ottenuto» è blu ma la spunta è verde: due colori per lo stesso stato → spunta blu, o parola in alto-testo
- [ok] sfida-gioco-400, foglio-stima-400, noi-400: a posto nei due temi
- [media] completa-profilo-400-entrambi (e ogni passo con PrimaryButton fisso): la sfumatura sopra il piè di pagina va verso `superficie` ma il piè è `fondo`: resta una striscia orizzontale (scuro #10182B contro #0A101F; chiaro #FDFEFE contro #F7F9FD) → in components/ui.tsx:42 sfumare verso var(--color-fondo)
- [media] completa-profilo/test-iniziale contro allenamento/simulazione, entrambi: traccia della barra grigio pieno (#A6ADBB) nell'onboarding, `tacca` nel quiz; e nell'onboarding avanzamento su traccia è 2,29:1 chiaro e 2,27:1 scuro (serve 3:1), col quiz è 3,68 e 3,87 → usare `tacca` dappertutto
- [media] teoria-lezione-400-entrambi: nelle spiegazioni degli errori la forma sbagliata è blu grassetto come quella giusta («è doesn't, non don't»), mentre nel Riepilogo la forma sbagliata è cremisi barrata → «non X» in errore-testo, blu solo per la forma giusta
- [media] legale-privacy-400-scuro: la scheda scelta è più scura della sua barra (fondo su superficie-2, sembra premuta/spenta) e in testo neutro; in tutto il resto dell'app la scelta è più chiara e blu → usare lo stesso segmentato di Progressi
- [conferma] simulazione-risultato-400: confermato che i 0/2, 0/3 e «Livello A2 0/7» hanno barra vuota grigia mentre 1/9 è corallo
- [bassa] ricco-percorso-400-entrambi: «14 di 19» in blu azione ma non si tocca da solo → testo-tenue come in home («20/35 imparate»)
- [bassa] profilo-modifica contro project-id: lo stesso stato dell'email è «Da verificare» neutro in un posto e «Non verificata» ambra nell'altro → una parola, un colore (neutro)
- [bassa] ricco-obiettivi contro onboarding-2: le scelte non selezionate hanno il bordo linea (1,20:1) in uno e tacca (1,41:1) nell'altro → tacca ovunque
- [ok] esercizi, impostazioni, prontuario, frasi, faq, lezione, condividi, sfida-accetta, stato-vuoto, avvio (400, due temi): a posto per colore e contrasto

## Stati provati con la tastiera e il tocco
- [alta] segnala-400 e iscrizioni-admin-400, entrambi: il campo di testo non mostra nessun fuoco (scatto con e senza fuoco identico pixel per pixel; `outline-none` vince su `focus:outline-2`, outline-style calcolato none, WCAG 2.4.7) → togliere `outline-none` in servizi/Segnala.tsx:43 e 135, servizi/Admin.tsx:43
- [media] campi di testo, entrambi: quattro modi diversi di mostrare il fuoco (anello pieno 2 px in profilo e FAQ; solo bordo 1 px in Frasi, Riepilogo ed Esercizi; bordo più alone al 30% in Sfide e Condividi; niente in Segnala) → un solo anello 2 px azione per tutti
- [media] segnala-400 e admin-400 contro onboarding-2-400, entrambi: due pulsanti «spenti» diversi; in segnala la regola `.brand-premibile:disabled` (opacità 0,55) si somma allo stile disattivo e il testo scende a 2,28:1 chiaro e 2,84:1 scuro, nell'onboarding è 5,62:1 e 6,40:1 → togliere il filtro in brand/brand.css:18
- [media] allenamento-400-entrambi (risposta scelta, prima della correzione): «Tirato a caso / Non del tutto / Sicuro» sono corallo, ambra e verde-acqua pieni; «Sicuro» è lo stesso verde di «Giusta» e sembra anticipare l'esito → tre pulsanti neutri/blu, distinti dalle barrette e dalla parola
- [bassa] allenamento-400-entrambi (nessuna risposta scelta): gli stessi tre pulsanti sono spenti ma le barrette restano a colori pieni → barrette in testo-tenue finché non si sceglie
- [media] ricco-frasi-400-entrambi: il filtro scelto «Da ripassare» diventa corallo, «Tutte» scelto è blu: scelta = blu secondo il sistema → chip scelta sempre blu
- [bassa] allenamento-400-entrambi: due barre blu a 25 px l'una dall'altra (avanzamento e tempo) con lo stesso colore e senza etichetta → tempo in testo-tenue o tolto (c'è già «28 s»)
- [media] landing-400-entrambi: l'occhiello «PER GLI STUDENTI DEL POLITECNICO DI MILANO» (12 px) sta sopra la foto: minimo 2,43:1 scuro e 3,77:1 chiaro, sotto 4,5 in parte della riga → testo in `testo` al posto di `testo-tenue`, o sfumatura che copra già l'occhiello
- [bassa] landing-1280-chiaro: la fine di «Gratuita, senza password…» tocca le scale della foto, minimo 3,40:1 → colore `testo` o sfumatura più larga
- [bassa] landing-1280-entrambi: nel telefono d'esempio il tempo 14:32 è ambra, nell'app è neutro (corallo solo alla fine, visto a 0:39) → stesso colore dell'app
- [ok] anello di fuoco su pulsanti, link, schede, barra in basso: 2 px azione, sempre visibile (home, progressi, profilo-modifica, obiettivi, badge, landing; primi 9-18 Tab)
- [ok] errore del campo email: bordo cremisi, messaggio 1 riga, leggibile nei due temi; griglia dell'esame, tempo a 0:39, conferma di cancellazione, regole delle sfide: a posto
- [ok] ricco-home, ricco-progressi, risposta-data, landing a 1280 nei due temi: nessun difetto di colore nuovo oltre a quelli scritti sopra
- Prova in più per la nota «due tipi di pillola in scuro»: succede dentro la stessa pagina ATLAS (scheda Argomenti tinte sature, scheda Piano superficie-2)

Coperto: 59 schermate a 400 px in coppia chiaro/scuro, 7 a 1280 (4 guardate, 7 misurate), circa 12 stati. Non coperti: 360 e 768 px, simulatore di daltonismo, lettori di schermo, stato «premuto» sul telefono vero.
