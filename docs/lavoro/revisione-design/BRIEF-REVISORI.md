# Come si rivede (da leggere prima di cominciare)

Sei un head designer esigente. App italiana AddiOFA, prepara al test d'inglese del Politecnico. Regole del prodotto: `docs/design/SISTEMA.md` (e, per i disegni, l'aggiornamento in cima a `docs/design/ILLUSTRAZIONI.md`).

**Materiale pronto: non rifare le catture complete.** In `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/` ci sono `g4-400`, `g4-1280`, `g4-360`, `g4-768`: `pagine/<schermata>-<larghezza>-<chiaro|scuro>.png`, `tavole/`, `misure.json`, `difetti.json`. Un `g4-<larghezza>.txt` non vuoto dice che è finita; se manca, attese brevi (sotto i 2 minuti). Le `ricco-*` hanno un profilo pieno di dati. Le catture della landing si fermano a metà: il resto si guarda scorrendo.
**App viva:** http://127.0.0.1:4187, non ricompilare. `tools/revisione-ux/elementi.py` e `scatta.py` mostrano come si apre ogni schermata. Playwright Python con Chromium in `/opt/pw-browsers/chromium`, opzione `--no-sandbox`; poche pagine alla volta.

**Gravità.** Alta: rotto, illeggibile o fuorviante. Media: un utente attento lo nota, oppure viola SISTEMA.md in modo visibile. Bassa: rifinitura. Non gonfiare e non inventare: se va bene, scrivilo; zero difetti è un esito valido. Ogni difetto ha prova o misura, schermata, larghezza, tema, file e correzione, ed è verificato due volte.

**Scelte volute, da non contestare:** palette Grafite e ambra al posto del giallo; un solo rosso; logo; foto della landing e riquadri blu con foto della landing; card azzurra con l'azione principale in chiaro; barra della probabilità blu dove misura l'avanzamento verso l'obiettivo; globo nel passo della sede; nessuna animazione; pagine legali senza titolo nella barra; «19:00 su 15 min» e indirizzi 127.0.0.1 nei dati finti; i bassi lasciati apposta, elencati in fondo a `REGISTRO.md`.

**Note:** scrivi di continuo nel tuo file, righe `- [media] schermata-larghezza-tema: difetto → correzione (file)`, più una sezione «Stato» con visto e da vedere. Vietato: git (anche in lettura), cancellare file, modificare codice o disegni.
**Risposta finale:** conteggio per gravità, elenco di alti e medi, che cosa non hai visto.
