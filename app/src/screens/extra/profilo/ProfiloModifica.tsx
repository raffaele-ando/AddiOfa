// «Modifica i tuoi dati»: l'UNICO modulo per i dati personali (email e nome, percorso di studi a scelta come all'iscrizione, provenienza, consenso).
// Si apre da Profilo (tocco sulla carta del nome) e da Project ID («Modifica i dati»): prima erano due moduli diversi (nome e corso a testo libero
// da una parte, la cascata completa dall'altra). Salvando si aggiorna l'iscrizione nel dispositivo e, se serve, si rimette in coda per ATLAS.
import { useEffect, useRef, useState } from 'react';
import { Icona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { BottoneAzione, BottoneSecondario, Nota, Pagina, RigaDato } from '../progetto/comuni';
import { CampiConsensi, CampoEmail, campiPercorso, formDa, nomeEffettivo, PassoPercorso, ScelteProvenienza, type FormRegistrazione } from '../progetto/registrazione';
import { useAccesso } from '../progetto/hooks';
import { atlas, type MeRisposta } from '../../../lib/atlas';
import { coda } from '../../../lib/progetto/coda';
import { consensoAccettato, corpoIscrizione, creaProfilo, impostaProfilo, leggiProgetto, type Profilo } from '../../../lib/progetto/profilo';
import { controllaDatiMinimi } from '../../../lib/progetto/validazione';
import { CORSO_ALTRO_ID, esitoPercorso } from '../../../lib/progetto/percorso';
import { fonteCorsi, riepilogoPercorso } from '../../../lib/progetto/percorsoDati';
import { ECOSYSTEM } from '../../../config/ecosystem';

const ErroreRiga = ({ testo }: { testo: string }) => <p role="alert" data-testo-ok className="rounded-xl border border-errore/30 bg-errore-tinta p-3 text-center text-s2 font-bold text-errore-testo dark:bg-superficie">{testo}</p>;

export default function ProfiloModifica() {
  const { appState, aggiorna, indietro, vai, apriLegale } = useExtra();
  const { profilo, collegamento } = leggiProgetto(appState);
  const acc = useAccesso(!!collegamento);
  // senza iscrizione non c'è niente da modificare: si completa il profilo
  useEffect(() => { if (!profilo) vai('completa-profilo'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // un doppio tocco su Salva non deve cadere sulla schermata che compare sotto
  const fatto = useRef(false);
  if (!profilo) return null;
  return <ModuloDati profilo={profilo} remota={acc.me?.signup ?? null} acc={acc} onAnnulla={indietro} apriLegale={apriLegale}
    onSalva={p => { if (fatto.current) return; fatto.current = true; aggiorna(s => impostaProfilo(s, p)); indietro(); }} />;
}

const SENZA_CONSENSO = 'Per salvare, accetta termini e privacy.';

/** Modifica dei dati della registrazione. Se l'iscrizione è collegata a un Project ID, dal modulo pubblico non si cambia più: restano percorso di studi e provenienza (via account). */
function ModuloDati({ profilo, remota, acc, onAnnulla, onSalva, apriLegale }: {
  profilo: Profilo; remota: MeRisposta['signup']; acc: ReturnType<typeof useAccesso>; onAnnulla: () => void; onSalva: (p: Profilo) => void; apriLegale: (s: 'privacy') => void;
}) {
  const [form, setForm] = useState<FormRegistrazione>(() => formDa(profilo));
  const [provato, setProvato] = useState(false);
  const [errore, setErrore] = useState<string | null>(null);
  const [cambiaPercorso, setCambiaPercorso] = useState(false);
  const [corsoToccato, setCorsoToccato] = useState(false);
  const bloccata = !!remota; // iscrizione collegata
  const errori = controllaDatiMinimi({ nome: form.nome, email: form.email });
  // il corso scelto qui, se è completo, vale anche dopo «Fatto» (prima andava perso); se è a metà, «Salva» lo dice invece di tenere il vecchio in silenzio
  const completo = !!esitoPercorso(form.percorso, fonteCorsi) || (form.percorso.corso === CORSO_ALTRO_ID && !!form.percorso.anno);
  const nuovoCorso = corsoToccato && completo ? campiPercorso(form.percorso) : null;
  const corsoAMeta = cambiaPercorso && !nuovoCorso && Object.keys(form.percorso).length > 0;
  const corrente = riepilogoPercorso((nuovoCorso as Profilo | null) ?? profilo);
  const salva = async () => {
    setErrore(null);
    // il messaggio dell'email sta in cima alla pagina: il fuoco ci porta chi ha toccato «Salva» in fondo
    if (!bloccata && (errori.nome || errori.email)) { setProvato(true); document.querySelector<HTMLInputElement>('input[type=email]')?.focus(); return; }
    if (!bloccata && !consensoAccettato(form.consensi)) { setErrore(SENZA_CONSENSO); return; }
    if (corsoAMeta) { setErrore('Il corso di studi è a metà: completa le scelte o tocca «Tieni quello di prima».'); return; }
    const p = creaProfilo(
      { email: bloccata ? profilo.email : form.email, nome: bloccata ? profilo.nome : nomeEffettivo(form) ?? '', ...(nuovoCorso ?? { scuola: profilo.scuola, sede: profilo.sede, livello: profilo.livello, corso: profilo.corso, corsoId: profilo.corsoId, anno: profilo.anno }),
        provenienza: form.provenienza, consensi: bloccata ? profilo.consensi : form.consensi, completato: true },
      Date.now(), profilo);
    if (!p) { setProvato(true); return; }
    if (bloccata) {
      const r = await acc.esegui(async () => {
        await atlas.updateMe({ corso: p.corso ?? null, sede: p.sede ?? null, scuola: p.scuola ?? null, livello: p.livello ?? null, anno: p.anno ?? null, provenienza: p.provenienza ?? null });
        return true;
      });
      if (!r) { setErrore(acc.errore ?? 'I dati su ATLAS non si sono aggiornati. Riprova.'); return; }
    } else {
      void coda.accoda(corpoIscrizione(p));
    }
    onSalva(p);
  };
  return (
    <Pagina titolo="Modifica i tuoi dati" indietroA={onAnnulla}>
      <div className="mt-4 flex flex-col gap-6">
        {bloccata ? (
          <Nota tono="neutro"><p data-testo-ok>Email, nome e consensi sono registrati su {ECOSYSTEM.engineName} e legati al tuo {ECOSYSTEM.accountName}: in questa pagina non li puoi cambiare. Per ritirare i consensi elimina il {ECOSYSTEM.accountName}.</p></Nota>
        ) : (
          <CampoEmail form={form} onChange={setForm} provato={provato} verificata={profilo.emailVerificata && profilo.email === form.email.trim().toLowerCase()} />
        )}

        <section aria-labelledby="mod-percorso" className="flex flex-col gap-3">
          <h2 id="mod-percorso" className="text-s3 font-bold text-testo">Corso di studi</h2>
          {cambiaPercorso ? (
            <>
            <PassoPercorso scelte={form.percorso} onChange={percorso => { setErrore(null); setCorsoToccato(true); setForm(f => ({ ...f, percorso })); }} onFine={() => undefined}
              fine={<BottoneSecondario onClick={() => setCambiaPercorso(false)}>Fatto</BottoneSecondario>} />
            {!nuovoCorso && corrente.length > 0 && <BottoneSecondario onClick={() => { setErrore(null); setCorsoToccato(false); setForm(f => ({ ...f, percorso: {} })); setCambiaPercorso(false); }}>Tieni quello di prima</BottoneSecondario>}
            </>
          ) : (
            <>
              {corrente.length > 0 && (
                <ul className="divide-y divide-linea overflow-hidden rounded-2xl border border-linea bg-superficie">
                  {corrente.map(r => <RigaDato key={r.etichetta} etichetta={r.etichetta} valore={r.valore} />)}
                </ul>
              )}
              <BottoneSecondario onClick={() => { setForm(f => ({ ...f, percorso: {} })); setCambiaPercorso(true); }} icona={<Icona nome="modifica" size={20} />}>{corrente.length ? 'Cambia' : 'Scegli'}</BottoneSecondario>
            </>
          )}
        </section>

        <section aria-labelledby="mod-prov" className="flex flex-col gap-3">
          <h2 id="mod-prov" className="text-s3 font-bold text-testo">Come ci hai conosciuto</h2>
          <ScelteProvenienza valore={form.provenienza} onChange={id => setForm({ ...form, provenienza: form.provenienza === id ? '' : id })} />
        </section>

        {!bloccata && <CampiConsensi consensi={form.consensi} errata={errore === SENZA_CONSENSO} onChange={c => { setErrore(null); setForm({ ...form, consensi: c }); }} onOpenLegal={() => apriLegale('privacy')} />}
        {(errore || acc.errore) && <ErroreRiga testo={errore ?? acc.errore ?? ''} />}
        <div className="flex flex-col gap-3">
          <BottoneAzione onClick={salva} disabled={acc.occupato}>Salva</BottoneAzione>
          <BottoneSecondario onClick={onAnnulla}>Annulla</BottoneSecondario>
        </div>
      </div>
    </Pagina>
  );
}

