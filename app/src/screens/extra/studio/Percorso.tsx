// «Percorso»: le lezioni in ordine didattico (una per argomento di teoria), con stato a icona e minuti.
// Aprire una lezione = `lezione-dettaglio` (teoria, esercizi, verifica). Concept: 49 (scheda 4, elenco lezioni), 31 (11-13), 25.
// Ogni riga ha il suo numero (niente miniature ripetute), i minuti a parole e lo stato a icona. Gli stati vengono dai progressi veri (lib/studio/percorso.ts).
import { useMemo } from 'react';
import { useExtra } from '../contesto';
import { Icona, type NomeIcona } from '../../../brand/icone/Icona';
import { lezioniPercorso, prossimaLezione, titoloBreve, type LezionePercorso } from '../../../lib/studio/percorso';
import { playTapSound } from '../../../lib/audio';
import { cn } from '../../../lib/utils';
import { Pagina, Bottone, StatoVuoto, BarraTono, ChipLivello, TesseraLezione, Arte } from './comune';

const LIVELLI = ['A1', 'A2', 'B1'] as const;

const STATO: Record<LezionePercorso['stato'], { icona: NomeIcona; colore: string; nome: string }> = {
  imparata: { icona: 'stato-imparata', colore: 'rounded-full bg-azione text-azione-su', nome: 'imparata' },
  'in-corso': { icona: 'stato-in-corso', colore: 'text-azione-testo', nome: 'in corso' },
  'da-iniziare': { icona: 'stato-da-iniziare', colore: 'text-testo-tenue', nome: 'da iniziare' },
};

function Riga({ l, prossima, onApri }: { l: LezionePercorso; prossima: boolean; onApri: () => void }) {
  const st = STATO[l.stato];
  const totale = l.intere;
  const percento = totale > 0 ? Math.round((l.imparate / totale) * 100) : 0;
  const titolo = titoloBreve(l.topic);
  return (
    <li className="border-b border-linea last:border-b-0">
      <button type="button" onClick={() => { playTapSound(); onApri(); }}
        aria-label={`Lezione ${l.numero}: ${titolo}, ${st.nome}${prossima ? ', la prossima' : ''}`}
        className={cn('brand-premibile flex w-full items-center gap-3 px-4 py-3 text-left', prossima && 'bg-azione-tinta/50')}>
        {/* Il numero della lezione: ogni riga è diversa dalle altre, niente miniature che si ripetono */}
        <TesseraLezione numero={l.numero} tono={prossima ? 'azione' : 'neutra'} />
        <span className="flex-1 min-w-0">
          <span className="block text-s2 font-semibold text-testo break-words">{titolo}</span>
          {prossima && <span className="mt-1 block text-s1 font-bold text-azione-testo">Prossima</span>}
          {/* lo stesso contatore per tutte le lezioni (come nella scheda della lezione): domande imparate su quelle della lezione */}
          {totale > 0 && (
            <span className="mt-2 flex items-center gap-3">
              <BarraTono valore={percento} tono="azione" className=" flex-1" />
              <span className="w-14 shrink-0 text-right text-s1 font-semibold tabular-nums text-testo-tenue">{l.imparate} di {totale}</span>
            </span>
          )}
        </span>
        <span className="shrink-0 text-s1 tabular-nums text-testo-tenue">{l.minuti.totale} min</span>
        <span aria-hidden="true" className={cn('grid shrink-0', st.colore)}><Icona nome={st.icona} size={20} /></span>
      </button>
    </li>
  );
}

export default function Percorso() {
  const { appState, vai, indietro } = useExtra();
  const lezioni = useMemo(() => lezioniPercorso(appState), [appState]);
  const fatte = lezioni.filter(l => l.stato === 'imparata').length;
  const prossima = prossimaLezione(lezioni);
  const vaiLezione = (l: LezionePercorso) => vai('lezione-dettaglio', { id: l.topic.id });
  const daCapo = fatte === 0 && prossima?.stato === 'da-iniziare';

  return (
    <Pagina titolo="Percorso" onIndietro={indietro}>
      {lezioni.length === 0 ? (
        <div className="mt-6"><StatoVuoto illustrazione={{ nome: 'ricerca-scintille' }} titolo="Nessuna lezione" testo="Le lezioni non si sono caricate. Riprova.">
          <Bottone variante="secondario" onClick={indietro} icona={<Icona nome="indietro" size={20} />}>Indietro</Bottone>
        </StatoVuoto></div>
      ) : (
        <div className="mt-4 rounded-2xl border border-azione/25 bg-azione-tinta p-4 dark:border-linea dark:bg-superficie">
          <div className="flex items-center gap-4">
            <Arte nome="piano-superamento" lato={72} />
            <div className="flex-1 min-w-0">
              <p aria-label={`${fatte} lezioni imparate su ${lezioni.length}`} className="text-s4 font-extrabold tabular-nums text-testo">
                {fatte} di {lezioni.length} <span className="text-s2 font-bold text-testo-tenue">lezioni</span>
              </p>
              <BarraTono valore={(fatte / lezioni.length) * 100} className="mt-2" />
            </div>
          </div>
          {prossima && (
            <>
              <p data-testo-ok className="mt-3 text-s2 text-testo-tenue">{daCapo ? 'Inizia dalla prima' : 'Prossima'}: <span className="font-bold text-testo">{titoloBreve(prossima.topic)}</span></p>
              <div className="mt-3">
                <Bottone onClick={() => vaiLezione(prossima)} icona={<Icona nome="studia" size={20} />}>{daCapo ? 'Inizia' : 'Continua'}</Bottone>
              </div>
            </>
          )}
        </div>
      )}
      {lezioni.length > 0 && (
        <ul aria-label="Legenda degli stati" className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {(Object.keys(STATO) as LezionePercorso['stato'][]).map(k => (
            <li key={k} className="inline-flex items-center gap-1 text-s1 text-testo-tenue">
              <span aria-hidden="true" className={cn('grid h-4 w-4 place-items-center leading-none', STATO[k].colore)}><Icona nome={STATO[k].icona} size={16} /></span>{STATO[k].nome[0].toUpperCase() + STATO[k].nome.slice(1)}
            </li>
          ))}
        </ul>
      )}

      {LIVELLI.map(liv => {
        const delLivello = lezioni.filter(l => l.topic.livello === liv);
        if (delLivello.length === 0) return null;
        const fatteLiv = delLivello.filter(l => l.stato === 'imparata').length;
        return (
          <section key={liv} aria-labelledby={`liv-${liv}`} className="mt-8 flex flex-col gap-3">
            <h2 id={`liv-${liv}`} className="flex items-center gap-3">
              <ChipLivello livello={liv} className="text-s2 px-3 py-1" /><span className="sr-only"> livello {liv}</span>
              <span className="text-s1 font-semibold tabular-nums text-testo-tenue">{fatteLiv} di {delLivello.length} lezioni imparate</span>
            </h2>
            <ol className="flex flex-col overflow-hidden rounded-2xl border border-linea bg-superficie">
              {delLivello.map(l => <Riga key={l.topic.id} l={l} prossima={prossima?.topic.id === l.topic.id} onApri={() => vaiLezione(l)} />)}
            </ol>
          </section>
        );
      })}
    </Pagina>
  );
}
