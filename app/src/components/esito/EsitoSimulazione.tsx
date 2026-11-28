// Risultato della simulazione (concept 18.9, 30.11, 10, 43): misuratore con la soglia nominata (RiepilogoEsito; la celebrazione solo se superata),
// tessere icona/numero/parola, confronto con la precedente (solo dalla seconda), «Vedi le correzioni» e «Fai un'altra simulazione», come sei andato (livelli e argomenti), correzioni complete.
// La stessa struttura del dettaglio di una simulazione svolta (screens/extra/studio/SimulazioneDettaglio.tsx).
// Solo disegno: la consegna e i dati restano in ExamMode. Le regole stanno dietro la «i» (InfoPunteggio).
import { useEffect, useRef, useState } from 'react';
import type { ExamResult, PublicQuestion } from '../../access/provider';
import type { ExamFormat } from '../../config/offer';
import { Icona } from '../../brand/icone/Icona';
import { playTapSound } from '../../lib/audio';
import RiepilogoEsito from './RiepilogoEsito';
import CorrezioniComplete from './CorrezioniComplete';
import InfoPunteggio from './InfoPunteggio';
import { TessereEsito } from './TessereEsito';
import ConfrontoPrecedente, { type PuntiConfronto } from './ConfrontoPrecedente';
import ComeSeiAndato, { AzioniEsito } from './ComeSeiAndato';
import { IllustrazioneAnimata } from '../../brand/IllustrazioneAnimata';
import { PulsanteInfo } from '../../screens/extra/ui';

interface Props {
  format: ExamFormat;
  result: ExamResult;
  questions: PublicQuestion[];
  answers: Record<string, number>;
  elapsedSeconds: number;
  onExit: () => void;
  /** Una nuova simulazione (altre 30 domande). */
  onRetry: () => void;
  onOpenTheory?: (id: string) => void;
  onSegnala?: (idDomanda: string) => void;
  /** Risposte su cui è calcolata la stima (diagnostico + simulazioni): se manca, il foglio non rimanda a FoglioStima. */
  risposteStima?: number;
  /** La simulazione svolta prima di questa (dallo storico), per il confronto prima/dopo. Senza, il confronto non compare. */
  precedente?: PuntiConfronto | null;
  /** La prova si è chiusa perché il tempo è scaduto. */
  scaduto?: boolean;
}

export default function EsitoSimulazione({ format, result, questions, answers, elapsedSeconds, onExit, onRetry, onOpenTheory, onSegnala, risposteStima, precedente, scaduto }: Props) {
  const [info, setInfo] = useState(false);
  const [rivedi, setRivedi] = useState(0);
  const correzioniRef = useRef<HTMLDivElement>(null);
  const totale = format.questions;
  const superata = result.passed;

  const perQ = new Map(result.perQuestion.map(r => [r.id, r]));
  const righe = questions.map(q => ({ livello: q.level, argomento: q.grammarTopic || q.category, esatta: perQ.get(q.id)?.correct === true }));
  // il fuoco va sul titolo «Risultato» (con la tastiera si riparte da qui, non dal pulsante appena premuto)
  const titoloRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { titoloRef.current?.focus({ preventScroll: true }); }, []);

  const vaiAlleCorrezioni = () => {
    correzioniRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-fondo transition-colors duration-100">
      <div className="h-full overflow-y-auto scrollbar-hide">
        <div className="contenuto px-6 lg:px-8 pt-[max(14px,env(safe-area-inset-top))] pb-8 flex flex-col gap-4">
          <header className="flex items-center gap-2 min-h-[44px]">
            <button type="button" onClick={() => { playTapSound(); onExit(); }} aria-label="Indietro" className="brand-premibile -ml-2 grid h-11 w-11 shrink-0 place-items-center rounded-full text-testo-tenue hover:text-testo">
              <Icona nome="indietro" size={28} />
            </button>
            <h2 ref={titoloRef} tabIndex={-1} className="min-w-0 flex-1 text-s4 leading-[30px] font-extrabold tracking-[-0.01em] text-testo outline-none">Risultato</h2>
            <PulsanteInfo onClick={() => setInfo(true)} etichetta="Regole della simulazione" />
          </header>

          <RiepilogoEsito giuste={result.rawCorrect} totale={totale} soglia={format.passMark} superata={superata} vuote={result.omitted}
            secondi={elapsedSeconds} minuti={format.minutes} scaduto={scaduto}
            arte={
              // L'animazione parte una volta all'apertura; toccandola si rivede (Invio e Spazio compresi).
              <button type="button" onClick={() => setRivedi(n => n + 1)} aria-label="Rivedi l'animazione"
                className="rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azione">
                <IllustrazioneAnimata nome="superamento" lato={96} riavvia={rivedi} />
              </button>
            } />

          <TessereEsito giuste={result.rawCorrect} sbagliate={result.wrong} vuote={result.omitted} />

          {precedente && <ConfrontoPrecedente prima={precedente} dopo={{ esatte: result.rawCorrect, totale }} />}

          {/* Un solo pulsante pieno: le correzioni (sono sotto, a un tocco); l'altra prova ricomincia con altre 30 domande. Stessa struttura del dettaglio. */}
          <AzioniEsito onCorrezioni={vaiAlleCorrezioni} onNuova={onRetry} />

          <ComeSeiAndato righe={righe} />

          <div ref={correzioniRef} className="scroll-mt-3 pb-4">
            <CorrezioniComplete questions={questions} perQuestion={perQ} answers={answers} onOpenTheory={onOpenTheory} onSegnala={onSegnala} />
          </div>
        </div>
      </div>
      <InfoPunteggio format={format} aperto={info} onChiudi={() => setInfo(false)} risposteStima={risposteStima} />
    </div>
  );
}
