// «ATLAS · analisi del livello» (concept 13/30/34/36): calcolata SUI DATI VERI dell'utente, sul suo dispositivo, in tre viste a parole: Probabilità, Argomenti, Piano.
// Niente confronto con altri studenti, niente «intelligenza artificiale», nessun invio. Due basi di dati, due nomi: la STIMA nasce dal test di livello e dalle simulazioni
// («si basa su N risposte»), gli ARGOMENTI dalle risposte di allenamento («argomenti con dati»): non si confondono più (prima «stima su 60 risposte» e «ne hai 0»).
import { useMemo, useState } from 'react';
import { Icona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { BottoneAzione, BottoneSecondario, Pagina } from './comuni';
import { StimaSezione } from '../../../components/home/Stima';
import { RigaIntervallo, RISPOSTE_PER_STIMA_STRETTA } from '../../../components/home/comune';
import { livelloDi, MIN_RISPOSTE } from '../../../components/home/stima';
import { BarraTono, Carta, FoglioInfo, PulsanteInfo, Segmenti, Sezione } from '../ui';
import ProgressiArgomenti from '../profilo/ProgressiArgomenti';
import { Vuoto } from '../servizi/componenti';
import { TESTO_TONO, tonoAccuratezza } from '../servizi/tono';
import { formatProbabilita } from '../../../lib/diagnostic';
import { playTapSound } from '../../../lib/audio';
import { cn } from '../../../lib/utils';
import { REAL_TEST_PASS_MARK, REAL_TEST_QUESTIONS } from '../../../config/offer';
import { ECOSYSTEM } from '../../../config/ecosystem';
import { analizzaLivello, descriviFonte, MIN_RISPOSTE_ARGOMENTO, SOGLIA_DA_MIGLIORARE } from '../../../lib/servizi/analisi';

type Vista = 'probabilita' | 'argomenti' | 'piano';
/** Sotto questo numero di risposte la stima è provvisoria. */
const RISPOSTE_STIMA_SICURA = 30;

function priorita(percento: number | null): { parola: string; classe: string; icona: 'stato-attenzione' | 'stato-medio' | 'stato-ok' | 'info' } {
  // sotto le MIN_RISPOSTE_ARGOMENTO risposte non c'è una percentuale (la stessa soglia della scheda Argomenti): è solo un'indicazione
  if (percento === null) return { parola: 'Poche risposte', classe: 'bg-superficie-2 text-testo-tenue', icona: 'info' };
  if (percento < 50) return { parola: 'Priorità alta', classe: 'bg-basso-tinta text-basso-testo dark:bg-superficie-2', icona: 'stato-attenzione' };
  if (percento < SOGLIA_DA_MIGLIORARE) return { parola: 'Priorità media', classe: 'bg-medio-tinta text-medio-testo dark:bg-superficie-2', icona: 'stato-medio' };
  return { parola: 'Priorità bassa', classe: 'bg-alto-tinta text-alto-testo dark:bg-superficie-2', icona: 'stato-ok' };
}

export default function AtlasAnalisi() {
  const { appState, avviaDiagnostico, apriTeoria, avviaEsercizi } = useExtra();
  const an = useMemo(() => analizzaLivello(appState), [appState]);
  const [vista, setVista] = useState<Vista>('probabilita');
  const [come, setCome] = useState(false);
  const { stima } = an;
  const info = <PulsanteInfo onClick={() => setCome(true)} etichetta="Come è calcolata l'analisi" />;
  const fogliCome = (
    <FoglioInfo aperto={come} onChiudi={() => setCome(false)} titolo="Come è calcolata">
      <ul className="flex list-disc flex-col gap-2 pl-5 text-s2 leading-[21px]">
        <li>È la probabilità di fare almeno {REAL_TEST_PASS_MARK} risposte esatte su {REAL_TEST_QUESTIONS}, la soglia del test di recupero.</li>
        <li>Parte da ciò che non sai ancora sulla tua accuratezza e la aggiorna con ogni risposta. Con poche risposte la stima è larga: si stringe a ogni simulazione.</li>
        <li>Entrano le risposte del test di livello e delle ultime 3 simulazioni. Con almeno 2 simulazioni il test di livello esce dal calcolo.</li>
        <li>Le domande lasciate senza risposta in simulazione contano come errori, perché al test valgono zero. Negli argomenti non sono errori di conoscenza.</li>
        <li>«Da migliorare» significa meno dell&apos;{SOGLIA_DA_MIGLIORARE}% di risposte esatte, con almeno {MIN_RISPOSTE_ARGOMENTO} risposte.</li>
        <li>Tutto è calcolato sul tuo dispositivo, solo sulle tue risposte. {ECOSYSTEM.engineName} è il nome dell&apos;algoritmo di ripasso: qui non c&apos;è nessun chatbot, nessun invio e nessun confronto con altri studenti.</li>
        <li>È una stima, non una promessa: non dice come andrà il test vero.</li>
      </ul>
    </FoglioInfo>
  );

  if (!an.haDati) {
    return (
      <Pagina titolo={ECOSYSTEM.engineName} destra={info}>
        <Vuoto className="mt-6" illustrazione="progressi-statistiche" titolo="Ancora nessuna risposta" causa="L'analisi parte dal test di livello o dai primi esercizi."
          azioni={<>
            <BottoneAzione icona={<Icona nome="diagnostico" size={20} />} onClick={avviaDiagnostico}>Fai il test di livello</BottoneAzione>
            <BottoneSecondario icona={<Icona nome="studia" size={20} />} onClick={() => avviaEsercizi('smart')}>Allenati</BottoneSecondario>
          </>} />
        {fogliCome}
      </Pagina>
    );
  }

  const intervallo = stima ? `tra ${Math.round(stima.intervallo.probabilita.min * 100)}% e ${Math.round(stima.intervallo.probabilita.max * 100)}%` : '';
  const dettaglio = stima && stima.risposte < RISPOSTE_PER_STIMA_STRETTA ? 'Stima poco precisa' : 'Stima abbastanza precisa';
  const deboli = an.argomenti.filter(a => a.stato !== 'nessun-dato').sort((a, b) => (a.percento ?? 101) - (b.percento ?? 101) || b.risposte - a.risposte).slice(0, 5);

  return (
    <Pagina titolo={ECOSYSTEM.engineName} destra={info}>
      <Segmenti<Vista> className="mt-3" nome="Vista" valore={vista} onScegli={setVista}
        voci={[{ id: 'probabilita', nome: 'Probabilità' }, { id: 'argomenti', nome: 'Argomenti' }, { id: 'piano', nome: 'Piano' }]} />

      {vista === 'probabilita' && (
        <>
          {stima ? (
            <Carta as="section" className="mt-4">
              {stima.risposte < RISPOSTE_STIMA_SICURA && (
                <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-superficie-2 px-2.5 py-[3px] text-s1 leading-[16px] font-semibold text-testo-tenue"><Icona nome="stato-attenzione" size={13} />Stima provvisoria</p>
              )}
              <div data-testo-ok>
                <StimaSezione stima={stima} livello={an.livelloStima ?? livelloDi(stima.p)} />
                <RigaIntervallo intervallo={stima.intervallo} className="mt-2" />
              </div>
              <p data-testo-ok className="mt-2 text-center text-s1 leading-[18px] text-testo-tenue">{dettaglio}: si basa su {stima.risposte} risposte tra test di livello e simulazioni.</p>
              <details className="group mt-2 text-center">
                <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1 text-s2 font-bold text-azione-testo [&::-webkit-details-marker]:hidden">Dettagli<Icona nome="espandi" size={16} className="group-open:rotate-180" /></summary>
                <p data-testo-ok className="text-s1 leading-[19px] text-testo-tenue">Intervallo di affidabilità (80%): {intervallo}.</p>
              </details>
            </Carta>
          ) : (
            <Vuoto compatto className="mt-4" titolo="La stima non c'è ancora" causa="La calcolano il test di livello e le simulazioni."
              azioni={<BottoneAzione icona={<Icona nome="diagnostico" size={20} />} onClick={avviaDiagnostico}>Fai il test di livello</BottoneAzione>} />
          )}

          <Sezione id="an-fattori" titolo="Come calcoliamo la stima">
            <Carta>
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-s2 leading-[20px] text-testo marker:text-testo-tenue">
                <li data-testo-ok>{stima ? descriviFonte(stima) : 'Senza test di livello né simulazioni non c\'è una stima.'}</li>
                <li data-testo-ok>Più rispondi, più la stima si stringe.</li>
                <li data-testo-ok>Il ripasso non entra: sceglie le domande più difficili.</li>
              </ul>
              {stima?.delta !== undefined && (
                <p data-testo-ok className="mt-2 text-s2 leading-[20px] text-testo">Rispetto al solo test di livello è {stima.delta > 0 ? 'salita' : 'scesa'} di {Math.abs(stima.delta)} punti percentuali.</p>
              )}
            </Carta>
          </Sezione>

          {an.serie.length >= 2 && (
            <Sezione id="an-serie" titolo="Come cambia">
              <Carta>
                <ol className="flex flex-col gap-1.5">
                  {an.serie.map((p, i) => (
                    <li key={`${p.nome}-${i}`} className="flex items-center justify-between text-s2 text-testo">
                      <span data-testo-ok>{p.nome}</span>
                      <span className={cn('font-bold tabular-nums', TESTO_TONO[livelloDi(p.p)])}>{formatProbabilita(p.p).replace(' %', '%')}</span>
                    </li>
                  ))}
                </ol>
                <p data-testo-ok className="mt-2 text-s1 leading-[18px] text-testo-tenue">Solo stime misurate, mai previsioni.</p>
              </Carta>
            </Sezione>
          )}
        </>
      )}

      {vista === 'argomenti' && (
        <>
          {/* la stessa scheda Argomenti di Progressi: un solo radar, una sola legenda, un solo elenco */}
          <ProgressiArgomenti />

          {an.fattori.risposteTotali > 0 && (
            <Sezione id="an-tipo" titolo="Per tipo e livello">
              <Carta>
                <ul className="flex flex-col gap-3">
                  {[...an.fattori.categorie, ...an.fattori.livelli].map(f => (
                    <li key={f.id}>
                      <span className="flex items-baseline justify-between text-s2 font-semibold text-testo">
                        <span>{f.nome}</span>
                        <span className={cn('text-s2 tabular-nums', f.percento !== null ? `font-bold ${TESTO_TONO[tonoAccuratezza(f.percento) ?? 'nessuno']}` : 'font-normal text-testo-tenue')}>{f.percento !== null ? `${f.percento}%` : '–'}</span>
                      </span>
                      <span className="mt-1.5 block"><BarraTono valore={f.percento ?? 0} tono={tonoAccuratezza(f.percento) ?? 'azione'} className="h-1.5" /></span>
                      <span data-testo-ok className="mt-1 block text-s1 text-testo-tenue">{f.percento !== null ? `${f.risposte} risposte` : f.risposte > 0 ? `${f.risposte} ${f.risposte === 1 ? 'risposta' : 'risposte'}, ancora poche` : 'nessuna risposta'}</span>
                    </li>
                  ))}
                </ul>
                <p data-testo-ok className="mt-3 text-s1 leading-[17px] text-testo-tenue">Sotto {MIN_RISPOSTE} risposte non si mostra la percentuale.</p>
              </Carta>
            </Sezione>
          )}
        </>
      )}

      {vista === 'piano' && (
        <>
          {deboli.length > 0 ? (
            <>
              <Carta tono="azione" className="mt-4">
                <p data-testo-ok className="text-s2 leading-[21px] font-semibold text-testo">
                  {deboli[0].percento !== null
                    ? `Il punto più debole è ${deboli[0].nome}.`
                    : `Prime indicazioni: hai meno di ${MIN_RISPOSTE_ARGOMENTO} risposte per argomento. Per ora parti da ${deboli[0].nome}.`}
                </p>
              </Carta>
              <Sezione id="an-piano" titolo="Da ripassare, in ordine">
                <ol className="flex flex-col gap-2.5">
                  {deboli.map((a, i) => {
                    const p = priorita(a.percento);
                    return (
                      <li key={a.id}>
                        <button type="button" onClick={() => { playTapSound(); apriTeoria(a.id); }} aria-label={`${i + 1}. ${a.titolo}: ${p.parola}. Apri la teoria`}
                          className="brand-premibile flex min-h-[64px] w-full items-center gap-3 rounded-xl border border-linea bg-superficie p-3 text-left shadow-sm dark:shadow-none">
                          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-superficie-2 text-s2 font-extrabold tabular-nums text-testo">{i + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span data-testo-ok className="block text-s2 leading-[21px] font-semibold text-testo">{a.titolo}</span>
                            <span className={cn('mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-[2px] text-s1 leading-[16px] font-semibold', p.classe)}><Icona nome={p.icona} size={13} />{p.parola}</span>
                          </span>
                          <Icona nome="avanti" size={20} className="shrink-0 text-testo-tenue" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </Sezione>
            </>
          ) : (
            <Vuoto compatto className="mt-4" titolo="Il piano non c'è ancora" causa="Compare dopo le prime risposte su un argomento." />
          )}
          <div className="mt-6 flex flex-col gap-2.5">
            <BottoneAzione onClick={() => avviaEsercizi('weakness')} icona={<Icona nome="modo-punti-deboli" size={20} />}>Allenati sui punti deboli</BottoneAzione>
            <BottoneSecondario onClick={() => apriTeoria()} icona={<Icona nome="teoria" size={20} />}>Apri la teoria</BottoneSecondario>
          </div>
        </>
      )}
      {fogliCome}
    </Pagina>
  );
}
