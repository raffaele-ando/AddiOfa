# Giro 2: colore, contrasto, tema scuro, stati

Lavoro in pausa su richiesta dell'utente. Difetti confermati finora: 0 alti, 0 medi, 0 bassi.

## Difetti
- [bassa, da riverificare] ricco-home-400-scuro: il banner «In linea» ha fondo #1E3647 (grigio-azzurro, misurato sull'immagine), mentre la tinta della fascia alta nel sistema è #032F25 (`alto-tinta`); in chiaro è verde come le altre → stessa tinta delle altre fasce in scuro, se il confronto con le pillole «Superata» lo conferma (causa trovata nel codice: components/home/Stima.tsx:24-27, `dark:bg-[color-mix(… 12%, superficie-2)]` al posto di `alto-tinta`, `medio-tinta`, `basso-tinta`; vale per tutte e quattro le fasce). Prova: una sola misura; manca il confronto con gli altri banner e pillole in scuro.

Letto finora solo ricco-home: per il resto a posto a occhio (livelli viola, barre ambra 50/85, soglia 70 % etichettata nel grafico, stessa gerarchia nei due temi). Da riguardare insieme a home e a 1280.

## Stato

**Letto:** `SISTEMA.md`, `elementi.py`, `giro-1-colore.md`, `REGISTRO.md` (inizio), token in `app/src/index.css`.

**Guardato:** ricco-home a 400 px, chiaro e scuro. In chiaro solo fino a «Simulazione» (sotto manca «Andamento»); in scuro per intero, fino alla barra in basso.

**Catturato ma non ancora guardato** (cartella `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/rev-colore`, può sparire con la sessione):
- `a/`: ricco-esercizi, solo a 400.
- `g1/`: landing, test-iniziale, home, completa-profilo, esercizi, prontuario, a 400 e 1280 nei due temi. Mancano esercizi-400-chiaro e esercizi-1280-scuro (non raggiunte).
- `g2/`: frasi, allenamento, sfide, classifica, amici, condividi, a 400 e 1280 nei due temi.
- Misura automatica del contrasto su questi due gruppi e su `a/`: nessun testo sotto soglia fra quelli misurabili (fondo pieno). Non vale per il testo sopra la foto della landing.

**Da catturare e guardare:** gruppi 3-10 di `lancia.sh` (sfida-accetta, lezione, percorso, simulazioni, simulazione-dettaglio, simulazione-esame, simulazione-risultato, progressi, profilo, profilo-modifica, obiettivi, badge, impostazioni, faq, segnala, community, noi, agora, project-id, atlas, stato-vuoto, offline, avvio, iscrizioni-admin, legale-privacy; tutte le altre ricco-*; foglio-stima, foglio-sfide, teoria-lezione, risposta-data, sfida-gioco, conferma-uscita, onboarding-2), 400 e 1280, due temi. Il gruppo 3 era partito ed è stato fermato senza risultati.

**Schermate non raggiunte per caso:** ricco-sfide-400 (due temi), esercizi-400-chiaro, esercizi-1280-scuro. Il pulsante risulta «non visibile», ma nella foto di ricco-sfide-400-scuro la barra in basso c'è: probabile attesa troppo breve dello strumento, non un difetto dell'app (non verificato). Si ripetono da sole.

**Stati, tutti da provare:** fuoco con Tab, premuto, spento, scelto, risposta giusta e sbagliata, campi con errore, fogli e finestre aperte; intera landing con lo scorrimento e contrasto del testo sulla foto misurato dai pixel.

**Prossimo passo:** guardare le immagini di `g1/` e `g2/` (chiaro e scuro affiancati), scrivere i difetti, ripetere le quattro non raggiunte, poi riprendere `lancia.sh` dal gruppo 3, infine gli stati. Ricontrollare anche che gli alti e medi del giro 1 siano davvero chiusi.
