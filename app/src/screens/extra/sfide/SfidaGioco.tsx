// `sfida-gioco`: 10 domande a tempo (5 minuti), senza feedback fino alla consegna, come la simulazione ma più breve.
// Parametri: `tipo` ('giorno' | 'duello'), `seme`; per il duello anche `ruolo` ('sfidante' | 'sfidato'), `nome` e, per chi accetta, `codice`.
// Le domande e le correzioni passano dal provider locale (le domande stanno nel sito, tutto gira nel browser).
import { useEffect, useMemo, useRef, useState } from 'react';
import { EVENTO_INDIETRO } from '../../../lib/utils';
import { AttesaDiscreta } from '../../../components/AttesaDiscreta';
import { Icona } from '../../../brand/icone/Icona';
import { Illustrazione } from '../../../brand/Illustrazione';
import { FoglioInfo, PulsanteInfo } from '../ui';
import { useExtra } from '../contesto';
import { provider } from '../../../access';
import type { PublicQuestion } from '../../../access/provider';
import ConfirmDialog from '../../../components/ConfirmDialog';
import QuizInCorso from '../../../components/quiz/QuizInCorso';
import { playTapSound } from '../../../lib/audio';
import { cn } from '../../../lib/utils';
import { FONT } from '../../../brand/tokens';
import { DOMANDE_SFIDA, SECONDI_SFIDA, scegliDomande, semeDelGiorno } from '../../../lib/sfide/seme';
import { decodificaSfida, pulisciNome } from '../../../lib/sfide/codice';
import { idVoce, type RuoloSfida, type TipoSfida, type VoceSfida } from '../../../lib/sfide/risultati';
import { useBancoSfide, useProfiloSfide, useStorico } from './dati';
import { correggi, preparaDomande, ricordaCorrezioni, type DomandeSfida } from './correzioni';
import { Bottone, DatiSfida } from './comuni';
import { Regole } from './scheda';

type Fase = 'carico' | 'pronto' | 'in-corso' | 'consegna' | 'errore-carico' | 'errore-consegna';

// La sfida in corso si salva a ogni risposta: una ricarica la riprende (stesse domande, dal seme; stesse risposte, stessa scadenza).
const CHIAVE_IN_CORSO = 'addiofa_sfida_in_corso';
interface SfidaSalvata { id: string; inizio: number; scadenza: number; risposte: Record<string, number>; indice: number; viste: number[] }
function leggiSalvata(id: string): SfidaSalvata | null {
  try {
    const v = JSON.parse(localStorage.getItem(CHIAVE_IN_CORSO) ?? 'null') as SfidaSalvata | null;
    return v && v.id === id && typeof v.scadenza === 'number' && v.risposte && typeof v.risposte === 'object' ? v : null;
  } catch { return null; }
}
function scriviSalvata(v: SfidaSalvata | null) {
  try { if (v) localStorage.setItem(CHIAVE_IN_CORSO, JSON.stringify(v)); else localStorage.removeItem(CHIAVE_IN_CORSO); } catch { /* memoria non disponibile */ }
}

