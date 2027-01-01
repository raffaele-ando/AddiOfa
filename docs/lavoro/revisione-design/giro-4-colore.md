# Giro 4: colore, contrasto, tema chiaro e scuro, stati

Build 4187, ripresa il 01/01 sulla 4188 (catture g5). **In corso.**

Conteggio provvisorio: 0 alti, 0 medi, 4 bassi, tutti da riverificare (visti una volta, su immagine o nel codice).

## Medi (ripresa, build 4188; ognuno verificato a schermo e nel codice)
- [media] profilo-modifica, 400 e 1280, due temi: dopo «Salva» senza consenso, l'avviso rosso «Per salvare serve accettare termini e privacy.» resta anche a casella spuntata, e resta pure quando il vero errore è l'email → azzerare `errore` quando cambia il consenso e all'inizio di `salva` (screens/extra/profilo/ProfiloModifica.tsx:51)
- [media] profilo-modifica-400, due temi: con l'email errata «Salva» non mostra niente: il messaggio compare 95 px sopra il bordo dello schermo → portare il fuoco sul campo, come fa già la registrazione (ProfiloModifica.tsx:52; modello in components/Onboarding.tsx, `continuaEmail`)
- [media] simulazione-risultato-400, due temi (nata dalla correzione «Vuote» → «Senza risposta»): la parola va a capo in due righe dentro la pillola da 44 px, staccata da icona e numero; le altre tre stanno su una riga → `whitespace-nowrap` e meno margine, `px-2 gap-1` sotto i 640 px (components/esito/CorrezioniComplete.tsx:88)
- [media] tutta l'app-1280-chiaro: al passaggio del mouse le card e le righe bianche non cambiano (#FFFFFF → #FFFFFF: `brightness(1.04)` sul bianco non ha effetto), mentre risposte, filtri delle frasi e scelte passano a `linea` o `superficie-2`; inoltre le tinte azzurre virano al ciano (#E3EDFF → #ECF6FF) → al passaggio scurire in chiaro, per esempio `brightness(.97)`, schiarire solo in scuro (brand/brand.css:16)

## Bassi, da riverificare
- [bassa] simulazione-risultato-400, due temi: la stessa cosa è «Senza risposta» nella tessera e «Vuote» nel filtro → una parola sola (components/esito/CorrezioniComplete.tsx, FILTRI)
- [bassa] fascia media, solo da codice: tre icone per lo stesso esito, `progressi` in Home, `stato-attenzione` nel test di livello, righello nelle simulazioni; le parole invece coincidono («vicino alla soglia») → una sola icona (components/home/Stima.tsx FASCIA, components/Onboarding.tsx MESSAGGI)
- [bassa] ricco-percorso-400-chiaro: la card con l'azione principale («Continua») è bianca, mentre in Esercizi, Sfide e Simulazioni è azzurra → stesso fondo (screens/extra/studio/Percorso.tsx)
- [bassa] ricco-percorso-400, due temi: nella legenda il segno «Imparata» sembra più grande o tagliato rispetto agli altri due → guardarlo ingrandito, poi pareggiarlo (screens/extra/studio/Percorso.tsx)

## A posto (visto a 400, due temi)
- `g4-400/difetti.json` e' vuoto: nessun difetto automatico, contrasto del testo compreso.
- Calendario: il giorno di studio ha il punto e la legenda. Simulazioni: ogni fascia ha parola e icona sue. Filtro scelto delle correzioni sempre blu. «Senza risposta» grigio.
- Test di livello, solo numeri e parole: 5 giuste su 10 danno 2% e «Si parte da qui», 9 danno 62% e «Sei vicino alla soglia», 10 danno 87% e «Hai buone basi». Le immagini non sono ancora state guardate.

## Stato
**Visto:** documenti e giri precedenti; a 400 nei due temi le catture di home, progressi (panoramica, argomenti, calendario), simulazioni, dettaglio, risultato (parte alta), profilo, modifica, obiettivi, badge, classifica, amici, sfide, ATLAS, percorso, lezione, esercizi, impostazioni, NOI, Project ID, Agorà, community, frasi, riepilogo, domande frequenti, segnala, condividi, link di sfida non valido, pagina inesistente.

**Da vedere:** tutto il 1280, il 360 e il 768; a 400 landing, onboarding, allenamento, risposta data, sfida in gioco, simulazione in corso, conferma di uscita, fogli, teoria, avvio, pagine legali. Dal vivo: immagini del test di livello nelle tre fasce, griglia con saltate, timer ambra e rosso, correzioni con giuste, sbagliate e vuote, calendario con giorni scelti, fogli e finestre, avvisi brevi, schermata senza rete, casella del consenso e campi con errore, interruttore spento, fuoco, premuto, passaggio del mouse a 1280. NOI con la classifica collegata e Project ID con accesso richiedono ATLAS.

**Prossimo passo:** gli script sono in `/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/c4/` (cartella temporanea, può sparire).
1. `python3 test.py`: test di livello nelle tre fasce, a 400 e 1280; provato, interrotto a metà.
2. `python3 stati.py [nomi]`: griglia, tempo, cal, offline, toast, sett, modifica, fogli, medio, allen; scritto ma mai lanciato.
3. Manca lo script per il passaggio del mouse a 1280.
4. Guardare le immagini, poi le catture `g4-1280`, `g4-360`, `g4-768`, e riverificare i 4 bassi.
