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
