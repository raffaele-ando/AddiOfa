# Giro 4: griglia, spazi, cornici, allineamenti, tipografia, gerarchia

Ripreso e finito sulla build 127.0.0.1:4188, catture `g5-*` e prove dal vivo. Misure in px CSS, lette dal DOM o dai pixel.

**Conteggio: 0 alti, 7 medi, 11 bassi.** Dei medi, uno («Senza risposta») risulta già corretto nel sorgente ma non nella build 4188.

## Medi
- [media] registrazione, passo «Che corso frequenti?»-tutte, chiaro e scuro: dietro il campo di ricerca si vede un rettangolo di un altro colore (in scuro #272829 su #1B1C1D, da x 12 a 388 a 400 px; in chiaro bianco su #F5F6F8). È la fascia che resta fissa scorrendo, `bg-superficie` su una pagina `fondo` → `bg-fondo` (screens/extra/progetto/registrazione.tsx, riga 223)
- [media] fine dell'allenamento-tutte: pulsanti in fondo e card hanno bordi diversi. A 400: pulsanti x 12-388, card 16-384. A 768: 64-704 contro 80-688. A 1280: 320-960 contro 336-944 → stesso margine e stessa colonna per contenuto e piede, cioè `px-4` dentro il `contenuto-stretto` del piede e niente `p-3 sm:p-4` laterale sul guscio (components/LearnMode.tsx, `FineSessione`, righe 712 e 785)
- [media] fogli della landing e dell'iscrizione («Se non lo superi», «Fonte e regole», «Che cosa ottieni»)-768/1280: restano attaccati al bordo basso della finestra, larghi 576 (a 1280×900 «Se non lo superi» va da y 508 a 900). Tutti i fogli dell'app, da 640 px in su, stanno al centro e sono larghi 480. Lo stesso guscio serve anche «Email da verificare» e «Come li usiamo» → usare `FoglioInfo`, o almeno `sm:items-center sm:p-6`, `max-w-[480px]`, `sm:rounded-2xl` (screens/landing/comune.tsx, `InfoFoglio`, riga 149)
- [media] foglio «Se non lo superi»-360/400: la X è schiacciata dal titolo su due righe: 28×44 a 360, 32×44 a 400, un ovale invece di un cerchio e sotto i 44 px di tocco → `shrink-0` sul pulsante; utile anche in `FoglioInfo` (screens/landing/comune.tsx, riga 153; screens/extra/ui.tsx)
- [media] foglio «Condividi» del duello-768/1280: «Copia il link» si ferma a 360 (x 437-797) sotto un campo largo 406 (437-843). Negli altri fogli, dopo il giro 3, il pulsante è largo quanto il campo → togliere il limite quando sta nel foglio (screens/extra/sfide/FoglioCondividi.tsx, riga 90)
- [media] esercizi, «Per argomento»-768/1280: la nota «Scegli prima un argomento dall'elenco.» è centrata su tutta la colonna (testo x 530-750 a 1280), il suo pulsante sta a sinistra (192-552). Stesso difetto corretto in Segnala al giro 3 → `sm:text-left` (screens/Esercizi.tsx, riga 154)
- [media, già corretto nel sorgente] correzioni di simulazione e sfida-360/400: nel filtro «Senza risposta» il testo va su due righe dentro la pillola da 44 px, gli altri tre stanno su una. Nel sorgente ci sono già `whitespace-nowrap` e l'icona nascosta sotto i 640 px → da ricontrollare sulla prossima build, soprattutto a 360 (components/esito/CorrezioniComplete.tsx)

## Bassi
- [bassa] sfida del giorno e duello in attesa-tutte: «0:03» sta 3 px più in alto di «/ 5:00» (y 146,5 contro 149,5) → `align-bottom` o tutta la riga in un solo `inline-flex items-center` (screens/extra/sfide/SfidaRisultato.tsx, comuni.tsx `Tempo`)
- [bassa] calendario dei progressi-tutte: «Giorno di studio» parte a 8 px dal bordo della card, titoli e contenuti delle altre card a 16 → `px-2` sulla riga (screens/extra/profilo/ProgressiCalendario.tsx, riga 114)
- [bassa] risultato del test di livello-tutte: fra la card del punteggio e «Da dove cominciare» ci sono 16 px, dentro la sezione 8; la regola è 32 tra sezioni. Titoli a 600 invece di 700 (components/Onboarding.tsx)
- [bassa] risultato del test di livello: «Mostra gli altri 5 argomenti» è un collegamento sottolineato a sinistra; in ATLAS, Progressi e Simulazione lo stesso comando è centrato con la freccia (components/Onboarding.tsx)
- [bassa] fine dell'allenamento, con zero domande imparate prima e dopo: sulla barra vuota resta la tacca del «prima», un trattino di 2 px tagliato dalla curva → mostrarla solo se `prima > 0` (components/LearnMode.tsx)
- [bassa] sfida e duello, risultato-tutte: 24 px fra testata e prima card, 12 o 16 nelle altre pagine (screens/extra/sfide/SfidaRisultato.tsx, `mt-6`)
- [bassa] foglio «Se non lo superi»-360/400: «25 settembre» va a capo e «31 agosto» no, le tre caselle hanno testi ad altezze diverse; testo a interlinea 20 invece di 24 → data abbreviata o caselle in colonna; `leading-6` (screens/landing/SeNonSuperi.tsx, comune.tsx)
- [bassa] foglio «Condividi»-tutte: larghezza 440 e spazio interno 16, X senza cerchio; gli altri fogli 480, 24 e X nel cerchio (screens/extra/sfide/FoglioCondividi.tsx)
- [bassa] test di livello contro allenamento, simulazione e sfida-768/1280: la stessa domanda è larga 640 nel primo e 608 negli altri, perché lì il margine sta dentro i 640 (components/LearnMode.tsx, components/quiz/QuizInCorso.tsx)
- [bassa] menu della landing-768: il pannello è a 16 px dai bordi, il resto della pagina a 32 (screens/landing/Barra.tsx)
- [bassa] landing-768: «costa.» e «vuoi.» restano da sole sull'ultima riga, con spazio libero a destra → `text-pretty` o `text-balance` (screens/landing/SeNonSuperi.tsx, Perche.tsx)

Ancora presenti dal giro 3 e non ricontati: «Soglia 25» a circa 1 px dal suo segno, data e ora spezzate in «Duello con Marco» a 400, pulsante degli stati vuoti più stretto della colonna (offline e pagina inesistente a 360), nome senza etichetta in Modifica profilo.

## Cosa va bene
- **Tablet (768):** la colonna a tutta larghezza con margini di 32 regge in tutte le pagine. Niente immagini o misuratori stirati, pulsanti fermi a 360, righe di prosa leggibili; quiz, iscrizione e pagine legali restano nella colonna stretta.
- Nessuno scorrimento orizzontale; `difetti.json` vuoto a tutte e quattro le larghezze. I soli testi segnalati come tagliati dalle mie prove sono la foto dell'hero, che sborda apposta, e «probabilità» in Obiettivi a 360, nascosta apposta.
- Iscrizione dopo l'email, duelli, ATLAS con «Dettagli», 30 giorni, Termini, Privacy, Cookie con indice aperto, domande della landing, fondo di Percorso, Riepilogo e Frasi: ordinati, salvo quanto scritto sopra. «5 h 51 min» entra nella sua tessera anche a 360.
- Confermati a schermo fra i già corretti: nota della Community bilanciata (il basso «da riverificare» è chiuso), legenda e card azzurra del Percorso, lezione imparata in blu, spunta semplice sui badge, icona di «Traduzione», nessuna spunta verde a fine allenamento o sfida andati male.

## Stato
- Catture viste: tutte le schermate a 400 scuro, 1280 chiaro, 768 chiaro, 360 chiaro.
- Dal vivo: iscrizione e test completi a 400 scuro, 1280 chiaro, 768 scuro, 360 chiaro. Fine allenamento, sfida, tre duelli, ATLAS, 30 giorni alle stesse larghezze. Fogli e stati aperti a 360 scuro, 768 e 1280 chiaro. Landing, Termini, Privacy e Cookie per intero a tutte le larghezze; i fogli della landing e le domande a tutte le larghezze.
- Non visto: Frasi oltre le prime 40; risultato del test e fine allenamento con esito buono (solo esiti bassi); «Pari» nel duello; ATLAS e NOI collegati, area iscrizioni con password; `StatsMode`, che nessuna schermata usa; l'altro tema di ogni larghezza.
