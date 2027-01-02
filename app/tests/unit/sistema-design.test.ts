// Guardia del sistema di design (docs/design/SISTEMA.md): fallisce se nel codice tornano valori fuori dalla scala.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SRC = join(import.meta.dirname, '../../src');
const file = (readdirSync(SRC, { recursive: true }) as string[]).filter(f => f.endsWith('.tsx') && !f.includes('BrandKit')).map(f => join(SRC, f));
const testi = file.map(f => ({ nome: relative(SRC, f), testo: readFileSync(f, 'utf8') }));

/** Righe che contengono `rx`, tolti i commenti e i file esclusi. */
function trova(rx: RegExp, esclusi: string[] = []): string[] {
  return testi.filter(t => !esclusi.some(e => t.nome.includes(e))).flatMap(t => t.testo.split('\n')
    .map((riga, i) => ({ riga, i })).filter(({ riga }) => !/^\s*(\/\/|\/?\*)/.test(riga) && rx.test(riga)).map(({ riga, i }) => `${t.nome}:${i + 1} ${riga.match(rx)![0]}`));
}
const zero = (nome: string, righe: string[]) => assert.deepEqual(righe, [], nome);

test('interlinee: arrivano dal token, solo leading-none e leading-6 (prosa)', () => {
  zero('leading', trova(/\bleading-(?!none\b|6\b)[\w[\].-]+/, ['landing/', 'hero/', 'Navigazione']));
});
test('spazi sulla griglia da 4 px (2 px solo per allineare a occhio)', () => {
  zero('mezzi passi', trova(/(?<![\w-])-?(gap|gap-x|gap-y|space-y|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-[1-9]\d*\.5\b/));
  zero('px liberi', trova(/(?<![\w-])-?(gap|p|px|py|pt|pb|pl|pr|m|mt|mb|ml|mr)-\[\d+px\]/, ['hero/']));
});
test('icone 16, 20, 24 (32 e 44 solo negli stati grandi)', () => {
  zero('icone', trova(/<Icona [^>]*size=\{(?!16\}|20\}|24\}|32\}|44\})\d+\}/));
});
test('un solo kit di illustrazioni e niente nuvola triste', () => {
  zero('kit', trova(/kit(=|: )["'{]+kit-(luminoso|rosso)/, ['brand/']));
  zero('vuoto', trova(/nome(=|: )["']vuoto["']/));
});
test('le card non hanno ombra: solo ciò che sta sopra la pagina', () => {
  zero('ombre', trova(/rounded-(xl|2xl) border border-linea bg-superficie[^'"`]*\bshadow-(sm|md)/));
});
test('i colori delle fasce non decorano: tempo, badge e modi di studio sono blu', () => {
  zero('tempo', trova(/icona(=|: )["']tempo["'],? (tono(=|: )["'](medio|alto|basso))/));
  zero('livelli', trova(/B1: 'medio'/));
});

// ---- Colori: i valori di index.css rispettano le regole scritte in docs/design/SISTEMA.md ----
const css = readFileSync(join(SRC, 'index.css'), 'utf8');
const taglio = css.indexOf('\n.dark {');
const leggi = (s: string) => Object.fromEntries([...s.matchAll(/--color-([\w-]+): (#[0-9A-F]{6});/gi)].map(m => [m[1], m[2]]));
const chiaro = leggi(css.slice(0, taglio)), scuro = { ...chiaro, ...leggi(css.slice(taglio)) };
const lineare = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
const luce = (h: string) => { const [r, g, b] = lineare(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrasto = (a: string, b: string) => { const [x, y] = [luce(a), luce(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
/** Intensità percepita (croma OKLCH). */
function croma(h: string): number {
  const [r, g, b] = lineare(h);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return Math.hypot(1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s);
}
for (const [tema, c] of [['chiaro', chiaro], ['scuro', scuro]] as const) {
  test(`colori, tema ${tema}: contrasti WCAG (testo 4,5:1; barre, punti e icone 3:1)`, () => {
    const sotto: string[] = [];
    const prova = (a: string, b: string, min: number) => { const v = contrasto(c[a], c[b]); if (v < min) sotto.push(`${a} su ${b}: ${v.toFixed(2)}`); };
    for (const f of ['fondo', 'superficie', 'superficie-2']) {
      for (const t of ['testo', 'testo-tenue', 'azione-testo', 'basso-testo', 'alto-testo', 'medio-testo', 'errore-testo']) prova(t, f, 4.5);
    }
    for (const f of ['fondo', 'superficie']) for (const t of ['azione', 'basso', 'medio-barra', 'alto', 'errore', 'oro', 'bordo-campo']) prova(t, f, 3);
    for (const t of ['basso', 'medio', 'alto']) prova(`${t}-su`, `${t}-pieno`, 4.5);
    prova('azione-su', 'azione', 4.5); prova('errore-su', 'errore', 4.5);
    zero('contrasti', sotto);
  });
  test(`colori, tema ${tema}: gli esiti sono una famiglia e i grigi restano grigi`, () => {
    const esiti = ['basso', 'medio', 'alto'].map(n => croma(c[n]));
    assert.ok(Math.max(...esiti) - Math.min(...esiti) <= 0.05, `intensità ${esiti.map(v => v.toFixed(3))}`);
    for (const n of ['fondo', 'superficie', 'superficie-2', 'linea', 'tacca']) assert.ok(croma(c[n]) <= 0.012, `${n} è colorato: ${croma(c[n]).toFixed(3)}`);
    assert.equal(c.basso, c.errore, 'un solo rosso');
  });
}
test('colori, tema scuro: ogni superficie stacca da quella sotto', () => {
  assert.ok(contrasto(scuro.superficie, scuro.fondo) >= 1.14); assert.ok(contrasto(scuro['superficie-2'], scuro.superficie) >= 1.18);
});
test('stati dei pulsanti: una regola sola in brand.css, nessun hover:bg-* nei componenti', () => {
  zero('hover', trova(/(?<![\w-])hover:bg-/, ['brand/']));
});
test('pezzi comuni: un solo foglio a comparsa e un solo tasto tondo con icona (screens/extra/ui.tsx)', () => {
  const pezzi = ['screens/extra/ui.tsx', 'brand/'];
  zero('foglio', trova(/role="(alert)?dialog"[^>]*aria-modal|aria-modal/, [...pezzi, 'components/ConfirmDialog.tsx', 'components/Onboarding.tsx']));
  // il menu della landing ha `aria-expanded`: è un comando diverso
  const tondo = testi.filter(t => ![...pezzi, 'screens/landing/Barra.tsx'].some(e => t.nome.includes(e)))
    .flatMap(t => [...t.testo.matchAll(/<button\b(?:(?!<\/?button)[\s\S])*?\b(?:h-11 w-11|w-11 h-11)\b/g)].map(m => `${t.nome}:${t.testo.slice(0, m.index).split('\n').length}`));
  zero('tasto tondo', tondo);
});
