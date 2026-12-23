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
