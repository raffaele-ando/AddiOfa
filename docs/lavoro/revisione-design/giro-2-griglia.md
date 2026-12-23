# Giro 2: griglia, spazi, cornici, allineamenti, tipografia

Revisione su http://127.0.0.1:4183 (build ferma). **In pausa**, chiesta dall'utente: la revisione è appena cominciata.

## Difetti trovati finora
Nessuno. Le immagini non sono ancora state guardate: questo non vuol dire che le schermate siano a posto.

## Da chiarire (non è un difetto dell'app)
- da riverificare: `test-iniziale` non si raggiunge con `elementi.py` (360, chiaro e scuro): «nessun pulsante o link visibile «test»» nella landing. Probabile etichetta del pulsante cambiata rispetto al passo in `tools/revisione-ux/scatta.py`. Alla ripresa: leggere l'etichetta vera e aprirla con uno script proprio.

## Stato
- **Guardate a occhio:** nessuna, a nessuna larghezza.
- **Letti:** SISTEMA.md, giro-1-griglia.md, REGISTRO.md, `elementi.py`, `scatta.py`.
- **Catturate e misurate a 360, chiaro e scuro, ma da guardare** (29 schermate, il controllo automatico di contrasto, tocco, testo tagliato e scorrimento orizzontale non segnala nulla): landing, home, completa-profilo, esercizi, prontuario, frasi, allenamento, sfide, classifica, amici, condividi, sfida-accetta, lezione, percorso, simulazioni, simulazione-dettaglio, simulazione-esame, simulazione-risultato, progressi, profilo, profilo-modifica, obiettivi, badge, impostazioni, faq, segnala, community, noi, agora.
- **Catture interrotte a metà, da rifare** (gruppo 360-3, senza misure): project-id, atlas, stato-vuoto, offline, avvio, iscrizioni-admin, legale-privacy, ricco-home, ricco-esercizi, ricco-sfide.
- **Mai catturate a 360:** ricco-amici, ricco-classifica, ricco-percorso, ricco-lezione, ricco-simulazioni, ricco-sim-superata, ricco-progressi, ricco-progressi-argomenti, ricco-progressi-calendario, ricco-profilo, ricco-badge, ricco-obiettivi, ricco-atlas, foglio-stima, foglio-sfide, teoria-lezione, risposta-data, sfida-gioco, conferma-uscita, onboarding-2; più test-iniziale.
- **Mai catturate a 400, 768, 1280:** tutte, chiaro e scuro.

Catture in `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-griglia/360-{0,1,2,3}/pagine/`. Lo script `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-griglia/tutti.sh` fa tutti i gruppi (larghezze 360, 1280, 400, 768; gruppi da 10 schermate, indice 0-5), ma riparte dall'inizio: alla ripresa saltare 360-0, 360-1, 360-2. La cartella è temporanea: se non c'è più, rifare anche quelle.

**Prossimo passo:** rilanciare le catture da 360-3; intanto guardare le 29 già pronte a 360; poi 1280, 400, 768, gli stati aperti e la landing intera, scrivendo qui i difetti dopo ogni gruppo.

---

# Seguito del giro 2 (build con tema grigio, copiato dalle note del revisore)

# Giro 2, revisione della griglia: stato e piano

Il lavoro si è fermato perché è attiva la modalità piano. `docs/lavoro/revisione-design/giro-2-griglia.md` NON è aggiornato: descrive ancora la pausa e la build 4183. I difetti sotto vanno copiati lì.

## Difetti della landing (build 4184), verificati su immagine e su codice
- [media] landing-360/768/1280-chiaro: la striscia dei quattro vantaggi usa il «vetro» con ombra e senza filo `linea` visibile; le altre card della pagina hanno il filo e nessuna ombra → stessa cornice delle altre (landing/Vantaggi.tsx)
- [bassa] landing-1280: il telefono davanti dell'hero, ruotato di 3°, arriva a x 1220; il margine è a 1208 → `right` da 4.5rem a 5.25rem (landing/Hero.tsx)
- [bassa] landing-360-chiaro: «Iscriviti senza fare il test» sta sulla foto; fondo subito sotto il testo a 3,69:1 nella metà sinistra (sopra il testo 6,2:1) → immagine più in basso, `-mt-14` → `-mt-6` (landing/CtaFinale.tsx)
- [bassa] landing-768 e 1280: nel piè di pagina «Milano.» resta solo sulla seconda riga → `text-balance` o larghezza maggiore (landing/PiePagina.tsx)
- [bassa] landing-768: spazio interno 16 nelle card del costo, 24 nelle domande, 32 in «Il test in cifre», 48 nella chiusura → al massimo due valori (SeNonSuperi, Faq, Perche, CtaFinale)

## Guardato
Landing intera: 360 chiaro, 400 scuro, 768 chiaro, 1280 chiaro e scuro.

## Da guardare
- Landing: 360 scuro, 400 chiaro, 768 scuro.
- Tutte le altre schermate, a 400, 1280, 360, 768, chiaro e scuro. Le catture a 400 sono complete (120 viste, nessuna segnalazione automatica); 1280 in corso o finita; poi 360 e 768.
- Stati aperti: foglio-stima, foglio-sfide, conferma-uscita, menu della landing.

## Passi alla ripresa
1. Copiare i difetti sopra in `giro-2-griglia.md`.
2. Guardare le catture g2-400, poi g2-1280, g2-360, g2-768, con tavole nella cartella `rev-griglia` dello scratchpad.
3. Misurare dal DOM ogni caso dubbio, scrivere le note dopo ogni gruppo.
4. Consegnare conteggio ed elenco degli alti e medi.
