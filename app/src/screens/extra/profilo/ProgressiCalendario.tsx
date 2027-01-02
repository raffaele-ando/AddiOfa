import { useMemo, useState } from 'react';
import { Icona } from '../../../brand/icone/Icona';
import { playTapSound } from '../../../lib/audio';
import { cn, chiaveGiorno } from '../../../lib/utils';
import {
  datiDelGiorno, formatoDurata, giornoStudiato, INTESTAZIONE_SETTIMANA, leggiData, meseCalendario, NOMI_MESI, registroGiorni, spostaMese, totaliPeriodo, ultimiGiorniAttivita,
  type GiornoRecente,
} from '../../../lib/profilo/giorni';
import { normalizzaObiettivi, type ObiettiviDati, OBIETTIVI_INIZIALI } from '../../../lib/profilo/obiettivi';
import { Carta, Segmenti, TONI, TitoloSezione, type Tono } from '../ui';
import { useExtra, useExtraDati } from '../contesto';
import { Vuoto } from '../servizi/componenti';
import { useOggi } from './componenti';

const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const GIORNI_BREVI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const breve = (data: string) => { const d = leggiData(data)!; return `${d.getDate()} ${NOMI_MESI[d.getMonth()].slice(0, 3)}`; };
const lungo = (data: string) => { const d = leggiData(data)!; return `${GIORNI_BREVI[d.getDay()]} ${breve(data)}`; };
const nomeGiorno = (data: string) => { const d = leggiData(data)!; return `${GIORNI[d.getDay()]} ${d.getDate()} ${NOMI_MESI[d.getMonth()]}`; };

