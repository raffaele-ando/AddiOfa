// Logica pura delle simulazioni: scelta delle domande e punteggio (un solo formato: EXAM in config/offer.ts). Usata da LocalProvider e dai test.
import type { Question } from '../types';
import { EXAM, type ExamFormat } from '../config/offer';
import { calculateSimilarity, shuffleArray } from './utils';

/**
 * Quante domande per livello: le stesse proporzioni del banco (A1, A2, B1), arrotondate col metodo dei resti più grandi.
 * Così due simulazioni hanno la stessa difficoltà (oggi 9 A1, 7 A2, 14 B1 su 30) invece di 8/11/11 una volta e 5/4/21 un'altra.
 */
export function quotePerLivello(pool: readonly Question[], n: number): Map<string, number> {
  const conta = new Map<string, number>();
  for (const q of pool) conta.set(q.level ?? '', (conta.get(q.level ?? '') ?? 0) + 1);
  const tot = pool.length || 1;
  const righe = [...conta.entries()].map(([lv, c]) => ({ lv, esatto: (c / tot) * n })).map(r => ({ ...r, intero: Math.floor(r.esatto) }));
  let resto = n - righe.reduce((s, r) => s + r.intero, 0);
  for (const r of [...righe].sort((a, b) => (b.esatto - b.intero) - (a.esatto - a.intero) || a.lv.localeCompare(b.lv))) { if (resto <= 0) break; r.intero++; resto--; }
  return new Map(righe.map(r => [r.lv, Math.min(r.intero, conta.get(r.lv) ?? 0)]));
}

/** Sceglie `format.questions` domande diverse tra loro (soglia di somiglianza 0,45, con ripiego), con una quota fissa per livello. */
export function selectExamQuestions(pool: Question[], format: Pick<ExamFormat, 'questions'> = EXAM): Question[] {
  const shuffled = shuffleArray(pool);
  const quote = quotePerLivello(pool, format.questions);
  const presi = new Map<string, number>();
  const selected: Question[] = [];
  const entra = (q: Question, conQuota: boolean, simili: boolean) => {
    if (selected.length >= format.questions) return;
    if (selected.some(s => s.id === q.id)) return; // lo stesso id due volte nel pool non entra due volte
    const lv = q.level ?? '';
    if (conQuota && (presi.get(lv) ?? 0) >= (quote.get(lv) ?? 0)) return;
    if (simili && selected.some(s => calculateSimilarity(s.prompt, q.prompt) > 0.45)) return;
    selected.push(q); presi.set(lv, (presi.get(lv) ?? 0) + 1);
  };
  for (const q of shuffled) entra(q, true, true);   // quota per livello e domande diverse
  for (const q of shuffled) entra(q, true, false);  // ripiego: quota, anche simili
  for (const q of shuffled) entra(q, false, false); // ripiego finale: qualunque
  return shuffleArray(selected);
}

/** Prepara una domanda: opzioni rimescolate, correctIndex aggiornato. */
export function prepareQuestion(q: Question): Question {
  const mixed = shuffleArray(q.options.map((text, i) => ({ text, isCorrect: i === q.correctIndex })));
  return { ...q, options: mixed.map(o => o.text), correctIndex: mixed.findIndex(o => o.isCorrect) };
}

export interface ExamScore {
  rawCorrect: number;
  wrong: number;
  omitted: number;
  score: number;   // = risposte esatte (nessuna penalità per le sbagliate)
  passed: boolean; // rawCorrect >= soglia
}

export function scoreExam(questions: Question[], answers: Record<string, number | null | undefined>, format: Pick<ExamFormat, 'passMark'> = EXAM): ExamScore {
  let rawCorrect = 0, wrong = 0, omitted = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (a === null || a === undefined) omitted++;
    else if (a === q.correctIndex) rawCorrect++;
    else wrong++;
  }
  return { rawCorrect, wrong, omitted, score: rawCorrect, passed: rawCorrect >= format.passMark };
}
