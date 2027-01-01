/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { AppState, UserStats, ExamHistory, OnboardingResult, LegalSection } from './types';
import { loadState, saveState, updateStreak, exportData, importData } from './lib/storage';
import { getQuestionStats, applySm2, qualityForResult } from './lib/spacedRepetition';
import { chiaveGiorno, EVENTO_INDIETRO } from './lib/utils';
import { inAppNativa } from './lib/nativo';
import { questions } from './data/questions';
import Menu from './components/Menu';
import ConfirmDialog from './components/ConfirmDialog';
import Esercizi from './screens/Esercizi';
import Impostazioni from './screens/Impostazioni';
import LearnMode, { allenamentoInCorso } from './components/LearnMode';
import ExamMode, { simulazioneInCorso } from './components/ExamMode';
import { Layout } from './components/Layout';
import Onboarding, { percorsoInCorso } from './components/Onboarding';
import CheatSheet from './components/CheatSheet';
import Navigazione, { Scheda } from './components/Navigazione';
import { coda } from './lib/progetto/coda';
import { leggiProgetto, serveRegistrazione } from './lib/progetto/profilo';
import { ToastProvider, useToast } from './components/Toast';
import Landing from './screens/Landing';
import Legal from './screens/Legal';
import { ExtraProvider, type ExtraCtx } from './screens/extra/contesto';
import { SCHERMATE } from './screens/extra/registro';
import { schermataPronta, teoriaPronta } from './screens/extra/pronte';
const TheoryPigra = lazy(() => import('./screens/Theory'));
// la teoria già pronta all'avvio (screens/extra/pronte.ts): niente caricamento quando si apre
function Theory(p: { initialTopicId?: string; onBack: () => void }) {
  const T = (teoriaPronta() ?? TheoryPigra) as React.ComponentType<typeof p>;
  return <T {...p} />;
}
// Strumenti da sviluppo: fuori dalla build di produzione
const BrandKit = import.meta.env.DEV ? lazy(() => import('./brand/BrandKit')) : null;

type View = 'landing' | 'onboarding' | 'menu' | 'learn' | 'exam' | 'cheatsheet'
  | 'theory' | 'legal' | 'brand' | 'esercizi' | 'impostazioni' | 'extra';

// Schermate extra (screens/extra): componenti caricati solo quando servono
const COMPONENTI_EXTRA = new Map<string, React.LazyExoticComponent<React.ComponentType>>();
function componenteExtra(id: string) {
  let c = COMPONENTI_EXTRA.get(id);
  const pronta = schermataPronta(id);
  if (pronta) return pronta;
  if (!c && SCHERMATE[id]) { c = lazy(SCHERMATE[id].carica); COMPONENTI_EXTRA.set(id, c); }
  return c;
}

// Il tempo di studio conta solo mentre si studia davvero
const STUDY_VIEWS: View[] = ['learn', 'exam', 'onboarding'];
// Da qui, dopo le pagine legali o la teoria, si torna al menu e non si riavvia la sessione
const NO_RETURN: View[] = ['learn', 'brand'];

function initialView(state: AppState): View {
  const params = new URLSearchParams(window.location.search);
  if (params.has('landing')) return 'landing';
  // una simulazione o un allenamento lasciati a metà da una ricarica riprendono dallo stesso punto
  if (simulazioneInCorso() && !serveRegistrazione(state)) return 'exam';
  if (allenamentoInCorso() && !serveRegistrazione(state) && !params.has('vista')) return 'learn';
  // Esercizi e Impostazioni hanno il loro indirizzo (?vista=esercizi, ?vista=impostazioni): una ricarica li riapre
  const vistaScheda = params.get('vista');
  if ((vistaScheda === 'esercizi' || vistaScheda === 'impostazioni') && !serveRegistrazione(state)
    && (state.onboarding || state.history.length > 0 || Object.keys(state.stats).length > 0 || leggiProgetto(state).profilo?.completato)) return vistaScheda;
  if (params.has('vista') && (state.onboarding || state.history.length > 0 || SCHERMATE[params.get('vista') ?? ''])) return 'extra'; // una vista che non esiste dice «Questa pagina non esiste»
  if (params.has('sfida')) return 'extra';
  if (import.meta.env.DEV && params.has('brand')) return 'brand';
  if (!state.onboarding && percorsoInCorso()) return 'onboarding'; // percorso iniziale lasciato a metà da una ricarica: riprende da lì
  const isNewUser = !state.onboarding && state.history.length === 0 && Object.keys(state.stats).length === 0;
  if (isNewUser) return 'landing';
  return serveRegistrazione(state) ? 'extra' : 'menu'; // chi ha già usato l'app completa il profilo alla prima apertura
}

