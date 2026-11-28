// Campo data dell'app (al posto dei tre menu nativi «Giorno · Mese · Anno», che usavano il menu del sistema anche in tema scuro):
// un pulsante con la data scritta in italiano che apre un foglio con il calendario del mese (lunedì per primo, nomi dei mesi italiani,
// giorni da 44 px, oggi segnato, il giorno scelto pieno). Le frecce cambiano mese; con la tastiera le frecce si muovono fra i giorni.
// Il valore è «2026-11-20» (come prima) oppure null. Gli anni possibili sono quelli di `anni` (più quello della data salvata, se è fuori).
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Icona } from '../../../brand/icone/Icona';
import { playTapSound } from '../../../lib/audio';
import { chiaveGiorno, cn } from '../../../lib/utils';
import { INTESTAZIONE_SETTIMANA, NOMI_MESI, leggiData, meseCalendario, spostaMese } from '../../../lib/profilo/giorni';
import { FoglioInfo } from '../ui';

const NOMI_GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const dataLunga = (d: Date) => `${NOMI_GIORNI[d.getDay()]} ${d.getDate()} ${NOMI_MESI[d.getMonth()]} ${d.getFullYear()}`;
const maiuscola = (s: string) => s[0].toUpperCase() + s.slice(1);

export default function CampoData({ valore, onCambia, anni, className }: { valore: string | null; onCambia: (v: string | null) => void; anni: number[]; className?: string }) {
  const scelta = valore ? leggiData(valore) : null;
  const oggi = new Date();
  const elencoAnni = scelta && !anni.includes(scelta.getFullYear()) ? [...anni, scelta.getFullYear()].sort((x, y) => x - y) : anni;
  const primoAnno = elencoAnni[0], ultimoAnno = elencoAnni[elencoAnni.length - 1];
  const [aperto, setAperto] = useState(false);
  const partenza = scelta ?? oggi;
  const [vista, setVista] = useState({ anno: partenza.getFullYear(), mese: partenza.getMonth() });
  // il giorno con il fuoco (per le frecce della tastiera)
  const [fuoco, setFuoco] = useState(chiaveGiorno(partenza));
  const griglia = useRef<HTMLDivElement>(null);

  const apri = () => {
    const d = scelta ?? oggi;
    setVista({ anno: d.getFullYear(), mese: d.getMonth() });
    setFuoco(chiaveGiorno(d));
    setAperto(true);
  };
  // il fuoco va sul giorno scelto (o su oggi) quando il foglio si apre e quando si cambia giorno con le frecce
  useEffect(() => {
    if (!aperto) return;
    const t = setTimeout(() => griglia.current?.querySelector<HTMLButtonElement>(`[data-giorno="${fuoco}"]`)?.focus(), 30);
    return () => clearTimeout(t);
  }, [aperto, fuoco, vista]);

  const mese = meseCalendario(vista.anno, vista.mese, new Map(), oggi, valore);
  const prec = spostaMese(vista.anno, vista.mese, -1), succ = spostaMese(vista.anno, vista.mese, 1);
  const puoPrec = prec.anno >= primoAnno, puoSucc = succ.anno <= ultimoAnno;
  const vai = (delta: number) => { const m = spostaMese(vista.anno, vista.mese, delta); setVista(m); setFuoco(chiaveGiorno(new Date(m.anno, m.mese, 1))); };

  const scegli = (data: string) => { playTapSound(); onCambia(data); setAperto(false); };
  const tasto = (e: KeyboardEvent<HTMLDivElement>) => {
    const passo = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!passo) return;
    e.preventDefault();
    const d = leggiData(fuoco) ?? oggi;
    const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + passo);
    if (n.getFullYear() < primoAnno || n.getFullYear() > ultimoAnno) return;
    if (n.getMonth() !== vista.mese || n.getFullYear() !== vista.anno) setVista({ anno: n.getFullYear(), mese: n.getMonth() });
    setFuoco(chiaveGiorno(n));
  };

  return (
    <>
      <button type="button" onClick={() => { playTapSound(); apri(); }} aria-haspopup="dialog" aria-label={scelta ? `Data del test: ${dataLunga(scelta)}. Cambia` : 'Scegli la data del test'}
        className={cn('brand-premibile flex min-h-12 w-full items-center gap-3 rounded-xl border border-bordo-campo bg-superficie px-3.5 text-left text-s2 text-testo', className)}>
        <Icona nome="calendario" size={20} className="shrink-0 text-azione-testo" />
        <span className={cn('min-w-0 flex-1', scelta ? 'font-semibold' : 'text-testo-tenue')}>{scelta ? maiuscola(dataLunga(scelta)) : 'Scegli la data'}</span>
        <Icona nome="espandi" size={18} className="shrink-0 text-testo-tenue" />
      </button>

      <FoglioInfo aperto={aperto} onChiudi={() => setAperto(false)} titolo="Data del test">
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => vai(-1)} disabled={!puoPrec} aria-label="Mese precedente"
            className="grid h-11 w-11 place-items-center rounded-xl text-testo hover:bg-linea disabled:opacity-30"><Icona nome="indietro" size={24} /></button>
          <p aria-live="polite" className="text-s3 leading-[24px] font-bold text-testo">{mese.etichetta}</p>
          <button type="button" onClick={() => vai(1)} disabled={!puoSucc} aria-label="Mese successivo"
            className="grid h-11 w-11 place-items-center rounded-xl text-testo hover:bg-linea disabled:opacity-30"><Icona nome="avanti" size={24} /></button>
        </div>
        <div aria-hidden="true" className="mt-2 grid grid-cols-7 text-center text-s1 leading-[16px] font-semibold text-testo-tenue">
          {INTESTAZIONE_SETTIMANA.map((g, i) => <span key={i} className="py-1">{g}</span>)}
        </div>
        <div ref={griglia} role="group" aria-label={mese.etichetta} onKeyDown={tasto} className="grid grid-cols-7 gap-1">
          {mese.settimane.flat().map(c => {
            const sel = c.data === valore;
            const d = leggiData(c.data)!;
            return (
              <button key={c.data} type="button" data-giorno={c.data} tabIndex={c.data === fuoco ? 0 : -1} onClick={() => scegli(c.data)}
                aria-label={`${maiuscola(dataLunga(d))}${c.oggi ? ', oggi' : ''}`} aria-pressed={sel}
                className={cn('grid h-11 place-items-center rounded-xl text-s2 tabular-nums transition-colors duration-100',
                  sel ? 'bg-azione font-bold text-azione-su' : c.delMese ? 'font-semibold text-testo hover:bg-linea' : 'text-testo-tenue hover:bg-linea',
                  c.oggi && !sel && 'ring-2 ring-inset ring-azione/50')}>
                {c.giorno}
              </button>
            );
          })}
        </div>
        <p data-testo-ok className="mt-3 text-s1 leading-[18px] text-testo-tenue">Il giorno con il cerchio è oggi.</p>
      </FoglioInfo>
    </>
  );
}
