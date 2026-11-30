import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AttesaDiscreta } from './AttesaDiscreta';
import { AppState, OnboardingResult, Question } from '../types';
import { DISCLAIMER, OFA_CONSEQUENCES, OFA_RULES_NOTE, EXAM, REAL_TEST_PASS_MARK, REAL_TEST_QUESTIONS, RETAKE_COST_EUR } from '../config/offer';
import { pickDiagnosticQuestions, estimatePassProbability, intervalloStima, DIAGNOSTIC_LENGTH } from '../lib/diagnostic';
import { updateStats } from '../lib/spacedRepetition';
import { Screen, TopBar, PrimaryButton, SecondaryButton, Segmenti, TastoTesto, Titolo, Eroe, EroeIcona, RigaStoria } from './ui';
import Misuratore from './home/Misuratore';
import { Icona, type NomeIcona } from '../brand/icone/Icona';
import Marchio from '../brand/Marchio';
import FoglioStima from './FoglioStima';
import { livelloDi, type Livello } from './home/stima';
import { InfoFoglio } from '../screens/landing/comune';
import { consensoAccettato } from '../lib/progetto/profilo';
import { CampiConsensi, CampoEmail, campiPercorso, ElencoCorsi, formDa, nomeEffettivo, PilloleAnno, SceltePasso, ScelteProvenienza, TITOLO_RICHIESTA, type FormRegistrazione } from '../screens/extra/progetto/registrazione';
import { cammino, indiceDomanda, argomentiDaRipassare, passiPercorso, testoErrori, type Richiesta } from './funnel-logica';
import { scegli } from '../lib/progetto/percorso';
import { fonteCorsi } from '../lib/progetto/percorsoDati';
import { coda } from '../lib/progetto/coda';
import { corpoIscrizione, creaProfilo, impostaProfilo, leggiProgetto } from '../lib/progetto/profilo';
import { controllaDatiMinimi } from '../lib/progetto/validazione';
import { inviaLinkVerifica } from '../lib/firebase';
import type { LegalSection } from '../types';
import { questions as BANCO } from '../data/questions';
import { theoryTopics } from '../data/theory';
import Legal from '../screens/Legal';
import { CONSENSI_VUOTI } from '../lib/progetto/profilo';
import { nomeArgomento } from '../lib/studio/nomiArgomenti';
import { EVENTO_INDIETRO } from '../lib/utils';
import { OpzioneRisposta, TestoDomanda } from '../screens/extra/studio/comune';

interface OnboardingProps {
  appState: AppState;
  onUpdateAppState: (state: AppState) => void;
  /** Fine del percorso; `lezione` = id della lezione da aprire subito (un argomento toccato nel risultato). */
  onFinish: (result: OnboardingResult, lezione?: string) => void;
  /** Solo la registrazione («Completa il profilo»): email, corso, come ci hai conosciuto, consensi. Chi ha già usato l'app non rifà il test di livello. */
  soloRegistrazione?: boolean;
  /** Apre una pagina legale (per il link all'informativa nel passo dei consensi). Senza, il link non compare. */
  onOpenLegal?: (s: LegalSection) => void;
  /** Prima schermata del percorso: la freccia indietro torna da dove si è arrivati (la landing). */
  onEsci?: () => void;
  /** Si arriva dalla landing, che ha già spiegato «Se non superi…»: il percorso parte da «Arrivi al test…». */
  daLanding?: boolean;
}

// Il percorso in corso (passo, risposte, scelte) si tiene in sessionStorage: una ricarica a metà riprende dallo stesso punto,
// chiudere la scheda lo dimentica. Il consenso non si conserva: dopo una ricarica si spunta di nuovo.
const CHIAVE_IN_CORSO = 'addiofa_percorso_in_corso';
interface InCorso { daLanding?: boolean; pos: number; answers: Record<string, number>; quiz: string[]; hasOfa: OnboardingResult['hasOfa'] | null; hasCertification: boolean | null; reg: FormRegistrazione }
function leggiInCorso(): InCorso | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(CHIAVE_IN_CORSO) ?? 'null') as InCorso | null;
    return v && typeof v.pos === 'number' && Array.isArray(v.quiz) && v.reg ? v : null;
  } catch { return null; }
}
function scriviInCorso(v: InCorso | null) {
  try { if (v) sessionStorage.setItem(CHIAVE_IN_CORSO, JSON.stringify(v)); else sessionStorage.removeItem(CHIAVE_IN_CORSO); } catch { /* memoria non disponibile: si riparte da capo */ }
}
/** C'è un percorso iniziale lasciato a metà in questa scheda (App.tsx lo riapre dopo una ricarica). */
export function percorsoInCorso(): boolean { return leggiInCorso() !== null; }

// Ordine del percorso (decisione del 17/10, rivista il 18/10): perché farlo (pain → gain) → certificazione e OFA in una schermata (possono esonerare,
// quindi vengono prima di tutto) → le 10 domande del test, con le altre richieste SPARSE fra una domanda e l'altra, una per volta
// (email PoliMi dopo la 2ª, «come ci hai conosciuto» dopo la 3ª, poi il percorso di studi a cascata: scuola dopo la 4ª, sede dopo la 5ª, livello dopo la 6ª,
// corso e anno dopo la 7ª, i consensi dopo l'8ª) → risultato. Le ultime due domande sono solo domande e fra l'ultima e il risultato non c'è nulla.
// L'ordine è calcolato da `cammino` (funnel-logica.ts); un passo con una sola scelta si salta e le richieste dopo scorrono prima.
// «Calcolo» non c'è più: il risultato è già noto, un finto caricamento avrebbe solo aggiunto un tocco e una promessa non vera.

