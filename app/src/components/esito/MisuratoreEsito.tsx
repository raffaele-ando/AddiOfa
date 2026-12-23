// Misuratore dell'esito di una simulazione: lo stesso indicatore a semicerchio della Home (components/home/Misuratore), con il numero
// «giuste/totale», il segno della soglia nominato e il colore dell'esito (verde superata, ambra a 5 o meno dalla soglia, corallo sotto).
import Misuratore from '../home/Misuratore';

/** Da quante risposte sotto la soglia il colore è ambra (vicino) invece che corallo. */
export const VICINO = 5;

export default function MisuratoreEsito({ giuste, totale, soglia, superata }: { giuste: number; totale: number; soglia: number; superata: boolean }) {
  const vicino = !superata && giuste >= soglia - VICINO;
  return (
    <div className="mx-auto w-full max-w-64">
      <Misuratore percento={totale > 0 ? (giuste / totale) * 100 : 0} livello={superata ? 'alto' : vicino ? 'medio' : 'basso'}
        testo={`${giuste}/${totale}`} etichetta={superata ? 'Superata' : vicino ? 'Vicina alla soglia' : 'Sotto la soglia'} sotto="risposte esatte"
        soglia={{ percento: (soglia / totale) * 100, etichetta: `Soglia ${soglia}` }}
        ariaLabel={`${giuste} ${giuste === 1 ? 'risposta esatta' : 'risposte esatte'} su ${totale}. Soglia: ${soglia}. ${superata ? 'Soglia raggiunta.' : 'Soglia non raggiunta.'}`} />
    </div>
  );
}
