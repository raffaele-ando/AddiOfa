# Revisione di design di AddiOFA: cosa è fatto e cosa resta

## Context
L'utente ha chiesto lo screenshot e la revisione di ogni elemento, con illustrazioni, colori, contrasti, spazi e cornici uniformi, «come le big tech / le linee guida», e pubblicazione sul sito a lavoro verificato. Il lavoro è partito ed è a buon punto; questo piano sostituisce il precedente e copre solo la chiusura.

## Già fatto (branch `claude/folder-review-h3xnww`, il sito è ancora alla versione prima)
- **Strumento** `tools/revisione-ux/elementi.py`: 61 schermate e stati (anche con un profilo pieno di dati), chiaro e scuro, ogni componente ritagliato, misure dal DOM.
- **Sistema** scritto in `docs/design/SISTEMA.md`, token in `app/src/index.css`, guardia in `app/tests/unit/sistema-design.test.ts`.

| Misura | Prima | Ora |
|---|---|---|
| Combinazioni corpo/interlinea/peso | 102 | 29 a 400 px |
| Stili dei titoli | 32 | 17 a 400 px |
| Tipi di cornice | 45 | 20 a 400 px |
| Margine pagina su telefono | 20 e 24 | 16 |

  Il «prima» contava telefono e computer insieme, quindi il calo reale è un po' minore; la misura alla pari è nel passo 4.
- **Componenti unici**: pulsante, card, stato vuoto, campi (16 px, così iPhone non ingrandisce).
- **Colori per ruolo**: corallo, ambra e verde solo per i risultati; il 77 % non è più verde in Home e ambra nei Progressi.
- **Difetti veri chiusi**: «Soglia 25» sopra l'arco, «Obiettivo 70 %» coperto, numeri illeggibili nelle barre, calendario attaccato alle linguette, frecce fuori centro, titoli tagliati.
- **Illustrazioni**: un solo kit, tre nuove (sfida del giorno, duello, community), via la nuvola triste, aggiunte in Sfide, Community, Obiettivi e landing.
- Ultime prove: 320 test passati, 0 falliti; build ok; 0 difetti automatici a 1280 px. A 400 px l'ultimo giro ne segnava 7, corretti dopo ma **non ancora riprovati**.

**Da salvare subito:** l'ultima serie di modifiche (fogli, finestre di conferma, grafici, inizio sfida) è sul disco ma non ancora in un commit.

## Cosa resta
1. **Commit e push** delle modifiche in sospeso.
2. **Ritocchi visti su computer**: pulsante «Come funziona» trasparente sopra la foto della landing (fondo pieno, `screens/landing/comune.tsx`); fogli incollati in basso anche su schermi grandi (al centro da 640 px, `FoglioInfo` in `screens/extra/ui.tsx` e `components/FoglioStima.tsx`); poco spazio sopra «Regola» nella teoria (`screens/Theory.tsx`).
3. **Guardare ciò che non ho ancora guardato** dopo le modifiche: tema scuro su computer, il resto del tema scuro su telefono, 360 e 768 px, landing intera, stati premuto e fuoco. Correggere quello che esce.
4. **Misura prima/dopo alla pari** con `elementi.py --solo-misure` sulle stesse larghezze.
5. **Revisione indipendente**: tre revisori senza contesto (griglia e tipografia; colore, contrasto e tema scuro; illustrazioni e icone), note salvate dopo ogni schermata in `docs/lavoro/revisione-design/`. Correggo e ripeto con revisori nuovi finché restano zero difetti di gravità alta o media.
6. **Documenti**: `docs/design/ILLUSTRAZIONI.md` (tre nuove, kit luminoso fuori uso) e il registro dei difetti con esito.
7. **Pubblicazione**: unione a `main` (già autorizzata), attesa di Cloudflare, prova sul sito.
8. **Consegna**: artifact con prima e dopo delle schermate, tavola dei componenti e delle illustrazioni.

Commit e push dopo ogni passo. Il logo e la foto della landing non si toccano; valgono le regole di `CLAUDE.md`.

## Verifica
- `npm run check` pulito; `elementi.py` senza difetti a 360, 400, 768 e 1280 px, chiaro e scuro; zero errori in console.
- Prova dei percorsi principali senza schermate di caricamento, in locale e poi su addiofa.theproject.world.
- Resta fuori, e lo dirò: telefoni veri, lettori di schermo veri, app installata.
