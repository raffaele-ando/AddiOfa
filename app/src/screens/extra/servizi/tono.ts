// Testo di accento per tono e soglia «da ripassare». Le accuratezze si disegnano in blu, con il numero accanto (docs/design/SISTEMA.md).
import type { Tono } from '../ui';

/** Sotto questa percentuale un argomento è «da ripassare». */
export const SOGLIA_DA_RIPASSARE = 50;

/** Classe del testo (leggibile su fondo chiaro e tinta) del tono, o grigio. */
export const TESTO_TONO: Record<Tono | 'nessuno', string> = {
  alto: 'text-alto-testo', medio: 'text-medio-testo', basso: 'text-basso-testo', azione: 'text-azione-testo', viola: 'text-viola-testo', nessuno: 'text-testo-tenue',
};
