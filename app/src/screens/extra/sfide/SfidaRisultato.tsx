// `sfida-risultato`: l'esito di una partita (risposte giuste, tempo) e, per il duello, il confronto con l'amico, il pulsante per condividere
// il link e le correzioni. Illustrazioni (docs/design/ILLUSTRAZIONI.md §3.2): vinto = coriandoli, pari = fiocco, perso = foglio con la croce,
// duello senza risposta = clessidra, sfida del giorno = coppa. Le regole dietro la «i». Parametro: `voce` (la partita nello storico locale).
import { useState } from 'react';
import { AttesaDiscreta } from '../../../components/AttesaDiscreta';
import { Icona } from '../../../brand/icone/Icona';
import { Illustrazione } from '../../../brand/Illustrazione';
import { useExtra } from '../contesto';
import { provider } from '../../../access';
import CorrezioniComplete from '../../../components/esito/CorrezioniComplete';
import { SECONDI_SFIDA } from '../../../lib/sfide/seme';
import { FoglioInfo, PulsanteInfo } from '../ui';
import { codificaSfida, estraiCodice, linkSfida } from '../../../lib/sfide/codice';
import { confronta, tempoBreve, type VoceSfida } from '../../../lib/sfide/risultati';
import { indirizzoApp, useBancoSfide, useProfiloSfide, useStorico } from './dati';
import { caricaCorrezioni, type Correzioni } from './correzioni';
import FoglioCondividi from './FoglioCondividi';
import { Bottone, Campo, Carta, Fermo, Pagina, PannelloEsito, Tempo } from './comuni';
import { Regole } from './scheda';

function RivediRisposte({ voce, primario }: { voce: VoceSfida; primario: boolean }) {
  const { apriTeoria } = useExtra();
  const [stato, setStato] = useState<'chiuso' | 'carico' | 'pronto' | 'errore'>('chiuso');
  const [c, setC] = useState<Correzioni | null>(null);
  const apri = async () => {
    setStato('carico');
    try {
      setC(await caricaCorrezioni(provider, voce));
      setStato('pronto');
    } catch {
      setStato('errore');
    }
  };
  if (stato === 'chiuso') return <Bottone variante={primario ? 'primario' : 'secondario'} icona="correzioni" onClick={() => void apri()}>Rivedi le risposte</Bottone>;
  if (stato === 'carico') return <AttesaDiscreta><p role="status" aria-label="Carico" className="flex items-center justify-center py-3 text-testo-tenue"><Icona nome="stato-caricamento" size={20} className="animate-spin" /></p></AttesaDiscreta>;
  if (stato === 'errore' || !c) {
    return (
      <Carta tono="medio" className="flex flex-col gap-3">
        <p role="alert" className="flex items-center gap-2 text-s2 font-bold text-medio-testo"><Icona nome="stato-errore" size={20} className="shrink-0 text-errore-testo" />Non riesco a caricare le correzioni.</p>
        <Bottone variante="secondario" icona="riprova" onClick={() => void apri()}>Riprova</Bottone>
      </Carta>
    );
  }
  return <CorrezioniComplete questions={c.domande} perQuestion={c.perQuestion} answers={c.risposte} onOpenTheory={id => apriTeoria(id)} />;
}

