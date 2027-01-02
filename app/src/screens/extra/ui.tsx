// Mattoncini comuni a TUTTE le schermate extra: una sola impostazione di pagina, intestazione e sezione, così profilo, sfide,
// studio e servizi hanno la stessa gerarchia e lo stesso posto per i comandi.
// Misure, colori e raggi: docs/design/SISTEMA.md (griglia 4 px, card 16, controlli 12, tessera 40 con icona 20).
// Regole: la freccia indietro sta sulla stessa riga del titolo; a destra del titolo solo un comando piccolo (ingranaggio, info),
// mai un'illustrazione o un'icona decorativa; il sottotitolo è una frase sola; la barra in basso la mette l'App.
// Superfici: fondo unico, card bianche con filo di 1 px e nessuna ombra (l'ombra è solo di ciò che sta sopra la pagina).
// Icone e illustrazioni: icone a tratto per azioni, righe e metadati; illustrazioni solo per gli stati vuoto/errore (96-120 px) e per la testata di Community.
import { useEffect, useRef, type CSSProperties, type KeyboardEvent as TastoReact, type ReactElement, type ReactNode, type Ref } from 'react';
import { createPortal } from 'react-dom';
import { Icona, type NomeIcona } from '../../brand/icone/Icona';
import { Illustrazione } from '../../brand/Illustrazione';
import { FONT } from '../../brand/tokens';
import { playTapSound } from '../../lib/audio';
import { cn } from '../../lib/utils';
import { useTrappolaFuoco } from '../../hooks/useTrappolaFuoco';
import { useSchermoAlto } from '../../hooks/useSchermoAlto';

export interface PropsPagina {
  titolo: string;
  sottotitolo?: ReactNode;
  /** Freccia indietro. Assente = nessuna freccia (schermate a livello di scheda). */
  onBack?: () => void;
  /** Un comando piccolo a destra del titolo (ingranaggio, info). Mai illustrazioni. */
  destra?: ReactNode;
  /** Fondo velato (`fondo`) con card bianche (`Carta`): il sistema nuovo. Senza, il fondo resta bianco (schermate di altri). */
  velata?: boolean;
  /** Piè di pagina (il pulsante principale di un modulo): fisso in basso sul telefono, subito sotto il contenuto su tablet e computer alti. */
  piede?: ReactNode;
  children: ReactNode;
}

