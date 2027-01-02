// Foglio dal basso che spiega la stima di superare il test. I numeri vengono dal codice che calcola
// (lib/diagnostic.ts, config/offer.ts): se cambiano le soglie, cambia anche il testo.
import { ReactNode, useEffect, useRef } from 'react';
import { Icona, type NomeIcona } from '../brand/icone/Icona';
import { estimatePassProbability, intervalloStima, formatProbabilita, formatPunteggio, DIAGNOSTIC_LENGTH } from '../lib/diagnostic';
import { EXAM, REAL_TEST_PASS_MARK, REAL_TEST_QUESTIONS } from '../config/offer';
import { TONI, type Tono } from '../screens/extra/ui';

interface Props {
  aperto: boolean;
  onChiudi(): void;
  /** 'diagnostico': stima sul solo diagnostico. 'simulazione': stima che include anche le simulazioni. */
  tipo: 'diagnostico' | 'simulazione';
  /** Risposte su cui è calcolata la stima (di default quelle del diagnostico). */
  risposte?: number;
}

const FOCALIZZABILI = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Il colore dell'icona dice di che cosa parla la voce: come si calcola = blu, cosa non entra = corallo, i limiti della stima = ambra, come migliorarla = verde.
function Voce({ icona, titolo, tono = 'azione', children }: { icona: ReactNode; titolo: string; tono?: Tono; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${TONI[tono].tinta} ${TONI[tono].icona}`} aria-hidden>
        {icona}
      </span>
      <div className="min-w-0">
        <h4 className="text-s2 font-bold text-testo">{titolo}</h4>
        <div className="mt-1 text-s1 text-testo-tenue">{children}</div>
      </div>
    </li>
  );
}

export default function FoglioStima({ aperto, onChiudi, tipo, risposte = DIAGNOSTIC_LENGTH }: Props) {
  const titoloRef = useRef<HTMLHeadingElement>(null);
  const pannelloRef = useRef<HTMLDivElement>(null);
  const chiudiRef = useRef(onChiudi);
  chiudiRef.current = onChiudi;

  // Focus sul titolo all'apertura e ritorno all'elemento che l'aveva aperto alla chiusura
  useEffect(() => {
    if (!aperto) return;
    const prima = document.activeElement as HTMLElement | null;
    titoloRef.current?.focus();
    return () => { prima?.focus?.(); };
  }, [aperto]);

  if (!aperto) return null;

  const soloDiagnostico = tipo === 'diagnostico';
  // Esempio calcolato con la stessa funzione della stima: nessun numero scritto a mano
  const esempio = [7, 8, 9].map(k => ({ k, p: formatProbabilita(estimatePassProbability(k, DIAGNOSTIC_LENGTH)) }));
  const largo = intervalloStima(esempio[1].k, DIAGNOSTIC_LENGTH);

  const tastiera = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.stopPropagation(); chiudiRef.current(); return; }
    if (e.key !== 'Tab') return;
    const el = Array.from(pannelloRef.current?.querySelectorAll<HTMLElement>(FOCALIZZABILI) ?? []);
    if (el.length === 0) return;
    const prima = el[0], ultima = el[el.length - 1];
    const attivo = document.activeElement;
    if (e.shiftKey && (attivo === prima || attivo === titoloRef.current)) { e.preventDefault(); ultima.focus(); }
    else if (!e.shiftKey && attivo === ultima) { e.preventDefault(); prima.focus(); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" onKeyDown={tastiera}>
      <div className="absolute inset-0 bg-black/60" onClick={onChiudi} aria-hidden />
      <div
        ref={pannelloRef}
        role="dialog" aria-modal="true" aria-labelledby="foglio-stima-titolo"
        className="relative flex max-h-[88vh] w-full max-w-xl flex-col rounded-t-2xl bg-superficie border border-b-0 border-linea sm:rounded-2xl sm:border-b shadow-2xl dark:shadow-none"
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 shrink-0">
          <h2 id="foglio-stima-titolo" ref={titoloRef} tabIndex={-1} className="text-s3 font-bold text-testo outline-none">
            Come calcoliamo la stima
          </h2>
          <button type="button" onClick={onChiudi} aria-label="Chiudi"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-superficie-2 text-testo">
            <Icona nome="chiudi" size={20} />
          </button>
        </div>

        <div className="overflow-y-auto px-4 pb-2 scrollbar-hide">
          {/* Come nel concept 25: la domanda in un riquadro tinto, poi una riga per voce (icona, titolo, una frase breve). */}
          <div className="flex items-start gap-3 rounded-2xl bg-superficie-2 p-4">
            <p className="text-s2 font-semibold text-testo">
              Se facessi oggi un test da {REAL_TEST_QUESTIONS} domande, quanto è probabile rispondere bene ad almeno {REAL_TEST_PASS_MARK}?
            </p>
          </div>

          <ul className="mt-4 flex flex-col gap-4">
            <Voce icona={<Icona nome="risposte" size={20} />} titolo={`Le ${risposte} risposte della stima`}>
              {soloDiagnostico
                ? `Le risposte esatte nel test di livello. Le domande sono di livello A1, A2 e B1.`
                : `Test di livello e simulazioni insieme. Contano le ultime 3 simulazioni. Dopo la seconda, il test di livello non conta più. Una domanda senza risposta vale zero.`}
            </Voce>
            <Voce icona={<Icona nome="soglia" size={20} />} titolo={`Soglia ${REAL_TEST_PASS_MARK} su ${REAL_TEST_QUESTIONS}`}>
              La soglia del test di recupero di LinguaViva. Controlla sempre quella del test che farai.
            </Voce>
            <Voce icona={<Icona nome="stima-modello" size={20} />} titolo={`Dal livello alle ${REAL_TEST_QUESTIONS} domande`}>
              Consideriamo tutti i livelli compatibili con le tue risposte. Per ognuno calcoliamo la probabilità di arrivare a {REAL_TEST_PASS_MARK}, poi facciamo la media.
            </Voce>
            <Voce icona={<Icona nome="stima-intervallo" size={20} />} titolo="Punteggio probabile">
              In 8 casi su 10 il punteggio su {REAL_TEST_QUESTIONS} domande cade in questo intervallo. Con {esempio[1].k} su {DIAGNOSTIC_LENGTH} è largo ({formatPunteggio(largo)}), poi si stringe con le simulazioni.
            </Voce>
            <Voce icona={<Icona nome="stima-escluso" size={20} />} titolo="Cosa non entra" tono="azione">
              Il tempo impiegato, gli esercizi di ripasso e il confronto con altri. Ogni risposta esatta vale uguale.
            </Voce>
          </ul>

          <h3 className="mt-6 text-s3 font-bold text-testo">Solo una stima</h3>
          <ul className="mt-3 flex flex-col gap-4">
            <Voce icona={<Icona nome="stima-campione" size={20} />} titolo={soloDiagnostico ? `${DIAGNOSTIC_LENGTH} domande sono poche` : 'Più risposte, più stabile'} tono="azione">
              {soloDiagnostico
                ? <>Una risposta in più cambia molto il risultato.
                    <span className="mt-2 grid grid-cols-3 gap-2">
                      {esempio.map(e => (
                        <span key={e.k} className="flex flex-col items-center rounded-xl bg-superficie-2 px-1 py-2 text-testo">
                          <span className="text-s1 font-bold tabular-nums text-testo-tenue">{e.k}/{DIAGNOSTIC_LENGTH}</span>
                          <span className="text-s3 font-extrabold tabular-nums">{e.p}</span>
                        </span>
                      ))}
                    </span></>
                : <>Un test di {EXAM.questions} domande è un campione. Un altro giorno il risultato può cambiare.</>}
            </Voce>
            <Voce icona={<Icona nome="stima-garanzia" size={20} />} titolo="Non è una previsione" tono="azione">
              Non conosciamo le domande né i risultati del test vero. Il giorno del test contano anche concentrazione e tempo ({EXAM.minutes} minuti per {EXAM.questions} domande).
            </Voce>
            <Voce icona={<Icona nome="stima-miglioramento" size={20} />} titolo="Migliora con le simulazioni" tono="azione">
              Ogni simulazione aggiunge {EXAM.questions} risposte e aggiorna la stima. Puoi farne quante vuoi.
            </Voce>
          </ul>
        </div>

        <div className="px-4 pt-3 pb-4 shrink-0">
          <button type="button" onClick={onChiudi}
            className="w-full min-h-12 rounded-xl bg-azione py-3 text-s2 font-bold text-azione-su transition-colors duration-100">
            Ho capito
          </button>
        </div>
      </div>
    </div>
  );
}
