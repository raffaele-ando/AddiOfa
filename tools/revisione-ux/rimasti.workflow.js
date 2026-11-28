export const meta = {
  name: 'revisione-ux-rimasti',
  description: 'Corregge tutti gli errori UX/UI rimasti aperti nei giri 1 e 2, poi un verificatore senza contesto controlla; si ripete finché non resta nulla',
  phases: [{ title: 'Correzione' }, { title: 'Verifica' }],
}
const R = '/home/user/AddiOfa'
const D = `${R}/docs/lavoro/revisione-ux/rimasti`
const SHOT = '/tmp/claude-0/-home-user-AddiOfa/553cbc19-7099-5f91-95ed-46eecd1a1a4a/scratchpad/ux/rimasti'
const FONTI = `${R}/docs/lavoro/revisione-ux/giro-1/correzioni.md e ${R}/docs/lavoro/revisione-ux/giro-2/correzioni.md (con le note degli ispettori nelle stesse cartelle: telefono.md, schermi-grandi.md, interazioni-e-stati.md)`
const SCHEMA = { type: 'object', properties: {
  aperti: { type: 'array', items: { type: 'object', properties: { voce: { type: 'string' }, cosa_manca: { type: 'string' }, prova: { type: 'string' } }, required: ['voce', 'cosa_manca', 'prova'] } },
  chiusi: { type: 'number' }, riepilogo: { type: 'string' } }, required: ['aperti', 'chiusi', 'riepilogo'] }
const DECISIONI = `Decisioni già prese dall'autore (applicale, non lasciarle «da decidere»):
- chi arriva dalla landing, dove ha già letto la spiegazione, salta il passo «Se non superi…» del percorso iniziale;
- gli argomenti deboli emersi dal test di livello si riprendono nella Home (una riga o una scheda, non una schermata nuova);
- esito e dettaglio di una simulazione hanno la stessa struttura; la composizione della simulazione resta com'è salvo che si possa dare una quota per livello senza toccare il testo delle domande;
- una sola regola di sfondo per le schede (quella grigio-azzurra già usata da Sfide/Esercizi) anche per Lezione e Percorso;
- un solo indicatore a semicerchio, un solo quiz per sfida e simulazione (navigazione a pillola con foglio, come la simulazione), un solo modulo per i dati personali, una sola esportazione e una sola cancellazione;
- su tablet e computer: impaginazione coerente in tutte le schede (stessa larghezza di colonna, larghezza da 768 px usata), pulsanti in basso non fissi quando lo schermo è alto abbastanza;
- passo corso/anno del percorso iniziale ridisegnato: elenco che non scorre dentro la pagina, anno nello stesso passo;
- selettore di data dell'app al posto dei menu nativi in Obiettivi;
- le spiegazioni in contenuti/ che citano suggerimenti tolti (q253, q258, q259, q261 e simili) si correggono nella fonte e si rigenera con npm run contenuti, poi npm run contenuti:valida;
- sfida e simulazione interrotte da una ricarica riprendono dove erano;
- la pagina Iscrizioni resta com'è (strumento dell'autore) se l'unica richiesta era separarla.`
const REGOLE = `Rispetta ${R}/CLAUDE.md (italiano, niente animazioni decorative, parole vietate, consenso unico, token e palette esistenti, text-s1..s6, rounded-xl/2xl). Non usare git, non cancellare file con rm. Server di prova: cd ${R}/app && npm run build && npx vite preview --port PORTA --strictPort; Playwright Python con Chromium (/opt/pw-browsers/chromium, --no-sandbox). Schermate in ${SHOT}. Chiudi il server alla fine.`

let aperti = null
for (let n = 1; n <= 5; n++) {
  phase('Correzione')
  const lista = aperti
    ? `Voci ancora aperte secondo il verificatore del passo ${n - 1}:\n` + aperti.map((a, i) => `${i + 1}. ${a.voce}: ${a.cosa_manca}\n   Prova: ${a.prova}`).join('\n')
    : `Leggi ${FONTI}. Fai l'elenco di TUTTE le voci con esito «non corretto», «corretto in parte» (la parte mancante) o rimandate «al prossimo giro», e correggile tutte.`
  await agent(`Sei il correttore UX/UI dell'app ${R}/app (React 19 + Tailwind 4). Passo ${n}.
${lista}

${DECISIONI}

Fai anche il lavoro di struttura (ridisegnare un passo, unificare componenti o schermate doppi, cambiare un componente condiviso): «non è una correzione minima» non è un motivo valido. Una voce resta aperta solo se tecnicamente impossibile (es. serve un servizio esterno non configurato): scrivi perché.
Per ogni voce: riproduci, correggi, verifica in Chromium a 390 e 1280 px, tema chiaro e scuro.
SALVA CONTINUAMENTE: dopo ogni voce aggiungi a ${D}/correzioni-passo-${n}.md: voce, esito, file toccati, come hai verificato. All'inizio, se il file esiste già, leggilo e riprendi da dove era rimasto.
Alla fine devono passare: npm --prefix ${R}/app run lint, npm --prefix ${R}/app test, npm --prefix ${R}/app run build. ${REGOLE.replace('PORTA', '4310')}`, { label: `correttore:${n}`, phase: 'Correzione' })

  phase('Verifica')
  const v = await agent(`Sei un verificatore UX/UI senza contesto. Controlla se gli errori elencati nei registri sono davvero corretti nell'app ${R}/app.
Elenco da verificare: tutte le voci con esito diverso da «corretto» in ${FONTI}, più tutte le voci di ${D}/correzioni-passo-*.md. Per ognuna riproduci il passo descritto nell'app attuale e guarda il risultato: non fidarti del registro.
${DECISIONI}
Una voce è chiusa solo se l'hai vista corretta (o se è dichiarata tecnicamente impossibile con un motivo vero). Controlla anche che le correzioni non abbiano rotto altro: console senza errori, nessuno scorrimento orizzontale a 360, 390, 768, 1280 px, tema chiaro e scuro.
SALVA CONTINUAMENTE: dopo ogni voce aggiungi a ${D}/verifica-passo-${n}.md: voce, chiusa/aperta, prova (schermata o misura). Se il file esiste già, riprendi da lì.
Restituisci le voci aperte con cosa manca e come riprodurle. ${REGOLE.replace('PORTA', '4311')}`, { label: `verificatore:${n}`, phase: 'Verifica', schema: SCHEMA })
  if (!v) { log(`verificatore ${n} senza risultato`); break }
  log(`Passo ${n}: ${v.chiusi} chiuse, ${v.aperti.length} aperte`)
  aperti = v.aperti
  if (!aperti.length) return { passi: n, aperti: [], riepilogo: v.riepilogo }
}
return { aperti, riepilogo: 'fermato dopo il numero massimo di passi o senza verifica' }