/** Perché farlo: guadagni (icona + frase intera). Le promesse sono quelle che AddiOFA può mantenere; il resto sta dietro la «i». */
const GUADAGNI: { icona: NomeIcona; testo: string }[] = [
  { icona: 'probabilita', testo: 'Una stima onesta della probabilità di superare il test' },
  { icona: 'modo-punti-deboli', testo: 'Quali argomenti ripassare, in ordine' },
  { icona: 'simulazioni', testo: `Simulazioni da ${EXAM.questions} domande in ${EXAM.minutes} minuti, come il test vero` },
];

// Messaggio per fascia di probabilità, visibile in pagina (non dietro la «i»): il titolo non contraddice mai il numero, la frase è vera e rassicura.
// La soglia (25 su 30) è alta: la fascia 'basso' comprende anche chi ha risposto bene a 8 domande su 10, e il testo lo dice.
const MESSAGGI: Record<Livello, { titolo: string; testo: string; icona: NomeIcona }> = {
  alto: { titolo: 'Hai buone basi', icona: 'stato-ok', testo: 'Con queste risposte la stima è favorevole. Con dieci domande è larga: una simulazione da 30 la conferma o la corregge.' },
  medio: { titolo: 'Sei vicino alla soglia', icona: 'stato-attenzione', testo: 'Oggi potrebbe andare in un modo o nell\'altro. Con dieci domande la stima è larga: ripassa gli errori e prova una simulazione.' },
  basso: { titolo: 'Si parte da qui', icona: 'stato-basso', testo: `Servono ${REAL_TEST_PASS_MARK} risposte esatte su ${REAL_TEST_QUESTIONS}: con dieci domande la stima parte bassa anche andando bene. Non è un giudizio su di te.` },
};
// La probabilità (arco) è un numero solo, intero, mai «0 %» né «100 %» (formatProbabilita) e sempre con la sua didascalia; per area o livello,
// su 3-5 domande, non si scrivono percentuali: il risultato mostra il punteggio probabile (fascia) contro la soglia e gli argomenti da ripassare con i loro errori.
const TESTO_FASCIA: Record<Livello, string> = { alto: 'text-alto-numero', medio: 'text-medio-numero', basso: 'text-basso-numero' };


/** Messaggio di una riga sotto un pulsante o nel piè di pagina. */
const Micro = ({ children }: { children: ReactNode }) => <p data-testo-ok className="text-center text-s1 leading-[18px] text-testo-tenue">{children}</p>;

