// `classifica` (voce «Classifica», concept 06.4 e 30.14): la classifica tra te e i tuoi rivali, calcolata dai duelli veri. Il podio mostra i primi
// tre (con due persone, due colonne); l'elenco riprende dal quarto. Nessuna posizione inventata: solo chi ha giocato con te su questo dispositivo.
// Sotto, il punto di innesto `ClassificaNoi` (oggi: «non collegato»).
import { Icona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { cn, formatNumber } from '../../../lib/utils';
import { costruisciClassifica, posizione, tempoBreve, type RigaClassifica } from '../../../lib/sfide/risultati';
import { useProfiloSfide, useStorico } from './dati';
import { Avatar, Bottone, Carta, Fermo } from './comuni';
import ClassificaNoi from './ClassificaNoi';
import { Regole, SchedaProveSfide } from './scheda';
import { DOMANDE_SFIDA } from '../../../lib/sfide/seme';

/** Podio (solo con almeno tre persone vere): il primo in ambra con la medaglia, gli altri neutri; chi sei tu ha l'avatar blu.
 *  Ordine come nel concept: secondo, primo, terzo. Con meno di tre persone non si disegna: c'è l'elenco con la riga «Tu». */
// lo stesso formato delle altre schermate: risposte giuste su 10 (media dei duelli, con un decimale se serve)
const suDieci = (percentuale: number) => `${formatNumber(Math.round((percentuale / 100) * DOMANDE_SFIDA * 10) / 10)}/${DOMANDE_SFIDA}`;

function Podio({ righe }: { righe: RigaClassifica[] }) {
  const prime = righe.slice(0, 3);
  const visivo = [prime[1], prime[0], prime[2]];
  const alt: Record<number, string> = { 0: 'h-24', 1: 'h-16', 2: 'h-12' };
  return (
    <ol className="grid grid-cols-3 items-end gap-2" aria-label="Podio">
      {visivo.map(r => {
        const pos = posizione(righe, r) - 1;
        return (
          <li key={r.id} className="flex min-w-0 flex-col items-center">
            {pos === 0 && <Icona nome="stato-primo" size={24} className="mb-0.5 text-oro" />}
            <Avatar nome={r.nome} grande={pos === 0} io={r.io} />
            <p className="mt-1 max-w-full truncate text-s1 font-bold text-testo">{r.nome}</p>
            <p className="text-s1 font-semibold tabular-nums text-testo-tenue">{suDieci(r.percentuale)}</p>
            <div className={cn('mt-2 flex w-full items-start justify-center rounded-t-xl pt-1 text-s3 font-extrabold', alt[pos], pos === 0 ? 'border-t-2 border-oro bg-superficie-2 text-testo' : 'bg-superficie-2 text-testo-tenue')}>
              {pos + 1}
              <span className="sr-only">° posto</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Classifica() {
  const { vai } = useExtra();
  const { voci } = useStorico();
  const { profilo } = useProfiloSfide();
  const righe = costruisciClassifica(voci, profilo.nome ?? 'Tu');
  // Il podio compare con almeno tre persone vere e mostra i primi tre: l'elenco sotto riprende dal quarto, nessuno compare due volte.
  const conPodio = righe.length >= 3;
  const nelPodio = Math.min(3, righe.length);
  const elenco = conPodio ? righe.slice(nelPodio) : righe;
  const primo = conPodio ? nelPodio : 0;
  const mia = righe.findIndex(r => r.io);
  const mioPosto = mia >= 0 ? posizione(righe, righe[mia]) : 0;
  const pari = mia >= 0 && righe.filter(x => posizione(righe, x) === mioPosto).length > 1;

  const info = (
    <Regole righe={[
      'La classifica è tra te e le persone con cui hai fatto un duello: la media delle risposte giuste nei duelli giocati con te.',
      'A parità di media decide il tempo.',
      'Chi non ha duellato con te non compare: nessuna posizione è inventata.',
      'Il podio compare quando siete almeno in tre.',
      'La classifica con tutti gli studenti (NOI) richiede il collegamento: finché non c\'è, vedi solo questa.',
    ]} />
  );

  return (
    <SchedaProveSfide sezione="classifica" info={info} titoloInfo="Classifica">
      {righe.length === 0 ? (
        <Fermo illustrazione={{ nome: 'successo' }} titolo="Nessuna classifica per ora" causa="Nasce dalla prima sfida a due.">
          <Bottone icona="duello" onClick={() => vai('sfide')}>Sfida un amico</Bottone>
        </Fermo>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {/* La tua posizione (concept 30.14): un numero vero, calcolato qui. */}
          <Carta>
            <div role="status" aria-label={`La tua posizione: ${mioPosto}${pari ? ', a pari merito,' : ''} su ${righe.length}`}>
              <p aria-hidden className="text-s1 font-semibold text-testo-tenue">La tua posizione</p>
              <p aria-hidden className="text-s5 font-extrabold tabular-nums text-testo">{mioPosto}<span className="text-s2 font-bold text-testo-tenue"> su {righe.length}{pari && ' · a pari merito'}</span></p>
            </div>
          </Carta>
          {conPodio && <Carta><Podio righe={righe} /></Carta>}
          {elenco.length > 0 && (
            <ol className="flex flex-col gap-2" start={primo + 1}>
              {elenco.map(r => {
                const i = posizione(righe, r) - 1;
                return (
                  <li key={r.id} className={cn('flex items-center gap-3 rounded-xl border p-3', r.io ? 'border-azione/50 bg-azione-tinta dark:bg-superficie dark:border-azione/60' : 'border-linea bg-superficie')}>
                    <span className="w-6 text-center text-s2 font-extrabold tabular-nums text-testo-tenue" aria-label={`Posizione ${i + 1}`}>{i + 1}</span>
                    <Avatar nome={r.nome} io={r.io} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-s2 font-bold text-testo">{r.io ? `${r.nome} (tu)` : r.nome}</span>
                      <span className="flex items-center gap-3 text-s1 tabular-nums text-testo-tenue">
                        <span role="img" aria-label={`${r.duelli} duelli`} className="inline-flex items-center gap-1"><Icona nome="sfide" size={16} />{r.duelli} {r.duelli === 1 ? 'duello' : 'duelli'}</span>
                        <span role="img" aria-label={`Tempo medio ${tempoBreve(r.secondiMedi)}`} className="inline-flex items-center gap-1"><Icona nome="tempo" size={16} />{tempoBreve(r.secondiMedi)}</span>
                      </span>
                    </span>
                    <span className="block text-s3 font-extrabold tabular-nums text-testo" aria-label={`media ${suDieci(r.percentuale)} risposte giuste`}>{suDieci(r.percentuale)}</span>
                  </li>
                );
              })}
            </ol>
          )}
          {righe.length < 3 && (
            <p data-testo-ok className="text-s1 text-testo-tenue">Il podio compare quando siete almeno in tre.</p>
          )}
        </div>
      )}

      {/* Punto di innesto della classifica NOI: l'agente del progetto sostituisce ClassificaNoi.tsx. Nessuna fonte per saperlo ancora: sempre «non collegato». */}
      <ClassificaNoi attivo={false} />
    </SchedaProveSfide>
  );
}
