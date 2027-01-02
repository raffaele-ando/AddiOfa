import { useId, useState } from 'react';
import { Icona } from '../../brand/icone/Icona';
import type { LegalSection } from '../../types';
import { DIAGNOSTIC_QUESTIONS, DISCLAIMER, EXAM } from '../../config/offer';
import { questions } from '../../data/questions';
import { ICONE_LEGALI } from '../Footer';
import { FOCUS, Sezione, TitoloSezione } from './comune';
import { cn } from '../../lib/utils';

interface Voce { d: string; r: string; legale?: { sezione: LegalSection; testo: string } }

const VOCI: Voce[] = [
  {
    d: 'Quanto costa?',
    r: `Niente. AddiOFA è gratuita e senza password. Trovi ${questions.length} domande con spiegazione in italiano, lezioni, ripasso degli errori e statistiche. Le simulazioni sono illimitate: ${EXAM.questions} domande in ${EXAM.minutes} minuti.`,
  },
  {
    d: 'Cos’è il test di livello?',
    r: `Sono ${DIAGNOSTIC_QUESTIONS} domande che stimano la probabilità di superare il test. Poi il ripasso si adatta ai tuoi errori.`,
  },
  {
    d: 'Il risultato è una garanzia?',
    r: 'No. È una stima basata sulle tue risposte e non dice come andrà il test vero. Con le simulazioni diventa più precisa.',
  },
  {
    d: 'Dove sono i miei progressi?',
    r: 'I progressi restano nel tuo browser. Dalle Impostazioni li porti su un altro dispositivo. All’inizio ti chiediamo email del Politecnico e corso di studi. Il nome lo ricaviamo dall’email. Questi dati vanno a Project e ATLAS, che gestiscono il sito. Niente matricola, niente codice fiscale. Non vendiamo dati. C’è un solo consenso, a termini e privacy. Comprende classifica NOI, Agorà, Project ID e ATLAS.',
    legale: { sezione: 'privacy', testo: 'Privacy' },
  },
  {
    d: 'AddiOFA è un servizio del Politecnico di Milano?',
    r: `No. ${DISCLAIMER} Il test lo fai con il Politecnico o con l’ente che scegli, non con noi.`,
  },
];

function Domanda({ voce, aperta, onToggle, onOpenLegal }: { voce: Voce; aperta: boolean; onToggle(): void; onOpenLegal(s: LegalSection): void }) {
  const id = useId();
  return (
    <div className="overflow-hidden rounded-2xl border border-linea bg-superficie">
      <h3>
        <button
          type="button"
          aria-expanded={aperta}
          aria-controls={`${id}-p`}
          id={`${id}-b`}
          onClick={onToggle}
          className={cn('flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left text-s2 font-bold text-testo sm:px-6', FOCUS)}
        >
          <span data-testo-ok>{voce.d}</span>
          <Icona nome="espandi" size={20} className={cn('text-azione', aperta && 'rotate-180')} />
        </button>
      </h3>
      {/* la riga si apre subito; chiusa, il contenuto esce dal giro della tastiera con inert */}
      <div
        id={`${id}-p`}
        role="region"
        aria-labelledby={`${id}-b`}
        inert={!aperta}
        className={cn('grid', aperta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 sm:px-6">
            <p data-testo-ok className="text-s2 leading-6 text-testo">{voce.r}</p>
            {voce.legale && (
              <button type="button" onClick={() => onOpenLegal(voce.legale!.sezione)} className={cn('mt-1 inline-flex min-h-11 items-center gap-2 rounded-xl text-s2 font-bold text-azione-testo underline underline-offset-2', FOCUS)}>
                <Icona nome={ICONE_LEGALI[voce.legale!.sezione]} size={16} />{voce.legale.testo}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Faq({ onOpenLegal }: { onOpenLegal(s: LegalSection): void }) {
  const [aperta, setAperta] = useState<number | null>(0);
  return (
    <Sezione id="domande" titoloId="t-faq">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:sticky lg:top-[88px] lg:self-start">
          <TitoloSezione id="t-faq">Domande frequenti</TitoloSezione>
        </div>
        <div className="flex flex-col gap-3">
          {VOCI.map((v, i) => (
            <div key={v.d}>
              <Domanda voce={v} aperta={aperta === i} onToggle={() => setAperta(aperta === i ? null : i)} onOpenLegal={onOpenLegal} />
            </div>
          ))}
        </div>
      </div>
    </Sezione>
  );
}
