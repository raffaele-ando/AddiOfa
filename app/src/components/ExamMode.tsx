import { useState, useEffect, useRef } from 'react';
import { AttesaDiscreta } from './AttesaDiscreta';
import { ExamHistory, ExamQuestionLog, QuestionClickEvent } from '../types';
import { EVENTO_INDIETRO, ignoraClicBrevemente } from '../lib/utils';
import { playTapSound, playVictorySound } from '../lib/audio';
import { Icona } from '../brand/icone/Icona';
import { IllustrazioneAnimata } from '../brand/IllustrazioneAnimata';
import { Illustrazione } from '../brand/Illustrazione';
import { Screen, TopBar } from './ui';
import { Bottone, StatoVuoto } from '../screens/extra/studio/comune';
import ConfirmDialog from './ConfirmDialog';
import EsitoSimulazione from './esito/EsitoSimulazione';
import { provider } from '../access';
import type { ExamResult, ExamSession, FotoSimulazione, PublicQuestion } from '../access/provider';
import QuizInCorso from './quiz/QuizInCorso';
import { EXAM } from '../config/offer';
import { loadState } from '../lib/storage';
import { elencoSimulazioni } from '../lib/studio/simulazioni';
import { calcolaStima } from './home/stima';
import type { PuntiConfronto } from './esito/ConfrontoPrecedente';

interface ExamModeProps {
  onComplete: (
    history: ExamHistory,
    categoryUpdates: Record<string, { correct: number, total: number }>,
    questionResults?: Record<string, 'correct' | 'incorrect' | 'omitted'>
  ) => void;
  onExit: () => void;
  /** Se c'è, sotto una domanda sbagliata compare "Studia la regola". */
  onOpenTheory?: (id: string) => void;
  /** Apre «Segnala un problema» con una domanda delle correzioni (sopra l'esito, che resta com'è). */
  onSegnala?: (idDomanda: string) => void;
  /** Quante risposte entrano nella stima (diagnostico + simulazioni): serve al foglio "Come viene calcolata la stima" dell'esito. Facoltativa. */
  risposteStima?: number;
  /** Le simulazioni già svolte, per il confronto prima/dopo dell'esito. Facoltativa: se manca si leggono dal salvataggio del dispositivo. */
  storico?: ExamHistory[];
}

type Phase = 'select' | 'starting' | 'running' | 'submitting' | 'submitError' | 'done';

// La simulazione in corso si salva nel dispositivo a ogni risposta: una ricarica (o la scheda chiusa per sbaglio) la riprende dallo stesso punto,
// con le stesse domande, le stesse opzioni, le risposte date e la stessa scadenza. Si toglie alla consegna e uscendo.
const CHIAVE_IN_CORSO = 'addiofa_simulazione_in_corso';
interface SimulazioneSalvata { foto: FotoSimulazione; scadenza: number; risposte: Record<string, number>; indice: number; viste: number[]; tempi: Record<string, number> }
function leggiSalvata(): SimulazioneSalvata | null {
  try {
    const v = JSON.parse(localStorage.getItem(CHIAVE_IN_CORSO) ?? 'null') as SimulazioneSalvata | null;
    return v && v.foto && typeof v.scadenza === 'number' && v.risposte && typeof v.risposte === 'object' ? v : null;
  } catch { return null; }
}
function scriviSalvata(v: SimulazioneSalvata | null) {
  try { if (v) localStorage.setItem(CHIAVE_IN_CORSO, JSON.stringify(v)); else localStorage.removeItem(CHIAVE_IN_CORSO); } catch { /* memoria non disponibile */ }
}
/** C'è una simulazione lasciata a metà da una ricarica (App.tsx la riapre). */
export function simulazioneInCorso(): boolean { return leggiSalvata() !== null; }

// Un solo formato (EXAM: 30 domande, 15 minuti, soglia 25): non c'è nulla da scegliere e la prova parte da sola
// (la fase «select» resta solo come stato di attesa dell'avvio, con l'errore se non parte).