export default function SfidaGioco() {
  const { params, indietro, vai } = useExtra();
  const { voci, aggiungi } = useStorico();
  const { profilo, imposta } = useProfiloSfide();
  const { banco, impronta } = useBancoSfide();

  const tipo: TipoSfida = params.tipo === 'duello' ? 'duello' : 'giorno';
  const ruolo: RuoloSfida = tipo === 'giorno' ? 'solo' : params.ruolo === 'sfidato' ? 'sfidato' : 'sfidante';
  const seme = tipo === 'giorno' ? semeDelGiorno() : (params.seme ?? '');
  const id = idVoce(tipo, seme, ruolo);
  const avversario = useMemo(() => (ruolo === 'sfidato' ? decodificaSfida(params.codice ?? '') : null), [ruolo, params.codice]);
  const nome = pulisciNome(params.nome ?? profilo.nome ?? '') || 'Giocatore';

  // Se questa sfida è già stata giocata (si torna indietro dal risultato) non si rigioca: si torna alla schermata precedente.
  const giaGiocata = useRef(voci.some(v => v.id === id));
  const saltato = useRef(false);
  useEffect(() => {
    if (giaGiocata.current && !saltato.current) { saltato.current = true; indietro(); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const erroreIniziale: string | null =
    tipo === 'duello' && !/^[a-z0-9-]{3,24}$/.test(seme) ? 'Link non valido.'
    : ruolo === 'sfidato' && (!avversario || avversario.seme !== seme) ? 'Link non valido o modificato.'
    : ruolo === 'sfidato' && avversario && avversario.banco !== impronta ? 'Versione diversa: confronto non valido.'
    : null;

  const [fase, setFase] = useState<Fase>(giaGiocata.current || erroreIniziale ? 'errore-carico' : 'carico');
  const [errore, setErrore] = useState<string | null>(erroreIniziale);
  const [base, setBase] = useState<DomandeSfida | null>(null);
  const [risposte, setRisposte] = useState<Record<string, number>>({});
  const [indice, setIndiceStato] = useState(0);
  const [viste, setViste] = useState<Set<number>>(new Set([0]));
  const setIndice = (i: number) => { setIndiceStato(i); setViste(v => (v.has(i) ? v : new Set(v).add(i))); };
  const [restano, setRestano] = useState(SECONDI_SFIDA);
  const [conferma, setConferma] = useState<null | 'esci' | 'consegna'>(null);
  const [info, setInfo] = useState(false);
  // «indietro» del browser o di Android a sfida iniziata: stessa domanda della X, non si esce perdendo le risposte
  useEffect(() => {
    if (fase !== 'in-corso' || Object.keys(risposte).length === 0) return;
    const f = (e: Event) => { e.preventDefault(); setConferma('esci'); };
    window.addEventListener(EVENTO_INDIETRO, f);
    return () => window.removeEventListener(EVENTO_INDIETRO, f);
  }, [fase, risposte]);

  const vivo = useRef(true);
  const risposteRef = useRef<Record<string, number>>({});
  const scadenza = useRef(0);
  const inizio = useRef(0);
  const inviata = useRef(false);
  const secondiFinali = useRef(0);
  useEffect(() => { vivo.current = true; return () => { vivo.current = false; }; }, []);

  // ---- Preparazione delle domande
  const prepara = async () => {
    setFase('carico');
    setErrore(null);
    try {
      const ids = scegliDomande(banco, seme, DOMANDE_SFIDA);
      if (ids.length < DOMANDE_SFIDA) throw new Error('banco_corto');
      const b = await preparaDomande(provider, ids, seme);
      if (!vivo.current) return;
      setBase(b);
      // lasciata a metà da una ricarica: riprende da lì
      const v = leggiSalvata(id);
      if (v) {
        const ids = new Set(b.domande.map(q => q.id));
        const r = Object.fromEntries(Object.entries(v.risposte).filter(([qid, i]) => ids.has(qid) && Number.isInteger(i)));
        const ind = Math.max(0, Math.min(b.domande.length - 1, Number.isInteger(v.indice) ? v.indice : 0));
        inizio.current = v.inizio; scadenza.current = v.scadenza; risposteRef.current = r; inviata.current = false;
        setRisposte(r); setIndiceStato(ind); setViste(new Set([...(Array.isArray(v.viste) ? v.viste : []), ind]));
        setRestano(Math.max(0, Math.ceil((v.scadenza - Date.now()) / 1000)));
        setFase('in-corso');
        return;
      }
      setFase('pronto');
    } catch {
      if (!vivo.current) return;
      setErrore('Domande non pronte. Riprova.');
      setFase('errore-carico');
    }
  };
  useEffect(() => {
    if (!giaGiocata.current && !erroreIniziale) void prepara();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const domande: PublicQuestion[] = base?.domande ?? [];

  // a sfida iniziata si salva tutto a ogni risposta e a ogni cambio di domanda (una ricarica la riprende)
  useEffect(() => {
    if (fase !== 'in-corso') return;
    scriviSalvata({ id, inizio: inizio.current, scadenza: scadenza.current, risposte, indice, viste: [...viste] });
  }, [fase, id, risposte, indice, viste]);
  const esci = () => { scriviSalvata(null); indietro(); };

  // ---- Avvio e tempo (dalla scadenza, non contando i secondi: non si sfasa se la scheda va in secondo piano)
  const avvia = () => {
    const ora = Date.now();
    inizio.current = ora;
    scadenza.current = ora + SECONDI_SFIDA * 1000;
    risposteRef.current = {};
    inviata.current = false;
    setRisposte({});
    setIndiceStato(0);
    setViste(new Set([0]));
    setRestano(SECONDI_SFIDA);
    setFase('in-corso');
  };

  useEffect(() => {
    if (fase !== 'in-corso') return;
    const t = setInterval(() => {
      const left = Math.max(0, Math.ceil((scadenza.current - Date.now()) / 1000));
      setRestano(p => (p === left ? p : left));
      if (left === 0) void consegna();
    }, 250);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fase]);

  // ---- Consegna: si corregge dal provider e si salva la partita
  const consegna = async () => {
    if (!base || inviata.current) return;
    inviata.current = true;
    if (!secondiFinali.current) secondiFinali.current = Math.min(SECONDI_SFIDA, Math.max(1, Math.round((Date.now() - inizio.current) / 1000)));
    setConferma(null);
    setFase('consegna');
    try {
      const { perQuestion, corrette } = await correggi(provider, base, risposteRef.current);
      if (!vivo.current) return;
      const voce: VoceSfida = {
        id, tipo, ruolo, seme, quando: Date.now(),
        ...(tipo === 'duello' ? { nome } : {}),
        corrette, totale: domande.length, secondi: secondiFinali.current,
        ids: domande.map(q => q.id),
        risposte: domande.map(q => (risposteRef.current[q.id] === undefined ? -1 : base.ordini[q.id][risposteRef.current[q.id]])),
        ...(avversario ? { avversario: { id: avversario.id, nome: avversario.nome, corrette: avversario.corrette, totale: avversario.totale, secondi: avversario.secondi } } : {}),
      };
      scriviSalvata(null);
      ricordaCorrezioni(id, { ...base, perQuestion, risposte: { ...risposteRef.current } });
      if (tipo === 'duello') imposta(nome);
      aggiungi(voce);
      vai('sfida-risultato', { voce: id });
    } catch {
      inviata.current = false;
      if (!vivo.current) return;
      setErrore('Consegna non riuscita. Riprova.');
      setFase('errore-consegna');
    }
  };

  const scegli = (qid: string, i: number) => {
    if (fase !== 'in-corso') return;
    playTapSound();
    risposteRef.current = { ...risposteRef.current, [qid]: i };
    setRisposte(risposteRef.current);
  };

  const rimaste = domande.length - Object.keys(risposte).length;
  const titoloSfida = tipo === 'giorno' ? 'Sfida del giorno' : ruolo === 'sfidato' ? `Duello con ${avversario?.nome ?? ''}` : 'Duello';
  const cornice = 'relative h-full w-full bg-fondo text-testo sm:rounded-2xl sm:border sm:border-linea overflow-hidden flex flex-col';
  const corniceVelata = cornice.replace('bg-superficie', 'bg-fondo');

  // ================== Schermate di attesa e di errore ==================
  if (fase === 'carico' || fase === 'consegna') {
    return (
      <div className={cn(corniceVelata, 'items-center justify-center gap-3 p-8 text-center')} style={{ fontFamily: FONT }} role="status">
        <AttesaDiscreta>
          <Illustrazione nome="attesa-caricamento" lato={96} />
          <p className="text-s3 font-bold text-testo">{fase === 'carico' ? 'Preparo le domande' : 'Consegno e correggo'}</p>
        </AttesaDiscreta>
      </div>
    );
  }
  if (fase === 'errore-carico' || fase === 'errore-consegna') {
    return (
      <div className={cn(corniceVelata, 'items-center justify-center gap-4 p-8 text-center')} style={{ fontFamily: FONT }}>
        {giaGiocata.current ? (
          <Icona nome="stato-caricamento" size={24} className="animate-spin text-testo-tenue" />
        ) : (
          <>
            <Illustrazione nome="documento-errore" lato={96} />
            <h1 role="alert" className="max-w-sm text-s3 font-bold text-testo">{errore}</h1>
            <div className="flex w-full max-w-xs flex-col gap-3">
              {fase === 'errore-consegna' && <Bottone icona="riprova" onClick={() => void consegna()}>Riprova a consegnare</Bottone>}
              {fase === 'errore-carico' && !erroreIniziale && <Bottone icona="riprova" onClick={() => void prepara()}>Riprova</Bottone>}
              <Bottone variante="secondario" icona="indietro" onClick={indietro}>Torna indietro</Bottone>
            </div>
          </>
        )}
      </div>
    );
  }

  // ================== Pronto? ==================
  if (fase === 'pronto') {
    const regole = (
      <Regole righe={[
        tipo === 'giorno' ? 'Le stesse domande per tutti, oggi.'
          : ruolo === 'sfidato' ? `Giochi le stesse domande di ${avversario?.nome}: il suo risultato lo vedi alla fine.`
          : 'Giochi, poi mandi il link a un amico: gioca le stesse domande e vi confrontate.',
        'Puoi tornare sulle domande e cambiare risposta finché non consegni.',
        'Le correzioni arrivano alla consegna.',
        'Conta quante risposte giuste dai e in quanto tempo: a parità di risposte vince chi è più veloce.',
      ]} />
    );
    const aiuto = tipo === 'giorno' ? 'Rispondi più che puoi.' : ruolo === 'sfidato' ? `Giochi le stesse domande di ${avversario?.nome}.` : 'Poi mandi il link a un amico.';
    return (
      <div className={corniceVelata} style={{ fontFamily: FONT }}>
        {/* testata fissa, blocco al centro, pulsante fisso in basso: niente vuoto fra il testo e il pulsante */}
        <div className="contenuto-stretto flex shrink-0 items-center justify-between px-4 sm:px-8 pt-[max(12px,env(safe-area-inset-top))]">
          <button type="button" onClick={() => { playTapSound(); indietro(); }} aria-label="Indietro" className="brand-premibile -ml-3 grid h-11 w-11 place-items-center rounded-full text-testo-tenue hover:text-testo">
            <Icona nome="indietro" size={24} />
          </button>
          <PulsanteInfo onClick={() => setInfo(true)} etichetta="Regole" />
        </div>
        <div className="contenuto-stretto flex flex-1 min-h-0 flex-col items-center justify-center px-4 sm:px-8 text-center">
          <span aria-hidden="true" className="mb-6"><Illustrazione nome={tipo === 'giorno' ? 'sfida-giorno' : 'duello'} lato={160} /></span>
          <h1 className="text-s5 font-extrabold tracking-[-0.02em] text-testo">{titoloSfida}</h1>
          <DatiSfida domande={domande.length} minuti={SECONDI_SFIDA / 60} className="mt-2" />
          <p data-testo-ok className="mt-1 text-s2 text-testo-tenue">{aiuto}</p>
        </div>
        <div className="shrink-0 border-t border-linea px-4 sm:px-8 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]">
          <div className="contenuto-stretto"><Bottone className="sm:mx-auto sm:flex" icona={tipo === 'giorno' ? 'sfida-giorno' : 'sfide'} onClick={avvia}>Inizia la sfida</Bottone></div>
        </div>
        <FoglioInfo aperto={info} onChiudi={() => setInfo(false)} titolo="Regole">{regole}</FoglioInfo>
      </div>
    );
  }

  // ================== Prova in corso: lo stesso quiz della simulazione (pillola «Domanda N di 10» con il foglio della griglia) ==================
  const dialogo = (
    <ConfirmDialog
      open={conferma !== null}
      title={conferma === 'esci' ? 'Uscire dalla sfida?' : 'Consegnare adesso?'}
      message={conferma === 'esci'
        ? 'La partita non viene salvata. Potrai rigiocarla da capo.'
        : `Hai ancora ${rimaste} ${rimaste === 1 ? 'domanda' : 'domande'} senza risposta. Dopo la consegna non si torna indietro.`}
      confirmLabel={conferma === 'esci' ? 'Esci' : 'Consegna'}
      cancelLabel={conferma === 'esci' ? 'Resta' : 'Torna alle domande'}
      danger={conferma === 'esci'}
      onCancel={() => setConferma(null)}
      onConfirm={() => { const c = conferma; setConferma(null); if (c === 'esci') esci(); else void consegna(); }}
    />
  );
  return (
    <div className={cornice} style={{ fontFamily: FONT }}>
      <QuizInCorso domande={domande} risposte={risposte} indice={indice} viste={viste} restano={restano}
        avviso={{ ambra: 120, corallo: 60 }}
        onScegli={scegli} onVai={i => setIndice(Math.max(0, Math.min(domande.length - 1, i)))}
        onEsci={() => { if (Object.keys(risposte).length > 0) setConferma('esci'); else esci(); }}
        onConsegna={() => (rimaste > 0 ? setConferma('consegna') : void consegna())}
        etichettaEsci="Esci dalla sfida"
        etichetta={<span className="inline-flex items-center gap-2"><Icona nome={tipo === 'giorno' ? 'sfida-giorno' : 'sfide'} size={16} />{titoloSfida}</span>} />
      {dialogo}
    </div>
  );
}
