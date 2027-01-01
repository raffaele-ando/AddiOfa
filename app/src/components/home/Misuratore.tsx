import { Icona } from '../../brand/icone/Icona';
import type { Livello } from './stima';
import { formatProbabilita } from '../../lib/diagnostic';

// Geometria del concept 14 (390 x 858): semicerchio con centro a (195.5, 281.2), raggio 141, arco spesso 25.7.
// Tutto fermo: il valore è già quello finale. I testi sono veri (non tracciati) e scalano con la larghezza (unità cqw).
const CX = 195.5, CY = 281.21, R = 141.12, SPESSORE = 25.66, ANELLO = 17.45; // ANELLO: raggio dell'anello del pallino
const VB_Y = 104, VB_H = 204; // porzione del foglio 390 x 858 che contiene il misuratore
const pt = (gradi: number, r: number) => [CX + r * Math.cos((gradi * Math.PI) / 180), CY - r * Math.sin((gradi * Math.PI) / 180)] as const;
const cq = (px: number) => `${((px / 390) * 100).toFixed(3)}cqw`;
const pct = (y: number) => `${(((y - VB_Y) / VB_H) * 100).toFixed(2)}%`;

interface Props {
  /** 0-100. null = nessuna stima: arco vuoto. */
  percento: number | null;
  livello: Livello;
  /** Parole colorate in grassetto sotto il numero */
  etichetta: string;
  /** Riga grigia sotto l'etichetta */
  sotto: string;
  onInfo?: () => void;
  /** Il numero grande al posto della percentuale (es. «21/30» nell'esito di una simulazione). */
  testo?: string;
  /** Segno della soglia sull'arco (0-100) con la sua parola accanto (es. «Soglia 25»). */
  soglia?: { percento: number; etichetta: string };
  /** Nome accessibile al posto di quello della probabilità. */
  ariaLabel?: string;
}

/**
 * L'unico indicatore a semicerchio dell'app (Home, risultato del test di livello, esito e dettaglio di una simulazione):
 * arco con estremità tonde, tacche, pallino con anello sul valore, (i), numero grande, etichetta colorata e riga grigia; con `soglia` il segno della soglia.
 */