/** Tre numeri, ognuno con icona, valore e il suo nome scritto (risposte, tempo, simulazioni o giorni). */
function Numeri({ voci }: { voci: { icona: 'risposte' | 'tempo' | 'simulazioni' | 'giorni-studio'; valore: string; nome: string; tono: Tono }[] }) {
  return (
    <dl className="grid grid-cols-3 gap-3 text-center">
      {voci.map(v => (
        <div key={v.nome} className="rounded-2xl border border-linea bg-superficie px-1 py-3">
          <Icona nome={v.icona} size={20} className={cn('mx-auto', TONI[v.tono].icona)} />
          <dd className="mt-1 text-s3 font-extrabold text-testo tabular-nums whitespace-nowrap max-[389px]:text-s2 max-[389px]:leading-6">{v.valore}</dd>
          <dt className="text-s1 font-medium text-testo-tenue">{v.nome}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Barre statiche in CSS, una per giorno: altezza proporzionale al valore più alto del periodo. */
function Barre({ giorni, valore, titolo, tono }: { giorni: GiornoRecente[]; valore: (g: GiornoRecente) => number; titolo: string; tono: Tono }) {
  const max = Math.max(1, ...giorni.map(valore));
  const sottile = giorni.length > 10;
  const descrizione = `${titolo}: ${giorni.map(g => `${lungo(g.data)} ${valore(g)}`).join(', ')}`;
  return (
    <Carta>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-s3 font-bold text-testo">{titolo}</h3>
        <span className="text-s1 font-semibold text-testo-tenue tabular-nums">massimo {max}</span>
      </div>
      <div className="mt-3 flex items-end h-32 border-b border-tacca" style={{ gap: sottile ? 2 : 8 }} role="img" aria-label={descrizione}>
        {giorni.map(g => {
          const v = valore(g);
          return <span key={g.data} className={cn('flex-1 rounded-t-xl', v > 0 ? TONI[tono].barra : 'bg-linea')} style={{ height: v > 0 ? `${Math.max(4, Math.round((v / max) * 116))}px` : '2px' }} />;
        })}
      </div>
      {sottile ? (
        <div className="mt-1 flex justify-between text-s1 text-testo-tenue" aria-hidden="true"><span>{breve(giorni[0].data)}</span><span>{breve(giorni[giorni.length - 1].data)}</span></div>
      ) : (
        <div className="mt-2 flex" style={{ gap: 6 }} aria-hidden="true">
          {giorni.map(g => <span key={g.data} className="flex-1 text-center text-s1 text-testo-tenue">{g.lettera}</span>)}
        </div>
      )}
    </Carta>
  );
}

/** Calendario del mese (giorni in cui hai studiato) e attività a barre di 7 o 30 giorni. */
export default function ProgressiCalendario() {
  const { appState } = useExtra();
  const [grezzi] = useExtraDati<ObiettiviDati>('obiettivi', OBIETTIVI_INIZIALI);
  const dataTest = normalizzaObiettivi(grezzi).dataTest;
  const oggi = useOggi();
  const chiaveOggi = chiaveGiorno(oggi);
  const [vista, setVista] = useState({ anno: oggi.getFullYear(), mese: oggi.getMonth() });
  const [scelto, setScelto] = useState(chiaveOggi);
  const [periodo, setPeriodo] = useState<7 | 30>(7);

  const registro = useMemo(() => registroGiorni(appState), [appState]);
  const mese = useMemo(() => meseCalendario(vista.anno, vista.mese, registro, oggi, dataTest), [vista, registro, oggi, dataTest]);
  const giorno = datiDelGiorno(registro, scelto);
  const eTest = scelto === dataTest;
  const sposta = (delta: number) => { playTapSound(); setVista(v => spostaMese(v.anno, v.mese, delta)); };
  const giorni = useMemo(() => ultimiGiorniAttivita(registro, oggi, periodo), [registro, oggi, periodo]);
  const attivi = useMemo(() => totaliPeriodo(giorni), [giorni]);
  const haAttivita = giorni.some(g => giornoStudiato(g) || g.secondi > 0);

  return (
    <div className="mt-4 flex flex-col gap-3">
      <Carta className="px-2">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => sposta(-1)} aria-label="Mese precedente" className="brand-premibile w-11 h-11 rounded-full grid place-items-center text-azione-testo"><Icona nome="indietro" size={24} /></button>
          <h3 className="text-s2 font-bold text-testo" aria-live="polite">{mese.etichetta}</h3>
          <button type="button" onClick={() => sposta(1)} aria-label="Mese successivo" className="brand-premibile w-11 h-11 rounded-full grid place-items-center text-azione-testo"><Icona nome="avanti" size={24} /></button>
        </div>
        <div className="mt-1 grid grid-cols-7 text-center text-s1 font-semibold text-testo-tenue" aria-hidden="true">
          {INTESTAZIONE_SETTIMANA.map((l, i) => <span key={i} className="py-1">{l}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-y-1" role="group" aria-label={`${mese.etichetta}, ${totaliPeriodo(mese.settimane.flat().filter(c => c.delMese).map(c => datiDelGiorno(registro, c.data))).giorniDiStudio} giorni di studio`}>
          {mese.settimane.flat().map(c => c.delMese ? (
            <button key={c.data} type="button" aria-pressed={scelto === c.data}
              aria-label={`${nomeGiorno(c.data)}${c.studiato ? ', hai studiato' : ''}${c.oggi ? ', oggi' : ''}${c.test ? ', data del test' : ''}`}
              onClick={() => { playTapSound(); setScelto(c.data); }}
              className="velo-dentro relative grid h-11 place-items-center">
              <span className={cn('w-10 h-10 rounded-full grid place-items-center text-s2 tabular-nums',
                c.studiato ? 'bg-azione-tinta text-azione-testo font-bold' : c.futuro ? 'text-testo-tenue' : 'text-testo',
                c.oggi && !c.studiato && 'border-2 border-testo-tenue font-bold',
                c.oggi && c.studiato && 'ring-2 ring-offset-2 ring-testo-tenue ring-offset-superficie',
                scelto === c.data && !c.studiato && !c.oggi && 'border-2 border-azione font-bold',
                scelto === c.data && c.studiato && 'ring-2 ring-offset-2 ring-azione ring-offset-superficie',
              )}>{c.giorno}</span>
              {/* il giorno di studio ha anche un segno, non solo la tinta (3:1) */}
              {c.studiato && <span aria-hidden="true" className="absolute bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-azione" />}
              {c.test && <Icona nome="data-test" size={16} className="absolute top-0.5 right-0.5 text-azione-testo" />}
            </button>
          ) : <span key={c.data} aria-hidden="true" />)}
        </div>
        <p className="mt-3 flex items-center gap-2 px-2 text-s1 font-semibold text-testo-tenue"><span aria-hidden="true" className="h-1 w-1 rounded-full bg-azione" />Giorno di studio</p>
      </Carta>

      <Carta>
        <h3 className="flex items-center gap-2 text-s3 font-bold text-testo first-letter:uppercase" aria-live="polite">
          {nomeGiorno(scelto)}{scelto === chiaveOggi ? ' (oggi)' : ''}
          {eTest && <span role="img" aria-label="Data del test" className="grid text-azione-testo"><Icona nome="data-test" size={20} /></span>}
        </h3>
        <div className="mt-2">
          <Numeri voci={[
            { icona: 'risposte', valore: String(giorno.domande), nome: 'Risposte', tono: 'azione' },
            { icona: 'tempo', valore: formatoDurata(giorno.secondi), nome: 'Tempo', tono: 'azione' },
            { icona: 'simulazioni', valore: String(giorno.simulazioni), nome: 'Simulazioni', tono: 'azione' },
          ]} />
        </div>
      </Carta>

      <div className="mt-4">
        <TitoloSezione destra={<span className="text-s1 font-semibold tabular-nums text-testo-tenue">{attivi.giorniDiStudio === 1 ? '1 giorno' : `${attivi.giorniDiStudio} giorni`} di studio su {attivi.giorni}</span>}>Attività</TitoloSezione>
        <Segmenti<'7' | '30'> className="mt-3" nome="Periodo" valore={String(periodo) as '7' | '30'} onScegli={v => setPeriodo(Number(v) as 7 | 30)}
          voci={[{ id: '7', nome: 'Ultimi 7 giorni' }, { id: '30', nome: 'Ultimi 30 giorni' }]} />
      </div>
      {haAttivita ? (
        <>
          <Numeri voci={[
            { icona: 'risposte', valore: String(attivi.domande), nome: 'Risposte', tono: 'azione' },
            { icona: 'tempo', valore: formatoDurata(attivi.secondi), nome: 'Tempo', tono: 'azione' },
            { icona: 'giorni-studio', valore: `${attivi.giorniDiStudio}/${attivi.giorni}`, nome: 'Giorni', tono: 'azione' },
          ]} />
          <Barre giorni={giorni} valore={g => g.domande} titolo="Risposte per giorno" tono="azione" />
          <Barre giorni={giorni} valore={g => g.minuti} titolo="Minuti per giorno" tono="azione" />
        </>
      ) : (
        <Carta><Vuoto titolo="Nessuna attività" causa="Quando studi, compaiono le risposte e i minuti di ogni giorno." /></Carta>
      )}
    </div>
  );
}
