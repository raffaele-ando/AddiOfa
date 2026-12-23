# Giro 1 · Illustrazioni e icone

Metodo: 31 nomi usati davvero resi in Chromium a 165 e 72 px, chiaro e scuro, più gli schermi del sito fermo su :4181.

## Gruppo 1 · I disegni, uno per uno
A posto: nessun SVG rotto, tagliato dal riquadro o senza variante scura. Tratti (raggi ambra, spunte, angoli tondi) e tre toni di blu coerenti in cappello, community, duello, sfida-giorno, piano-superamento, simulazione-esame, obiettivo, superamento, successo, suggerimenti.

- [media] `quiz-test` (onboarding, passo del test): la risposta scelta è una spunta su tessera rosso-rosa (#EC4764): rosso = sbagliato in tutta l'app, e il corallo/rosso è riservato al rischio → tessera azzurra piena (#3B7EFC) come `quiz-test-lista`.
- [media] `quiz-test-lista` (Esercizi): lettere A, B, C grigio ardesia (#D1D8E5) con lettera bianca, contrasto circa 1,4:1; in scuro non si leggono. Grigi vietati da SISTEMA.md. Inoltre l'ordine è A, spunta, B, C: la spunta sta in mezzo a due lettere consecutive → tessere azzurro chiaro #BFD4FA con lettera blu #2563EB, e ordine A, spunta, C, D (come `quiz-test`: A, spunta, C).
- [media] `documento-errore` usa rosso-rosa #EC4764, `mancato-superamento` corallo #DD6D48 per lo stesso segno (documento con croce): due rossi nello stesso kit → un solo colore per la croce, quello dell'errore dell'app, oppure corallo, ma lo stesso.
- [media] clessidra doppia: `attesa-caricamento` corallo (colore del rischio) e `attesa` blu, con disegno e proporzioni diverse → una sola clessidra blu, vista che dice «aspetta», non «pericolo».
- [bassa] `celebrazione-fiocco`: fiocco da regalo piccolo al centro; per una sessione finita il significato è vago accanto a `celebrazione` (tromba di coriandoli) → usare `celebrazione` in entrambi i posti.
- [bassa] riempimento diverso del riquadro: a 96 px di larghezza l'inchiostro va da 41x67 (`attesa-caricamento`) e 65x64 (`mondo-globo`) a 87x87 (`documento-in-corso`), 90x39 (`messaggi`) → viewBox quadrato con inchiostro all'85 %.

## Gruppo 2 · Sfide, offline, risultato (visti a 400 px sul sito)
A posto: «Hai vinto» (coriandoli su verde), Sfida del giorno, Amici vuoto, clessidra blu nella carta del duello, avviso d'uscita dalla simulazione, risultato superato, Obiettivi.

- [media] icona `duello` (Sfide, Sfida un amico, Accetta la sfida): è `git-compare-arrows`, il simbolo dei rami di codice; accanto l'illustrazione mostra due persone e un fulmine, la scheda due spade → `swords` per «Sfida un amico» o un'icona con due persone (`users-round`/`user-plus`).
- [media] «Ha vinto Marco»: pollice verso di 44 px in corallo è un giudizio, contro la regola scritta nel codice stesso («una sfida persa non è un fallimento»); inoltre è un'icona a tratto dove «vinto» ha un disegno pieno di 104 px → illustrazione `duello` a 96 px per perso e pari, etichetta testuale nelle righe.
- [media] Offline: lo stesso globo per «Sei offline» e «Sei di nuovo online»: il disegno non dice lo stato → variante del globo con segno di collegamento interrotto (offline) e con spunta verde (online).

- [alta] «Questa è una tua sfida» (apri il link di un duello creato da te), 400 px, chiaro e scuro: la clessidra `attesa` è alta 140 px in una casella di 96 e copre il titolo (disegno fino a y=244, titolo da y=216) → in `Vuoto` (`screens/extra/ui.tsx` r. 125) limitare anche l'altezza a 96 px (contain), così vale per ogni disegno verticale.

## Gruppo 3 · Registrazione, 7 passi (400 px, chiaro e scuro)
A posto: email (tessera), sede (globo con aereo), corso (nessun disegno, elenco lungo: giusto).

- [media] passi 4, 6 e 7 (laurea, «Come ci hai conosciuto?», Termini): icone a tratto da 112 px con linea spessa circa 9 px, fra passi con disegni pieni a tre toni: due stili nello stesso flusso → tre illustrazioni piatte (libri/diplomi, megafono, foglio con scudo e spunta) oppure nessun disegno in quei passi.
- [media] passo 7: l'eroe è un interruttore acceso mentre la pagina ha una casella da spuntare ancora vuota: suggerisce un consenso già dato → foglio con scudo.
- [media] passo 2 «Che scuola frequenti?»: tocco con cronometro corallo, che nella landing vuol dire «Scadenze del 2° anno»: qui non c'è nessuna scadenza → lo stesso tocco senza orologio, o un edificio.

## Gruppo 4 · Pagine, misure, icone
A posto: icone tutte dello stesso kit (196 su 196 a griglia 24, tratto 2), quasi sempre a 16/20/24 px; tessere da 40 px uniformi; landing (quattro carte), Community, Percorso, Simulazioni, ATLAS; Home senza disegni è giusta, l'arco è già l'immagine. Nessuna illustrazione in righe, impostazioni o domande.

- [media] Agorà, tema chiaro: il fumetto bianco di `messaggi-supporto` (#F8FAFE, bordo #E0EAFD) sparisce sul fondo, restano tre puntini sospesi → riempimento #DBE7FD o bordo #AFCCF9. Regola «filo azzurro visibile» di SISTEMA.md.
- [media] misure: la regola ne dice tre (72, 96, 160 e oltre), il codice ne usa undici: 68, 72, 80, 84, 88, 96, 104, 110, 112, 120, 160 → carte 72, stati, attese ed esiti 96, eroi 160.
- [media] esito delle risposte: «Giuste» spunta nuda, «Sbagliate» croce già cerchiata dentro un altro cerchio (`circle-x`), «Senza risposta» trattino nudo → `x` semplice, stesso peso delle altre due (tessere del risultato e correzioni).
- [media] lo stesso stato «Sotto (la) soglia» ha due icone: righello in Simulazioni, triangolo di pericolo nella legenda di Progressi → una sola; il triangolo solo per avvisi.
- [bassa] «Correzioni non salvate»: foglio con orologio, che altrove vuol dire «in corso», quindi sembra che arriveranno → foglio vuoto o nessun disegno.
- [bassa] `sfida-giorno`: icona alba, illustrazione calendario con stella → icona calendario con stella.
- [bassa] `stima-modello` è un paio di dadi: accanto a una stima «onesta» suggerisce il caso → `calculator` o `sigma`.
- [bassa] badge: banco di memoria RAM per «Memoria a lungo termine», nastro delle campagne sanitarie per «3 simulazioni superate»; calendari per 7, 14 e 31 giorni quasi uguali → cervello con spunta, medaglia, numero dentro il calendario.
- [bassa] landing, carte «Cos'è l'OFA»: i margini vuoti nei disegni spostano l'inchiostro di 1-14 px rispetto al testo sotto (calendario il più rientrato) → ritagliare i viewBox a filo.

Non visti sul sito in funzione: fine allenamento, caricamenti, consegna fallita, passo «Test di livello» di chi lo rifà (giudicati dal disegno e dal codice).

Conteggio: 1 alta, 14 medie, 7 basse.
