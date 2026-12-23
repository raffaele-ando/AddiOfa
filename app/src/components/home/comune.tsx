import { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { formatPunteggio, type IntervalloStima } from '../../lib/diagnostic';
import { REAL_TEST_PASS_MARK } from '../../config/offer';
import type { Livello } from './stima';

/** Le barre di accuratezza sono dati: blu, con il numero accanto. Rosso, giallo e verde restano agli esiti (docs/design/SISTEMA.md). */
export const COLORE_DATO = 'var(--color-azione)';

/** Carta: superficie bianca (in scuro la superficie) con il filo, sul fondo grigio-azzurro di tutte le pagine (una sola regola). Ferma. */
export function Carta({ className, children, tinta }: { className?: string; children: ReactNode; tinta?: string }) {
  return (
    <section
      className={cn('rounded-2xl', tinta ?? 'border border-linea bg-superficie', className)}>
      {children}
    </section>
  );
}

/** Colore pieno di una fascia della probabilità, per i punti dei grafici. */
export const PIENO_FASCIA: Record<Livello, string> = {
  basso: 'var(--color-basso)',
  medio: 'var(--color-medio-barra)',
  alto: 'var(--color-alto)',
};


/** Barra di avanzamento: la larghezza è subito quella finale. */
export function Barra({ valore, colore, alta = 8, sfondo }: { valore: number; colore: string; alta?: number; sfondo?: string }) {
  return (
    <div className={cn('rounded-full overflow-hidden', sfondo ?? 'bg-linea dark:bg-tacca')} style={{ height: alta }}>
      <div className="h-full rounded-full" style={{ background: colore, width: `${Math.max(0, Math.min(100, valore))}%` }} />
    </div>
  );
}

/** Sotto questo numero di risposte la stima è larga: accanto alla percentuale si mostra anche il punteggio probabile su 30. */
export const RISPOSTE_PER_STIMA_STRETTA = 90;

/**
 * Una riga piccola e onesta sotto la percentuale: l'intervallo all'80 % del punteggio al test (intervalloStima).
 * Con poche risposte la percentuale da sola è larga (con 8 su 10 va da meno di 1 a 91 %): il punteggio dice di più.
 */
export function RigaIntervallo({ intervallo, className }: { intervallo: IntervalloStima; className?: string }) {
  return (
    <p className={cn('text-s1 text-testo-tenue text-center', className)}>
      Punteggio probabile al test: <span className="font-bold whitespace-nowrap">{formatPunteggio(intervallo)}</span> (soglia {REAL_TEST_PASS_MARK}).
    </p>
  );
}

/** La regola di "domanda imparata" (isLearned in lib/spacedRepetition.ts), scritta una volta sola per tutta l'app. */
export const REGOLA_IMPARATA = 'Una domanda conta come imparata quando l’hai risposta bene due volte, a distanza di almeno mezza giornata.';