export default function ExamMode({ onComplete, onExit, onOpenTheory, onSegnala, risposteStima, storico }: ExamModeProps) {
  const [phase, setPhase] = useState<Phase>('select');
  const [error, setError] = useState<boolean>(false);
  const [session, setSession] = useState<ExamSession | null>(null);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [elapsedFinal, setElapsedFinal] = useState(0);
  const [confirm, setConfirm] = useState<null | 'exit' | 'submit'>(null);
  // Le domande già viste (per distinguere «saltata» da «ancora da vedere» nella griglia del quiz)
  const [viste, setViste] = useState<Set<number>>(new Set([0]));
  // La simulazione svolta prima di questa (per il confronto prima/dopo) e se la prova si è chiusa perché il tempo è finito.
  const [precedente, setPrecedente] = useState<PuntiConfronto | null>(null);
  const [scaduto, setScaduto] = useState(false);
  // Su quante risposte è calcolata la stima dopo questa simulazione (per il foglio «Come viene calcolata»), se App non lo passa.
  const [risposteCalcolate, setRisposteCalcolate] = useState<number | undefined>(undefined);

  // Stato che non serve a disegnare lo schermo: tempi per domanda, clic, scadenza. Nei ref per non avere valori vecchi nel timer.
  const aliveRef = useRef(true);
  const answersRef = useRef<Record<string, number>>({});
  const deadlineRef = useRef(0);
  const startedAtRef = useRef(0);
  const submittingRef = useRef(false);
  const completedRef = useRef(false);
  const timeSpentRef = useRef<Record<string, number>>({});
  const qStartRef = useRef(0);
  const indexRef = useRef(0);
  const clicksRef = useRef<Record<string, QuestionClickEvent[]>>({});
  const pendingRef = useRef<{ payload: Record<string, number | null>; elapsed: number } | null>(null);

  useEffect(() => {
    aliveRef.current = true;
    return () => { aliveRef.current = false; };
  }, []);

  // La prova parte da sola; se ce n'è una lasciata a metà da una ricarica, riprende quella.
  const partito = useRef(false);
  useEffect(() => {
    if (partito.current) return;
    partito.current = true;
    if (riprendi()) return;
    void avvia();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const format = session ? EXAM : null;
  const questions: PublicQuestion[] = session?.questions ?? [];

  // ---- Ripresa dopo una ricarica
  const riprendi = (): boolean => {
    const v = leggiSalvata();
    const s = v && provider.riprendiExam ? provider.riprendiExam(v.foto) : null;
    if (!v || !s) { scriviSalvata(null); return false; }
    const ultima = elencoSimulazioni(storico ?? loadState().history)[0];
    setPrecedente(ultima ? { esatte: ultima.esatte, totale: ultima.totale } : null);
    const ids = new Set(s.questions.map(q => q.id));
    const risposte = Object.fromEntries(Object.entries(v.risposte).filter(([id, i]) => ids.has(id) && Number.isInteger(i)));
    const indice = Math.max(0, Math.min(s.questions.length - 1, Number.isInteger(v.indice) ? v.indice : 0));
    startedAtRef.current = s.startedAt;
    deadlineRef.current = v.scadenza;
    qStartRef.current = Date.now();
    indexRef.current = indice;
    answersRef.current = risposte;
    timeSpentRef.current = { ...(v.tempi ?? {}) };
    clicksRef.current = {};
    submittingRef.current = false;
    completedRef.current = false;
    pendingRef.current = null;
    setAnswers(risposte);
    setCurrentIndex(indice);
    setViste(new Set([...(Array.isArray(v.viste) ? v.viste : []), indice]));
    setTimeLeft(Math.max(0, Math.ceil((v.scadenza - Date.now()) / 1000)));
    setSession(s);
    setPhase('running');
    return true;
  };

  // ---- Avvio
  const avvia = async (rifai = false) => {
    if (phase !== 'select' && !(rifai && phase === 'done')) return;
    setError(false);
    // Il confronto è con l'ultima simulazione: se si rifà subito, quella appena finita (non serve aspettare il salvataggio).
    if (rifai && result) setPrecedente({ esatte: result.rawCorrect, totale: EXAM.questions });
    else {
      const ultima = elencoSimulazioni(storico ?? loadState().history)[0];
      setPrecedente(ultima ? { esatte: ultima.esatte, totale: ultima.totale } : null);
    }
    setScaduto(false);
    setResult(null);
    setPhase('starting');
    try {
      const s = await provider.startExam();
      if (!aliveRef.current) return;
      if (!s.questions || s.questions.length === 0) throw new Error('sessione_vuota');
      const f = EXAM;
      const now = Date.now();
      startedAtRef.current = now;
      deadlineRef.current = now + f.minutes * 60 * 1000;
      qStartRef.current = now;
      indexRef.current = 0;
      answersRef.current = {};
      timeSpentRef.current = {};
      clicksRef.current = {};
      submittingRef.current = false;
      completedRef.current = false;
      pendingRef.current = null;
      setAnswers({});
      setCurrentIndex(0);
      setViste(new Set([0]));
      setTimeLeft(f.minutes * 60);
      setSession(s);
      setPhase('running');
    } catch {
      if (!aliveRef.current) return;
      setError(true);
      setPhase('select');
    }
  };

  // la prova in corso si salva a ogni risposta e a ogni cambio di domanda
  useEffect(() => {
    if (phase !== 'running' || !session) return;
    const foto = provider.fotografaExam?.(session.id);
    if (!foto) return;
    scriviSalvata({ foto, scadenza: deadlineRef.current, risposte: answers, indice: currentIndex, viste: [...viste], tempi: timeSpentRef.current });
  }, [phase, session, answers, currentIndex, viste]);

  // ---- Tempo: si calcola dalla scadenza, non contando i secondi, così non si sfasa se la scheda va in secondo piano
  useEffect(() => {
    if (phase !== 'running') return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setTimeLeft(prev => (prev === left ? prev : left));
      if (left === 0) void finish(true);
    };
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, session]);

  const flushQuestionTime = () => {
    const q = questions[indexRef.current];
    if (!q) return;
    const now = Date.now();
    timeSpentRef.current[q.id] = (timeSpentRef.current[q.id] || 0) + Math.max(0, now - qStartRef.current);
    qStartRef.current = now;
  };

  // ---- Consegna
  const finish = async (tempoFinito = false) => {
    if (!session || !format) return;
    if (submittingRef.current) return;
    submittingRef.current = true;
    if (tempoFinito) setScaduto(true);
    if (!pendingRef.current) {
      flushQuestionTime();
      const payload: Record<string, number | null> = {};
      for (const q of session.questions) payload[q.id] = answersRef.current[q.id] ?? null;
      const elapsed = Math.min(format.minutes * 60, Math.round((Date.now() - startedAtRef.current) / 1000));
      pendingRef.current = { payload, elapsed };
    }
    const { payload, elapsed } = pendingRef.current;
    setElapsedFinal(elapsed);
    setError(false);
    setPhase('submitting');
    try {
      const res = await provider.submitExam(session.id, payload, elapsed);
      if (!aliveRef.current) return;
      complete(res, payload, elapsed);
    } catch {
      submittingRef.current = false;
      if (!aliveRef.current) return;
      setError(true);
      setPhase('submitError');
    }
  };

  const complete = (res: ExamResult, payload: Record<string, number | null>, elapsed: number) => {
    if (!session || completedRef.current) return;
    completedRef.current = true;
    const byId = new Map(res.perQuestion.map(r => [r.id, r]));
    const categoryUpdates: Record<string, { correct: number; total: number }> = {};
    const questionResults: Record<string, 'correct' | 'incorrect' | 'omitted'> = {};
    const questionLogs: ExamQuestionLog[] = [];
    const answered: Record<string, number> = {};

    for (const q of session.questions) {
      const r = byId.get(q.id);
      const given = payload[q.id];
      const cu = categoryUpdates[q.category] || (categoryUpdates[q.category] = { correct: 0, total: 0 });
      cu.total++;
      const isOmitted = given === null || given === undefined;
      const isCorrect = r?.correct === true;
      if (isCorrect) cu.correct++;
      questionResults[q.id] = isOmitted ? 'omitted' : isCorrect ? 'correct' : 'incorrect';
      if (!isOmitted) answered[q.id] = given as number;

      // Nei clic registrati durante la prova non si sapeva ancora quale fosse la risposta esatta: lo si completa ora
      const clicks = (clicksRef.current[q.id] || []).map(c => ({ ...c, isCorrect: r ? c.optionIndex === r.correctIndex : false }));
      questionLogs.push({
        questionId: q.id,
        userAnswerIndex: isOmitted ? null : (given as number),
        correctIndex: r?.correctIndex ?? -1,
        isCorrect,
        timeSpentMs: timeSpentRef.current[q.id] || 0,
        firstClickTimeMs: clicks.length > 0 ? clicks[0].elapsedMs : undefined,
        firstOptionIndex: clicks.length > 0 ? clicks[0].optionIndex : (isOmitted ? null : (given as number)),
        switchCount: Math.max(0, clicks.length - 1),
        trajectory: clicks.map(c => c.optionIndex),
        hesitationBeforeSubmitMs: clicks.length > 0 ? Math.max(0, Date.now() - clicks[clicks.length - 1].timestamp) : undefined,
        clickEvents: clicks,
        category: q.category,
        grammarTopic: q.grammarTopic,
        level: q.level,
      });
    }

    scriviSalvata(null);
    if (res.passed) playVictorySound();
    setResult(res);
    setPhase('done');

    const voce: ExamHistory = {
      id: session.id,
      date: Date.now(),
      score: res.rawCorrect,
      passed: res.passed,
      timeSpentSeconds: elapsed,
      categoryStats: categoryUpdates,
      questionLogs,
      answers: answered,
      questionIds: session.questions.map(q => q.id),
    };
    try {
      const salvato = loadState();
      setRisposteCalcolate(calcolaStima({ ...salvato, history: [...(storico ?? salvato.history).filter(h => h.id !== voce.id), voce] })?.risposte);
    } catch { setRisposteCalcolate(undefined); }
    onComplete(voce, categoryUpdates, questionResults);
  };

  // ---- Azioni durante la prova
  const handleOptionSelect = (qId: string, optIdx: number) => {
    if (phase !== 'running') return;
    playTapSound();
    const now = Date.now();
    const spent = (timeSpentRef.current[qId] || 0) + (now - qStartRef.current);
    (clicksRef.current[qId] ||= []).push({ optionIndex: optIdx, timestamp: now, elapsedMs: spent, isCorrect: false });
    answersRef.current = { ...answersRef.current, [qId]: optIdx };
    setAnswers(answersRef.current);
  };

  const goTo = (i: number) => {
    flushQuestionTime();
    const next = Math.min(questions.length - 1, Math.max(0, i));
    indexRef.current = next;
    setCurrentIndex(next);
    setViste(prev => (prev.has(next) ? prev : new Set(prev).add(next)));
  };

  // Una ricarica non perde nulla: la prova è salvata e riprende (vedi CHIAVE_IN_CORSO). Uscire con la X la chiude davvero.
  const esci = () => { scriviSalvata(null); onExit(); };
  const requestExit = () => {
    if (phase === 'running' && Object.keys(answers).length > 0) setConfirm('exit');
    else esci();
  };
  // l'indietro del browser apre lo stesso dialogo della X («Uscire dalla simulazione?»)
  const requestExitRef = useRef(requestExit);
  requestExitRef.current = requestExit;
  useEffect(() => {
    const f = () => requestExitRef.current();
    window.addEventListener(EVENTO_INDIETRO, f);
    return () => window.removeEventListener(EVENTO_INDIETRO, f);
  }, []);

  const requestSubmit = () => {
    if (questions.length - Object.keys(answers).length > 0) setConfirm('submit');
    else { ignoraClicBrevemente(); void finish(); }
  };

  const missing = questions.length - Object.keys(answers).length;
  const dialog = (
    <ConfirmDialog
      open={confirm !== null}
      title={confirm === 'exit' ? 'Uscire dalla simulazione?' : 'Vuoi consegnare ora?'}
      message={confirm === 'exit'
        ? 'Le risposte date andranno perse.'
        : `${missing === 1 ? 'Manca 1 risposta' : `Mancano ${missing} risposte`}. Una volta consegnato non puoi più cambiare niente.`}
      confirmLabel={confirm === 'exit' ? 'Esci' : 'Consegna'}
      cancelLabel={confirm === 'exit' ? 'Resta' : 'Torna alle domande'}
      danger={confirm === 'exit'}
      illustrazione={confirm === 'exit' ? <Illustrazione nome="attenzione-rischio" lato={72} /> : <Illustrazione nome="simulazione-esame" lato={80} />}
      onCancel={() => setConfirm(null)}
      onConfirm={() => {
        const c = confirm;
        setConfirm(null);
        if (c === 'exit') esci();
        else void finish();
      }}
    />
  );

  // ================== Avvio (nessuna scelta: un solo formato) ==================
  // Preparo le domande: solo il caricamento. Se non parte, la causa e un pulsante per riprovare.
  if (phase === 'select' || phase === 'starting') {
    const mostraStato = phase === 'select' && error;
    return (
      <Screen>
        <TopBar onBack={esci} />
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          {!mostraStato ? (
            <AttesaDiscreta><div role="status" aria-label="Preparo le domande"><IllustrazioneAnimata nome="attesa-caricamento" lato={110} /></div></AttesaDiscreta>
          ) : (
            <StatoVuoto pagina illustrazione={{ nome: 'documento-errore', lato: 96 }} titolo="La simulazione non parte" testo="Le domande non si sono caricate.">
              <Bottone onClick={() => void avvia()} icona={<Icona nome="riprova" size={20} />}>Riprova</Bottone>
              <Bottone variante="secondario" onClick={esci} icona={<Icona nome="indietro" size={18} />}>Indietro</Bottone>
            </StatoVuoto>
          )}
        </div>
        {dialog}
      </Screen>
    );
  }

  if (!session || !format) return null;

  // ================== Consegna in corso o fallita ==================
  if (phase === 'submitting' || phase === 'submitError') {
    return (
      <Screen className="items-center justify-center text-center">
        {phase === 'submitting' ? (
          <div role="status" aria-label={scaduto ? 'Tempo scaduto: consegno e correggo' : 'Consegno e correggo'} className="flex flex-col items-center gap-3">
            {scaduto && (
              <span aria-hidden="true" className="inline-flex items-center gap-1.5 rounded-full bg-basso-tinta px-3.5 py-1.5 text-s2 font-extrabold text-basso-testo">
                <Icona nome="tempo" size={18} />Tempo scaduto
              </span>
            )}
            <Illustrazione nome="documento-in-corso" lato={96} />
            <Icona nome="stato-caricamento" size={26} className="animate-spin text-azione-testo" />
          </div>
        ) : (
          <StatoVuoto pagina illustrazione={{ nome: 'documento-errore', lato: 96 }} titolo="Consegna non riuscita" testo="Le tue risposte sono ancora qui.">
            <Bottone onClick={() => void finish()} icona={<Icona nome="riprova" size={20} />}>Riprova a consegnare</Bottone>
            <Bottone variante="secondario" onClick={esci} icona={<Icona nome="chiudi" size={18} />}>Esci senza salvare</Bottone>
          </StatoVuoto>
        )}
      </Screen>
    );
  }

  // ================== Esito ==================
  if (phase === 'done' && result) {
    return (
      <>
        <EsitoSimulazione
          format={format}
          result={result}
          questions={questions}
          answers={answers}
          elapsedSeconds={elapsedFinal}
          onExit={onExit}
          onOpenTheory={onOpenTheory}
          onSegnala={onSegnala}
          risposteStima={risposteStima ?? risposteCalcolate}
          onRetry={() => void avvia(true)}
          precedente={precedente}
          scaduto={scaduto}
        />
        {dialog}
      </>
    );
  }

  // ================== Prova in corso: lo stesso quiz delle sfide ==================
  return (
    <>
      <QuizInCorso domande={questions} risposte={answers} indice={currentIndex} viste={viste} restano={timeLeft}
        avviso={{ ambra: 300, corallo: 60 }} // neutro finché c'è margine, ambra negli ultimi 5 minuti, corallo nell'ultimo
        onScegli={handleOptionSelect} onVai={goTo} onEsci={requestExit} onConsegna={requestSubmit} etichettaEsci="Esci dalla simulazione" />
      {dialog}
    </>
  );
}