// Mentre arriva il codice di una schermata: solo il fondo, nessun marchio né spinner (le schermate sono già precaricate, vedi sotto)
function Caricamento() {
  return <div data-caricamento="" className="h-full w-full bg-fondo" aria-hidden="true" />;
}


// Sito statico: nessun server, nessun account. Lo stato dei progressi sta qui e si salva nel browser (lib/storage.ts).
export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadState());
  return (
    <ToastProvider>
      <AppInner appState={appState} setAppState={setAppState} />
    </ToastProvider>
  );
}

function AppInner({ appState, setAppState }: { appState: AppState; setAppState: React.Dispatch<React.SetStateAction<AppState>> }) {
  const toast = useToast();

  const [view, setViewRaw] = useState<View>(() => initialView(appState));
  const [extra, setExtra] = useState<{ id: string; params: Record<string, string> }>(() => {
    const q = new URLSearchParams(window.location.search);
    const id = q.has('sfida') && !q.has('vista') ? 'sfida-accetta' : (q.get('vista') ?? '');
    // l'iscrizione si completa prima di usare l'app, anche arrivando da un indirizzo diretto (?vista=sfide, ?vista=profilo…); restano aperte solo aiuto e segnalazioni
    if (!q.has('landing') && serveRegistrazione(appState) && !['faq', 'segnala', 'admin'].includes(id)) return { id: 'completa-profilo', params: {} };
    // una vista che non esiste ha lo stesso trattamento di ?vista=stato-vuoto: «Questa pagina non esiste»
    if (q.has('vista') && !SCHERMATE[id] && SCHERMATE['stato-vuoto']) return { id: 'stato-vuoto', params: {} };
    return { id: SCHERMATE[id] || id === 'sfida-accetta' ? id : 'profilo', params: Object.fromEntries(q.entries()) };
  });
  const extraPila = useRef<{ id: string; params: Record<string, string> }[]>([]);
  // il codice della sfida è già stato letto: si toglie dall'indirizzo, così un ricaricamento non riapre «Hai già giocato»
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.has('sfida')) window.history.replaceState(null, '', window.location.pathname);
  }, []);
  const [learnMode, setLearnMode] = useState<'standard' | 'weakness' | 'blitz' | 'category' | 'recall' | 'smart'>(() => (view === 'learn' ? allenamentoInCorso()?.mode : undefined) ?? 'smart');
  const [learnCategory, setLearnCategory] = useState<string | undefined>(() => (view === 'learn' ? allenamentoInCorso()?.category : undefined));
  const [teoriaId, setTeoriaId] = useState<string | undefined>(undefined);
  const [legalSection, setLegalSection] = useState<LegalSection>('termini');
  const viewRef = useRef(view);
  viewRef.current = view;
  // pila delle schermate da cui si è arrivati (per il tasto indietro di legale, teoria, impostazioni)
  const pila = useRef<View[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [daImportare, setDaImportare] = useState<AppState | null>(null);

  // teoria aperta da una sessione o da una simulazione: si mostra sopra, la sessione resta com'era (Indietro torna al punto delle correzioni)
  const [teoriaSopra, setTeoriaSopra] = useState<{ id?: string } | null>(null);
  // «Segnala un problema» aperto da una domanda dell'allenamento o delle correzioni: anche questo sopra la sessione, che resta com'era
  const [segnalaSopra, setSegnalaSopra] = useState<string | null>(null);
  const segnalaSopraRef = useRef(segnalaSopra); segnalaSopraRef.current = segnalaSopra;
  const teoriaSopraRef = useRef(teoriaSopra); teoriaSopraRef.current = teoriaSopra;
  const setView = (v: View) => { pila.current = []; setTeoriaSopra(null); setSegnalaSopra(null); setViewRaw(v); };
  // apre una schermata ricordando da dove si viene
  const apri = (v: View) => {
    const da = viewRef.current;
    if (da !== v) pila.current.push(da);
    setViewRaw(v);
  };
  const indietro = () => {
    let v = pila.current.pop() ?? 'menu';
    if (NO_RETURN.includes(v)) v = 'menu';
    setViewRaw(v);
  };

  // schermate extra: `vai` apre un'altra schermata extra ricordando la precedente; `indietro` torna lì, poi alla schermata da cui si è arrivati
  const vaiExtra = (id: string, params: Record<string, string> = {}) => {
    if (viewRef.current === 'extra') extraPila.current.push(extra); else { extraPila.current = []; apri('extra'); }
    setExtra({ id, params });
  };
  const indietroExtra = () => {
    const prec = extraPila.current.pop();
    if (prec) setExtra(prec); else indietro();
  };

  const apriLegale = (s: LegalSection) => { setLegalSection(s); apri('legal'); };

  useEffect(() => { coda.avvia(); }, []); // invio delle iscrizioni ad ATLAS, con nuovi tentativi

  const sfidaFerma = () => {
    if (extra.id !== 'sfida-gioco') return false;
    return !window.dispatchEvent(new Event(EVENTO_INDIETRO, { cancelable: true }));
  };

  // Tasto «indietro» di Android: torna alla schermata precedente; dalla Home (o dalla landing) esce dall'app.
  const indietroNativo = useRef<() => void>(() => {});
  indietroNativo.current = () => {
    const v = viewRef.current;
    if (v === 'extra') { if (!sfidaFerma()) indietroExtra(); return; }
    if (v === 'menu' || v === 'landing') { void import('@capacitor/app').then(m => m.App.exitApp()); return; }
    if (pila.current.length > 0) indietro(); else setView('menu');
  };
  useEffect(() => {
    if (!inAppNativa()) return;
    let tolto = false; let rimuovi: (() => void) | undefined;
    void import('@capacitor/app').then(async m => {
      const l = await m.App.addListener('backButton', () => indietroNativo.current());
      if (tolto) void l.remove(); else rimuovi = () => void l.remove();
    });
    return () => { tolto = true; rimuovi?.(); };
  }, []);

  // Cronologia del browser: ogni cambio di schermata aggiunge una voce (l'indirizzo dice la schermata, ?vista=…), così il tasto o il gesto
  // «indietro» del browser torna alla schermata precedente dell'app invece di uscire dal sito, e una ricarica riapre la schermata giusta.
  const daPopstate = useRef(false);
  const primaVoce = useRef(true);
  const ultimoUrl = useRef<string | null>(null);
  const indietroBrowser = useRef<() => void>(() => {});
  indietroBrowser.current = () => {
    const v = viewRef.current;
    // dentro una sessione, una simulazione o il percorso iniziale l'indietro del browser non chiude nulla da solo: si rimette la voce
    // (con l'indirizzo della schermata, non quello a cui il browser è tornato) e la schermata decide (dialogo «Uscire?», passo precedente)
    if (v === 'learn' || v === 'exam' || v === 'onboarding') {
      window.history.pushState(null, '', ultimoUrl.current ?? window.location.href);
      // teoria o segnalazione aperte sopra la sessione: l'indietro le chiude e si torna alla domanda
      if (segnalaSopraRef.current || teoriaSopraRef.current) { setSegnalaSopra(null); setTeoriaSopra(null); return; }
      window.dispatchEvent(new Event(EVENTO_INDIETRO));
      return;
    }
    // una sfida in corso chiede conferma come la X: se la schermata ferma l'evento, si rimette la voce e si resta
    if (v === 'extra' && sfidaFerma()) { window.history.pushState(null, '', ultimoUrl.current ?? window.location.href); return; }
    daPopstate.current = true;
    if (v === 'extra') indietroExtra();
    else if (pila.current.length > 0) indietro();
    else if (v !== 'menu' && v !== 'landing') setView('menu');
    else daPopstate.current = false;
  };
  useEffect(() => {
    const f = () => indietroBrowser.current();
    window.addEventListener('popstate', f);
    return () => window.removeEventListener('popstate', f);
  }, []);
  const extraChiave = view === 'extra' ? extra.id + JSON.stringify(extra.params) : '';
  useEffect(() => {
    if (view === 'brand') return;
    const q = new URLSearchParams();
    if (view === 'extra' && extra.id !== 'sfida-accetta') { // il link di sfida non si rimette nell'indirizzo: una ricarica non lo riapre
      q.set('vista', extra.id);
      for (const [k, v] of Object.entries(extra.params)) if (k !== 'vista' && k !== 'sfida') q.set(k, v);
    } else if (view === 'esercizi' || view === 'impostazioni') q.set('vista', view);
    else if (view === 'landing' && new URLSearchParams(window.location.search).has('landing')) q.set('landing', '');
    const url = window.location.pathname + (q.toString() ? `?${q.toString().replace(/=$/, '').replace(/=&/g, '&')}` : '');
    if (primaVoce.current || daPopstate.current) window.history.replaceState(null, '', url);
    else if (url !== window.location.pathname + window.location.search || view !== 'extra') window.history.pushState(null, '', url);
    ultimoUrl.current = url;
    primaVoce.current = false;
    daPopstate.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, extraChiave]);

  useEffect(() => {
    // Serie di giorni all'avvio. Si parte da `prev`, non dalla copia del primo disegno: gli effetti delle schermate figlie girano prima di questo,
    // e chi apre l'app da un link (es. il risultato di un duello) ha appena salvato qualcosa che andrebbe perso.
    setAppState(prev => {
      const newState = updateStreak(prev);
      saveState(newState);
      return newState;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible' && STUDY_VIEWS.includes(viewRef.current)) {
        setAppState(prev => {
          const dateString = chiaveGiorno();
          const newDailyTimeSpent = { ...(prev.dailyTimeSpent || {}) };
          newDailyTimeSpent[dateString] = (newDailyTimeSpent[dateString] || 0) + 10;
          
          const newState = { ...prev, dailyTimeSpent: newDailyTimeSpent };
          saveState(newState);
          return newState;
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const commit = (newState: AppState) => {
    const updatedState = updateStreak(newState);
    setAppState(updatedState);
    saveState(updatedState);
  };

  const handleUpdateAppState = commit;

  const apriTeoria = (id: string) => setTeoriaSopra({ id });
  // esercizi e simulazioni aperti da una schermata: uscendo si torna lì (lezione, Simulazioni, Esercizi), non alla Home
  const esciDaSessione = () => { setTeoriaSopra(null); setSegnalaSopra(null); if (pila.current.length > 0) indietro(); else setView('menu'); };
  // dalla home o dalle Lezioni: la freccia indietro riporta lì
  const apriTeoriaDa = (id: string) => { setTeoriaId(id); apri('theory'); };

  const handleExamComplete = (
    historyEntry: ExamHistory, 
    categoryUpdates: Record<string, { correct: number, total: number }>,
    questionResults?: Record<string, 'correct' | 'incorrect' | 'omitted'>,
  ) => {
    const entry: ExamHistory = historyEntry;
    setAppState(prev => {
      // Copia profonda: gli oggetti di `prev` non si toccano (in StrictMode l'aggiornamento gira due volte e il conteggio raddoppierebbe)
      const mergedCategoryStats: Record<string, { correct: number; total: number }> =
        Object.fromEntries(Object.entries(prev.examCategoryStats || {}).map(([k, v]) => [k, { ...v }]));
      for (const [cat, stats] of Object.entries(categoryUpdates)) {
        if (!mergedCategoryStats[cat]) {
          mergedCategoryStats[cat] = { correct: 0, total: 0 };
        }
        mergedCategoryStats[cat].correct += stats.correct;
        mergedCategoryStats[cat].total += stats.total;
      }

      const adesso = Date.now();
      const newStats: UserStats = { ...(prev.stats || {}) };
      let answeredCount = 0;
      if (questionResults) {
        // Map question logs by questionId for fast telemetry retrieval
        const logsMap = new Map((entry.questionLogs || []).map(l => [l.questionId, l]));
        const speed = prev.speedStats;

        for (const [qId, result] of Object.entries(questionResults)) {
          const currentQ = getQuestionStats(newStats, qId);
          const log = logsMap.get(qId);
          const question = questions.find(q => q.id === qId);
          if (result !== 'omitted') answeredCount++;

          // Le risposte della simulazione aggiornano SM-2 come in allenamento: giusta = voto continuo da tempo e cambi
          // di opzione, sbagliata = 0, omessa = QUALITY_OMITTED (torna domani ma toglie meno facilità di un errore).
          // Con `lastSeen` una simulazione fatta subito dopo una sessione non fa avanzare il box.
          const quality = qualityForResult(result, question, log, speed);
          const sm2 = applySm2({ repetitions: currentQ.box, interval: currentQ.interval, easiness: currentQ.easiness, lastSeen: currentQ.lastSeen }, quality, adesso);

          newStats[qId] = {
            ...currentQ,
            correct: currentQ.correct + (result === 'correct' ? 1 : 0),
            incorrect: currentQ.incorrect + (result === 'incorrect' ? 1 : 0),
            omitted: (currentQ.omitted || 0) + (result === 'omitted' ? 1 : 0),
            box: sm2.repetitions,
            interval: sm2.interval,
            easiness: sm2.easiness,
            previousEasiness: currentQ.easiness,
            lastQuality: quality,
            lastSeen: adesso,
            lastResponseTimeMs: log?.timeSpentMs ?? currentQ.lastResponseTimeMs,
            lastFirstClickTimeMs: log?.firstClickTimeMs ?? currentQ.lastFirstClickTimeMs,
            lastSwitchCount: log?.switchCount ?? currentQ.lastSwitchCount,
            lastTrajectory: log?.trajectory ?? currentQ.lastTrajectory,
          };
        }
      }
      
      const dateString = chiaveGiorno();
      const newDailyActivity = { ...(prev.dailyActivity || {}) };
      newDailyActivity[dateString] = (newDailyActivity[dateString] || 0) + answeredCount;

      const newState = updateStreak({ 
        ...prev, 
        stats: newStats,
        history: [...prev.history, entry],
        examCategoryStats: mergedCategoryStats,
        dailyActivity: newDailyActivity
      });
      saveState(newState);
      return newState;
    });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      // prima di sostituire i progressi di questo dispositivo si chiede conferma
      setDaImportare(await importData(file));
    } catch {
      toast('Non riesco a leggere il file: controlla che sia un salvataggio di AddiOFA.', 'errore');
    }
  };

  const confermaImport = () => {
    if (!daImportare) return;
    setAppState(daImportare);
    saveState(daImportare);
    setDaImportare(null);
    toast('Progressi importati.', 'ok');
  };

  const handleOnboardingFinish = (result: OnboardingResult, lezione?: string) => {
    setAppState(prev => {
      const newState = { ...prev, onboarding: result };
      saveState(newState);
      return newState;
    });
    setView('menu');
    // un argomento toccato nel risultato: si apre la sua lezione (Indietro porta alla Home)
    if (lezione) { extraPila.current = []; pila.current = ['menu']; setExtra({ id: 'lezione-dettaglio', params: { id: lezione } }); setViewRaw('extra'); }
  };
  // il percorso iniziale aperto dalla landing salta «Se non superi…», che la landing ha già raccontato
  const [onbDaLanding, setOnbDaLanding] = useState(false);
  const apriPercorso = (daLanding: boolean) => { setOnbDaLanding(daLanding); setView('onboarding'); };

  // Barra in basso, tre voci: Home (stato, lezioni, simulazione), Esercizi (modi di esercizio, frasi, prontuario), Sfide (sfida del giorno, amici, classifica).
  // Le pagine che si aprono da una voce mostrano la barra con quella voce attiva.
  const vaiScheda = (s: Scheda) => {
    if (s === 'sfide' && SCHERMATE.sfide) { extraPila.current = []; setExtra({ id: 'sfide', params: {} }); setView('extra'); return; }
    setView(({ home: 'menu', esercizi: 'esercizi', sfide: 'menu' } as const)[s]);
  };
  const conBarra = (scheda: Scheda | 'nessuna' | null, pagina: React.ReactNode) => (
    <div className="h-full w-full flex flex-col overflow-hidden sm:rounded-2xl sm:border sm:border-linea bg-superficie">
      <div className="flex-1 min-h-0 [&>*]:sm:rounded-none [&>*]:sm:border-0">{pagina}</div>
      <Navigazione attiva={scheda === 'nessuna' ? null : scheda} onVai={vaiScheda} onProfilo={SCHERMATE.profilo ? () => vaiExtra('profilo') : undefined} />
    </div>
  );

  const avviaSimulazione = () => setView('exam');
  const avviaSimulazioneDa = () => apri('exam');

  const aggiornaExtra = (fn: (s: AppState) => AppState) => {
    setAppState(prev => {
      const nuovo = fn(prev);
      saveState(nuovo);
      return nuovo;
    });
  };
  const ctxExtra: ExtraCtx = {
    appState, aggiorna: aggiornaExtra,
    id: extra.id, params: extra.params, vai: vaiExtra, indietro: indietroExtra,
    apriTeoria: (id?: string) => { setTeoriaId(id); apri('theory'); },
    apriImpostazioni: () => apri('impostazioni'),
    apriLegale,
    apriLanding: () => setView('landing'),
    avviaEsercizi: (modo, categoria) => { setLearnMode(modo); setLearnCategory(categoria); apri('learn'); },
    avviaSimulazione: avviaSimulazioneDa,
    vaiHome: () => setView('menu'),
    avviaDiagnostico: () => apriPercorso(false),
  };

  // Il Brand Kit usa tutta la finestra, fuori dalla cornice dell'app (solo in sviluppo)
  if (BrandKit && view === 'brand') {
    return (
      <div style={{ height: '100dvh' }}>
        <Suspense fallback={<Caricamento />}>
          <BrandKit onEsci={() => { window.history.replaceState(null, '', window.location.pathname); setView('menu'); }} />
        </Suspense>
      </div>
    );
  }

  return (
    <Layout>
      {view === 'landing' && (
        <Landing
          onStartDiagnostic={() => apriPercorso(true)}
          onSkip={() => vaiExtra('completa-profilo')}
          onOpenLegal={apriLegale}
        />
      )}
      {view === 'menu' && (
        <Menu
          appState={appState}
          onStartSmart={() => {
            setLearnMode('smart');
            setLearnCategory(undefined);
            setView('learn');
          }}
          onOpenTheory={() => { setTeoriaId(undefined); apri('theory'); }}
          onOpenTheoryTopic={apriTeoriaDa}
          onOpenDiagnostic={() => apriPercorso(false)}
          onApriLezione={id => vaiExtra('lezione-dettaglio', { id })}
          onStartExam={avviaSimulazione}
          onAllenaArea={f => { setLearnMode('category'); setLearnCategory(f); setView('learn'); }}
          onApriExtra={vaiExtra}
          onOpenImpostazioni={() => (SCHERMATE.profilo ? vaiExtra('profilo') : apri('impostazioni'))}
          onNaviga={vaiScheda}
        />
      )}
      {view === 'esercizi' && (
        <Esercizi
          appState={appState}
          onAvvia={(m, c) => { setLearnMode(m); setLearnCategory(c); apri('learn'); }}
          onOpenProfilo={() => vaiExtra('profilo')}
          onOpenCheatSheet={() => apri('cheatsheet')}
          onNaviga={vaiScheda}
          onOpenExtra={vaiExtra}
        />
      )}
      {view === 'extra' && !SCHERMATE[extra.id] && conBarra('home', (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
          <p className="text-s2 font-bold text-testo">Questa pagina non esiste.</p>
          <button type="button" onClick={() => setView('menu')} className="min-h-11 rounded-xl bg-azione px-5 py-3 text-s2 font-bold text-azione-su">Vai alla Home</button>
        </div>
      ))}
      {view === 'extra' && SCHERMATE[extra.id] && (() => {
        const Comp = componenteExtra(extra.id);
        if (!Comp) return null;
        const def = SCHERMATE[extra.id];
        const pagina = (
          <ExtraProvider valore={ctxExtra}>
            <Suspense fallback={<Caricamento />}><Comp key={extra.id + JSON.stringify(extra.params)} /></Suspense>
          </ExtraProvider>
        );
        return def.barra === null ? pagina : conBarra(def.barra ?? 'home', pagina);
      })()}
      {view === 'impostazioni' && conBarra('nessuna', (
        <Impostazioni
          onBack={indietro}
          onOpenLanding={() => setView('landing')}
          onVai={vaiExtra}
          onOpenLegal={apriLegale}
          onImport={() => fileInputRef.current?.click()}
          onExport={() => { exportData(appState); toast('Copia salvata: addiofa_progressi.json, nei download.', 'ok'); }}
        />
      ))}
      {view === 'onboarding' && (
        <Onboarding
          appState={appState}
          onUpdateAppState={handleUpdateAppState}
          onFinish={handleOnboardingFinish}
          onOpenLegal={apriLegale}
          daLanding={onbDaLanding}
          onEsci={() => setView(appState.onboarding || leggiProgetto(appState).profilo?.completato ? 'menu' : 'landing')}
        />
      )}
      {view === 'theory' && (
        conBarra('home', (
          <Suspense fallback={<Caricamento />}>
            <Theory key={teoriaId ?? 'elenco'} initialTopicId={teoriaId} onBack={indietro} />
          </Suspense>
        ))
      )}
      {view === 'legal' && (
        <Legal section={legalSection} onBack={indietro} onSection={setLegalSection} />
      )}
      {view === 'cheatsheet' && conBarra('esercizi', <CheatSheet onBack={indietro} />)}
      {view === 'learn' && (
        <div className={teoriaSopra || segnalaSopra ? 'hidden' : 'contents'}>
        <LearnMode
          appState={appState}
          mode={learnMode}
          category={learnCategory}
          onUpdateAppState={handleUpdateAppState}
          onExit={esciDaSessione}
          onOpenTheory={apriTeoria}
          onSegnala={setSegnalaSopra}
        />
        </div>
      )}
      {view === 'exam' && (
        <div className={teoriaSopra || segnalaSopra ? 'hidden' : 'contents'}>
        <ExamMode
          onComplete={handleExamComplete}
          onExit={esciDaSessione}
          onOpenTheory={apriTeoria}
          onSegnala={setSegnalaSopra}
        />
        </div>
      )}
      {teoriaSopra && (view === 'learn' || view === 'exam') && conBarra('home', (
        <Suspense fallback={<Caricamento />}>
          <Theory key={teoriaSopra.id ?? 'elenco'} initialTopicId={teoriaSopra.id} onBack={() => setTeoriaSopra(null)} />
        </Suspense>
      ))}
      {segnalaSopra && !teoriaSopra && (view === 'learn' || view === 'exam') && SCHERMATE.segnala && (() => {
        const Comp = componenteExtra('segnala');
        if (!Comp) return null;
        return conBarra('nessuna', (
          <ExtraProvider valore={{ ...ctxExtra, id: 'segnala', params: { domanda: segnalaSopra }, indietro: () => setSegnalaSopra(null) }}>
            <Suspense fallback={<Caricamento />}><Comp key={`segnala-${segnalaSopra}`} /></Suspense>
          </ExtraProvider>
        ));
      })()}
      <input
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        ref={fileInputRef}
        onChange={handleImport}
      />
      <ConfirmDialog open={daImportare !== null} title="Sostituire i progressi?"
        message="I progressi salvati su questo dispositivo vengono sostituiti da quelli del file. Se vuoi tenerli, esportali prima."
        confirmLabel="Sostituisci" onConfirm={confermaImport} onCancel={() => setDaImportare(null)} />
    </Layout>
  );
}
