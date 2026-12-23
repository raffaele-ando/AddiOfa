// Tessere dell'esito di una simulazione: giuste (verde-acqua), sbagliate (errore, cremisi), senza risposta (neutro): icona, numero e la parola sotto.
// Servono alla consegna (EsitoSimulazione) e alle simulazioni già svolte (SimulazioneDettaglio).
import { Icona, type NomeIcona } from '../../brand/icone/Icona';
import { IconaTono, type Tono } from '../../screens/extra/ui';
import { minSec } from '../../screens/extra/studio/comune';

function Tessera({ nome, valore, tono, aria, parola }: { nome: NomeIcona; valore: string; tono: Tono | 'errore' | 'neutro'; aria: string; parola: string }) {
  return (
    <div role="group" aria-label={aria} className="rounded-2xl border border-linea bg-superficie px-2 py-3 flex flex-col items-center gap-2 min-w-0">
      {tono === 'errore'
        ? <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full bg-errore-tinta text-errore" style={{ width: 40, height: 40 }}><Icona nome={nome} size={20} /></span>
        : tono === 'neutro'
        ? <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-superficie-2 text-testo-tenue"><Icona nome={nome} size={20} /></span>
        : <IconaTono tono={tono} lato={40} className="rounded-full"><Icona nome={nome} size={20} /></IconaTono>}
      <span className="text-s4 font-extrabold tabular-nums text-testo" aria-hidden="true">{valore}</span>
      <span className="text-s1 font-semibold text-testo-tenue text-center" aria-hidden="true">{parola}</span>
    </div>
  );
}

/** `sbagliate` e `vuote` null = dato non salvato (simulazioni vecchie). */
export function TessereEsito({ giuste, sbagliate, vuote }: { giuste: number; sbagliate: number | null; vuote: number | null }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Tessera nome="stato-risposta-giusta" tono="alto" parola="Giuste" valore={String(giuste)} aria={`${giuste} risposte giuste`} />
      <Tessera nome="chiudi" tono="errore" parola="Sbagliate" valore={sbagliate === null ? '–' : String(sbagliate)} aria={sbagliate === null ? 'Sbagliate: dato non salvato' : `${sbagliate} risposte sbagliate`} />
      <Tessera nome="stato-risposta-omessa" tono="neutro" parola="Senza risposta" valore={vuote === null ? '–' : String(vuote)} aria={vuote === null ? 'Senza risposta: dato non salvato' : `${vuote} domande senza risposta`} />
    </div>
  );
}

/** «Tempo 10:40 su 15 min»: il tempo è neutro in tutta l'app. Se la prova è finita perché il tempo è scaduto, accanto c'è il segno «Scaduto» (corallo: è una scadenza, non un errore). */
export function RigaTempo({ secondi, minuti, scaduto }: { secondi: number; minuti: number; scaduto?: boolean }) {
  if (!(secondi > 0)) return null;
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
      <span className="inline-flex items-center gap-2 text-s2 font-bold text-testo" role="img" aria-label={`Tempo usato: ${minSec(secondi)} su ${minuti} minuti${scaduto ? '. Tempo scaduto' : ''}`}>
        <Icona nome="tempo" size={16} className="text-testo-tenue" />Tempo <span className="tabular-nums">{minSec(secondi)}</span><span className="text-s1 font-semibold text-testo-tenue">su {minuti} min</span>
      </span>
      {scaduto && <span aria-hidden="true" className="inline-flex items-center rounded-full bg-basso-tinta px-2 py-0.5 text-s1 font-extrabold text-basso-testo">Scaduto</span>}
    </span>
  );
}
