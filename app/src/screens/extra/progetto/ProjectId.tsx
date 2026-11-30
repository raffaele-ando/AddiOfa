// «Project ID» (concept 06 profilo, 30/34/36): l'account unico delle app di Project, più i dati della registrazione e il loro stato di invio.
// Tre blocchi: «La tua iscrizione» (i dati salvati nel dispositivo e se sono arrivati ad ATLAS), «Project ID» (accesso con Google, permessi uno per uno,
// tutti spenti di partenza) e «I tuoi dati» (esporta, scollega, cancella dal dispositivo, elimina l'account). Se ATLAS o Google non sono configurati, lo dice con una riga vera.
import { useState } from 'react';
import { AttesaDiscreta } from '../../../components/AttesaDiscreta';
import { Icona, type NomeIcona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { BottoneAzione, BottoneRiga, BottoneSecondario, Etichetta, Nota, Pagina, RigaDato, Sezione, copiaTesto, type TonoStato } from './comuni';
import { useAccesso, useInvio, useRitornoVerifica, useSincronizzaCollegamento } from './hooks';
import { atlas, type MeRisposta } from '../../../lib/atlas';
import { coda, descriviInvio, type ChiaveStato } from '../../../lib/progetto/coda';
import { aggiornaProgetto, corpoIscrizione, leggiProgetto, type Collegamento, type Profilo } from '../../../lib/progetto/profilo';
import { nomeProvenienza } from '../../../lib/progetto/corsi';
import { riepilogoPercorso } from '../../../lib/progetto/percorsoDati';
import { inviaLinkVerifica, verificaDisponibile } from '../../../lib/firebase';
import { CONSENT_VERSION, ECOSYSTEM, REQUIRED_SCOPES, SCOPES, type ScopeId } from '../../../config/ecosystem';
import { playTapSound } from '../../../lib/audio';
import { cn } from '../../../lib/utils';

type Vista = 'principale' | 'consenso' | 'elimina-account';

/** Una icona per ogni riga del percorso di studi (nessuna in comune: ogni dato ha il suo segno). */
const ICONA_PERCORSO: Record<string, NomeIcona> = { Scuola: 'percorso-scuola', Sede: 'percorso-sede', Livello: 'percorso-livello', Anno: 'percorso-anno', Corso: 'percorso-corso' };
const TONO_INVIO: Record<ChiaveStato, TonoStato> = { inviata: 'alto', 'in-attesa': 'medio', invio: 'azione', rifiutata: 'errore', 'solo-locale': 'neutro' };
export default function ProjectId() {
  const { appState, aggiorna, vai, apriLegale, apriImpostazioni } = useExtra();
  const { profilo, collegamento } = leggiProgetto(appState);
  const invio = useInvio();
  const acc = useAccesso(!!collegamento);
  const [vista, setVista] = useState<Vista>('principale');
  const [esito, setEsito] = useState<string | null>(null);
  const [adesso] = useState(() => Date.now());

  const iscrizioneRemota = acc.me?.signup ?? null; // iscrizione collegata a questo Project ID: dal modulo pubblico non si modifica più
  // Se ATLAS ha già l'iscrizione collegata a questo account lo si sa dal servizio, non dalla coda locale
  const statoInvio = iscrizioneRemota
    ? { chiave: 'inviata' as const, titolo: 'Inviata', dettaglio: `Registrata su ${ECOSYSTEM.engineName} e collegata al tuo ${ECOSYSTEM.accountName}.` }
    : descriviInvio(invio, adesso);

  useSincronizzaCollegamento(acc.me, aggiorna);
  const ritorno = useRitornoVerifica(appState, aggiorna);
  const [link, setLink] = useState<{ fase: 'quiete' | 'invio' | 'inviato' | 'errore'; messaggio?: string }>({ fase: 'quiete' });
  const chiediLink = async () => {
    if (!profilo) return;
    setLink({ fase: 'invio' });
    const r = await inviaLinkVerifica(profilo.email);
    setLink('messaggio' in r ? { fase: 'errore', messaggio: r.messaggio } : { fase: 'inviato' });
  };

  const salvaCollegamento = (scopes: ScopeId[], r: MeRisposta) => {
    const link = r.links.find(l => l.appId === ECOSYSTEM.appId);
    aggiorna(s => aggiornaProgetto(s, p => ({
      ...p,
      collegamento: {
        scopes: Array.from(new Set([...REQUIRED_SCOPES, ...(link?.scopes ?? scopes)])), collegatoIl: link?.grantedAt ?? Date.now(), aggiornatoIl: Date.now(),
        projectId: r.account.id, handle: r.account.handle,
      },
    })));
  };

  const torna = (messaggio?: string) => { setVista('principale'); setEsito(messaggio ?? null); };

  if (vista === 'consenso' && acc.utente) {
    return <Consenso profilo={profilo} acc={acc} onAnnulla={() => torna()} onFatto={(scopes, r) => { salvaCollegamento(scopes, r); void acc.ricarica(); torna('Collegato.'); }} />;
  }
  if (vista === 'elimina-account') {
    return (
      <Conferma titolo={`Elimina ${ECOSYSTEM.accountName}`} onAnnulla={() => torna()} etichetta="Elimina" occupato={acc.occupato} errore={acc.errore}
        onConferma={async () => {
          const ok = await acc.esegui(async () => { await atlas.deleteMe(); return true; });
          if (!ok) return;
          await acc.esci();
          aggiorna(s => aggiornaProgetto(s, p => { const { collegamento: _c, ...resto } = p; return resto; }));
          coda.svuota();
          torna('Account eliminato da ATLAS.');
        }}>
        <p data-testo-ok>Si cancellano da {ECOSYSTEM.engineName}: account, permessi, punteggio NOI e l&apos;iscrizione collegata, con il registro dei tuoi consensi. I dati su questo dispositivo restano.</p>
      </Conferma>
    );
  }

  const percorso = riepilogoPercorso(profilo);
  const puoRiprovare = (statoInvio.chiave === 'in-attesa' || statoInvio.chiave === 'rifiutata') && acc.atlasOnline;

  return (
    <Pagina titolo={ECOSYSTEM.accountName}>
      {esito && <Nota tono="riuscito" className="mt-4"><p role="status" data-testo-ok>{esito}</p></Nota>}
      {ritorno?.tipo === 'ok' && <Nota tono="riuscito" className="mt-4"><p role="status" data-testo-ok>Email verificata: {ritorno.email}.</p></Nota>}
      {ritorno?.tipo === 'errore' && <Nota tono="attenzione" className="mt-4"><p role="alert" data-testo-ok>{ritorno.messaggio}</p></Nota>}

      <Sezione id="pid-iscrizione" titolo="I tuoi dati">
        {!profilo ? (
          <>
            <Nota><p data-testo-ok>Non hai ancora scritto la tua email: manca l&apos;iscrizione.</p></Nota>
            <BottoneAzione onClick={() => vai('completa-profilo')}>Completa il profilo</BottoneAzione>
          </>
        ) : (
          <>
            <ul className="divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-superficie shadow-sm dark:shadow-none">
              <RigaDato icona="email" etichetta="Email PoliMi" tono={profilo.emailVerificata ? 'alto' : 'medio'}
                valore={<span className="flex flex-wrap items-center gap-2">{profilo.email}{profilo.emailVerificata ? <Etichetta tono="alto">Verificata</Etichetta> : <Etichetta tono="medio">Non verificata</Etichetta>}</span>} />
              <RigaDato icona="profilo" etichetta="Nome" valore={profilo.nome || 'Non indicato'} />
              {percorso.length > 0
                ? percorso.map(r => <RigaDato key={r.etichetta} icona={ICONA_PERCORSO[r.etichetta] ?? 'percorso-corso'} etichetta={r.etichetta} valore={r.valore} tono="alto" />)
                : <RigaDato icona="percorso-corso" etichetta="Percorso di studi" valore="Non indicato" tono="alto" />}
              <RigaDato icona="provenienza" etichetta="Come ci hai conosciuto" valore={nomeProvenienza(profilo.provenienza) ?? 'Non indicato'} tono="viola" />
              <RigaDato icona={statoInvio.chiave === 'inviata' ? 'stato-ok' : statoInvio.chiave === 'rifiutata' ? 'stato-errore' : 'stato-attesa'} etichetta={`Invio ad ${ECOSYSTEM.engineName}`} tono={statoInvio.chiave === 'inviata' ? 'alto' : statoInvio.chiave === 'rifiutata' ? 'errore' : 'medio'}
                valore={<span><Etichetta tono={TONO_INVIO[statoInvio.chiave]}>{statoInvio.titolo}</Etichetta><span className="mt-1 block text-s1 font-normal leading-[18px] text-testo-tenue">{statoInvio.dettaglio}</span></span>} />
            </ul>
            <div className="flex flex-col gap-2">
              {!profilo.emailVerificata && (verificaDisponibile() || link.fase === 'errore') && (
                <>
                  {verificaDisponibile() && <BottoneSecondario onClick={() => { void chiediLink(); }} disabled={link.fase === 'invio'} icona={<Icona nome="email" size={20} />}>{link.fase === 'invio' ? 'Invio…' : 'Verifica con un link'}</BottoneSecondario>}
                  {link.fase === 'inviato' && <p role="status" data-testo-ok className="text-s1 leading-[18px] font-semibold text-alto-testo">Link inviato. Aprilo dalla posta: l&apos;email resta non verificata finché non lo fai.</p>}
                  {link.fase === 'errore' && <ErroreRiga testo={link.messaggio ?? ''} />}
                </>
              )}
              {puoRiprovare && <BottoneSecondario onClick={() => { void coda.riprova(); }} icona={<Icona nome="riprova" size={20} />}>Riprova ora</BottoneSecondario>}
              {statoInvio.chiave === 'solo-locale' && acc.atlasOnline && !iscrizioneRemota && (
                <BottoneSecondario onClick={() => { void coda.accoda(corpoIscrizione(profilo), { forza: true }); }} icona={<Icona nome="invia-dati" size={20} />}>{`Invia ad ${ECOSYSTEM.engineName}`}</BottoneSecondario>
              )}
              {/* un solo modulo per i dati personali: lo stesso di Profilo → Modifica */}
              <BottoneSecondario onClick={() => vai('profilo-modifica')} icona={<Icona nome="modifica" size={20} />}>Modifica i dati</BottoneSecondario>
            </div>
          </>
        )}
      </Sezione>

      <Sezione id="pid-account" titolo={acc.atlasOnline && acc.loginDisponibile ? 'Accesso con Google' : 'Accesso con Google (non attivo)'}>
        <AccountBlocco acc={acc} collegamento={collegamento} profilo={profilo}
          onCollega={() => setVista('consenso')}
          onPermesso={async (id, acceso) => {
            const scopi = new Set(collegamento?.scopes ?? REQUIRED_SCOPES);
            if (acceso) scopi.add(id); else scopi.delete(id);
            const elenco = Array.from(scopi);
            const r = await acc.esegui(() => atlas.setLink(ECOSYSTEM.appId, elenco));
            if (r) salvaCollegamento(elenco, r);
          }}
          onScollega={async () => {
            const ok = await acc.esegui(async () => { await atlas.removeLink(ECOSYSTEM.appId); return true; });
            if (ok) { aggiorna(s => aggiornaProgetto(s, p => { const { collegamento: _c, ...resto } = p; return resto; })); setEsito('Scollegato.'); }
          }}
          onElimina={() => setVista('elimina-account')} />
      </Sezione>

      {/* una sola esportazione e una sola cancellazione, nelle Impostazioni: comprendono anche iscrizione e collegamento */}
      <Sezione id="pid-dati" titolo="Esporta e cancella">
        <p data-testo-ok className="-mt-1 text-s2 leading-[20px] text-testo-tenue">Si fanno dalle Impostazioni, insieme ai progressi: la copia e la cancellazione comprendono anche l&apos;iscrizione e il collegamento.</p>
        <div className="flex flex-col gap-2">
          <BottoneRiga icona="impostazioni" onClick={() => apriImpostazioni()}>Esporta o cancella i tuoi dati</BottoneRiga>
          <BottoneRiga icona="privacy" onClick={() => apriLegale('privacy')}>Informativa privacy</BottoneRiga>
        </div>
      </Sezione>
    </Pagina>
  );
}

// ---------------------------------------------------------------------------------------------------------------------------------------

function AccountBlocco({ acc, collegamento, profilo, onCollega, onPermesso, onScollega, onElimina }: {
  acc: ReturnType<typeof useAccesso>; collegamento: Collegamento | undefined; profilo: Profilo | undefined;
  onCollega: () => void; onPermesso: (id: ScopeId, acceso: boolean) => void; onScollega: () => void; onElimina: () => void;
}) {
  void profilo;
  if (!acc.atlasOnline) {
    return <Nota tono="neutro"><p data-testo-ok>Il collegamento ad {ECOSYSTEM.engineName} non è attivo: i dati non sono stati inviati e restano su questo dispositivo.</p></Nota>;
  }
  if (!acc.loginDisponibile) {
    return <Nota tono="neutro"><p data-testo-ok>L&apos;accesso con Google non è attivo su questo sito.</p></Nota>;
  }
  if (acc.controllo) {
    return <AttesaDiscreta><div role="status" aria-label="Controllo l'accesso" className="mx-auto my-3 h-7 w-7 animate-spin rounded-full border-[3px] border-azione/30 border-t-azione" /></AttesaDiscreta>;
  }
  if (!acc.utente) {
    return (
      <>
        {collegamento && <Nota tono="neutro"><p data-testo-ok>Su questo dispositivo risulti collegato, ma non hai effettuato l&apos;accesso.</p></Nota>}
        <BottoneAzione onClick={() => { void acc.accedi().then(ok => { if (ok && !collegamento) onCollega(); }); }} icona={<Icona nome="projectid" size={20} />} disabled={acc.occupato}>Accedi con Google</BottoneAzione>
        {acc.errore && <ErroreRiga testo={acc.errore} />}
      </>
    );
  }
  const u = acc.utente;
  const account = acc.me?.account;
  return (
    <>
      <div className="flex items-center gap-3 rounded-xl border border-linea bg-superficie p-3.5 shadow-sm dark:shadow-none">
        {u.photoURL
          ? <img src={u.photoURL} alt="" referrerPolicy="no-referrer" className="h-12 w-12 rounded-full" />
          : <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-azione-tinta text-s3 font-extrabold text-azione-testo">{(u.displayName || u.email || '?').charAt(0).toUpperCase()}</span>}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-s2 font-bold text-testo">{account?.displayName ?? u.displayName}</span>
          {account && <span className="block truncate text-s1 font-semibold text-testo-tenue">@{account.handle} · {account.id}</span>}
          <span className="block truncate text-s1 text-testo-tenue">{u.email}</span>
        </span>
      </div>
      {acc.errore && <ErroreRiga testo={acc.errore} />}
      {!collegamento ? (
        <BottoneAzione onClick={onCollega}>Scegli cosa condividere</BottoneAzione>
      ) : (
        <ul className="divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-superficie shadow-sm dark:shadow-none" aria-label="Permessi">
          {SCOPES.map(s => (
            <li key={s.id} className="flex items-start gap-3 p-3.5">
              <span className="min-w-0 flex-1">
                <span data-testo-ok className="flex items-center gap-2 text-s2 leading-[20px] font-bold text-testo">{s.title}</span>
                <span data-testo-ok className="mt-0.5 block text-s1 leading-[18px] text-testo-tenue">{s.description}</span>
              </span>
              <Obbligatorio />
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-col gap-2">
        {/* la copia di ciò che ATLAS ha di te (i dati del dispositivo si esportano dalle Impostazioni) */}
        <BottoneRiga icona="esporta" disabled={acc.occupato} onClick={() => { void (async () => { const r = await acc.esegui(() => atlas.exportMe()); if (r) await copiaTesto(JSON.stringify(r, null, 2)); })(); }}>{`Copia i dati su ${ECOSYSTEM.engineName}`}</BottoneRiga>
        {collegamento && <BottoneRiga icona="scollega" disabled={acc.occupato} onClick={onScollega}>Scollega AddiOFA</BottoneRiga>}
        <BottoneRiga icona="esci" onClick={() => { void acc.esci(); }}>Esci</BottoneRiga>
        <BottoneRiga icona="cancella" tono="rischio" disabled={acc.occupato} onClick={onElimina}>{`Elimina ${ECOSYSTEM.accountName}`}</BottoneRiga>
      </div>
    </>
  );
}

/** Il permesso senza il quale l'account non esiste: non è una scelta, quindi nessun interruttore. */
const Obbligatorio = () => <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-superficie px-2.5 py-1 text-s1 font-semibold text-testo-tenue">Necessario</span>;

const ErroreRiga = ({ testo }: { testo: string }) => <p role="alert" data-testo-ok className="rounded-xl border border-errore/30 bg-errore-tinta p-3 text-center text-s2 font-bold text-errore-testo dark:bg-superficie">{testo}</p>;

/** Schermata «Accedi con Project ID»: accettando il consenso unico (termini e privacy) si attivano tutti i permessi insieme. */
function Consenso({ profilo, acc, onAnnulla, onFatto }: {
  profilo: Profilo | undefined; acc: ReturnType<typeof useAccesso>; onAnnulla: () => void; onFatto: (scopes: ScopeId[], r: MeRisposta) => void;
}) {
  const u = acc.utente!;
  const conferma = async () => {
    const elenco = SCOPES.map(s => s.id);
    const r = await acc.esegui(() => atlas.setLink(ECOSYSTEM.appId, elenco, profilo ? profilo.email : undefined));
    if (r) onFatto(elenco, r);
  };
  return (
    <Pagina titolo={`Accedi con ${ECOSYSTEM.accountName}`} indietroA={onAnnulla}>
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-linea bg-superficie p-3.5 shadow-sm dark:shadow-none">
        <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-azione-tinta text-s3 font-extrabold text-azione-testo">{(u.displayName || u.email || '?').charAt(0).toUpperCase()}</span>
        <span className="min-w-0"><span className="block truncate font-bold text-testo">{u.displayName}</span><span className="block truncate text-s1 text-testo-tenue">{u.email}</span></span>
      </div>
      <Sezione id="cons-permessi" titolo="Cosa condividere">
        <ul className="divide-y divide-linea overflow-hidden rounded-xl border border-linea bg-superficie shadow-sm dark:shadow-none">
          {SCOPES.map(s => (
            <li key={s.id} className="flex items-start gap-3 p-3.5">
              <span className="min-w-0 flex-1">
                <span data-testo-ok className="flex items-center gap-2 text-s2 leading-[20px] font-bold text-testo">{s.title}</span>
                <span data-testo-ok className="mt-0.5 block text-s1 leading-[18px] text-testo-tenue">{s.description}</span>
              </span>
              <Obbligatorio />
            </li>
          ))}
          
        </ul>
      </Sezione>
      <p data-testo-ok className="mt-3 text-s1 leading-[18px] text-testo-tenue">Versione del consenso {CONSENT_VERSION}. Per ritirarlo elimina l&apos;account da questa pagina.</p>
      {acc.errore && <div className="mt-3"><ErroreRiga testo={acc.errore} /></div>}
      <div className="mt-5 flex flex-col gap-2.5">
        <BottoneAzione onClick={conferma} disabled={acc.occupato}>{acc.occupato ? 'Collego…' : 'Accetto e collego'}</BottoneAzione>
        <BottoneSecondario onClick={onAnnulla} disabled={acc.occupato}>Annulla</BottoneSecondario>
      </div>
    </Pagina>
  );
}

function Conferma({ titolo, children, etichetta, onConferma, onAnnulla, occupato, errore }: {
  titolo: string; children: React.ReactNode; etichetta: string; onConferma: () => void; onAnnulla: () => void; occupato: boolean; errore?: string | null;
}) {
  return (
    <Pagina titolo={titolo} indietroA={onAnnulla}>
      <div role="alertdialog" aria-label={titolo} className="mt-5 rounded-xl border border-errore/30 bg-errore-tinta p-4 text-s2 leading-[21px] text-testo dark:bg-superficie">{children}</div>
      {errore && <div className="mt-3"><ErroreRiga testo={errore} /></div>}
      <div className="mt-5 flex flex-col gap-2.5">
        <button type="button" disabled={occupato} onClick={() => { playTapSound(); onConferma(); }}
          className={cn('brand-premibile w-full min-h-[52px] rounded-xl bg-errore px-4 py-3 text-s2 font-bold text-errore-su disabled:opacity-45')}>{occupato ? 'Attendi…' : etichetta}</button>
        <BottoneSecondario onClick={onAnnulla} disabled={occupato}>Annulla</BottoneSecondario>
      </div>
    </Pagina>
  );
}
