import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { theoryTopics, type TheoryTopic } from '../data/theory';
import { playTapSound } from '../lib/audio';
import { cn } from '../lib/utils';
import { RichText } from '../components/ui';
import { FONT } from '../brand/tokens';
import { Icona } from '../brand/icone/Icona';
import { ChipLivello, Arte, TesseraLezione, StatoVuoto } from './extra/studio/comune';
import { ordinaPercorso, titoloBreve } from '../lib/studio/percorso';

interface TheoryProps {
  onBack(): void;
  initialTopicId?: string;
}

type Livello = TheoryTopic['livello'];
const LIVELLI: { id: Livello }[] = [{ id: 'A1' }, { id: 'A2' }, { id: 'B1' }];

// Ordine di studio: quello del Percorso (per livello, poi didattico), così il numero di ogni lezione è lo stesso ovunque. Solo gli argomenti pronti.
const ordinati: TheoryTopic[] = ordinaPercorso(theoryTopics);
const pronti = ordinati;
/** Il numero della lezione (1-31), lo stesso del Percorso e della Home. */
const numeroLezione = (t: TheoryTopic) => pronti.findIndex(x => x.id === t.id) + 1;

/** Pagina di teoria: stessa cornice delle schermate extra (freccia a sinistra del titolo, colonna di 440 px), ma con il riferimento al titolo per il focus. */
function Cornice({ titolo, titoloRef, onBack, children, intestazione, arte }: {
  titolo?: string; titoloRef: RefObject<HTMLHeadingElement | null>; onBack: () => void; children: ReactNode; intestazione?: ReactNode; arte?: ReactNode;
}) {
  return (
    <div className="h-full w-full bg-fondo text-testo overflow-hidden flex flex-col" style={{ fontFamily: FONT }}>
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
        <div className="contenuto px-4 sm:px-8 pt-[max(12px,env(safe-area-inset-top))] pb-8">
          <header className="flex items-start gap-1">
            <button type="button" onClick={() => { playTapSound(); onBack(); }} aria-label="Indietro"
              className="brand-premibile -ml-3 grid h-11 w-11 shrink-0 place-items-center rounded-full text-testo-tenue hover:text-testo">
              <Icona nome="indietro" size={24} />
            </button>
            <div className="min-w-0 flex-1">
              <h1 ref={titoloRef} tabIndex={-1} className="text-s4 font-extrabold tracking-[-0.02em] text-testo outline-none break-words min-h-11 flex items-center">{titolo}</h1>
              {intestazione}
            </div>
            {arte && <div className="shrink-0 pt-1">{arte}</div>}
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Theory({ onBack, initialTopicId }: TheoryProps) {
  const [topicId, setTopicId] = useState<string | null>(() => pronti.find(x => x.id === initialTopicId)?.id ?? null);
  const topic = topicId ? pronti.find(t => t.id === topicId) ?? null : null;

  // Al cambio di vista il focus va al titolo: la lettura riparte dall'alto
  const titoloRef = useRef<HTMLHeadingElement>(null);
  const precedente = useRef(topicId);
  useEffect(() => {
    if (precedente.current === topicId) return;
    precedente.current = topicId;
    titoloRef.current?.focus();
    titoloRef.current?.scrollIntoView({ block: 'start' });
  }, [topicId]);

  // Aperta da una lezione (initialTopicId): la freccia riporta alla lezione; dall'elenco, all'elenco.
  const daLezione = useRef(initialTopicId !== undefined).current;

  const apri = (t: TheoryTopic) => setTopicId(t.id);

  if (topic) {
    const i = pronti.findIndex(t => t.id === topic.id);
    return (
      <Dettaglio
        topic={topic}
        numero={i + 1}
        prec={i > 0 ? pronti[i - 1] : null}
        succ={i >= 0 && i < pronti.length - 1 ? pronti[i + 1] : null}
        titoloRef={titoloRef}
        onList={daLezione ? onBack : () => setTopicId(null)}
        onGo={apri}
      />
    );
  }

  const nPronti = pronti.length;
  return (
    <Cornice titolo="Teoria" titoloRef={titoloRef} onBack={onBack}
      arte={nPronti > 0 ? <Arte nome="suggerimenti-consigli" lato={96} /> : undefined}>
      {nPronti === 0 && (
        <div className="mt-4"><StatoVuoto illustrazione={{ nome: 'ricerca-scintille' }} titolo="Nessuna lezione" /></div>
      )}

      {LIVELLI.map(l => {
        const lista = ordinati.filter(t => t.livello === l.id);
        if (lista.length === 0) return null;
        const idTitolo = `liv-${l.id}`;
        return (
          <section key={l.id} aria-labelledby={idTitolo} className="mt-8 flex flex-col gap-3">
            <h2 id={idTitolo} className="inline-flex items-center gap-2">
              <ChipLivello livello={l.id} className="text-s2 px-3 py-1" /><span className="sr-only">Livello {l.id}</span>
            </h2>
            <ul className="flex flex-col gap-3">
              {lista.map(t => <Riga key={t.id} t={t} onOpen={apri} />)}
            </ul>
          </section>
        );
      })}
    </Cornice>
  );
}

function Riga({ t, onOpen }: { t: TheoryTopic; onOpen: (t: TheoryTopic) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => { playTapSound(); onOpen(t); }}
        className={cn(
          'w-full text-left rounded-2xl border border-linea px-4 py-3 min-h-16 flex items-center gap-3',
          'bg-superficie hover:bg-superficie-2 transition-colors duration-100',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azione',
        )}
      >
        <TesseraLezione numero={numeroLezione(t)} tono="neutra" />
        <span className="min-w-0 flex-1">
          <span className="block text-s2 font-bold break-words text-testo">{titoloBreve(t)}</span>
        </span>
        <span aria-hidden="true" className="grid shrink-0 text-testo-tenue"><Icona nome="avanti" size={20} /></span>
      </button>
    </li>
  );
}

function Dettaglio({ topic, numero, prec, succ, titoloRef, onList, onGo }: {
  topic: TheoryTopic;
  numero: number;
  prec: TheoryTopic | null;
  succ: TheoryTopic | null;
  titoloRef: React.RefObject<HTMLHeadingElement | null>;
  onList: () => void;
  onGo: (t: TheoryTopic) => void;
}) {
  const h2 = 'text-s3 font-bold text-testo';
  const corpo = 'text-s2 font-medium text-testo leading-6';
  return (
    <Cornice titoloRef={titoloRef} titolo={titoloBreve(topic)} onBack={onList}
      intestazione={<p className="flex items-center gap-2"><ChipLivello livello={topic.livello} /><span className="sr-only">Livello {topic.livello}</span><span className="text-s1 font-semibold tabular-nums text-testo-tenue">Lezione {numero} di {pronti.length}</span></p>}>
      {/* Il testo della scheda è contenuto (esente dal controllo di testo): attorno non c'è nessuna introduzione. */}
      <article data-testo-ok className="mt-6 flex flex-col gap-8">
        <section aria-labelledby="t-regola" className="flex flex-col gap-3">
          <h2 id="t-regola" className={h2}>Regola</h2>
          {topic.regola.map((r, i) => <p key={i} className={corpo}><RichText text={r} /></p>)}
        </section>

        {topic.esempi.length > 0 && (
          <section aria-labelledby="t-esempi">
            <h2 id="t-esempi" className={h2}>Esempi</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {topic.esempi.map((e, i) => (
                <li key={i} className="border-l-2 border-azione pl-3">
                  <p lang="en" className="text-s2 font-bold text-testo"><RichText text={e.en} /></p>
                  <p className="mt-1 text-s2 font-medium text-testo-tenue"><RichText text={e.it} /></p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {topic.errori.length > 0 && (
          <section aria-labelledby="t-errori">
            <h2 id="t-errori" className={h2}>Errori</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {topic.errori.map((e, i) => (
                <li key={i} className="rounded-2xl border border-linea bg-superficie p-4 flex flex-col gap-3">
                  <h3 className="sr-only">Errore {i + 1}</h3>
                  <p className="flex gap-3 items-start">
                    <span role="img" aria-label="Sbagliato" className="inline-flex items-center shrink-0 rounded-full bg-errore-tinta text-errore-testo p-1"><Icona nome="chiudi" size={16} /></span>
                    <span lang="en" className="text-s2 leading-6 font-semibold text-testo line-through decoration-errore/60 break-words min-w-0">{e.sbagliato}</span>
                  </p>
                  <p className="flex gap-3 items-start">
                    <span role="img" aria-label="Giusto" className="inline-flex items-center shrink-0 rounded-full bg-alto-tinta text-alto-testo p-1"><Icona nome="stato-risposta-giusta" size={16} /></span>
                    <span lang="en" className="text-s2 leading-6 font-bold text-testo break-words min-w-0">{e.giusto}</span>
                  </p>
                  <p className="flex gap-3 items-start text-s2 font-medium text-testo-tenue leading-6">
                    <span role="img" aria-label="Perché" className="grid shrink-0 p-0.5 text-azione-testo"><Icona nome="spiegazioni" size={20} /></span>
                    <span className="min-w-0"><RichText text={e.perche} negate /></span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Il consiglio per il test: l'unico blocco tinto della scheda */}
        {topic.consiglio && (
          <section aria-label="Per il test" className="rounded-2xl bg-azione-tinta p-4">
            <p className="flex gap-3 items-start text-s2 font-medium text-testo leading-6">
              <span aria-hidden="true" className="grid mt-0.5 shrink-0 text-azione-testo"><Icona nome="suggerimento" size={20} /></span>
              <span className="min-w-0"><RichText text={topic.consiglio} /></span>
            </p>
          </section>
        )}
      </article>

      <nav aria-label="Altre lezioni" className="mt-8 flex flex-col gap-3">
        {prec && <Vicino t={prec} verso="prec" onGo={onGo} />}
        {succ && <Vicino t={succ} verso="succ" onGo={onGo} />}
      </nav>
    </Cornice>
  );
}

function Vicino({ t, verso, onGo }: { t: TheoryTopic; verso: 'prec' | 'succ'; onGo: (t: TheoryTopic) => void }) {
  const succ = verso === 'succ';
  return (
    <button
      type="button"
      onClick={() => { playTapSound(); onGo(t); }}
      className="w-full flex items-center gap-3 rounded-2xl border border-linea bg-superficie px-4 py-3 text-left transition-colors duration-100 hover:bg-superficie-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azione"
    >
      {!succ && <span aria-hidden="true" className="grid shrink-0 text-testo-tenue"><Icona nome="indietro" size={20} /></span>}
      {/* la stessa card della scheda della lezione: tessera col numero, titolo, freccia grigia */}
      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-superficie-2 text-s2 font-extrabold tabular-nums text-testo-tenue">{numeroLezione(t)}</span>
      <span className="block min-w-0 flex-1">
        <span className="block text-s1 font-semibold text-testo-tenue">{succ ? 'Lezione successiva' : 'Lezione precedente'}</span>
        <span className="block text-s2 font-bold text-testo break-words">{titoloBreve(t)}</span>
      </span>
      {succ && <span aria-hidden="true" className="grid shrink-0 text-testo-tenue"><Icona nome="avanti" size={20} /></span>}
    </button>
  );
}