export default function Onboarding({ appState, onUpdateAppState, onFinish, soloRegistrazione = false, onOpenLegal, onEsci, daLanding = false }: OnboardingProps) {
  const ripreso = useRef(soloRegistrazione ? null : leggiInCorso());
  const r0 = ripreso.current;
  // dopo una ricarica vale quello che valeva all'inizio (la sequenza dei passi deve restare la stessa)
  const senzaPain = useRef(r0 ? !!r0.daLanding : daLanding).current;
  // l'informativa e i termini si aprono sopra il percorso, così chiudendoli si torna allo stesso passo con tutto quello che si è scritto
  const [legale, setLegale] = useState<LegalSection | null>(null);
  // Chi ha già una registrazione completa non la rifà (apre il test dalla Home); gli altri la fanno nel funnel, con i dati già inseriti se c'erano.
  const giaRegistrato = useRef(!!leggiProgetto(appState).profilo?.completato && !soloRegistrazione);
  const precedente = appState.onboarding;
  // chi ha già detto se ha l'OFA e la certificazione non lo rifà
  const giaDetto = giaRegistrato.current && !!precedente;
  const [reg, setRegStato] = useState<FormRegistrazione>(() => (r0 ? { ...r0.reg, consensi: { ...CONSENSI_VUOTI } } : formDa(leggiProgetto(appState).profilo)));
  const regRef = useRef(reg);
  const setReg = (n: FormRegistrazione | ((r: FormRegistrazione) => FormRegistrazione)) => { const v = typeof n === 'function' ? n(regRef.current) : n; regRef.current = v; setRegStato(v); };
  const [provato, setProvato] = useState(false);
  const [tuttiArgomenti, setTuttiArgomenti] = useState(false);
  const [hasCertification, setHasCertification] = useState<boolean | null>(() => (r0 ? r0.hasCertification : giaDetto && precedente ? precedente.hasCertification : null));
  const [hasOfa, setHasOfa] = useState<OnboardingResult['hasOfa'] | null>(() => (r0 ? r0.hasOfa : giaDetto && precedente ? precedente.hasOfa : null));
  const [quiz, setQuiz] = useState<Question[]>(() => (r0 ? r0.quiz.map(id => BANCO.find(q => q.id === id)).filter((q): q is Question => !!q) : []));
  const [answers, setAnswers] = useState<Record<string, number>>(() => r0?.answers ?? {});
  const questionStart = useRef(Date.now());
  const tempi = useRef<Record<string, number>>({});
  const stateRef = useRef(appState);
  stateRef.current = appState;
  const [foglio, setFoglio] = useState(false);
  // L'iscrizione parte da sola appena possibile e si riprova se il server non risponde (lib/progetto/coda.ts): mai un blocco per l'utente.
  useEffect(() => { coda.avvia(); }, []);

  useEffect(() => {
    let vivo = true;
    if (quiz.length > 0) return; // ripreso dopo una ricarica: le stesse domande
    Promise.resolve(pickDiagnosticQuestions()).then(q => { if (vivo) setQuiz(q); });
    return () => { vivo = false; };
  }, []);

  // ---- La sequenza delle schermate e dove siamo
  const domande = quiz.length || DIAGNOSTIC_LENGTH;
  // i passi del percorso di studi con una sola scelta si saltano: la sequenza si ricalcola a ogni scelta (le schermate già viste restano)
  const richiestePercorso = passiPercorso(reg.percorso, fonteCorsi);
  const chiavePercorso = richiestePercorso.join();
  const passi = useMemo<string[]>(() => {
    const percorso = chiavePercorso ? chiavePercorso.split(',') as Richiesta[] : [];
    if (soloRegistrazione) return ['email', ...percorso, 'prov', 'consensi'];
    const richieste: Richiesta[] = giaRegistrato.current ? [] : ['email', 'prov', ...percorso, 'consensi'];
    return cammino({ domande, richieste, racconto: !giaRegistrato.current, senzaPain, avvio: giaRegistrato.current, certOfa: !giaDetto });
  }, [soloRegistrazione, domande, giaDetto, chiavePercorso, senzaPain]);
  const [pos, setPos] = useState(() => r0?.pos ?? 0);
  const k = passi[Math.min(pos, passi.length - 1)];
  const avanti = () => setPos(p => Math.min(p + 1, passi.length - 1));
  const indietro = () => setPos(p => Math.max(0, p - 1));
  const barra = { step: pos + 1, totalSteps: passi.length };
  const daIndietro = pos > 0 ? indietro : undefined;
  // l'indietro del browser fa come la freccia dell'app: passo precedente (o chiude la pagina legale aperta; dal primo passo, esce se si può)
  const indietroBrowser = useRef<() => void>(() => {});
  indietroBrowser.current = () => {
    if (legale) { setLegale(null); return; }
    if (k === 'result') return;
    if (pos > 0 && !(soloRegistrazione && pos === 0)) indietro();
    else onEsci?.();
  };
  useEffect(() => {
    const f = () => indietroBrowser.current();
    window.addEventListener(EVENTO_INDIETRO, f);
    return () => window.removeEventListener(EVENTO_INDIETRO, f);
  }, []);
  // Esc sulla prima schermata fa come la freccia: esce (alla Home per chi rifà il test, alla landing per chi arriva da lì); con un foglio aperto lo chiude il foglio
  const escRef = useRef<() => void>(() => {});
  escRef.current = () => { if (pos === 0 && !legale && onEsci && !document.querySelector('[role=dialog][aria-modal=true]')) onEsci(); };
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) escRef.current(); };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);

  // il tocco su una scelta evidenzia la voce per un attimo e poi porta avanti da solo (col tasto indietro si corregge)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const bloccato = useRef(false);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const poi = (fn: () => void) => {
    if (bloccato.current) return;
    bloccato.current = true;
    timer.current = setTimeout(() => { bloccato.current = false; fn(); }, 140);
  };
  // ogni schermata nuova riparte da capo (le domande misurano il tempo da qui)
  // per 300 ms dopo il cambio di schermata i tocchi si ignorano: un doppio tocco su «Continua» non risponde alla domanda che compare sotto il dito
  const titoloDomanda = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    questionStart.current = Date.now();
    bloccato.current = true;
    const t = setTimeout(() => { bloccato.current = false; }, 300);
    // il fuoco va sul titolo della nuova domanda (con la tastiera, un secondo Invio non risponde da solo)
    titoloDomanda.current?.focus({ preventScroll: true });
    return () => clearTimeout(t);
  }, [pos]);

  const answered = quiz.length > 0 && Object.keys(answers).length === quiz.length;
  const correct = quiz.filter(q => answers[q.id] === q.correctIndex).length;
  // Probabilità esatta (0-1): non si arrotonda né si salva arrotondata; per scriverla si usa formatProbabilita
  const passProb = useMemo(
    () => estimatePassProbability(correct, quiz.length || DIAGNOSTIC_LENGTH),
    [correct, quiz.length]
  );
  const intervallo = useMemo(() => intervalloStima(correct, quiz.length || DIAGNOSTIC_LENGTH), [correct, quiz.length]);

  // il percorso in corso si salva a ogni passo (sessionStorage); arrivati al risultato si dimentica
  useEffect(() => {
    if (soloRegistrazione) return;
    if (k === 'result' || pos === 0) { scriviInCorso(null); return; }
    scriviInCorso({ daLanding: senzaPain, pos, answers, quiz: quiz.map(q => q.id), hasOfa, hasCertification, reg: { ...reg, consensi: { ...CONSENSI_VUOTI } } });
  }, [soloRegistrazione, k, pos, answers, quiz, hasOfa, hasCertification, reg, senzaPain]);

  const result = (): OnboardingResult => ({
    completedAt: Date.now(),
    hasCertification: !!hasCertification,
    hasOfa: hasOfa ?? 'unknown',
    diagnosticCorrect: answered ? correct : undefined,
    diagnosticTotal: answered ? quiz.length : undefined,
    passProbability: answered ? passProb : undefined,
    argomentiDeboli: answered ? argomentiDaRipassare(quiz, answers).map(x => x.nome) : undefined,
  });

  const errori = controllaDatiMinimi({ nome: reg.nome, email: reg.email });
  const emailOk = !errori.email && !errori.nome;

  // Salva il profilo nel dispositivo (subito, a ogni passo). `completato` = la registrazione è arrivata ai consensi: solo allora si mette in coda l'invio ad ATLAS,
  // cioè dopo che l'utente ha visto l'informativa breve. I passi intermedi restano su questo dispositivo.
  const salva = (completato: boolean) => {
    const prec = leggiProgetto(stateRef.current).profilo;
    const r = regRef.current;
    const profilo = creaProfilo({ email: r.email, nome: nomeEffettivo(r) ?? '', ...campiPercorso(r.percorso), provenienza: r.provenienza, consensi: r.consensi, completato }, Date.now(), prec);
    if (!profilo) return null;
    onUpdateAppState(impostaProfilo(stateRef.current, profilo));
    if (completato) void coda.accoda(corpoIscrizione(profilo));
    return profilo;
  };

  /** Una risposta del test (indice della voce, -1 = «Non lo so», che conta come errata). L'ultima porta al risultato; le statistiche si scrivono una volta sola, alla fine. */
  const rispondi = (q: Question, i: number, ultima: boolean) => {
    if (bloccato.current) return;
    const nuove = { ...answers, [q.id]: i };
    setAnswers(nuove);
    tempi.current[q.id] = Date.now() - questionStart.current;
    poi(() => {
      if (ultima) {
        // le risposte del test alimentano già il ripasso dilazionato: una sola scrittura, in ordine di domanda
        let st = stateRef.current;
        const ora = Date.now();
        for (const d of quiz) if (nuove[d.id] !== undefined) st = updateStats(st, d.id, nuove[d.id] === d.correctIndex, tempi.current[d.id] ?? ora - questionStart.current);
        onUpdateAppState(st);
      }
      avanti();
    });
  };

  const indiceQ = indiceDomanda(k);
  // le richieste «Su di te» hanno il loro contatore (fra una domanda e l'altra si sa quante ne mancano): «Su di te · 2 di 7»
  const richiesteFatte = passi.filter(p => indiceDomanda(p) === null && ['email', 'prov', 'scuola', 'sede', 'livello', 'corso', 'consensi'].includes(p));
  const suDiTe = richiesteFatte.includes(k) ? `Su di te · ${richiesteFatte.indexOf(k) + 1} di ${richiesteFatte.length}` : 'Su di te';

  // ---- La schermata di una domanda di profilo: titolo + campi + piè di pagina
  const barraTesta = (destra?: ReactNode) => <TopBar {...barra} onBack={daIndietro} destra={destra} />;

  // Il risultato si salva appena compare (non solo con «Vai alla tua Home»): una ricarica qui non perde la stima
  const risultatoSalvato = useRef(false);
  useEffect(() => {
    if (k !== 'result' || !answered || soloRegistrazione || risultatoSalvato.current) return;
    risultatoSalvato.current = true;
    onUpdateAppState({ ...stateRef.current, onboarding: result() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k, answered]);

  // Termini o informativa aperti dal passo dei consensi: sopra il percorso, che resta com'era
  if (legale) {
    return <Legal section={legale} onBack={() => setLegale(null)} onSection={setLegale} />;
  }

  // Risultato: nessuna freccia indietro (non si rifà il test dal risultato), la barra è piena
  if (k === 'result') {
    const argomenti = argomentiDaRipassare(quiz, answers);
    const livello = livelloDi(passProb);
    const msg = MESSAGGI[livello];
    const { min, max } = intervallo.punteggio;
    const totale = REAL_TEST_QUESTIONS;
    const da = (min / totale) * 100, a = (max / totale) * 100;
    const soglia = (REAL_TEST_PASS_MARK / totale) * 100;
    return (
      <Screen
        testata={<TopBar {...barra} />}
        piede={<>
          <PrimaryButton onClick={() => onFinish(result())}>Vai alla tua Home</PrimaryButton>
          <SecondaryButton onClick={() => setFoglio(true)}>Come viene calcolata la stima</SecondaryButton>
        </>}
      >
        <Titolo titolo="Il tuo punto di partenza" sotto={`Hai risposto bene a ${correct} ${correct === 1 ? 'domanda' : 'domande'} su ${quiz.length}.`} />

        {/* 1. L'arco: la probabilità di superare il test, con la sua didascalia */}
        {/* lo stesso indicatore della Home: stessa forma, stessi colori, stessa (i) che spiega la stima */}
        <div className="mx-auto w-full max-w-[300px] shrink-0">
          <Misuratore percento={passProb * 100} livello={livello} etichetta="Probabilità stimata" sotto="di superare il test" onInfo={() => setFoglio(true)} />
        </div>

        {/* 2. Il punteggio probabile contro la soglia, e che cosa vuol dire */}
        <section aria-label="Punteggio probabile" className="flex flex-col gap-3 rounded-2xl border border-tacca bg-superficie p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span data-testo-ok className="text-s2 leading-[20px] font-semibold text-testo">Punteggio probabile</span>
            <span className="text-s3 leading-[24px] font-bold tabular-nums text-testo">{min === max ? min : `${min}–${max}`} <span className="text-s2 font-medium text-testo-tenue">su {totale}</span></span>
          </div>
          <div className="relative pt-6" role="img" aria-label={`Punteggio probabile da ${min} a ${max} su ${totale}; la soglia è ${REAL_TEST_PASS_MARK}`}>
            <span data-testo-ok className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-s1 leading-[16px] font-semibold text-testo" style={{ left: `${soglia}%` }}>soglia {REAL_TEST_PASS_MARK}</span>
            <div className="relative h-3 rounded-full bg-testo-tenue/30">
              <div className="absolute inset-y-0 rounded-full bg-azione" style={{ left: `${da}%`, width: `max(${a - da}%, 8px)` }} />
              <div className="absolute -top-1.5 h-6 w-[3px] -translate-x-1/2 rounded-full bg-testo" style={{ left: `${soglia}%` }} />
            </div>
            <div aria-hidden="true" className="mt-1.5 flex justify-between text-s1 leading-[16px] tabular-nums text-testo-tenue"><span>0</span><span>10</span><span>20</span><span>30</span></div>
          </div>
          <div className="flex items-start gap-3 border-t border-linea pt-3">
            <Icona nome={msg.icona} size={24} className={`mt-0.5 ${TESTO_FASCIA[livello]}`} />
            <div className="min-w-0">
              <h3 data-testo-ok className="text-s3 leading-[24px] font-semibold text-testo">{msg.titolo}</h3>
              <p data-testo-ok className="mt-0.5 text-s2 leading-[22px] text-testo-tenue">{msg.testo}</p>
            </div>
          </div>
        </section>

        {/* 3. Da dove cominciare */}
        <section aria-label="Da dove cominciare" className="flex flex-col gap-2">
          <h3 data-testo-ok className="text-s3 leading-[24px] font-semibold text-testo">Da dove cominciare</h3>
          {argomenti.length > 0 && <p data-testo-ok className="-mt-1 text-s1 leading-[18px] text-testo-tenue">Tocca un argomento per aprire la sua lezione. Li ritrovi anche nella Home.</p>}
          {argomenti.length > 0 ? (
            <>
              <ul className="flex flex-col gap-2">
                {argomenti.slice(0, tuttiArgomenti ? argomenti.length : 3).map(x => {
                  const lezione = theoryTopics.find(t => t.grammarTopic === x.nome && t.pronta)?.id;
                  const dentro = <>
                    <span data-testo-ok className="min-w-0 flex-1 text-s2 leading-[22px] font-semibold text-testo">{nomeArgomento(x.nome)}</span>
                    <span className="shrink-0 text-s2 leading-[20px] tabular-nums text-testo-tenue">{testoErrori(x.errori)}</span>
                  </>;
                  // toccare un argomento salva il risultato e apre la sua lezione
                  return (
                    <li key={x.nome}>
                      {lezione ? (
                        <button type="button" onClick={() => onFinish(result(), lezione)} aria-label={`${nomeArgomento(x.nome)}, ${testoErrori(x.errori)}: apri la lezione`}
                          className="brand-premibile flex w-full min-h-12 items-center gap-3 rounded-2xl border border-tacca bg-superficie px-4 py-2 text-left">
                          {dentro}<Icona nome="avanti" size={18} className="shrink-0 text-testo-tenue" />
                        </button>
                      ) : (
                        <div className="flex min-h-12 items-center gap-3 rounded-2xl border border-tacca bg-superficie px-4 py-2">{dentro}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              {argomenti.length > 3 && !tuttiArgomenti && (
                <button type="button" onClick={() => setTuttiArgomenti(true)}
                  className="inline-flex min-h-11 items-center self-start text-s2 font-semibold text-azione-testo underline underline-offset-2">
                  {argomenti.length - 3 === 1 ? 'Mostra un altro argomento' : `Mostra gli altri ${argomenti.length - 3} argomenti`}
                </button>
              )}
            </>
          ) : (
            <p className="inline-flex items-center gap-2 text-s2 leading-[22px] font-semibold text-alto-testo"><Icona nome="stato-ok" size={22} />Nessun errore</p>
          )}
        </section>
        <FoglioStima aperto={foglio} onChiudi={() => setFoglio(false)} tipo="diagnostico" risposte={quiz.length} />
      </Screen>
    );
  }

  // ---- Una domanda del test
  if (indiceQ !== null) {
    const q = quiz[indiceQ];
    if (!q) {
      return (
        <Screen testata={barraTesta()}>
          <AttesaDiscreta><div role="status" aria-label="Preparo le domande" className="mx-auto mt-8 h-7 w-7 animate-spin rounded-full border-[3px] border-azione/30 border-t-azione" /></AttesaDiscreta>
        </Screen>
      );
    }
    const n = quiz.length;
    const tappa = indiceQ + 1 === Math.ceil(n / 2) ? ' · Sei a metà' : indiceQ + 1 === n - 2 ? ' · Ultime tre' : '';
    const ultima = indiceQ + 1 >= n;
    return (
      <Screen testata={barraTesta()} piede={<div className="flex justify-center"><TastoTesto onClick={() => rispondi(q, -1, ultima)}>Non lo so</TastoTesto></div>}>
        <div className="flex flex-col gap-2">
          <p className="text-s1 leading-[18px] font-medium text-testo-tenue tabular-nums" aria-label={`Domanda ${indiceQ + 1} di ${n}`}>Domanda {indiceQ + 1} di {n}{tappa}</p>
          {/* la domanda e le opzioni sono contenuto del test */}
          <h2 ref={titoloDomanda} tabIndex={-1} data-testo-ok className="text-s4 leading-[32px] font-semibold text-testo outline-none"><TestoDomanda testo={q.prompt} /></h2>
        </div>
        {/* la stessa opzione dell'allenamento e della simulazione: cerchio con la lettera, riga da 56 px */}
        <div data-testo-ok className="flex flex-col gap-3">
          {q.options.map((opt, i) => (
            <OpzioneRisposta key={i} lettera={String.fromCharCode(65 + i)} testo={opt} stato={answers[q.id] === i ? 'scelta' : 'neutra'} onClick={() => rispondi(q, i, ultima)} />
          ))}
        </div>
      </Screen>
    );
  }

  switch (k) {
    // ---- Perché farlo: prima di qualsiasi domanda. «Se non superi» (pain) e cosa si ottiene (gain).
    case 'pain':
      return (
        <Screen
          testata={<div className="flex h-14 shrink-0 items-center gap-1">
            {onEsci && (
              <button type="button" onClick={onEsci} aria-label="Indietro"
                className="grid h-11 w-11 -ml-2.5 shrink-0 place-items-center rounded-full text-testo-tenue hover:text-testo transition-colors duration-100">
                <Icona nome="indietro" size={28} />
              </button>
            )}
            <Marchio disposizione="orizzontale" altezza={34} />
          </div>}
          piede={<>
            <PrimaryButton onClick={avanti}>Scopri a che punto sei</PrimaryButton>
            <Micro>{DISCLAIMER}</Micro>
          </>}
        >
          <Eroe nome="rischio-economico-ali" min={112} />
          <Titolo titolo="Se non superi l'OFA di inglese"
            destra={
              <InfoFoglio titolo="OFA di inglese" etichetta="Informazioni sulle conseguenze">
                <div className="flex flex-col gap-2">
                  <p>{OFA_CONSEQUENCES[0]}. {OFA_CONSEQUENCES[1]}. {OFA_CONSEQUENCES[2]}.</p>
                  <p>{OFA_RULES_NOTE}</p>
                </div>
              </InfoFoglio>
            } />
          <ul className="flex flex-col">
            <RigaStoria tono="basso" icona="soglia" testo={`Si supera con ${REAL_TEST_PASS_MARK} risposte esatte su ${REAL_TEST_QUESTIONS}`} />
            <RigaStoria tono="basso" icona="costo" testo={`Un nuovo tentativo costa circa ${RETAKE_COST_EUR} €`} />
            <RigaStoria tono="basso" icona="blocco" testo="Finché c'è l'OFA, nel piano di studi puoi inserire solo esami del 1° anno" />
          </ul>
        </Screen>
      );

    case 'gain':
      return (
        <Screen
          testata={<TopBar {...barra} onBack={pos === 0 ? onEsci : daIndietro} />}
          piede={<PrimaryButton onClick={avanti} disabled={quiz.length === 0}>Inizia il test di livello</PrimaryButton>}
        >
          <Eroe nome="piano-superamento" min={112} />
          <Titolo titolo="Arrivi al test sapendo a che punto sei" sotto={`${DIAGNOSTIC_LENGTH} domande e una stima subito dopo. Fra una domanda e l'altra ti chiediamo anche email PoliMi, corso e il consenso a termini e privacy.`}
            destra={
              <InfoFoglio titolo="Che cosa ottieni" etichetta="Informazioni su cosa ottieni">
                <div className="flex flex-col gap-2">
                  <p>Il test di livello ti dà una stima onesta della probabilità di superare il test, con l'intervallo di incertezza: con dieci domande è larga, e si stringe con le simulazioni.</p>
                  <p>AddiOFA non toglie l'OFA e non garantisce l'esito: ti aiuta a ripassare ciò che sbagli e ad arrivare preparato al test. Se lo superi, l'OFA si toglie e il piano del 2° anno si apre.</p>
                </div>
              </InfoFoglio>
            } />
          <ul className="flex flex-col">
            {GUADAGNI.map(g => <RigaStoria key={g.testo} tono="alto" icona={g.icona} testo={g.testo} />)}
          </ul>
        </Screen>
      );

    // Chi ha già la registrazione e rifà il test dalla Home: una schermata di avvio
    case 'avvio':
      return (
        <Screen
          testata={<TopBar {...barra} onBack={pos === 0 ? onEsci : daIndietro} />}
          piede={<PrimaryButton onClick={avanti} disabled={quiz.length === 0}>Inizia le {DIAGNOSTIC_LENGTH} domande</PrimaryButton>}
        >
          <Eroe nome="quiz-test" min={112} />
          <Titolo titolo="Test di livello" sotto={`${DIAGNOSTIC_LENGTH} domande e la tua stima aggiornata.`} />
        </Screen>
      );

    // ---- Certificazione e OFA in una schermata: prima delle domande, perché possono esonerare dal test
    case 'certOfa': {
      const esenteForse = hasCertification === true;
      const pronto = hasCertification !== null && hasOfa !== null;
      return (
        <Screen
          testata={<TopBar {...barra} onBack={daIndietro} />}
          piede={esenteForse ? (
            <>
              <PrimaryButton disabled={!pronto} onClick={avanti}>Mi preparo lo stesso</PrimaryButton>
              <SecondaryButton onClick={() => onFinish(result())}>Vai all'app</SecondaryButton>
            </>
          ) : (
            <>
              <PrimaryButton disabled={!pronto} onClick={avanti}>Continua</PrimaryButton>
              {!pronto && <Micro>Rispondi alle due domande per continuare.</Micro>}
            </>
          )}
        >
          <Eroe nome="studio-inglese" max={200} />
          <Titolo titolo="Da dove parti" />
          <div role="group" aria-labelledby="dom-ofa" className="flex flex-col gap-2">
            <p id="dom-ofa" data-testo-ok className="text-s3 leading-[24px] font-semibold text-testo">Hai l'OFA di inglese?</p>
            <Segmenti<'yes' | 'no' | 'unknown'> etichetta="OFA di inglese" voci={[{ id: 'yes', nome: 'Sì' }, { id: 'no', nome: 'No' }, { id: 'unknown', nome: 'Non so' }]} valore={hasOfa} onChange={setHasOfa} />
            <p data-testo-ok className="text-s2 leading-[20px] text-testo-tenue">Se non sei sicuro, scegli «Non so»: puoi prepararti lo stesso.</p>
          </div>
          <div role="group" aria-labelledby="dom-cert" className="flex flex-col gap-2">
            <p id="dom-cert" data-testo-ok className="text-s3 leading-[24px] font-semibold text-testo">Hai una certificazione d'inglese?</p>
            <Segmenti etichetta="Certificazione d'inglese" voci={[{ id: 'si', nome: 'Sì' }, { id: 'no', nome: 'No' }]} valore={hasCertification === null ? null : hasCertification ? 'si' : 'no'} onChange={id => setHasCertification(id === 'si')} />
            <p data-testo-ok className="text-s2 leading-[20px] text-testo-tenue">Per esempio Cambridge, IELTS o TOEFL.</p>
          </div>
          {esenteForse && (
            <div role="status" className="flex items-start gap-3 rounded-2xl bg-azione-tinta p-4">
              <Icona nome="certificazione" size={24} className="mt-0.5 text-azione-testo" />
              <div className="min-w-0">
                <p data-testo-ok className="text-s3 leading-[24px] font-semibold text-testo">Forse non devi fare il test</p>
                <p data-testo-ok className="mt-0.5 text-s2 leading-[22px] text-testo">Se la tua certificazione è tra quelle accettate dal Politecnico, potresti essere esentato. Controlla l'elenco e i livelli minimi sul sito del tuo corso.</p>
              </div>
            </div>
          )}
        </Screen>
      );
    }

    // ---- Email PoliMi: un solo campo; il nome si ricava
    case 'email': {
      // «Continua» e Invio nel campo fanno la stessa cosa (prima il primo Invio mostrava solo «Ciao …» e ne serviva un secondo)
      const continuaEmail = () => {
        if (!emailOk) { setProvato(true); document.querySelector<HTMLInputElement>('input[type=email]')?.focus(); return; }
        salva(false);
        avanti();
      };
      return (
        <Screen
          testata={<TopBar {...barra} onBack={soloRegistrazione ? (pos === 0 ? onEsci : daIndietro) : daIndietro} />}
          piede={<PrimaryButton onClick={continuaEmail}>Continua</PrimaryButton>}
        >
          <Eroe nome="verifica-utente" max={240} />
          <Titolo etichetta={suDiTe} titolo="La tua email PoliMi" sotto={soloRegistrazione && pos === 0 ? `Manca solo la tua iscrizione: ${passi.length} passi brevi, poi torni all'app.` : 'Ci serve per creare la tua iscrizione.'} />
          <form noValidate onSubmit={e => { e.preventDefault(); continuaEmail(); }}>
            <CampoEmail form={reg} onChange={setReg} provato={provato}
              verificata={leggiProgetto(appState).profilo?.emailVerificata && leggiProgetto(appState).profilo?.email === reg.email.trim().toLowerCase()}
              onInviaVerifica={async () => {
                if (!emailOk || !salva(false)) return { ok: false as const, messaggio: 'Scrivi prima il tuo nome.' };
                return inviaLinkVerifica(reg.email);
              }} />
            <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
          </form>
        </Screen>
      );
    }

    // ---- «Come ci hai conosciuto?»: una domanda come le altre, ma non conta nel punteggio né nel x/10. Il tocco avanza da solo; «Salta» in alto.
    case 'prov':
      return (
        <Screen
          testata={<TopBar {...barra} onBack={soloRegistrazione && pos === 0 ? onEsci : daIndietro}
            destra={<TastoTesto icona="salta" etichetta="Salta questa domanda" onClick={() => { setReg({ ...reg, provenienza: '' }); salva(false); avanti(); }}>Salta</TastoTesto>} />}
          piede={<Micro>Tocca una voce per continuare.</Micro>}
        >
          <EroeIcona icona="provenienza" max={112} />
          <Titolo etichetta={suDiTe} titolo="Come ci hai conosciuto?" sotto="Ci aiuta a capire dove farci trovare." />
          <ScelteProvenienza valore={reg.provenienza} onChange={id => {
            setReg({ ...reg, provenienza: id });
            salva(false);
            poi(avanti);
          }} />
        </Screen>
      );

    // ---- Il percorso di studi a cascata, una richiesta per schermata: scuola → sede → livello (il tocco avanza da solo), poi corso e anno
    case 'scuola':
    case 'sede':
    case 'livello': {
      // scuola e sede hanno la loro illustrazione; per il livello di studi (triennale, magistrale) nessuna illustrazione dice la cosa giusta senza essere
      // quella di un'altra schermata: l'icona del livello, la stessa della riga «Livello» del riepilogo in Project ID
      const eroe = { scuola: 'cappello-laurea-orologio', sede: 'mondo-internazionale', livello: null }[k];
      return (
        <Screen
          testata={<TopBar {...barra} onBack={soloRegistrazione && pos === 0 ? onEsci : daIndietro} />}
          piede={<Micro>Tocca una voce per continuare.</Micro>}
        >
          {eroe ? <Eroe nome={eroe} max={200} /> : <EroeIcona icona="percorso-livello" max={112} />}
          <Titolo etichetta={suDiTe} titolo={TITOLO_RICHIESTA[k]} />
          <SceltePasso passo={k} scelte={reg.percorso} onScelto={id => {
            // riscegliere la stessa voce non cancella le scelte dopo; sceglierne un'altra sì
            if (reg.percorso[k] !== id) setReg(r => ({ ...r, percorso: scegli(r.percorso, k, id) }));
            salva(false);
            poi(avanti);
          }} />
        </Screen>
      );
    }

    // ---- Il corso e l'anno nello stesso passo: l'elenco scorre con la pagina (con la ricerca attaccata in alto), l'anno sta fermo nel piè di pagina
    // e si accende quando c'è il corso; il tocco su un anno porta avanti. La schermata non cambia forma quando si sceglie.
    case 'corso':
      return (
        <Screen piedeFisso
          testata={<TopBar {...barra} onBack={daIndietro} />}
          piede={
            <div role="group" aria-labelledby="dom-anno" className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <p id="dom-anno" data-testo-ok className="text-s2 leading-[20px] font-semibold text-testo">In che anno sei?</p>
                {!reg.percorso.corso && <p data-testo-ok className="text-s1 leading-[18px] text-testo-tenue">Prima scegli il corso</p>}
              </div>
              <PilloleAnno disabled={!reg.percorso.corso} scelte={reg.percorso} onScelto={anno => { setReg(r => ({ ...r, percorso: { ...r.percorso, anno } })); salva(false); poi(avanti); }} />
            </div>}
        >
          <Titolo etichetta={suDiTe} titolo={TITOLO_RICHIESTA.corso} />
          <ElencoCorsi scelte={reg.percorso} onScelto={id => { if (reg.percorso.corso !== id) setReg(r => ({ ...r, percorso: { ...r.percorso, corso: id, anno: undefined } })); }} />
        </Screen>
      );

    // ---- Consenso unico obbligatorio (termini e privacy), mai preselezionato; qui l'iscrizione si completa e parte la coda
    case 'consensi': {
      const accettato = consensoAccettato(reg.consensi);
      return (
        <Screen
          testata={<TopBar {...barra} onBack={daIndietro} />}
          piede={<>
            <PrimaryButton disabled={!accettato} onClick={() => {
              if (!salva(true)) return;
              if (soloRegistrazione) onFinish(stateRef.current.onboarding ?? result());
              else avanti();
            }}>{soloRegistrazione ? 'Salva' : 'Continua'}</PrimaryButton>
            {/* il pulsante spento dice perché */}
            {!accettato && <Micro>Spunta «Termini e privacy» per continuare.</Micro>}
          </>}
        >
          <EroeIcona icona="consensi" max={112} />
          <Titolo etichetta={suDiTe} titolo="Termini e privacy" sotto="Serve per usare l'app: prove, sfide e classifica. Leggi prima di accettare." />
          <CampiConsensi consensi={reg.consensi} onChange={c => setReg({ ...reg, consensi: c })} onOpenLegal={onOpenLegal ? setLegale : undefined} />
        </Screen>
      );
    }
  }
  return null;
}
