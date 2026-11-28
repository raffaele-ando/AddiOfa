// Il quiz a tempo in corso, uno solo per la simulazione (30 domande, 15 minuti) e per le sfide (10 domande, 5 minuti):
// testata con «Esci», tempo e «Consegna», barra delle risposte date, la domanda con le opzioni A–D (OpzioneRisposta) e, in basso,
// frecce e la pillola «Domanda N di M» che apre il foglio con la griglia (risposte, saltate, da vedere). Solo disegno: tempo, risposte e consegna li tiene chi lo usa.
import { useState, type ReactNode } from 'react';
import type { PublicQuestion } from '../../access/provider';
import { Icona } from '../../brand/icone/Icona';
import { playTapSound } from '../../lib/audio';
import { cn } from '../../lib/utils';
import { FoglioInfo } from '../../screens/extra/ui';
import { OpzioneRisposta, TestoDomanda } from '../../screens/extra/studio/comune';

export interface PropsQuiz {
  domande: PublicQuestion[];
  risposte: Record<string, number>;
  indice: number;
  /** Indici delle domande già viste (per distinguere «saltata» da «da vedere»). */
  viste: ReadonlySet<number>;
  /** Secondi che restano. */
  restano: number;
  /** Da quanti secondi il tempo diventa ambra e poi corallo. */
  avviso: { ambra: number; corallo: number };
  onScegli: (idDomanda: string, opzione: number) => void;
  onVai: (indice: number) => void;
  onEsci: () => void;
  onConsegna: () => void;
  /** Nome accessibile della X (es. «Esci dalla simulazione»). */
  etichettaEsci: string;
  /** Una riga sopra la domanda (es. «Sfida del giorno»). */
  etichetta?: ReactNode;
}

