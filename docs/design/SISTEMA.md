# Sistema di design di AddiOFA

Le regole che ogni schermata segue. I token stanno in `app/src/index.css`, i componenti in `app/src/components/ui.tsx` e `app/src/screens/extra/ui.tsx`. La prova `app/tests/unit/sistema-design.test.ts` fallisce se un valore esce da qui.

## Griglia
- Passo 4 px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Unica eccezione 2 px, per allineare a occhio un'icona o un filo.
- Margine della pagina: 16 px sotto i 600 px, 32 px sopra. Lo stesso in app, quiz, onboarding e landing.
- Card: spazio interno 16. Tra card di uno stesso gruppo 12. Tra titolo e contenuto 12. Tra sezioni 32.
- Vicino = legato: lo spazio tra due gruppi è sempre almeno il doppio di quello dentro il gruppo (legge della prossimità).

## Tipografia
| Token | Corpo/interlinea | Uso |
|---|---|---|
| s1 | 12/16 | etichette, note |
| s2 | 15/20 (prosa: 15/24, `leading-6`) | testo, titoli di riga, pulsanti |
| s3 | 19/24 | titoli di sezione e di card, domande |
| s4 | 24/32 | titolo della pagina, numeri medi |
| s5 | 30/36 | numeri grandi, titoli dell'onboarding |
| s6 | 40/44 | hero e punteggio |

Pesi: 400 prosa, 600 etichette e righe, 700 titoli e pulsanti, 800 titolo di pagina e numeri. Le interlinee non si scrivono: arrivano dal token.

## Forme
- Card 16, controlli e tessere 12, pillole e avatar tondi. Raggio interno = esterno meno il passo (16 → 12 → 8).
- Una sola cornice: superficie, filo di 1 px `linea`, nessuna ombra. L'ombra è solo di ciò che sta sopra la pagina (fogli, avvisi, linguetta scelta).
- Tessera dell'icona 40 px con icona 20 px; badge 48 o 56 px con icona 24. Icone 16 (con s1), 20 (con s2), 24 (azioni e navigazione).
- Campi: 48 px, fondo bianco, bordo `bordo-campo`, testo 16 px (sotto, iPhone ingrandisce la pagina).
- Titoli di sezione e di card: s3/700 senza icona davanti.
- Pulsanti: 48 px con testo s2; 56 px con testo s3 solo per l'azione unica di una schermata intera. Area di tocco mai sotto 44 px.

## Colore: un ruolo, un colore
Palette «Grafite», scelta dall'utente fra tre provate e poi portata al nero nel tema scuro, perché il grigio medio sembrava sporco, sulle schermate vere (`prove-colore/`). Valori in `app/src/index.css`; la prova `sistema-design.test.ts` controlla le regole di questa sezione.
- **Superfici**: chiaro #F5F6F8, card bianca, interno #EEEFF3; scuro nero appena alzato #0A0A0C, card #1B1B1E, interno #2B2B2E. In scuro la profondità si fa con superfici più chiare, non con ombre [Material, Apple]. Un grigio solo, con una tinta appena percettibile [Refactoring UI, Radix]: mai un fondo o un bordo blu. Fa eccezione, in chiaro, l'azzurro tenue della card con l'azione principale della pagina (una per schermata).
- **Blu**: azioni, scelta, avanzamento e tutti i dati, comprese le barre di argomenti, aree e livelli, con il numero accanto. Una lezione imparata e un badge ottenuto sono avanzamento: blu.
- **Rosso, ambra, verde**: solo un esito: probabilità (`livelloDi`, 40 e 70), punteggio di una simulazione, risposta giusta o sbagliata, tempo che scade. Stessa intensità percepita fra loro (OKLCH), meno saturi in scuro perché non vibrino [Material]. Sempre con parola o forma [WCAG 1.4.1]. Mai come fondo di una card.
- **Ambra e non giallo**: sul bianco il giallo si ferma a circa 1,9:1; l'ambra #D57703 arriva a 3,25:1 [WCAG 1.4.11]. In chiaro il numero della fascia media ha il colore del testo e l'ambra sta nel segno; in scuro anche il numero è ambra.
- **Un solo rosso** per errore, cancellazione e risultato sotto la soglia: la parola e l'icona dicono quale.
- **Oro** (`oro`): coppa, medaglia, primo posto. **Viola**: solo la sigla del livello A1/A2/B1, mai una barra.
- Contrasto minimo: testo 4,5:1 [WCAG 1.4.3]; testo grande, icone e segni dei grafici 3:1 [WCAG 1.4.11].

Fonti del colore: [Material, tema scuro](https://m2.material.io/design/color/dark-theme), [Apple, Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode.md), [Radix](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette), [Refactoring UI](https://www.refactoringui.com/previews/building-your-color-palette), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Stati dei pulsanti
Una regola sola, in `app/src/brand/brand.css`: nessun `hover:bg-*` scritto nei componenti.
- **Mouse e premuto**: un velo sopra il colore che c'è; i testi-link senza forma si attenuano; il pulsante blu passa al suo blu più scuro (più chiaro nel tema scuro).
- **Fuoco da tastiera**: anello blu di 2 px staccato di 2 px; dentro una card che ritaglia sta all'interno, così si vede intero [WCAG 2.4.7].
- **Calendari**: il giorno scelto ha l'anello blu, oggi quello grigio.

## Componenti
Si crea un componente se l'elemento si ripete almeno 3 volte o ha un comportamento suo (apertura, fuoco, stato). Un paragrafo, un titolo o un blocco usato una volta si scrivono direttamente: un componente in più allungherebbe solo il codice.
I pezzi comuni stanno in `app/src/screens/extra/ui.tsx`; prima di scriverne uno nuovo si guarda lì.
- **`Pulsante`**: primario, secondario, tinta, testo, pericolo. L'icona si passa per nome (`icona="copia"`).
- **`TastoIcona`**: tondo con la sola icona (Indietro, Chiudi, Cancella). `PulsanteInfo` è la «i», `TastoProfilo` il profilo.
- **`Foglio`**: ogni finestra a comparsa; gestisce fuoco, Tab, Esc e chiusura. Per chiedere una conferma c'è `ConfirmDialog`.
- **`Segmenti`** cambia vista; **`SceltaRapida`** (`components/ui.tsx`) è la risposta a una domanda del percorso iniziale.
La prova `sistema-design.test.ts` blocca fogli e tasti tondi scritti a mano.

## Illustrazioni
- Un solo kit (`kit-blu`). Spiegano o segnano un momento: onboarding, stato vuoto, errore, fine sessione, risultato, traguardo, azione principale di una pagina. Mai per riempire, mai nelle righe, nelle impostazioni o durante una domanda.
- Tre misure: 72 (card), 96 (stato vuoto), 160 e oltre (onboarding, esito).
- Forme piene, tre toni di blu più ambra; rosso solo per il rischio, verde solo per il riuscito, gli stessi dell'app; nel tema scuro i fogli sono grigi. Niente grigi ardesia né viola. I fogli bianchi hanno un filo azzurro visibile su fondo chiaro.

Fonti: Material (griglia 8/4, margini 16, tocco 48), Apple (tocco 44), WCAG 2.2 (contrasto), Atlassian, SAP Fiori, Wikimedia Codex e NN/g (illustrazioni). Indirizzi in `docs/lavoro/revisione-design/PIANO.md`.