export default function Misuratore({ percento, livello, etichetta, sotto, onInfo, testo: testoFisso, soglia, ariaLabel }: Props) {
  const vuoto = percento === null;
  const frazione = vuoto ? 0 : Math.max(0, Math.min(1, percento / 100));
  const gradiValore = 180 * frazione; // angolo dal lato sinistro
  const col = `var(--color-${livello})`;
  // Fascia media: niente contorno. La parte satura dell'arco e il pallino prendono un ambra più profondo (medio verso medio-numero);
  // il valore resta scritto e con la sua parola, quindi il colore non è l'unico portatore dell'informazione.
  const fine = livello === 'medio' ? 'var(--color-medio-barra)' : col;
  const [x0, y0] = pt(180, R);
  const [x1, y1] = pt(0, R);
  const [px, py] = pt(180 - gradiValore, R);
  const arcoFondo = `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  const arcoValore = `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${px.toFixed(2)} ${py.toFixed(2)}`;
  const esterne = Array.from({ length: 13 }, (_, i) => i);
  const interne = Array.from({ length: 11 }, (_, i) => i + 1);
  const accesa = (i: number) => !vuoto && 15 * i <= gradiValore + 3;
  const testo = vuoto ? '' : testoFisso ?? formatProbabilita(frazione).replace(/\s+%/, '%');
  // segno della soglia: attraversa l'arco; la parola sta appena fuori dall'arco, sopra il segno (la tacca esterna lì non si disegna)
  const gSoglia = soglia ? 180 - 180 * Math.max(0, Math.min(1, soglia.percento / 100)) : 0;
  // se il pallino sta sulla soglia (25 esatti) il segno parte fuori dall'anello: sopra il pallino sembrerebbe un divieto
  const sulPallino = !!soglia && !vuoto && (Math.abs(180 - gradiValore - gSoglia) * Math.PI) / 180 * R < ANELLO + 4;
  const [s0x, s0y] = pt(gSoglia, sulPallino ? R + ANELLO + 3 : R - SPESSORE / 2 - 5);
  const [s1x, s1y] = pt(gSoglia, sulPallino ? R + ANELLO + 12 : R + SPESSORE / 2 + 5);
  const [lx, ly] = pt(gSoglia, sulPallino ? R + ANELLO + 17 : R + SPESSORE / 2 + 11);

  return (
    <div className="relative w-full select-none" style={{ containerType: 'inline-size', aspectRatio: `390 / ${VB_H}` }}>
      <svg viewBox={`0 ${VB_Y} 390 ${VB_H}`} className="absolute inset-0 w-full h-full overflow-visible" role="img"
        aria-label={ariaLabel ?? (vuoto ? 'Probabilità stimata di superare il test: ancora nessuna stima' : `Probabilità stimata di superare il test: ${testo}`)}>
        {/* tacche esterne: più lunghe ogni tre, colorate fino al valore */}
        {esterne.map(i => {
          const g = 180 - 15 * i;
          if (soglia && Math.abs(g - gSoglia) < 9) return null;
          const [a, b] = pt(g, 161.1); const [c, d] = pt(g, i % 3 === 0 ? 171.4 : 167.3);
          return <line key={`e${i}`} x1={a} y1={b} x2={c} y2={d} strokeWidth="1.33" strokeLinecap="round" opacity="0.55"
            style={{ stroke: accesa(i) ? col : 'var(--color-tacca)' }} />;
        })}
        {/* tacche interne, sottili */}
        {!soglia && interne.map(i => {
          const g = 180 - 15 * i;
          const [a, b] = pt(g, 112.4); const [c, d] = pt(g, 105.2);
          const on = accesa(i);
          return <line key={`i${i}`} x1={a} y1={b} x2={c} y2={d} strokeWidth="0.82" strokeLinecap="round" opacity={on ? 0.22 : 0.55}
            style={{ stroke: on ? col : 'var(--color-tacca)' }} />;
        })}

        {/* traccia: nel tema scuro un gradino più chiara (tacca), così si vede sul fondo */}
        <path d={arcoFondo} fill="none" strokeWidth={SPESSORE} strokeLinecap="round" className="stroke-linea dark:stroke-tacca" />
        {/* finché l'arco colorato è più corto del pallino (valori bassi, es. 4 % o 1/30) non si disegna: la sua estremità tonda
            sporgerebbe sotto l'anello come un «8». Il valore lo porta il pallino, che resta colorato. */}
        {!vuoto && R * (gradiValore * Math.PI) / 180 >= ANELLO * 2 && <path d={arcoValore} fill="none" stroke={fine} strokeWidth={SPESSORE} strokeLinecap="round" />}
        {!vuoto && (
          <>
            {/* anello del marcatore: bianco in chiaro, chiaro in scuro (come una maniglia); piatto, senza alone né ombra */}
            <circle cx={px} cy={py} r={ANELLO} className="fill-superficie dark:fill-testo" />
            <circle cx={px} cy={py} r="10.26" style={{ fill: fine }} />
          </>
        )}
        {soglia && <line x1={s0x} y1={s0y} x2={s1x} y2={s1y} strokeWidth="4" strokeLinecap="round" className="stroke-testo" />}
      </svg>
      {soglia && (
        <span aria-hidden="true" className="pointer-events-none absolute whitespace-nowrap font-bold text-testo"
          style={{ transform: `translate(${gSoglia < 60 ? '-12%' : gSoglia > 120 ? '-88%' : '-50%'}, -100%)`, left: `${(lx / 390) * 100}%`, top: pct(ly), fontSize: `max(var(--text-s1), ${cq(13)})`, lineHeight: 1 }}>{soglia.etichetta}</span>
      )}

      {/* (i): apre il foglio che spiega la stima */}
      {onInfo && !vuoto && (
        <button type="button" onClick={onInfo} aria-label="Come è calcolata la stima"
          className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full text-testo-tenue hover:text-testo"
          style={{ left: `${(195 / 390) * 100}%`, top: pct(194) }}>
          <Icona nome="info" size={20} />
        </button>
      )}

      {vuoto ? (
        <div className="absolute inset-x-0 flex flex-col items-center text-center pointer-events-none" style={{ top: pct(232) }}>
          <div className="font-extrabold text-testo-tenue leading-none" style={{ fontSize: cq(26), letterSpacing: '-0.01em' }}>Nessuna stima</div>
        </div>
      ) : (
        <>
          <div className="absolute inset-x-0 text-center font-extrabold tabular-nums whitespace-nowrap pointer-events-none"
            style={{ top: pct(221.5), fontSize: cq(42), lineHeight: 1, letterSpacing: '-0.02em', color: `var(--color-${livello}-numero)` }}>{testo}</div>
          {/* le parole che spiegano il numero non scendono mai sotto il passo più piccolo della scala (text-s1) anche su telefoni stretti */}
          <div className="absolute inset-x-0 flex flex-col items-center gap-[0.4em] text-center whitespace-nowrap pointer-events-none" style={{ top: pct(268.5) }}>
            <div className="font-semibold" style={{ fontSize: `max(var(--text-s1), ${cq(15)})`, lineHeight: 1, color: `var(--color-${livello}-testo)` }}>{etichetta}</div>
            <div className="font-medium text-testo-tenue" style={{ fontSize: `max(var(--text-s1), ${cq(13.5)})`, lineHeight: 1 }}>{sotto}</div>
          </div>
        </>
      )}
    </div>
  );
}
