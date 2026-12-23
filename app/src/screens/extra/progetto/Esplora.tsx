// «Community» (id `esplora`, concetti 49 e 13): l'indice di ciò che sta attorno ad AddiOFA. Quattro card tutte uguali (Project ID, ATLAS, NOI, Agorà): titolo,
// UNA riga e UNA pillola di stato vera; l'illustrazione è una sola, in testata. Niente foto dei concept, niente numeri o utenti inventati.
// Pillole: «Su questo dispositivo», «Non attivo», il nome del servizio esterno («Instagram»), più gli stati veri dell'iscrizione.
import { Icona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { Etichetta, Pagina, Testata, type TonoStato } from './comuni';
import { useInvio } from './hooks';
import { ATLAS_API_URL, FRASE_PROJECT } from '../../../config/ecosystem';
import { descriviInvio, type ChiaveStato } from '../../../lib/progetto/coda';
import { leggiProgetto } from '../../../lib/progetto/profilo';
import { playTapSound } from '../../../lib/audio';

interface Carta { id: string; titolo: string; riga: string; stato: { testo: string; tono: TonoStato } }

// il colore c'è solo dove dice qualcosa: ambra = non attivo o da completare, rosso = rifiutata
const TONO_INVIO: Record<ChiaveStato, TonoStato> = { inviata: 'neutro', 'in-attesa': 'medio', invio: 'neutro', rifiutata: 'errore', 'solo-locale': 'neutro' };

export default function Esplora() {
  const { appState, vai } = useExtra();
  const invio = useInvio();
  const { profilo, collegamento } = leggiProgetto(appState);
  const sInvio = descriviInvio(invio, Date.now());

  const statoProjectId: Carta['stato'] = collegamento ? { testo: 'Collegato', tono: 'neutro' }
    : !profilo ? { testo: 'Da completare', tono: 'medio' }
    : { testo: sInvio.chiave === 'solo-locale' ? 'Su questo dispositivo' : sInvio.titolo, tono: TONO_INVIO[sInvio.chiave] };
  const statoNoi: Carta['stato'] = !ATLAS_API_URL ? { testo: 'Non attivo', tono: 'medio' }
    : collegamento ? { testo: 'Partecipi', tono: 'neutro' } : { testo: 'Da collegare', tono: 'neutro' };

  const carte: Carta[] = [
    { id: 'projectid', titolo: 'Project ID', riga: 'Il tuo profilo di iscrizione', stato: statoProjectId },
    { id: 'atlas-analisi', titolo: 'ATLAS', riga: 'Quanto sei vicino alla soglia', stato: { testo: 'Su questo dispositivo', tono: 'neutro' } },
    { id: 'noi', titolo: 'NOI', riga: 'Classifica degli studenti', stato: statoNoi },
    { id: 'agora', titolo: 'Agorà', riga: 'Idee e domande tra studenti', stato: { testo: 'Instagram', tono: 'neutro' } },
  ];

  return (
    <Pagina titolo="Community" sottotitolo="Account, classifica e community per chi prepara l'OFA.">
      <Testata nome="community" lato={160} className="mt-4" />
      <ul className="mt-6 flex flex-col gap-3">
        {carte.map(c => (
          <li key={c.id}>
            <button type="button" onClick={() => { playTapSound(); vai(c.id); }}
              className="brand-premibile flex min-h-16 w-full items-center gap-4 rounded-2xl border border-linea bg-superficie p-4 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-s3 font-bold text-testo">{c.titolo}</span>
                <span data-testo-ok className="mt-1 block text-s2 text-testo-tenue">{c.riga}</span>
                <Etichetta tono={c.stato.tono} className="mt-2">{c.stato.testo}</Etichetta>
              </span>
              <Icona nome="avanti" size={20} className="shrink-0 text-testo-tenue" />
            </button>
          </li>
        ))}
      </ul>
      <p data-testo-ok className="mt-6 text-center text-s1 text-testo-tenue">{FRASE_PROJECT}</p>
    </Pagina>
  );
}
