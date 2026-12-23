# Giro 1: colore, contrasto, tema scuro, stati

Misure WCAG calcolate dal DOM (a 400 px, 59 schermate in due temi: nessun testo sotto soglia fra quelli con fondo pieno). «ricco» = profilo pieno di dati.

- [media] ricco-home-400-chiaro+scuro: nella stessa pagina il livello A1 è una pillola viola («Prossima lezione») e una tessera blu («Le tue aree», B1/A2/A1 su azione-tinta); il sistema dice «viola = solo il livello» → tessere B1/A2/A1 in viola-tinta/viola-testo
- [media] ricco-home e home-400-entrambi: grafico «Andamento» con tre righe orizzontali senza valore né etichetta (1,26:1 chiaro, 1,30:1 scuro) e senza la soglia: il punto a 74% si vede ma non si sa rispetto a cosa → scala 0/50/100 a sinistra o solo la riga della soglia 70% con la scritta
- [media] ricco-sim-superata-400-entrambi: gli argomenti con 0/1 hanno la barra tutta grigia, identica a «nessun dato» (Traduzione in home), mentre 1/2 è ambra: i più deboli sono i meno segnalati → moncone minimo corallo (8 px) e numero in basso-testo
- [media] simulazione-dettaglio e sim-superata-400-entrambi: «Senza risposta» usa l'ambra (tinta e icona medio), che è una fascia di risultato → tessera neutra superficie-2 con icona testo-tenue
- [bassa] home-400: tessera icona della card Simulazione su superficie-2 con icona blu, quelle di «Le tue aree» su azione-tinta con la stessa icona blu → una sola regola (blu su azione-tinta; grigio su superficie-2)
- [bassa] home-400-entrambi: «↑ da 5%» in verde dentro il banner corallo «Da migliorare»: due giudizi opposti nello stesso riquadro → variazione in testo-tenue, verde solo quando si cambia fascia
- [media] ricco-simulazioni-400 contro ricco-progressi-400, entrambi: la stessa simulazione da 17/30 è corallo nell'elenco («Sotto la soglia» su basso-tinta) e ambra nel grafico «Ultime simulazioni» → una sola funzione punteggio→tono per elenco, dettaglio, home e grafico
- [alta] ricco-progressi-argomenti-400-entrambi contro home e ATLAS: «Da migliorare» è ambra nella legenda degli argomenti e corallo nel banner della home (7%) → una parola per colore: corallo «Da ripassare»/«Ancora lontano», ambra «Da migliorare»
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
- [media] simulazione-risultato-400: confermato che i 0/2, 0/3 e «Livello A2 0/7» hanno barra vuota grigia mentre 1/9 è corallo
- [bassa] ricco-percorso-400-entrambi: «14 di 19» in blu azione ma non si tocca da solo → testo-tenue come in home («20/35 imparate»)
- [bassa] profilo-modifica contro project-id: lo stesso stato dell'email è «Da verificare» neutro in un posto e «Non verificata» ambra nell'altro → una parola, un colore (neutro)
- [bassa] ricco-obiettivi contro onboarding-2: le scelte non selezionate hanno il bordo linea (1,20:1) in uno e tacca (1,41:1) nell'altro → tacca ovunque
- [ok] esercizi, impostazioni, prontuario, frasi, faq, lezione, condividi, sfida-accetta, stato-vuoto, avvio (400, due temi): a posto per colore e contrasto
