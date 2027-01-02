// Funzioni condivise da converti-da-ts, trova-duplicati, genera e valida (solo Node, nessuna dipendenza).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export type Livello = 'A1' | 'A2' | 'B1';
/** Una domanda come è scritta in contenuti/domande/. */
export interface Domanda {
  id: string; prompt: string; options: string[]; correctIndex: number; explanation?: string;
  category: string; level: Livello; grammarTopic: string; stato?: string; core?: boolean;
}
export interface Argomento {
  id: string; titolo: string; livello: Livello; grammarTopic: string; inCheatSheet: boolean; voceCheatSheet: string | null; domande: string[];
}
/** Una scheda di contenuti/teoria/ (schema in contenuti/teoria/SCHEMA.md). */
export interface Scheda {
  id: string; titolo: string; livello: Livello; regola: string[];
  esempi: { en: string; it: string }[]; errori: { sbagliato: string; giusto: string; perche: string }[];
  consiglio: string; domande: string[];
}
/** Il messaggio di un errore preso con catch, di qualunque tipo sia. */
export const messaggio = (e: unknown): string => (e instanceof Error ? e.message : String(e));

export const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIR_DOMANDE = path.join(RADICE, 'contenuti', 'domande');
export const DIR_SPIEGAZIONI = path.join(RADICE, 'contenuti', 'spiegazioni');
export const DIR_TEORIA = path.join(RADICE, 'contenuti', 'teoria');
export const SOGLIA_SIMILARITA = 0.6;

/** Stessa funzione di app/src/lib/utils.ts (calculateSimilarity): se cambia là, cambia anche qui. */
const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'have', 'has', 'had',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'choose', 'correct', 'sentence', 'translation',
  'which', 'complete', 'translate', 'and', 'or', 'but', 'if', 'by', 'from', 'as', 'about',
]);
const tokenize = (s: string): Set<string> => new Set(
  s.toLowerCase().replace(/[^\w\s]|_/g, '').split(/\s+/).filter((w) => w.length > 0 && !STOP.has(w)),
);
export function calculateSimilarity(str1: string, str2: string): number {
  const set1 = tokenize(str1);
  const set2 = tokenize(str2);
  if (set1.size === 0 && set2.size === 0) return 0;
  let intersection = 0;
  for (const w of set1) if (set2.has(w)) intersection++;
  return intersection / (set1.size + set2.size - intersection);
}
export const contenutoToken = (s: string): number => tokenize(s).size;

/** Somiglianza tra due domande: la più alta tra il solo testo e testo + opzioni (cattura le versioni "a vuoto" della stessa frase). */
export function somiglianzaDomande(a: Domanda, b: Domanda): number {
  const sp = contenutoToken(a.prompt) >= 2 && contenutoToken(b.prompt) >= 2 ? calculateSimilarity(a.prompt, b.prompt) : 0;
  const testo = (q: Domanda) => `${q.prompt} ${q.options.join(' ')}`;
  const sc = calculateSimilarity(testo(a), testo(b));
  return Math.max(sp, sc);
}

export const numeroId = (id: string): number => Number(String(id).replace(/^q0*/, ''));
/** Normalizza "q001" in "q1" (le chiavi delle spiegazioni possono arrivare con gli zeri). */
export const idCanonico = (id: string): string => 'q' + numeroId(id);

export function leggiJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
}
export function scriviJson(file: string, dati: unknown): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(dati, null, 2) + '\n');
}

const reBlocco = /^q\d+-q\d+\.json$/;
export function fileBlocchi(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => reBlocco.test(f)).sort().map((f) => path.join(dir, f));
}

export function leggiDomande(): Domanda[] {
  const out: Domanda[] = [];
  for (const f of fileBlocchi(DIR_DOMANDE)) out.push(...leggiJson<Domanda[]>(f));
  return out;
}

/** Spiegazioni: { id canonico -> testo } da tutti i blocchi; segnala chiavi doppie. */
export function leggiSpiegazioni(): { mappa: Record<string, string>; doppie: string[] } {
  const mappa: Record<string, string> = {};
  const doppie: string[] = [];
  for (const f of fileBlocchi(DIR_SPIEGAZIONI)) {
    for (const [k, v] of Object.entries(leggiJson<Record<string, string>>(f))) {
      const id = idCanonico(k);
      if (id in mappa) doppie.push(id);
      mappa[id] = v;
    }
  }
  return { mappa, doppie };
}

export function leggiArgomenti(): Argomento[] {
  return leggiJson(path.join(DIR_TEORIA, 'argomenti.json'));
}

/** Schede di teoria: tutti i .json in teoria/ tranne argomenti.json. */
export function leggiSchedeTeoria(): Scheda[] {
  if (!fs.existsSync(DIR_TEORIA)) return [];
  const schede: Scheda[] = [];
  for (const f of fs.readdirSync(DIR_TEORIA).sort()) {
    if (!f.endsWith('.json') || f === 'argomenti.json') continue;
    const dati = leggiJson<Scheda | Scheda[]>(path.join(DIR_TEORIA, f));
    if (Array.isArray(dati)) schede.push(...dati);
    else schede.push(dati);
  }
  return schede;
}

export const duplicataDi = (stato: unknown): string | null => (typeof stato === 'string' && stato.startsWith('duplicata-di:') ? stato.slice(13) : null);
