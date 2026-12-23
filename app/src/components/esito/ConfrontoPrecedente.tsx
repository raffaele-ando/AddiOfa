// Confronto con la simulazione precedente: solo numeri veri dello storico, solo se le due prove hanno lo stesso numero di domande
// (altrimenti non sono confrontabili) e solo dalla seconda simulazione in poi. Tono neutro: i due punteggi con la loro parola
// e una riga che dice la differenza, senza frecce rosse né giudizi.
import { Icona } from '../../brand/icone/Icona';
import { differenzaEsatte, fraseDifferenza, type PuntiConfronto } from './testi';

export type { PuntiConfronto };
export { differenzaEsatte, fraseDifferenza };

export default function ConfrontoPrecedente({ prima, dopo }: { prima: PuntiConfronto; dopo: PuntiConfronto }) {
  const d = differenzaEsatte(prima, dopo);
  if (d === null) return null;
  const aria = `Simulazione precedente ${prima.esatte} su ${prima.totale}, questa ${dopo.esatte} su ${dopo.totale}. ${fraseDifferenza(d)}`;
  return (
    <section role="group" aria-label={aria} className="rounded-2xl border border-linea bg-superficie px-4 py-3">
      <div aria-hidden="true" className="flex items-end justify-center gap-5">
        <div className="text-center">
          <div className="text-s4 font-extrabold tabular-nums text-testo-tenue">{prima.esatte}<span className="text-s2 font-bold">/{prima.totale}</span></div>
          <div className="mt-1 text-s1 font-semibold text-testo-tenue">Simulazione precedente</div>
        </div>
        <Icona nome="avanti" size={20} className="mb-5 shrink-0 text-testo-tenue" />
        <div className="text-center">
          <div className="text-s4 font-extrabold tabular-nums text-testo">{dopo.esatte}<span className="text-s2 font-bold text-testo-tenue">/{dopo.totale}</span></div>
          <div className="mt-1 text-s1 font-semibold text-testo-tenue">Questa</div>
        </div>
      </div>
      <p aria-hidden="true" data-testo-ok className="mt-2 text-center text-s1 text-testo-tenue">{fraseDifferenza(d)}</p>
    </section>
  );
}
