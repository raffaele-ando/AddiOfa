import { OFA_DEADLINES, OFA_RULES_NOTE, RETAKE_COST_EUR, EXAM } from '../../config/offer';
import { Icona } from '../../brand/icone/Icona';
import { Illustrazione } from '../../brand/Illustrazione';
import { BottoneLink, InfoFoglio, Sezione, TitoloSezione, Evidenza } from './comune';
import { TestoOfa } from './dati';

// «Cos’è l’OFA di inglese?»: titolo e due righe in alto, poi quattro conseguenze (cifre vere da config/offer.ts, tutte diritte) e la carta blu che porta al test.
// Telefono 2x2 con la carta blu a tutta larghezza; da 1024 px cinque carte in fila, la blu staccata da un segno di passaggio.
// Ogni conseguenza ha la sua illustrazione (una per significato, 64 px di altezza): spiega il fatto prima del testo.
const CARTE: { arte: string; titolo: string; sotto: string }[] = [
  { arte: 'mancato-superamento', titolo: `Sotto ${EXAM.passMark} su ${EXAM.questions}`, sotto: 'il test non è superato' },
  { arte: 'rischio-economico-ali', titolo: `Circa ${RETAKE_COST_EUR} € a tentativo`, sotto: 'presso gli enti convenzionati' },
  { arte: 'piano-studi-bloccato', titolo: 'Piano di studi limitato', sotto: 'solo esami del 1° anno' },
  { arte: 'cappello-laurea-orologio', titolo: 'Scadenze del 2° anno', sotto: 'tra fine agosto e fine settembre' },
];

function PiuDettagli() {
  return (
    <InfoFoglio titolo="OFA di inglese: cosa succede se non lo superi" etichetta="Cosa succede se non superi il test"
      bottone={apri => <BottoneLink onClick={apri}>Se non lo superi</BottoneLink>}>
      <TestoOfa />
      <dl className="mt-3 grid grid-cols-3 gap-2">
        {OFA_DEADLINES.map(d => (
          <div key={d.scuola} className="rounded-xl bg-medio-tinta px-2 py-2 text-center">
            <dt className="text-s1 font-semibold text-medio-testo">{d.scuola}</dt>
            <dd className="text-s2 font-extrabold text-testo">{d.data}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-s1 text-testo-tenue">Scadenze del calendario 2026/27 per avere il piano completo del 2° anno. {OFA_RULES_NOTE}</p>
    </InfoFoglio>
  );
}

export default function SeNonSuperi({ onStart }: { onStart(): void }) {
  return (
    <Sezione id="ofa" titoloId="t-ofa">
      <div data-testo-ok>
        <TitoloSezione id="t-ofa" occhiello="Prima del test">
          Cos’è l’<Evidenza>OFA di inglese?</Evidenza>
        </TitoloSezione>
        <p className="mt-4 max-w-xl text-s2 leading-6 text-testo-tenue lg:text-s3">
          L’OFA è un obbligo formativo aggiuntivo. Finché non superi il test d’inglese, il tuo piano di studi resta limitato agli esami del primo anno. Ogni nuovo tentativo costa.
        </p>
      </div>

      <ol data-testo-ok className="mt-6 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.25fr)] lg:gap-4">
        {CARTE.map(c => (
          <li key={c.titolo} className="flex flex-col justify-start rounded-2xl border border-linea bg-superficie p-4">
            <span aria-hidden="true" className="mb-3 flex h-16 items-center [&_img]:h-16 [&_img]:w-auto"><Illustrazione nome={c.arte} /></span>
            <span className="block text-s2 font-bold text-testo">{c.titolo}</span>
            <span className="mt-1 block text-s1 font-medium text-testo-tenue">{c.sotto}</span>
          </li>
        ))}
        {/* niente freccia nel solco fra la quarta carta e la carta blu: galleggiava fra le due; la carta blu si distingue già per colore e azione */}
        <li className="relative col-span-2 flex flex-col justify-between gap-4 rounded-2xl border border-azione/30 bg-azione-tinta p-4 lg:col-span-1 lg:min-h-0">
          <p className="text-s3 font-bold text-testo">Con AddiOFA arrivi <span className="text-azione-testo">al test preparato.</span></p>
          <button type="button" onClick={onStart}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl text-s2 font-bold text-azione-testo underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azione">
            Inizia il test di livello<Icona nome="avanti" size={20} />
          </button>
        </li>
      </ol>
      <div className="mt-3 lg:mt-6"><PiuDettagli /></div>
    </Sezione>
  );
}
