// Copia in app/src/brand/essenziali/ solo la grafica che l'app spedisce davvero (illustrazioni pulite, glifi, logo).
// Le sorgenti restano in grafica/brand/; rilanciare dopo ogni modifica alle illustrazioni o al logo. Uso: npm run grafica:sync
// Prima di copiare, le sorgenti vanno aggiornate (da grafica/): blu_da_rosso.py, porta_in_disegni.py, scuro_svg.py (vedi grafica/strumenti/brand/README.md).
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, globSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEST = join(RADICE, 'app/src/brand/essenziali');
const BRAND = join(RADICE, 'grafica/brand');
const LOGO = join(RADICE, 'grafica/strumenti/brand/logo/addiofa-logo.svg');

const esegui = (programma: string, script: string, ...argomenti: string[]): void => {
  execFileSync(programma, [join(RADICE, 'tools', script), ...argomenti], { stdio: 'inherit' });
};
const copiaIn = (cartella: string, ...file: string[]): void => {
  mkdirSync(join(DEST, cartella), { recursive: true });
  for (const f of file) copyFileSync(f, join(DEST, cartella, f.slice(f.lastIndexOf('/') + 1)));
};

// si rifanno solo le cartelle di disegni, glifi e logo; hero, landing e icone si sovrascrivono più sotto (non si svuota tutto: altri lavori li toccano)
for (const c of ['disegni', 'glifi', 'logo']) {
  rmSync(join(DEST, c), { recursive: true, force: true });
  mkdirSync(join(DEST, c), { recursive: true });
}
// illustrazioni ridisegnate pulite (chiare e scure), senza i file .maglie.svg (3 MB di lavoro intermedio)
for (const f of globSync('**/*.svg', { cwd: join(BRAND, 'disegni') })) {
  if (f.endsWith('.maglie.svg')) continue;
  mkdirSync(dirname(join(DEST, 'disegni', f)), { recursive: true });
  copyFileSync(join(BRAND, 'disegni', f), join(DEST, 'disegni', f));
}
cpSync(join(BRAND, 'glifi'), join(DEST, 'glifi'), { recursive: true, filter: f => !f.endsWith('.json') });
// marchio-icona «porta a stella» (grafica/strumenti/brand/logo/marchio_porta_stella.py), usato nelle testate e come logo grande
copiaIn('logo', LOGO, join(BRAND, 'logo/marchio-porta-stella.svg'));
// versione senza il fondo chiaro, per metterlo sulla scena della landing (cielo, tema scuro)
writeFileSync(join(DEST, 'logo/addiofa-logo-scena.svg'), readFileSync(LOGO, 'utf8').replace(/<rect id="fondo"[^>]*\/>/gm, ''));

// ottimizzazione senza cambiare l'aspetto (percorsi relativi, niente metadati): i glifi ricalcati pesano 3 volte meno
esegui(process.execPath, 'ottimizza-svg.ts', join(DEST, 'glifi'), '1');
esegui(process.execPath, 'ottimizza-svg.ts', join(DEST, 'disegni'), '2');
// la nuvoletta chiara dietro alle illustrazioni non si usa più
esegui(process.execPath, 'togli-nuvole.ts', join(DEST, 'disegni'));
// illustrazioni e glifi piatti: niente gradienti, filtri, aloni né riflessi lucidi (le sfere restano lucide, escluse dallo script)
esegui('python3', 'appiattisci-illustrazioni.py', join(DEST, 'disegni'));
esegui('python3', 'appiattisci-illustrazioni.py', join(DEST, 'glifi'));

// scena dell'hero (grafica/strumenti/brand/estrai_hero.py), banner e chiusura della landing (estrai_landing.py), icona
copiaIn('hero', join(BRAND, 'hero/scena-chiara.webp'), join(BRAND, 'hero/scena-scura.webp'));
copiaIn('landing', ...readdirSync(join(BRAND, 'landing')).filter(f => f.endsWith('.webp')).map(f => join(BRAND, 'landing', f)));
copiaIn('icone', join(RADICE, 'app/public/favicon-64.png'));

// colori della proposta (docs/design/COLORI-PROPOSTA.md, sezione 6), poi una sola tavolozza e fogli visibili (docs/design/SISTEMA.md).
// Vanno sempre per ultimi, in quest'ordine: così il risultato è lo stesso a ogni lancio. Le sorgenti in grafica/brand/ non si toccano.
esegui('python3', 'ricolora-illustrazioni.py');
esegui('python3', 'armonizza-illustrazioni.py');

const spediti = readdirSync(DEST, { recursive: true, encoding: 'utf8' }).map(f => statSync(join(DEST, f))).filter(s => s.isFile());
console.log(`${DEST}: ${spediti.length} file, ${(spediti.reduce((n, s) => n + s.size, 0) / 1048576).toFixed(1)} MB`);
