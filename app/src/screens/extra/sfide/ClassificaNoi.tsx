// La classifica NOI (tutti gli studenti) vista dalle Sfide: una riga che apre la sua schermata. Se NOI è attiva, se serve l'accesso o se non risponde
// lo sa e lo dice solo quella schermata (progetto/Noi.tsx): qui non si afferma niente, così i due testi non si contraddicono.
import { useExtra } from '../contesto';
import { GruppoRighe, Riga, Sezione } from '../ui';

export default function ClassificaNoi() {
  const { vai } = useExtra();
  return (
    <Sezione id="titolo-noi" titolo="Classifica NOI">
      <GruppoRighe etichetta="Classifica NOI">
        <Riga icona="classifica-noi" titolo="Tra tutti gli studenti" sottotitolo="Apri la classifica NOI" onClick={() => vai('noi')} />
      </GruppoRighe>
    </Sezione>
  );
}