export default function QuizInCorso({ domande, risposte, indice, viste, restano, avviso, onScegli, onVai, onEsci, onConsegna, etichettaEsci, etichetta }: PropsQuiz) {
  const [griglia, setGriglia] = useState(false);
  const domanda = domande[indice];
  if (!domanda) return null;
  const date = Object.keys(risposte).length;
  const m = Math.floor(restano / 60), s = restano % 60;
  const tempo = `${m}:${String(s).padStart(2, '0')}`;
  const ambra = restano <= avviso.ambra, corallo = restano <= avviso.corallo;
  const stato = (i: number): 'risposta' | 'saltata' | 'da-vedere' =>
    risposte[domande[i].id] !== undefined ? 'risposta' : (viste.has(i) && i !== indice ? 'saltata' : 'da-vedere');
  const nSaltate = domande.filter((_, i) => stato(i) === 'saltata').length;
  const nDaVedere = Math.max(0, domande.length - date - nSaltate);
  const vaiA = (i: number) => { setGriglia(false); onVai(i); };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-superficie transition-colors duration-100">
      <header className="shrink-0 border-b border-linea">
        <div className="contenuto-stretto flex flex-col gap-2 px-2 pb-3 pt-2 sm:px-4">
          <div className="flex items-center justify-between">
            <button type="button" onClick={onEsci} aria-label={etichettaEsci} className="grid h-11 w-11 place-items-center rounded-full text-testo-tenue transition-colors duration-100 hover:text-testo">
              <Icona nome="chiudi" size={24} />
            </button>
            <div role="timer" aria-label="Tempo rimasto"
              className={cn('flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-s2 font-bold tabular-nums transition-colors duration-100',
                corallo ? 'bg-basso-tinta text-basso-testo' : ambra ? 'bg-medio-tinta text-medio-testo' : 'bg-superficie-2 text-testo')}>
              <Icona nome="tempo" size={18} /> {tempo}
            </div>
            <button type="button" onClick={onConsegna}
              className="inline-flex h-11 items-center rounded-xl border border-azione/60 px-4 text-s1 font-bold text-azione-testo transition-colors duration-100 hover:bg-azione-tinta">
              Consegna
            </button>
          </div>
          <div className="flex items-center gap-3 px-1">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-tacca" role="presentation">
              <div className="h-full rounded-full bg-azione" style={{ width: `${(date / domande.length) * 100}%` }} />
            </div>
            <span className="shrink-0 text-s1 font-semibold tabular-nums text-testo-tenue">{date === 1 ? '1 risposta' : `${date} risposte`} su {domande.length}</span>
          </div>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto scrollbar-hide">
        <div className="contenuto-stretto flex flex-col px-5 pb-4 pt-5">
          {etichetta && <div className="mb-2 text-s1 font-semibold text-testo-tenue">{etichetta}</div>}
          <h2 data-testo-ok aria-label={`Domanda ${indice + 1} di ${domande.length}: ${domanda.prompt}`} className="mb-5 text-s3 font-bold leading-snug text-testo sm:text-s4">
            <TestoDomanda testo={domanda.prompt} />
          </h2>
          <div className="grid grid-cols-1 gap-2.5">
            {domanda.options.map((opt, i) => (
              <OpzioneRisposta key={i} lettera={String.fromCharCode(65 + i)} testo={opt}
                stato={risposte[domanda.id] === i ? 'scelta' : 'neutra'} onClick={() => onScegli(domanda.id, i)} />
            ))}
          </div>
        </div>
      </main>

      <div className="shrink-0 border-t border-linea bg-superficie">
        <div className="contenuto-stretto flex items-center justify-between gap-2 px-3 py-3 sm:px-4">
          <button type="button" onClick={() => onVai(indice - 1)} disabled={indice === 0} aria-label="Domanda precedente"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-testo transition-colors duration-100 hover:bg-linea disabled:opacity-30">
            <Icona nome="indietro" size={28} />
          </button>
          <button type="button" onClick={() => { playTapSound(); setGriglia(true); }} aria-haspopup="dialog"
            className="inline-flex h-12 min-w-0 max-w-[240px] flex-1 items-center justify-center gap-2 rounded-xl border border-tacca bg-superficie-2 px-3 text-s2 font-bold tabular-nums text-testo transition-colors duration-100 hover:bg-linea">
            Domanda {indice + 1} di {domande.length}<Icona nome="espandi" size={18} className="text-testo-tenue" />
          </button>
          <button type="button" onClick={() => onVai(indice + 1)} disabled={indice === domande.length - 1} aria-label="Domanda successiva"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-testo transition-colors duration-100 hover:bg-linea disabled:opacity-30">
            <Icona nome="avanti" size={28} />
          </button>
        </div>
      </div>

      {/* Griglia delle domande: tessere da 48 px, con stato (risposta, saltata, da vedere) detto anche a parole */}
      <FoglioInfo aperto={griglia} onChiudi={() => setGriglia(false)} titolo="Vai a una domanda">
        <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-s1 font-semibold text-testo">
          <li className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-4 w-4 rounded-xl border-2 border-azione bg-azione" />Risposte <span className="tabular-nums">{date}</span></li>
          <li className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-4 w-4 rounded-xl border-2 border-dashed border-medio-numero bg-medio-tinta" />Saltate <span className="tabular-nums">{nSaltate}</span></li>
          <li className="inline-flex items-center gap-1.5"><span aria-hidden="true" className="h-4 w-4 rounded-xl border-2 border-tacca bg-superficie-2" />Da vedere <span className="tabular-nums">{nDaVedere}</span></li>
        </ul>
        <div role="group" aria-label="Domande" className={cn('grid gap-2', domande.length <= 10 ? 'grid-cols-5' : 'grid-cols-6')}>
          {domande.map((q, i) => {
            const st = stato(i);
            const corrente = i === indice;
            return (
              <button key={q.id} type="button" onClick={() => vaiA(i)} aria-current={corrente ? 'true' : undefined}
                aria-label={`Domanda ${i + 1}: ${st === 'risposta' ? 'risposta data' : st === 'saltata' ? 'saltata' : corrente ? 'quella di ora' : 'da vedere'}`}
                className={cn('grid h-12 w-full place-items-center rounded-xl border-2 text-s2 font-bold tabular-nums transition-colors duration-100',
                  st === 'risposta' && 'border-azione bg-azione text-azione-su',
                  st === 'saltata' && 'border-dashed border-medio-numero bg-medio-tinta text-medio-testo',
                  st === 'da-vedere' && 'border-tacca bg-superficie-2 text-testo',
                  corrente && 'outline outline-2 outline-offset-2 outline-testo')}>
                {i + 1}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => { setGriglia(false); onConsegna(); }}
          className="mt-5 flex h-[52px] w-full items-center justify-center rounded-xl border border-azione/60 text-s2 font-bold text-azione-testo transition-colors duration-100 hover:bg-azione-tinta">
          Consegna
        </button>
      </FoglioInfo>
    </div>
  );
}
