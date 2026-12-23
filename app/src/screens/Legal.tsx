import { useEffect, useRef } from 'react';
import { Icona } from '../brand/icone/Icona';
import type { LegalSection } from '../types';
import { Screen, TopBar } from '../components/ui';
import { cn } from '../lib/utils';
import { LEGAL_DOCS, LEGAL_TABS } from '../legal';
import { ICONE_LEGALI } from './Footer';

const MISURA = 'mx-auto w-full max-w-[65ch]';
const TESTO = 'text-s2 leading-6 text-testo';

export default function Legal({ section, onBack, onSection }: {
  section: LegalSection;
  onBack: () => void;
  onSection: (s: LegalSection) => void;
}) {
  const doc = LEGAL_DOCS[section];
  const cima = useRef<HTMLDivElement>(null);

  // Esc chiude la pagina come la freccia indietro
  useEffect(() => {
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') onBack(); };
    document.addEventListener('keydown', tasto);
    return () => document.removeEventListener('keydown', tasto);
  }, [onBack]);

  // All'apertura e cambiando scheda si riparte dall'alto (solo il riquadro che scorre: scrollIntoView spostava anche la pagina e la testata)
  useEffect(() => {
    const riquadro = cima.current?.parentElement;
    if (riquadro) riquadro.scrollTop = 0;
  }, [section]);

  const vai = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ block: 'start' });

  const sid = (i: number) => `${section}-s${i}`;

  return (
    <Screen testata={<TopBar onBack={onBack} centro={<span className="truncate text-s2 font-bold text-testo">{doc.titolo}</span>} />}>
      <div ref={cima} aria-hidden="true" className="-mt-4" />
      <div className={cn(MISURA, 'flex flex-col gap-4 pb-6')}>
        <div role="tablist" aria-label="Documenti legali" className="grid grid-cols-3 gap-1 rounded-xl border border-linea bg-superficie-2 p-1 dark:bg-fondo">
          {LEGAL_TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={t.id === section}
              aria-controls="legal-pannello"
              onClick={() => onSection(t.id)}
              className={cn(
                'flex min-h-12 flex-col items-center justify-center rounded-xl px-1 py-2 text-s1 font-bold transition-colors duration-100',
                t.id === section
                  ? 'bg-superficie text-azione-testo shadow-sm dark:bg-superficie-2 dark:shadow-none'
                  : 'text-testo-tenue hover:text-testo'
              )}
            >
              <Icona nome={ICONE_LEGALI[t.id]} size={20} className="mb-0.5" />
              {t.label}
            </button>
          ))}
        </div>

        <article id="legal-pannello" data-testo-ok role="tabpanel" aria-labelledby={`tab-${section}`} className="flex flex-col gap-3">
          <h1 className="flex min-h-11 items-center text-s4 font-extrabold text-testo">{doc.titolo}</h1>
          <p className="text-s1 text-testo-tenue">Aggiornato il {doc.aggiornato}</p>

          <nav aria-label="Indice della pagina" className="rounded-2xl border border-linea bg-superficie">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-3 text-s2 font-bold text-testo [&::-webkit-details-marker]:hidden">
                <h2 className="flex items-center gap-2 text-s2 font-bold"><Icona nome="indice" size={20} />Indice <span className="font-normal text-testo-tenue">{doc.sezioni.length}</span></h2>
                <Icona nome="espandi" size={20} className="shrink-0 text-testo-tenue group-open:rotate-180" />
              </summary>
              <ol className="space-y-1 px-3 pb-3 text-s2">
                {doc.sezioni.map((s, i) => (
                  <li key={sid(i)}>
                    <button
                      type="button"
                      onClick={() => vai(sid(i))}
                      className="flex min-h-11 w-full items-center py-1 text-left font-semibold text-azione-testo hover:underline underline-offset-2"
                    >
                      {i + 1}. {s.titolo}
                    </button>
                  </li>
                ))}
              </ol>
            </details>
          </nav>

          {doc.sezioni.map((s, i) => (
            <section key={sid(i)} id={sid(i)} className="scroll-mt-4 border-t border-linea pt-5 mt-2">
              <h2 className="text-s3 font-extrabold text-testo">
                <span className="mr-2 text-azione-testo tabular-nums">{i + 1}.</span>{s.titolo}
              </h2>
              {s.paragrafi.map((p, j) => (
                <p key={j} className={cn(TESTO, 'mt-2')}>{p}</p>
              ))}
              {s.elenco && (
                <ul className={cn(TESTO, 'mt-2 list-disc space-y-2 pl-5 marker:text-testo-tenue')}>
                  {s.elenco.map((e, j) => <li key={j}>{e}</li>)}
                </ul>
              )}
            </section>
          ))}
        </article>
      </div>
    </Screen>
  );
}
