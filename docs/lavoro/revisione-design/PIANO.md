# Revisione di design completa di AddiOFA: ogni elemento, un solo sistema

## Context
L'utente vuole lo screenshot e la revisione di ogni elemento (rotto, con bug, contro le regole del design), più illustrazioni allineate, colori, contrasti, spazi, griglie e cornici uniformi al pixel. Le revisioni precedenti guardavano le schermate una per volta: i difetti locali sono chiusi, ma manca un sistema comune. Le illustrazioni vanno messe «come le big tech / le linee guida». A lavoro verificato si pubblica su `main` (già autorizzato).

**Cosa ho visto finora:** 15 schermate su 40 (screenshot del 30/11, quasi tutte a 400 px e in un solo tema) e il conteggio dei valori nel codice su tutti i 113 file `.tsx`. Il resto si guarda nella fase 1.

## Cosa non va (già accertato)
| Area | Oggi | Regola |
|---|---|---|
| Interlinee | 28 valori diversi per 6 corpi di testo | una per corpo, multipla di 4 |
| Icone | 17 misure (11-44 px); tessere da 36, 40, 44, 48, 56 | 16 / 20 / 24; tessere 40 e 56 |
| Spazi | valori fuori griglia (6, 10, 14, 18 px; `py-[3px]`, `mt-[9px]`) | griglia 4/8 |
| Margine pagina | 24 px nell'app, 20 in landing, quiz e onboarding | uno solo |
| Card | Home e lezioni senza ombra, Sfide, Progressi, Badge e Community con ombra | un solo stile |
| Pulsante principale | alto 52, 56 o 108 px, testo di tre misure, raggi diversi, pillola in landing | un componente, due altezze |
| Componenti doppi | `Carta` ×3, `Pagina` ×5, `Bottone` ×4 e più, `StatoVuoto`/`Vuoto`/`Fermo`, `Segmenti` ×2, `Etichetta` ×2, `TitoloSezione` ×2 | uno ciascuno |
| Titoli di sezione | 19 px in Home e Profilo, 15 px in Esercizi | uno |
| Link «Tutte» | grigio in Home, blu in Profilo | blu |
| Significato dei colori | verde «esito alto» sulla Sfida del giorno; corallo, ambra e verde solo decorativi in Esercizi; livelli A1/A2/B1 blu/viola/ambra | colori di fascia solo per gli esiti |
| Contrasto | token di testo ok (≥ 4,5:1). Sotto: `medio-numero` 3,9-4,2 e `alto-numero` 4,1-4,4 in chiaro, usati anche in testo da 15 px. Da misurare: badge bloccati, «21» sulla barra ambra | 4,5:1 testo, 3:1 grafica e testo grande |
| Illustrazioni | kit luminoso mescolato al blu in 4 punti (Theory, sfida vinta, dettaglio simulazione, `Eroe`); scale e densità diverse; assenti nelle schermate principali | un kit, regole d'uso scritte |

## Regola per le illustrazioni (dalle linee guida)
- [Atlassian](https://atlassian.design/foundations/illustrations): illustrazioni piccole per stati vuoti, errori e grandi traguardi; nel prodotto mai solo decorative. [SAP Fiori](https://www.sap.com/design-system/fiori-design-web/v1-136/foundations/visual/ux-illustrations): mai per riempire spazio. [Wikimedia Codex](https://doc.wikimedia.org/codex/latest/style-guide/illustrations.html): stati vuoti, onboarding, finestre; al massimo 3 colori d'accento. [NN/g](https://www.nngroup.com/videos/mobile-images/): su telefono le immagini decorative allungano la pagina. [Duolingo](https://design.duolingo.com/illustration): poche forme arrotondate.
- Quindi, **sì**: onboarding, tutti gli stati vuoti, errori, fine sessione, risultati, traguardi, e la card principale quando l'immagine spiega l'azione (Sfida del giorno, Allenamento, Percorso, Community, blocchi della landing).
- **No**: Home con dati (il misuratore è già la figura), righe di elenco, impostazioni, schermate di domanda, avvisi bloccanti.
- Un solo kit (`kit-blu`, quello attuale). Misure 64 (card), 96 (stato vuoto), 160 (testata ed esito). Stessa altezza ottica, stesso spessore, stessa palette, variante scura. Quelle che mancano si disegnano con i generatori in `grafica/strumenti/brand/illustrazioni/` (`oggetti.py`, `geometria.py`, skill `ricreare-grafica`), poi `npm run grafica:sync`. Confine da guardare: la foto 3D della landing resta (scelta dell'utente).

## Lavoro
1. **Screenshot di ogni elemento.** Nuovo `tools/revisione-ux/elementi.py` accanto a `scatta.py` (che riuso per navigazione e dati di prova): ritaglia ogni componente a 2x nelle 40 schermate, a 360/400/768/1280 px, chiaro e scuro, negli stati normale, premuto, fuoco, disattivo, errore, vuoto e testo lungo. Misura anche dal DOM: margini, passi fuori griglia, altezze, raggi, interlinee, aree di tocco < 44 px, contrasto reale, testi tagliati.
2. **Revisione.** Guardo io tutte le tavole. In più tre revisori senza contesto, uno per lente: (a) griglia, spazi, tipografia e cornici; (b) colore, contrasto e tema scuro; (c) illustrazioni e icone. Note salvate dopo ogni schermata in `docs/lavoro/revisione-design/`. Ogni difetto ha ritaglio, regola violata e correzione.
3. **Sistema** in `app/src/index.css`: interlinea legata a `text-s1…s6`, margine pagina, raggi (12 controlli, 16 card), stile card, misure icona. Tutto scritto in `docs/design/SISTEMA.md`.
4. **Componenti unici**: tutto converge in `app/src/components/ui.tsx` e `app/src/screens/extra/ui.tsx`; i doppi in `sfide/comuni.tsx`, `studio/comune.tsx`, `servizi/componenti.tsx`, `profilo/componenti.tsx`, `progetto/comuni.tsx`, `home/comune.tsx` diventano riesportazioni e poi spariscono.
5. **Schermate** per area: Home → Esercizi/lezioni → quiz/simulazione → Sfide → Profilo/Progressi/Badge → Community/servizi → onboarding → landing. Un commit per area.
6. **Illustrazioni**: uniformare quelle esistenti, disegnare le mancanti, posarle secondo la regola.
7. **Guardia**: prova unitaria che fallisce se tornano interlinee, spazi, misure d'icona o kit fuori sistema.
8. **Chiusura**: nuovi screenshot, revisori nuovi senza contesto, si ripete finché restano zero difetti di gravità alta o media. Commit e push a ogni fase, così un limite di utilizzo non fa perdere niente.

Restano le regole di CLAUDE.md (niente animazioni decorative, parole vietate, consenso unico) e il logo non si tocca.

## Verifica
- `npm run check` pulito; `elementi.py` senza valori fuori sistema né contrasti sotto soglia; zero errori in console a 400 e 1280 px, chiaro e scuro; zero schermate di caricamento (prova già usata sul sito).
- Unione a `main`, attesa della pubblicazione, stessa prova su addiofa.theproject.world.
- Consegna: artifact con il prima e dopo di ogni schermata, tavola dei componenti e delle illustrazioni, elenco dei difetti con esito. Detto chiaramente cosa non è provato (telefoni veri, lettori di schermo veri).
