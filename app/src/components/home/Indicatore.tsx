// Vecchio indicatore a 210°: non si disegna più a parte. Resta come nome compatibile e usa l'unico semicerchio dell'app (./Misuratore).
import type { Livello } from './stima';
import Misuratore from './Misuratore';

export default function Indicatore({ percento, livello, etichetta, sotto }: { percento: number; livello: Livello; etichetta: string; sotto: string }) {
  return <div className="mx-auto w-full max-w-[340px]"><Misuratore percento={percento} livello={livello} etichetta={etichetta} sotto={sotto} /></div>;
}
