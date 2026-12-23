// Mattoncini comuni delle schermate di Project (Esplora, Project ID, ATLAS, NOI, Agorà): pagina, testata con illustrazione, righe, interruttore.
import type { ReactNode } from 'react';
import { Icona, type NomeIcona } from '../../../brand/icone/Icona';
import { Illustrazione } from '../../../brand/Illustrazione';
import { playTapSound } from '../../../lib/audio';
import { cn } from '../../../lib/utils';
import { TONI, type Tono } from '../ui';

import { Etichetta as EtichettaBase } from '../servizi/componenti';
export { Pagina, Sezione, Nota, BottoneAzione, BottoneSecondario, copiaTesto } from '../servizi/componenti';

/** Tono di uno stato: i toni delle fasce più `errore` (rosso: solo per ciò che è andato storto, mai per la fascia «bassa»). */
export type TonoStato = Tono | 'neutro' | 'errore';

/** Pillola di stato: come quella dei servizi, più il tono `errore` (classi `errore*`, con la parola sempre scritta). In scuro il fondo è neutro. */
export function Etichetta({ tono = 'neutro', children, className }: { tono?: TonoStato; children: ReactNode; className?: string }) {
  if (tono !== 'errore') return <EtichettaBase tono={tono} className={cn(tono !== 'neutro' && 'dark:bg-superficie-2', className)}>{children}</EtichettaBase>;
  return <span className={cn('inline-flex items-center gap-1 rounded-full bg-errore-tinta px-2 py-0.5 text-s1 font-semibold text-errore-testo dark:bg-superficie-2', className)}>{children}</span>;
}

/** Illustrazione di testata: SOLO in Community, NOI e Agorà, centrata, a 96 px (160 in Community) (la stessa posizione e dimensione ovunque). */
export function Testata({ nome, lato = 96, className }: { nome: string; lato?: number; className?: string }) {
  return (
    <div className={cn('mt-2 flex justify-center', className)}>
      <Illustrazione nome={nome} lato={lato} />
    </div>
  );
}

/** Interruttore con i token del tema (spento di partenza). */
export function Interruttore({ acceso, onChange, etichetta, disabled }: { acceso: boolean; onChange: (v: boolean) => void; etichetta: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={acceso} aria-label={etichetta} disabled={disabled}
      onClick={() => { playTapSound(); onChange(!acceso); }}
      className={cn('relative h-7 w-12 shrink-0 rounded-full border-2 transition-colors duration-100 disabled:opacity-50', acceso ? 'border-azione bg-azione' : 'border-bordo-campo bg-superficie-2')}>
      <span className={cn('absolute left-0.5 top-0.5 h-5 w-5 rounded-full shadow', acceso ? 'translate-x-5 bg-azione-su' : 'bg-bordo-campo')} />
    </button>
  );
}

/** Una riga di dato (come quelle di Project ID): tessera neutra con l'icona, etichetta 13 px sopra, valore 15/600 sotto. `valore` può essere un nodo (pillole di stato).
 *  Le icone sono tutte neutre: la categoria si legge dall'icona e dall'etichetta, il colore sta solo nelle pillole di stato. */
export function RigaDato({ icona, etichetta, valore }: { icona?: NomeIcona; etichetta: string; valore: ReactNode; tono?: Tono | 'errore' }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      {icona && <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-superficie-2 text-testo-tenue"><Icona nome={icona} size={20} /></span>}
      <span className="min-w-0 flex-1">
        <span className="block text-s1 font-semibold text-testo-tenue">{etichetta}</span>
        <span data-testo-ok className="block break-words text-s2 font-semibold text-testo">{valore}</span>
      </span>
    </li>
  );
}

/** Pulsante di riga con icona a sinistra (esporta, scollega, elimina...). */
export function BottoneRiga({ icona, children, onClick, tono = 'neutro', disabled }: { icona: NomeIcona; children: ReactNode; onClick: () => void; tono?: 'neutro' | 'rischio'; disabled?: boolean }) {
  return (
    <button type="button" disabled={disabled} onClick={() => { playTapSound(); onClick(); }}
      className={cn('brand-premibile flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-s2 font-semibold disabled:opacity-50 disabled:pointer-events-none',
        tono === 'rischio' ? 'border-basso/40 bg-basso-tinta text-basso-testo dark:bg-superficie' : 'border-linea bg-superficie text-testo')}>
      <Icona nome={icona} size={20} className={tono === 'rischio' ? '' : 'text-azione-testo'} />{children}
    </button>
  );
}
