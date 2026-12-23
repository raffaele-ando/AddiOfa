import { Icona } from '../../brand/icone/Icona';
import type { PuntoStima } from './stima';
import { livelloDi } from './stima';
import { TitoloSezione } from './Stima';
import { PIENO_FASCIA } from './comune';
import { scalaGrafico } from './stato';
import { formatProbabilita } from '../../lib/diagnostic';
import { playTapSound } from '../../lib/audio';
import { cn } from '../../lib/utils';

// Disegno su 320 x 96: il grafico sta in una carta; la scala è ADATTIVA (da minimo-10 a massimo+10, almeno 30 punti, tra 0 e 100),
// così due misure vicine non fanno una linea piatta né un salto finto. Le linee e i punti sono solo misure: nessuna proiezione.
const W = 320, ALTO = 96, SU = 12, GIU = 12;
// Punti sulla stessa griglia del concept: dal 8 % al 92 % della larghezza (un punto solo: al centro)
const xDi = (i: number, n: number) => (n === 1 ? 0.5 : 0.08 + (0.84 * i) / (n - 1));
const nomeBreve = (nome: string) => nome.replace(/^Dopo sim\.\s*/, 'Sim. ');

/**
 * "Andamento": solo punti MISURATI (la stima dopo il diagnostico e dopo ogni simulazione, ultimi 5), linea a gradiente dal colore di un punto a quello
 * del successivo, valore e nome sotto ogni punto, tre filetti di riferimento. Con un solo punto si vede il punto e cosa fare per avere la curva.
 */
export default function GraficoStime({ punti, onInfo }: { punti: PuntoStima[]; onInfo?: () => void }) {
  const n = punti.length;
  const titolo = (
    <TitoloSezione id="titolo-grafico">
      <span className="inline-flex items-center gap-2">
        Andamento
        {onInfo && n > 0 && (
          <button type="button" onClick={() => { playTapSound(); onInfo(); }} aria-label="Come è calcolata la stima"
            className="grid place-items-center w-11 h-11 -m-3 rounded-full text-testo-tenue hover:text-testo"><Icona nome="info" size={20} /></button>
        )}
      </span>
    </TitoloSezione>
  );
  if (n === 0) {
    // Nessuna stima misurata (né diagnostico né simulazioni): nessun punto disegnato, e si dice perché.
    return (
      <section aria-labelledby="titolo-grafico" className="flex flex-col gap-3">
        {titolo}
        <div role="status" className="flex items-center gap-3 rounded-2xl border border-linea bg-superficie p-4">
          <span aria-hidden="true" className="w-10 h-10 shrink-0 grid place-items-center rounded-xl bg-superficie-2 text-testo-tenue"><Icona nome="andamento" size={20} /></span>
          <span className="min-w-0">
            <span className="block text-s2 font-bold text-testo">Ancora nessun dato</span>
            <span data-testo-ok className="block text-s1 text-testo-tenue">Dopo il test di livello vedrai la curva.</span>
          </span>
        </div>
      </section>
    );
  }
  const val = punti.map(p => p.p * 100);
  const { lo, hi } = scalaGrafico(val);
  const yDi = (v: number) => SU + (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (ALTO - SU - GIU);
  // la soglia ha la precedenza: un estremo a meno di 16 px (una riga di testo) dal 70 % non si scrive, si sovrapporrebbe
  const conSoglia = lo < 70 && hi > 70;
  const scritte = conSoglia ? [70, ...[hi, lo].filter(v => Math.abs(yDi(v) - yDi(70)) >= 16)] : [hi, lo];
  const xs = punti.map((_, i) => xDi(i, n) * W);
  const ys = val.map(yDi);
  const fasce = punti.map(p => livelloDi(p.p));
  const linea = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${ys[i].toFixed(1)}`).join('');
  const descrizione = punti.map((p, i) => `${i === n - 1 && n > 1 ? 'Oggi' : p.nome}: ${formatProbabilita(p.p)}`).join('; ');
  return (
    <section aria-labelledby="titolo-grafico" className="flex flex-col gap-3">
      {titolo}
      <div className="rounded-2xl border border-linea bg-superficie p-4">
        <div role="img" className="relative pr-10" aria-label={`Andamento della stima. ${descrizione}`}>
          {/* scala scritta a destra, fuori dalla curva; il 70 % (fascia alta) è tratteggiato e scritto quando sta nella scala */}
          {scritte.map(v => <span key={v} aria-hidden="true" className="absolute right-0 -translate-y-1/2 text-s1 font-medium tabular-nums text-testo-tenue" style={{ top: yDi(v) }}>{Math.round(v)}%</span>)}
          <div className="relative w-full" style={{ height: ALTO }}>
            <svg viewBox={`0 0 ${W} ${ALTO}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
              {conSoglia && <line x1="0" x2={W} y1={yDi(70)} y2={yDi(70)} strokeWidth="1.5" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" className="stroke-testo-tenue" />}
              {[SU, ALTO - GIU].map(y => (
                <line key={y} x1="0" x2={W} y1={y} y2={y} strokeWidth="1" vectorEffect="non-scaling-stroke" className="stroke-tacca" opacity="0.7" />
              ))}
              {n > 1 && <path d={linea} fill="none" style={{ stroke: 'var(--color-testo-tenue)' }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
            </svg>
            {/* i punti sono tondi veri (non si deformano con la larghezza); l'ultimo ha l'anello della carta da 3 px */}
            {punti.map((_, i) => {
              const ultimo = i === n - 1;
              return <span key={i} aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: `${(xs[i] / W) * 100}%`, top: ys[i], width: ultimo ? 16 : 12, height: ultimo ? 16 : 12, background: PIENO_FASCIA[fasce[i]],
                  boxShadow: ultimo ? '0 0 0 3px var(--color-superficie-2)' : undefined }} />;
            })}
          </div>
          <div className="relative w-full h-10 mt-2" aria-hidden="true">
            {punti.map((p, i) => {
              const ultimo = i === n - 1;
              // la prima e l'ultima etichetta si ancorano al bordo della scheda (centrate sul punto uscirebbero dal riquadro)
              const bordo = n > 1 && i === 0 ? 'sinistra' : n > 1 && ultimo ? 'destra' : null;
              return (
                <div key={i} className={cn('absolute top-0 flex flex-col whitespace-nowrap',
                  bordo === 'sinistra' ? 'items-start text-left' : bordo === 'destra' ? 'items-end text-right' : 'items-center text-center -translate-x-1/2')}
                  style={bordo === 'sinistra' ? { left: 0 } : bordo === 'destra' ? { right: 0 } : { left: `${(xs[i] / W) * 100}%` }}>
                  <span className="text-s1 font-bold tabular-nums" style={{ color: `var(--color-${fasce[i]}-testo)` }}>{formatProbabilita(p.p).replace(/\s+%/, '%')}</span>
                  <span className="text-s1 text-testo-tenue">{ultimo && n > 1 ? 'Oggi' : nomeBreve(p.nome)}</span>
                </div>
              );
            })}
          </div>
        </div>
        {n === 1 && <p data-testo-ok className="mt-1 text-center text-s1 text-testo-tenue">Fai una simulazione per vedere la curva.</p>}
      </div>
    </section>
  );
}
