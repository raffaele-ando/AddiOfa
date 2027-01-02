// Testi per chi usa l'app: le regole di docs/design/TESTI.md che si possono controllare da sole (lunghezza, glossario, tono, apostrofi).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { questions } from '../../src/data/questions';
import { theoryTopics } from '../../src/data/theory';

const SRC = path.resolve('src');
interface Testo { dove: string; testo: string }

const TECNICO = /(\b(flex|grid|inline|block|absolute|relative|outline|rounded|border|shrink)\b.*-|\b(px|py|mt|mb|text-s|bg|ring|font)-|^M\d|=>|gradient|color-mix|solid var|noopener|^0 0 )/;

/** Testi dei componenti: testo JSX e stringhe con almeno due parole. Fuori i commenti, le classi, gli import e la pagina interna del marchio. */
function testiInterfaccia(): Testo[] {
  const out: Testo[] = [];
  const visita = (dir: string) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) { if (!/(brand|data)$/.test(p)) visita(p); continue; }
      if (!/\.tsx?$/.test(f) || /BrandKit/.test(f)) continue;
      const sf = ts.createSourceFile(p, fs.readFileSync(p, 'utf8'), ts.ScriptTarget.Latest, true, f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
      const nodo = (n: ts.Node) => {
        let t: string | null = null;
        if (ts.isJsxText(n)) t = n.text;
        else if (ts.isTemplateExpression(n)) t = n.head.text + n.templateSpans.map(s => `{}${s.literal.text}`).join('');
        else if ((ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) && !ts.isImportDeclaration(n.parent)) t = n.text;
        if (t !== null && n.parent && ts.isJsxAttribute(n.parent) && /^(className|id|href|type|style|d|rel)$/.test(n.parent.name.getText())) t = null;
        // parole che si possono cercare nell'aiuto: non si vedono mai
        if (n.parent && ts.isPropertyAssignment(n.parent) && n.parent.name.getText() === 'chiavi') t = null;
        t = t?.replace(/\s+/g, ' ').trim() ?? null;
        if (t && /[a-zàèéìòù]{2,} [a-zàèéìòù]/i.test(t) && !TECNICO.test(t)) out.push({ dove: `${path.relative(SRC, p)}:${sf.getLineAndCharacterOfPosition(n.getStart()).line + 1}`, testo: t });
        ts.forEachChild(n, nodo);
      };
      nodo(sf);
    }
  };
  visita(SRC);
  return out;
}

const interfaccia = testiInterfaccia();
const studio: Testo[] = [
  ...questions.map(q => ({ dove: q.id, testo: q.explanation })),
  ...theoryTopics.flatMap(t => JSON.stringify(t).match(/"(?:[^"\\]|\\.)*"/g)!.map(s => ({ dove: t.id, testo: JSON.parse(s) as string }))),
];
const frasi = (t: string) => t.split(/(?<=[.!?])\*?\s+/);
const parole = (f: string) => f.split(/\s+/).filter(p => /[\p{L}\p{N}{]/u.test(p)).length;
const nessuno = (regola: string, trovati: string[]) => assert.deepEqual(trovati, [], `${regola}:\n  ${trovati.join('\n  ')}`);

test('testi: si leggono davvero i file (la prova non passa a vuoto)', () => {
  assert.ok(interfaccia.length > 700, String(interfaccia.length));
});

test('testi: nessuna frase oltre 25 parole, nell\'app e nei contenuti di studio', () => {
  nessuno('frase lunga', [...interfaccia, ...studio].flatMap(x => frasi(x.testo).filter(f => parole(f) > 25).map(f => `${x.dove} (${parole(f)}) ${f}`)));
});

test('testi: un nome per cosa (glossario di TESTI.md)', () => {
  const vietate = /\b(quiz|diagnostic[oa]|login|duell\w+|prontuario|sched[ae] di teoria|registrazione|partita|risposte giuste|risposta giusta|risposte corrette|vuote)\b/i;
  nessuno('fuori glossario', interfaccia.filter(x => vietate.test(x.testo)).map(x => `${x.dove} ${x.testo}`));
});

test('testi: niente burocratese, «clicca», esclamativi, maschile sottinteso', () => {
  const vietate = /\b(effettua\w*|usufrui\w*|visualizza\w*|inerent\w*|mediante|suddett\w+|nonché|clicca\w*|cliccando|per favore|sei sicuro|sei andato|sei pronto|ti senti pronto|esentato|esserne sicuro|test preparato)\b|!(?!=)|\be\/o\b/i;
  nessuno('parole da evitare', interfaccia.filter(x => vietate.test(x.testo)).map(x => `${x.dove} ${x.testo}`));
});

test('testi: apostrofo curvo in tutta l\'interfaccia', () => {
  nessuno('apostrofo dritto', interfaccia.filter(x => /\p{L}'\p{L}/u.test(x.testo)).map(x => `${x.dove} ${x.testo}`));
});
