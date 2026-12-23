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
- **Fondi**: chiaro #F7F9FD; scuro grigio neutro (#121212, card #1C1C1E, interno #2A2A2D). Nel tema scuro nessun fondo, tinta o bordo è blu.
- **Blu**: azioni, scelta, avanzamento e tutti i dati, comprese le barre di accuratezza di argomenti, aree e livelli (il numero sta accanto).
- **Rosso, giallo, verde**: solo un esito: probabilità (`livelloDi`, 40 e 70), punteggio di una simulazione, risposta giusta o sbagliata, tempo che scade. Sempre con parola o forma. Mai come fondo di una card.
- **Un solo rosso** per errore, cancellazione e risultato sotto la soglia: la parola e l'icona dicono quale.
- **Il giallo non fa mai da testo**: nella fascia media il numero ha il colore del testo; il giallo sta in barra, punto o icona.
- **Oro** (`oro`): coppa, medaglia, primo posto. **Viola**: solo il livello A1/A2/B1.
- Contrasto: testo 4,5:1; testo grande, icone e segni dei grafici 3:1. Sopra una tinta la tessera è bianca (`superficie`).

## Illustrazioni
- Un solo kit (`kit-blu`). Spiegano o segnano un momento: onboarding, stato vuoto, errore, fine sessione, risultato, traguardo, azione principale di una pagina. Mai per riempire, mai nelle righe, nelle impostazioni o durante una domanda.
- Tre misure: 72 (card), 96 (stato vuoto), 160 e oltre (onboarding, esito).
- Forme piene, tre toni di blu più giallo; rosso solo per il rischio, verde solo per il riuscito, gli stessi dell'app; nel tema scuro i fogli sono grigi. Niente grigi ardesia né viola. I fogli bianchi hanno un filo azzurro visibile su fondo chiaro.

Fonti: Material (griglia 8/4, margini 16, tocco 48), Apple (tocco 44), WCAG 2.2 (contrasto), Atlassian, SAP Fiori, Wikimedia Codex e NN/g (illustrazioni). Indirizzi in `docs/lavoro/revisione-design/PIANO.md`.
