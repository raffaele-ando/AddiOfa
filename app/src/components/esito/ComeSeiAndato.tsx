// «Come sei andato»: la stessa sezione nell'esito appena consegnato e nel dettaglio di una simulazione svolta (una sola struttura).
// Per livello (A1, A2, B1) e per argomento (dal più debole), con barra e «esatte/totale». Le azioni comuni: «Vedi le correzioni» e «Fai un'altra simulazione».
import { cn } from '../../lib/utils';
import { useState } from 'react';
import { Icona } from '../../brand/icone/Icona';
import { playTapSound } from '../../lib/audio';
import { nomeArgomento } from '../../lib/studio/nomiArgomenti';
import { Barra, COLORE_DATO } from '../home/comune';

/** Una domanda della prova: livello, argomento (o categoria) e se la risposta era esatta. */
export interface RigaProva { livello?: string; argomento?: string; esatta: boolean }

interface Gruppo { nome: string; esatte: number; totale: number; percento: number }

function raggruppa(righe: RigaProva[], chiave: (r: RigaProva) => string | undefined): Gruppo[] {
  const m = new Map<string, { c: number; t: number }>();
  for (const r of righe) {
    const k = chiave(r);
    if (!k) continue;
    const v = m.get(k) ?? { c: 0, t: 0 };
    v.t++; if (r.esatta) v.c++;
    m.set(k, v);
  }
  return [...m.entries()].map(([nome, v]) => ({ nome, esatte: v.c, totale: v.t, percento: Math.round((v.c / v.t) * 100) }));
}

const ARGOMENTI_VISIBILI = 5;

function Righe({ gruppi, nome }: { gruppi: Gruppo[]; nome: (g: Gruppo) => string }) {
  return (
    <ul className="flex flex-col gap-3">
      {gruppi.map(g => (
        <li key={g.nome}>
          <div className="flex items-baseline justify-between gap-3 text-s2">
            <span data-testo-ok className="min-w-0 break-words font-semibold text-testo">{nome(g)}</span>
            <span className="shrink-0 font-bold tabular-nums text-testo">{g.esatte}/{g.totale}</span>
          </div>
          <div className="mt-2" role="progressbar" aria-valuemin={0} aria-valuemax={g.totale} aria-valuenow={g.esatte} aria-label={`${nome(g)}: ${g.esatte} su ${g.totale}`}>
            <Barra valore={g.esatte > 0 ? Math.max(3, g.percento) : 0} colore={COLORE_DATO} alta={8} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ComeSeiAndato({ righe }: { righe: RigaProva[] }) {
  const [tutti, setTutti] = useState(false);
  const livelli = raggruppa(righe, r => r.livello).sort((a, b) => a.nome.localeCompare(b.nome));
  const argomenti = raggruppa(righe, r => r.argomento).sort((a, b) => a.percento - b.percento || b.totale - a.totale || a.nome.localeCompare(b.nome));
  if (livelli.length === 0 && argomenti.length === 0) return null;
  const visibili = tutti ? argomenti : argomenti.slice(0, ARGOMENTI_VISIBILI);
  return (
    <section aria-labelledby="titolo-come" className="flex flex-col gap-3 rounded-2xl border border-linea bg-superficie p-4 text-left">
      <h3 id="titolo-come" className="text-s3 font-bold text-testo">Come sei andato</h3>
      {livelli.length > 0 && (
        <div className="flex flex-col gap-3">
          <h4 className="text-s1 font-semibold text-testo-tenue">Per livello</h4>
          <Righe gruppi={livelli} nome={g => `Livello ${g.nome}`} />
        </div>
      )}
      {argomenti.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-linea pt-3">
          <h4 className="text-s1 font-semibold text-testo-tenue">Per argomento, dal più debole</h4>
          <Righe gruppi={visibili} nome={g => nomeArgomento(g.nome)} />
          {argomenti.length > ARGOMENTI_VISIBILI && (
            <button type="button" onClick={() => { playTapSound(); setTutti(v => !v); }} aria-expanded={tutti}
              className="brand-premibile -mb-4 flex min-h-11 w-full items-center justify-center gap-2 border-t border-linea text-s2 font-bold text-azione-testo">
              <Icona nome="espandi" size={20} className={tutti ? 'rotate-180' : undefined} />{tutti ? 'Mostra meno argomenti' : `Mostra tutti i ${argomenti.length} argomenti`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

/** Le due azioni sotto il risultato, uguali nell'esito e nel dettaglio: le correzioni (sotto, a un tocco) e una nuova prova. */
export function AzioniEsito({ onCorrezioni, onNuova }: { onCorrezioni?: () => void; onNuova?: () => void }) {
  return (
    <div className={cn('grid gap-3', onCorrezioni && onNuova ? 'sm:max-w-[732px] sm:grid-cols-2' : 'sm:max-w-[360px]')}>
      {onCorrezioni && <button type="button" onClick={() => { playTapSound(); onCorrezioni(); }}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-azione text-s2 font-bold text-azione-su transition-colors duration-100 hover:bg-azione-scuro">
        <Icona nome="correzioni" size={20} />Vedi le correzioni
      </button>}
      {onNuova && (
        <button type="button" onClick={() => { playTapSound(); onNuova(); }}
          className={cn('flex min-h-12 items-center justify-center gap-2 rounded-xl text-s2 font-bold transition-colors duration-100', onCorrezioni ? 'border border-tacca bg-superficie text-testo hover:bg-superficie-2' : 'bg-azione text-azione-su hover:bg-azione-scuro')}>
          <Icona nome="simulazioni" size={20} />Fai un'altra simulazione
        </button>
      )}
    </div>
  );
}