export default function SfidaRisultato() {
  const { params, indietro, vai } = useExtra();
  const { voci } = useStorico();
  const { profilo } = useProfiloSfide();
  const { impronta } = useBancoSfide();
  const [foglio, setFoglio] = useState(false);
  const [info, setInfo] = useState(false);
  const [incolla, setIncolla] = useState('');
  const [erroreIncolla, setErroreIncolla] = useState<string | null>(null);

  const voce = voci.find(v => v.id === params.voce);
  if (!voce) {
    return (
      <Pagina titolo="Sfida" onBack={indietro}>
        <Fermo illustrazione={{ nome: 'ricerca-scintille' }} titolo="Sfida non trovata" causa="Il link non è valido o la sfida non è più disponibile.">
          <Bottone icona="sfide" onClick={() => vai('sfide')}>Vai alle sfide</Bottone>
        </Fermo>
      </Pagina>
    );
  }

  const duello = voce.tipo === 'duello';
  const avv = voce.avversario;
  const esito = avv ? confronta(voce, avv) : null;
  const nomeMio = voce.nome ?? profilo.nome ?? 'Tu';
  const mio = { corrette: voce.corrette, totale: voce.totale, secondi: voce.secondi };

  // il link da condividere: se sei tu a sfidare, la sfida con il tuo risultato; se hai accettato, il tuo risultato da rimandare
  const sfidato = voce.ruolo === 'sfidato';
  const url = duello && profilo.id
    ? linkSfida(indirizzoApp(), codificaSfida({ tipo: sfidato ? 'r' : 'd', seme: voce.seme, banco: impronta, id: profilo.id, nome: nomeMio, ...mio }))
    : '';
  const testo = sfidato
    ? 'Ho giocato la tua sfida su AddiOFA. Apri il link per vedere come è andata.'
    : 'Ti sfido su AddiOFA: 10 domande d\'inglese, le stesse per tutti e due. Io ho già giocato. Riesci a battermi?';

  const apriRisposta = () => {
    const cod = estraiCodice(incolla);
    if (!cod) { setErroreIncolla('Link non riconosciuto.'); return; }
    vai('sfida-accetta', { sfida: cod });
  };

  // Con il duello deciso, il blocco tinto è l'esito; altrimenti è il tuo risultato (verde per la sfida del giorno, neutro per il duello in attesa).
  const haEsito = duello && avv && esito;
  const condivisione = duello && (sfidato || !avv);
  // la sfida del giorno prende il colore del suo esito (come la soglia del test, 25 su 30): verde solo se va bene
  const quota = voce.totale > 0 ? voce.corrette / voce.totale : 0;
  const tonoGiorno = quota >= 25 / 30 ? 'alto' : quota >= 0.5 ? 'medio' : 'basso';

  const regole = (
    <Regole righe={[
      'Vince chi dà più risposte giuste; a parità, chi è più veloce.',
      'Il risultato dell\'amico arriva dal suo link: nessun server lo verifica.',
      ...(condivisione ? ['Il link contiene il tuo nome e il tuo risultato: chi lo apre vede il confronto. Nessun account, nessun server.'] : []),
      ...(!sfidato && !avv ? ['Il tuo amico gioca le tue stesse domande e ti rimanda il suo risultato con un altro link: incollalo qui per vedere il confronto.'] : []),
    ]} />
  );

  return (
    <div className="relative h-full">
      <Pagina titolo={voce.tipo === 'giorno' ? 'Sfida del giorno' : 'Duello'} onBack={indietro} destra={<PulsanteInfo onClick={() => setInfo(true)} etichetta="Regole" />}>
        {haEsito ? (
          <PannelloEsito className="mt-4" esito={esito} nomeMio={nomeMio} io={mio} nomeAltro={avv.nome} altro={avv} />
        ) : (
          <Carta tono={duello ? 'medio' : tonoGiorno} className="mt-4 flex items-center gap-4">
            <div className="min-w-0 flex-1" role="status" aria-label={`${voce.corrette} su ${voce.totale}, tempo ${tempoBreve(voce.secondi)} su ${tempoBreve(SECONDI_SFIDA)}`}>
              {duello && <p aria-hidden className="text-s1 font-semibold text-testo-tenue">Il tuo risultato</p>}
              <p aria-hidden className="text-s5 font-extrabold tabular-nums text-testo">{voce.corrette}<span className="text-s3 font-bold text-testo-tenue">/{voce.totale}</span></p>
              <p aria-hidden className="mt-1 text-s2 font-semibold text-testo-tenue"><Tempo secondi={voce.secondi} /> / {tempoBreve(SECONDI_SFIDA)}{voce.secondi >= SECONDI_SFIDA && <span className="ml-2 rounded-full bg-basso-tinta px-2 py-0.5 text-s1 font-bold text-basso-testo">Scaduto</span>}</p>
            </div>
            {duello ? <Illustrazione nome="attesa-caricamento" lato={96} /> : <Illustrazione nome={tonoGiorno === 'alto' ? 'celebrazione-fiocco' : 'quiz-test-lista'} lato={96} />}
          </Carta>
        )}

        {condivisione && (
          <div className="mt-4 flex flex-col gap-3">
            {url ? (
              <>
                <Bottone icona="condividi" onClick={() => setFoglio(true)}>Condividi</Bottone>
                <FoglioCondividi aperto={foglio} onChiudi={() => setFoglio(false)} testo={testo} url={url} titolo="Condividi" />
              </>
            ) : (
              <p role="alert" className="flex items-center gap-2 text-s2 font-bold text-errore-testo"><Icona nome="stato-errore" size={20} />Non riesco a creare il link. Riprova dopo aver giocato di nuovo.</p>
            )}
            {!sfidato && !avv && (
              <Carta className="flex flex-col gap-3">
                <h2 className="text-s3 font-bold text-testo">Il tuo amico ha giocato?</h2>
                <Campo id="incolla-risposta" etichetta="Link con il suo risultato" valore={incolla} onCambia={v => { setIncolla(v); setErroreIncolla(null); }}
                  segnaposto="Incolla qui il link" errore={erroreIncolla} onInvio={apriRisposta} />
                <Bottone icona="avanti" variante="secondario" disabled={!incolla.trim()} onClick={apriRisposta}>Vedi il confronto</Bottone>
              </Carta>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-col gap-3">
          <RivediRisposte voce={voce} primario={!condivisione} />
          {!duello && (
            <>
              <Bottone variante="secondario" icona="duello" onClick={() => vai('sfide')}>Sfida un amico</Bottone>
              <Bottone variante="testo" icona="indietro" onClick={() => vai('sfide')}>Torna alle Sfide</Bottone>
            </>
          )}
        </div>
      </Pagina>
      <FoglioInfo aperto={info} onChiudi={() => setInfo(false)} titolo="Regole">{regole}</FoglioInfo>
    </div>
  );
}