/** Pagina a scorrimento: colonna centrata, intestazione con freccia indietro e titolo sulla stessa riga. */
export function Pagina({ titolo, sottotitolo, onBack, destra, velata, piede, children }: PropsPagina) {
  const alto = useSchermoAlto();
  return (
    // un solo sfondo per tutte le pagine: il fondo grigio-azzurro con le carte bianche (`velata` resta per compatibilità)
    <div className="h-full w-full text-testo overflow-hidden flex flex-col bg-fondo" style={{ fontFamily: FONT }} data-velata={velata ? '' : undefined}>
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
        <div className="contenuto px-4 sm:px-8 pt-[max(12px,env(safe-area-inset-top))] pb-8">
          <header className="flex items-start gap-1">
            {onBack && (
              <TastoIcona icona="indietro" etichetta="Indietro" onClick={onBack} lato={24} className="-ml-3" />
            )}
            <div className="min-w-0 flex-1">
              <h1 className="flex min-h-11 items-center text-s4 font-extrabold tracking-[-0.02em] text-testo">{titolo}</h1>
              {sottotitolo && <p data-testo-ok className="-mt-1 text-s2 text-testo-tenue">{sottotitolo}</p>}
            </div>
            {destra && <div className="flex min-h-11 shrink-0 items-center">{destra}</div>}
          </header>
          {children}
          {/* su tablet e computer alti il pulsante segue il contenuto (non resta fisso in fondo, lontano dai campi) */}
          {piede && alto && <div className="mt-6">{piede}</div>}
        </div>
      </div>
      {piede && !alto && (
        <div className="shrink-0 border-t border-linea bg-fondo px-4 sm:px-8 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]">
          <div className="contenuto">{piede}</div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Colore con significato (docs/design/SISTEMA.md): blu = azione, avanzamento e dati neutri; corallo, ambra e verde-acqua = SOLO la fascia di un
// risultato (mai per distinguere categorie); viola = solo il livello. Il testo grande resta navy: il colore sta in icone, barre e numeri chiave.
export type Tono = 'azione' | 'alto' | 'medio' | 'basso' | 'viola';

/** Classi complete (Tailwind le trova come testo): tinta di fondo, icona, testo di accento leggibile, barra piena, fondo di pulsante col suo testo (`*-su`: sopra l'ambra mai il bianco). Nella barra l'ambra è medio-barra (3:1 sulla carta). */
export const TONI: Record<Tono, { tinta: string; icona: string; testo: string; barra: string; pieno: string; bordo: string }> = {
  azione: { tinta: 'bg-azione-tinta', icona: 'text-azione-testo', testo: 'text-azione-testo', barra: 'bg-azione', pieno: 'bg-azione text-azione-su', bordo: 'border-azione/30 dark:border-linea' },
  alto: { tinta: 'bg-alto-tinta', icona: 'text-alto-numero', testo: 'text-alto-testo', barra: 'bg-alto', pieno: 'bg-alto-pieno text-alto-su', bordo: 'border-alto/30' },
  medio: { tinta: 'bg-medio-tinta', icona: 'text-medio-numero', testo: 'text-medio-testo', barra: 'bg-medio-barra', pieno: 'bg-medio-pieno text-medio-su', bordo: 'border-medio/30' },
  basso: { tinta: 'bg-basso-tinta', icona: 'text-basso-numero', testo: 'text-basso-testo', barra: 'bg-basso', pieno: 'bg-basso-pieno text-basso-su', bordo: 'border-basso/30' },
  viola: { tinta: 'bg-viola-tinta', icona: 'text-viola', testo: 'text-viola-testo', barra: 'bg-viola', pieno: 'bg-viola-pieno text-viola-su', bordo: 'border-viola/30' },
};

/** Card bianca (superficie, bordo, ombra leggera in chiaro; in scuro solo il bordo). `tono` colora lo sfondo solo per la card in evidenza della
 *  schermata (di norma una): in chiaro la tinta, in scuro la superficie con il bordo nel colore (niente fondi marrone, palude o melanzana). */
export function Carta({ children, className, tono = 'neutro', as: Tag = 'div' }: {
  children: ReactNode; className?: string; tono?: 'neutro' | Tono; as?: 'div' | 'section' | 'li';
}) {
  const stile = {
    neutro: 'border-linea bg-superficie',
    azione: 'border-azione/25 bg-azione-tinta dark:bg-superficie dark:border-linea',
    alto: 'border-linea bg-superficie',
    medio: 'border-linea bg-superficie',
    basso: 'border-linea bg-superficie',
    viola: 'border-viola/30 bg-viola-tinta dark:bg-superficie dark:border-viola/45',
  } as const;
  return <Tag className={cn('rounded-2xl border p-4', stile[tono], className)}>{children}</Tag>;
}

export type VariantePulsante = 'primario' | 'secondario' | 'tinta' | 'testo' | 'pericolo';

/** IL pulsante dell'app: 48 px (al massimo 360 di larghezza da tablet in su), raggio 12, testo 15/700, sempre con un verbo; l'icona (20 px) è facoltativa, a sinistra. Uno solo `primario` per schermata.
 *  Spento = superficie tenue e testo tenue, leggibile (mai il blu sbiadito). Il solo pulsante più alto è PrimaryButton (56 px, passi a tutto schermo). */
export function Pulsante({ children, onClick, variante = 'primario', disabled, className, icona, type = 'button', ref }: {
  children: ReactNode; onClick?: () => void; variante?: VariantePulsante; disabled?: boolean; className?: string;
  /** Il nome di un'icona (20 px) o un elemento già pronto. */
  icona?: NomeIcona | ReactElement; type?: 'button' | 'submit'; ref?: Ref<HTMLButtonElement>;
}) {
  const v = {
    primario: 'bg-azione text-azione-su',
    secondario: 'border border-tacca bg-superficie text-testo',
    tinta: 'bg-azione-tinta text-azione-testo',
    testo: 'bg-transparent text-azione-testo',
    pericolo: 'bg-errore text-errore-su',
  } as const;
  return (
    <button ref={ref} type={type} disabled={disabled} onClick={onClick ? () => { playTapSound(); onClick(); } : undefined}
      className={cn('brand-premibile inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-s2 font-bold transition-colors duration-100 sm:max-w-[360px]',
        'disabled:pointer-events-none disabled:border disabled:border-linea disabled:bg-superficie-2 disabled:text-testo-tenue', v[variante], className)}>
      {typeof icona === 'string' ? <Icona nome={icona} size={20} /> : icona}{children}
    </button>
  );
}

/** Stato vuoto, errore, non trovato: UN solo modo di dirlo in tutta l'app. Illustrazione da 96 px, titolo senza punto, UNA riga di causa, azioni con un verbo.
 *  `pagina` = centrato nella pagina intera. */
export function Vuoto({ illustrazione, titolo, causa, azioni, pagina, className }: {
  illustrazione?: string; titolo: string; causa?: ReactNode; azioni?: ReactNode; pagina?: boolean; className?: string;
}) {
  return (
    <div role="status" className={cn('flex flex-col items-center text-center', pagina ? 'min-h-0 flex-1 justify-center py-6' : 'py-6', className)}>
      {illustrazione && <span aria-hidden="true" className="mb-4 grid h-24 place-items-center"><Illustrazione nome={illustrazione} lato={96} /></span>}
      <h2 className="text-s3 font-bold text-testo text-balance">{titolo}</h2>
      {causa && <p data-testo-ok className="mt-1 max-w-[34ch] text-s2 leading-6 text-testo-tenue text-balance">{causa}</p>}
      {azioni && <div className="mt-6 flex w-full max-w-[360px] flex-col gap-3">{azioni}</div>}
    </div>
  );
}

/** Titolo di sezione 19/700, con a destra un'azione scritta («Vedi tutti») o un'indicazione breve. */
export function TitoloSezione({ id, children, azione, destra }: { id?: string; children: ReactNode; azione?: { testo: string; onClick: () => void }; destra?: ReactNode }) {
  return (
    <div className="flex min-h-6 items-center justify-between gap-3">
      <h2 id={id} className="text-s3 font-bold text-testo">{children}</h2>
      {azione ? (
        <button type="button" onClick={() => { playTapSound(); azione.onClick(); }}
          className="brand-premibile -my-3 -mr-2 inline-flex min-h-11 items-center gap-1 rounded-xl px-2 text-s2 font-bold text-azione-testo">
          {azione.testo}<Icona nome="avanti" size={16} />
        </button>
      ) : destra}
    </div>
  );
}

/** Sezione con titolo e, se serve, un'azione scritta o un'indicazione breve a destra. Blocchi a 12 px, sezioni a 32 px. */
export function Sezione({ id, titolo, destra, azione, children, className }: { id: string; titolo: string; destra?: ReactNode; azione?: { testo: string; onClick: () => void }; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn('mt-8 flex flex-col gap-3', className)}>
      <TitoloSezione id={id} azione={azione} destra={destra}>{titolo}</TitoloSezione>
      {children}
    </section>
  );
}

/** Tessera quadrata con l'icona, nel tono scelto. In chiaro la tinta del tono; in scuro un fondo neutro (le tinte scure attorno alle icone
 *  sembravano buchi), con l'icona nel colore del tono. */
export function IconaTono({ tono, children, lato = 40, className }: { tono: Tono; children: ReactNode; lato?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('grid shrink-0 place-items-center rounded-xl', TONI[tono].tinta, TONI[tono].icona, className)} style={{ width: lato, height: lato }}>
      {children}
    </span>
  );
}

/** Barra di avanzamento nel tono scelto. `valore` da 0 a 100. */
export function BarraTono({ valore, tono = 'azione', className }: { valore: number; tono?: Tono; className?: string }) {
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-tacca', className)} role="presentation">
      <div className={cn('h-full rounded-full', TONI[tono].barra)} style={{ width: `${Math.max(0, Math.min(100, valore))}%` }} />
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Controlli: UN solo segmentato, UN solo filtro a chip, UNA sola riga di lista. Sempre con le parole (l'icona è facoltativa).

/** Frecce in un gruppo di radio (come i radio nativi): sinistra/su la voce prima, destra/giù la dopo; il fuoco segue la scelta. */
function frecceRadio<T extends string>(e: TastoReact<HTMLElement>, ids: T[], valore: T, onScegli: (v: T) => void) {
  const passo = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
  if (!passo || ids.length === 0) return;
  e.preventDefault();
  const i = (Math.max(0, ids.indexOf(valore)) + passo + ids.length) % ids.length;
  onScegli(ids[i]);
  const gruppo = e.currentTarget;
  const etichetta = gruppo.getAttribute('aria-label');
  // se la scelta cambia schermata (selettore delle Sfide) il gruppo è stato rifatto: si cerca quello nuovo con la stessa etichetta
  const metti = () => {
    const vivo = gruppo.isConnected ? gruppo : etichetta ? document.querySelector<HTMLElement>(`[role=radiogroup][aria-label="${CSS.escape(etichetta)}"]`) : null;
    vivo?.querySelectorAll<HTMLElement>('[role=radio]')[i]?.focus();
  };
  requestAnimationFrame(metti);
  // la schermata nuova può arrivare dopo (caricata a parte): si riprova per un secondo al massimo
  let tentativi = 0;
  const riprova = () => {
    const vivo = !gruppo.isConnected && etichetta ? document.querySelector(`[role=radiogroup][aria-label="${CSS.escape(etichetta)}"]`) : null;
    if (vivo) metti(); else if (++tentativi < 20) setTimeout(riprova, 50);
  };
  setTimeout(riprova, 50);
}

/** Controllo segmentato con le parole (13-14 px, 600): traccia incavata, voce scelta sollevata (bianca in chiaro, più chiara della traccia in scuro)
 *  con il testo `azione`. Da 2 a 4 voci. L'icona a sinistra è facoltativa. */
export function Segmenti<T extends string>({ nome, voci, valore, onScegli, className }: {
  nome: string; voci: { id: T; nome: string; icona?: NomeIcona; conto?: ReactNode }[]; valore: T; onScegli: (v: T) => void; className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={nome} className={cn('grid gap-1 rounded-xl border border-linea bg-superficie-2 p-1 dark:bg-fondo', className)}
      style={{ gridTemplateColumns: `repeat(${voci.length}, minmax(0, 1fr))` }} onKeyDown={e => frecceRadio(e, voci.map(v => v.id), valore, onScegli)}>
      {voci.map(v => {
        const on = v.id === valore;
        return (
          <button key={v.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => { if (!on) { playTapSound(); onScegli(v.id); } }}
            className={cn('brand-premibile flex h-11 min-w-0 items-center justify-center gap-2 rounded-lg px-1 text-s2 transition-colors duration-100',
              on ? 'bg-superficie font-bold text-azione-testo shadow-sm dark:bg-superficie-2 dark:shadow-none' : 'font-semibold text-testo-tenue')}>
            {v.icona && <Icona nome={v.icona} size={20} className="shrink-0 max-[399px]:hidden" />}
            <span className="truncate">{v.nome}</span>
            {v.conto !== undefined && <span className="shrink-0 text-s1 font-semibold tabular-nums opacity-80">{v.conto}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Filtri a chip con le parole, in una riga che scorre di lato (40 px di altezza, tutti uguali). Il chip scelto è blu tenue con bordo azione. */
export function FiltriChip<T extends string>({ nome, voci, valore, onScegli, className }: {
  nome: string; voci: { id: T; nome: string; conto?: ReactNode }[]; valore: T; onScegli: (v: T) => void; className?: string;
}) {
  return (
    // vanno a capo: nessun filtro nascosto fuori dallo schermo
    <div role="radiogroup" aria-label={nome} className={cn('flex flex-wrap gap-2 pb-1', className)} onKeyDown={e => frecceRadio(e, voci.map(v => v.id), valore, onScegli)}>
      {voci.map(v => {
        const on = v.id === valore;
        return (
          <button key={v.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => { playTapSound(); onScegli(v.id); }}
            className={cn('brand-premibile inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-s2 font-semibold',
              on ? 'border-azione bg-azione-tinta text-azione-testo' : 'border-linea bg-superficie text-testo')}>
            {v.nome}{v.conto !== undefined && <span className="text-s1 tabular-nums text-testo-tenue">{v.conto}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Gruppo di righe: UNA card con filetti che iniziano dopo la tessera (56 px). */
export function GruppoRighe({ children, etichetta, className }: { children: ReactNode; etichetta: string; className?: string }) {
  return (
    <section aria-label={etichetta} className={cn('overflow-hidden rounded-2xl border border-linea bg-superficie', className)}>
      <ul className="flex flex-col">{children}</ul>
    </section>
  );
}

/** Riga di lista: tessera 40 px (raggio 12) con l'icona a tratto 20 px, titolo 15/600, sottotitolo 12 tenue, a destra un valore o la freccia.
 *  Minimo 56 px; il filetto fra le righe parte dopo la tessera. Niente illustrazioni nelle righe. */
export function Riga({ icona, tono, titolo, sottotitolo, destra, onClick, className }: {
  icona?: NomeIcona; tono?: Tono | 'errore'; titolo: ReactNode; sottotitolo?: ReactNode; destra?: ReactNode; onClick?: () => void; className?: string;
}) {
  const corpo = (
    <>
      {icona && (tono === 'errore'
        ? <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-errore-tinta text-errore-testo"><Icona nome={icona} size={20} /></span>
        : tono
        ? <IconaTono tono={tono} lato={40}><Icona nome={icona} size={20} /></IconaTono>
        : <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-superficie-2 text-testo-tenue"><Icona nome={icona} size={20} /></span>)}
      <span className="min-w-0 flex-1">
        <span className="block text-s2 font-semibold text-testo">{titolo}</span>
        {sottotitolo && <span data-testo-ok className="block text-s1 text-testo-tenue">{sottotitolo}</span>}
      </span>
      {destra}
      {onClick && !destra && <Icona nome="avanti" size={20} className="shrink-0 text-testo-tenue" />}
    </>
  );
  const base = 'flex w-full min-h-14 items-center gap-3 px-4 py-2 text-left';
  // filetto che parte dopo la tessera
  const filetto = 'relative [&:not(:first-child)]:before:absolute [&:not(:first-child)]:before:left-[68px] [&:not(:first-child)]:before:right-0 [&:not(:first-child)]:before:top-0 [&:not(:first-child)]:before:h-px [&:not(:first-child)]:before:bg-linea';
  return (
    <li className={cn(filetto, className)}>
      {onClick
        ? <button type="button" onClick={() => { playTapSound(); onClick(); }} className={cn('brand-premibile', base)}>{corpo}</button>
        : <div className={base}>{corpo}</div>}
    </li>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Testata delle tre schede (Simulazioni, Lezioni; la Home ha il marchio al posto del titolo): titolo a sinistra, il profilo
// sempre a destra, nello stesso punto in tutta l'app. Nessuna frase sotto il titolo.
export function TestataScheda({ titolo, onProfilo, destra }: { titolo: string; onProfilo: () => void; destra?: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <h1 className="flex min-h-11 items-center text-s4 font-extrabold tracking-[-0.02em] text-testo">{titolo}</h1>
      <div className="flex items-center gap-2">
        {destra && <span className="mr-2 lg:mr-0">{destra}</span>}
        {/* da 1024 px il profilo sta nella barra delle sezioni in alto */}
        <TastoProfilo onClick={onProfilo} className="lg:hidden" />
      </div>
    </header>
  );
}

/**
 * Pulsante tondo con la sola icona: Indietro, Chiudi, Cancella, Impostazioni. L'unico modo di farlo: area di tocco 44 px ed etichetta obbligatoria.
 * `pieno` mette il fondo grigio (chiusura dei fogli, comandi a destra del titolo). Ai margini della pagina si allinea con `className="-ml-3"`.
 */
export function TastoIcona({ icona, etichetta, onClick, lato = 20, pieno, disabled, className, style }: {
  icona: NomeIcona; etichetta: string; onClick: () => void; lato?: 16 | 20 | 24; pieno?: boolean; disabled?: boolean; className?: string; style?: CSSProperties;
}) {
  return (
    <button type="button" onClick={() => { playTapSound(); onClick(); }} aria-label={etichetta} disabled={disabled} style={style}
      className={cn('brand-premibile grid h-11 w-11 shrink-0 place-items-center rounded-full disabled:opacity-30',
        pieno ? 'bg-superficie-2 text-testo' : 'text-testo-tenue hover:text-testo', className)}>
      <Icona nome={icona} size={lato} />
    </button>
  );
}

/** La «i»: le spiegazioni lunghe non stanno scritte in pagina, si aprono qui (`Foglio`). */
export function PulsanteInfo({ onClick, etichetta = 'Informazioni', className, style }: { onClick: () => void; etichetta?: string; className?: string; style?: CSSProperties }) {
  return <TastoIcona icona="info" etichetta={etichetta} onClick={onClick} className={cn('-mr-2', className)} style={style} />;
}

/** Il profilo a destra del titolo, sul telefono: area di tocco 44 px, cerchio disegnato 36 px. */
export function TastoProfilo({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" onClick={() => { playTapSound(); onClick(); }} aria-label="Profilo"
      className={cn('velo-dentro brand-premibile -m-1 grid h-11 w-11 place-items-center rounded-full', className)}>
      <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-superficie-2 text-testo"><Icona nome="profilo" size={20} /></span>
    </button>
  );
}

/**
 * L'unico foglio a comparsa: dal basso sul telefono, al centro da 640 px. Titolo e Chiudi restano fermi, scorre il contenuto; `piede` è un'azione fissa in fondo.
 * Si chiude con la X, toccando fuori o con Esc. Il fuoco entra nel foglio (sul primo campo da scrivere, altrimenti su Chiudi), Tab resta dentro,
 * alla chiusura torna dov'era. Sta sul body: nessun contenitore che scorre o ritaglia lo sposta. Per chiedere una conferma: `ConfirmDialog`.
 */
export function Foglio({ aperto, onChiudi, titolo, piede, children }: { aperto: boolean; onChiudi: () => void; titolo: string; piede?: ReactNode; children: ReactNode }) {
  const foglio = useRef<HTMLDivElement>(null);
  useTrappolaFuoco(foglio, aperto, onChiudi);
  useEffect(() => {
    if (!aperto) return;
    const prima = document.activeElement as HTMLElement | null;
    const el = foglio.current;
    (el?.querySelector<HTMLElement>('input:not([readonly]), textarea:not([readonly]), select') ?? el?.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true });
    return () => { prima?.focus?.({ preventScroll: true }); };
  }, [aperto]);
  if (!aperto) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-6" onClick={e => { if (e.target === e.currentTarget) onChiudi(); }}>
      <div ref={foglio} role="dialog" aria-modal="true" aria-label={titolo}
        className="flex max-h-[88%] w-full max-w-[480px] flex-col rounded-t-2xl border-t border-linea bg-superficie text-testo shadow-xl dark:shadow-none sm:rounded-2xl sm:border">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6 sm:pt-6">
          <h2 className="text-s3 font-bold">{titolo}</h2>
          <TastoIcona icona="chiudi" etichetta="Chiudi" onClick={onChiudi} pieno />
        </div>
        <div className={cn('min-h-0 overflow-y-auto px-4 pt-1 text-s2 leading-6 sm:px-6', piede ? 'pb-2' : 'pb-8 sm:pb-6')}>{children}</div>
        {piede && <div className="shrink-0 px-4 pb-4 pt-3 sm:px-6 sm:pb-6">{piede}</div>}
      </div>
    </div>,
    document.body,
  );
}
