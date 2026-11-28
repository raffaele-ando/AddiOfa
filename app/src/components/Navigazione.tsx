import { playTapSound } from '../lib/audio';
import { Icona, type NomeIcona } from '../brand/icone/Icona';
import { cn } from '../lib/utils';
import Marchio from '../brand/Marchio';

export type Scheda = 'home' | 'esercizi' | 'sfide';

// Tre destinazioni (struttura «Home completa»: la Home ospita lezioni e simulazione; Esercizi e Sfide sono le altre due pagine). Il profilo sta in alto a destra.
const VOCI: { id: Scheda; nome: string; icona: NomeIcona }[] = [
  { id: 'home', nome: 'Home', icona: 'home' },
  { id: 'esercizi', nome: 'Esercizi', icona: 'esercizi' },
  { id: 'sfide', nome: 'Sfide', icona: 'sfide' },
];

/**
 * Barra in basso come nei concept 14 e 45: tre voci con icona e nome, senza pillole né riquadri.
 * Voce attiva: icona PIENA, blu, nome in grassetto (`aria-current`). Voci inattive: icona a contorno, tutte dello stesso grigio-blu `testo-tenue`,
 * senza alcun cambio di colore al passaggio del mouse (il vecchio `hover:text-testo` faceva sembrare più scura la voce toccata per ultima).
 * `attiva = null`: nessuna voce evidenziata (pagina che non appartiene a una scheda).
 * Area di tocco: tutta la colonna, alta almeno 56 px (minimo richiesto 44); etichette da 12,5 px. Larga quanto la colonna del Layout.
 */
export default function Navigazione({ attiva, onVai, onProfilo }: { attiva: Scheda | null; onVai: (s: Scheda) => void; /** Da 1024 px il profilo sta qui, a destra (sul telefono resta nella testata della pagina). */ onProfilo?: () => void }) {
  // Telefono e tablet: barra in basso. Da 1024 px la stessa barra sale in alto (order-first) con il marchio: uguale in tutte le schede, Home compresa.
  return (
    <nav aria-label="Sezioni" className="shrink-0 flex border-t border-linea bg-superficie pt-[6px] pb-[max(10px,env(safe-area-inset-bottom))] lg:order-first lg:h-16 lg:items-center lg:gap-1 lg:border-t-0 lg:border-b lg:px-8 lg:py-0">
      <span className="hidden lg:mr-6 lg:block"><Marchio disposizione="orizzontale" altezza={28} /></span>
      {VOCI.map(({ id, nome, icona }) => {
        const on = id === attiva;
        return (
          <button key={id} type="button" onClick={() => { playTapSound(); onVai(id); }} aria-current={on ? 'page' : undefined}
            className={cn('brand-premibile flex-1 min-w-0 min-h-[56px] flex flex-col items-center justify-center gap-[3px] rounded-xl text-s1 leading-[16px] transition-colors duration-100',
              'lg:h-11 lg:min-h-11 lg:flex-none lg:flex-row lg:gap-2 lg:px-4 lg:text-s2 lg:leading-[20px]',
              on ? 'text-azione font-bold lg:bg-azione-tinta lg:text-azione-testo' : 'text-testo-tenue font-medium lg:font-semibold')}>
            <Icona nome={icona} size={27} pieno={on} className="lg:!h-5 lg:!w-5" />
            {nome}
          </button>
        );
      })}
      {onProfilo && (
        <button type="button" onClick={() => { playTapSound(); onProfilo(); }} aria-label="Profilo"
          className="brand-premibile ml-auto hidden h-11 w-11 place-items-center rounded-full lg:grid">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-superficie-2 text-testo"><Icona nome="profilo" size={22} /></span>
        </button>
      )}
    </nav>
  );
}
