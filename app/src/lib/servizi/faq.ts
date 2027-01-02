// «Guida e FAQ»: testi veri, presi da config/offer.ts. Nessuna promessa che non si possa mantenere:
// l'app è gratuita, statica, senza account, e i dati restano nel dispositivo. Cercare e filtrare sono funzioni pure.
import type { LegalSection } from '../../types';
import {
  DISCLAIMER, EXAM, OFA_CONSEQUENCES, OFA_RULES_NOTE, DIAGNOSTIC_QUESTIONS, REAL_TEST_PASS_MARK, REAL_TEST_QUESTIONS, RETAKE_COST_EUR,
} from '../../config/offer';
import { questions } from '../../data/questions';
import { theoryTopics } from '../../data/theory';

export type CategoriaFaq = 'test' | 'studio' | 'dati' | 'app';

export const CATEGORIE_FAQ: readonly { id: CategoriaFaq; nome: string }[] = [
  { id: 'test', nome: 'Il test' },
  { id: 'studio', nome: 'Lo studio' },
  { id: 'dati', nome: 'I tuoi dati' },
  { id: 'app', nome: 'L’app' },
];

export interface VoceFaq {
  id: string;
  categoria: CategoriaFaq;
  domanda: string;
  /** Paragrafi della risposta. */
  risposta: string[];
  /** Parole che l'utente può cercare e che nel testo non compaiono. */
  chiavi?: string;
  legale?: { sezione: LegalSection; testo: string };
  /** Schermata dell'app collegata alla risposta. */
  vai?: { id: string; testo: string; params?: Record<string, string> };
}

/** Le voci della guida. I numeri vengono dal banco vero e da config/offer.ts: se cambiano, cambiano anche le risposte. */
export function vociFaq(): VoceFaq[] {
  const schede = theoryTopics.filter(t => t.pronta).length;
  return [
    // ---- Il test
    {
      id: 'ofa-cose', categoria: 'test', domanda: 'Che cos’è l’OFA di inglese?',
      risposta: [
        'OFA sta per «obblighi formativi aggiuntivi». Quello di inglese si toglie superando un test.',
        `${OFA_CONSEQUENCES[1]}.`,
        OFA_RULES_NOTE,
      ],
      chiavi: 'obbligo formativo aggiuntivo debito piano degli studi',
    },
    {
      id: 'test-formato', categoria: 'test', domanda: 'Com’è fatto il test di recupero?',
      risposta: [
        `${EXAM.questions} domande, ${EXAM.options} opzioni, ${EXAM.minutes} minuti. Si supera con ${EXAM.passMark} su ${EXAM.questions}. Le simulazioni dell’app hanno lo stesso formato.`,
        'È il formato di LinguaViva. Language Academy e British Institutes non pubblicano la soglia: chiedila all’ente che scegli.',
        `Presso gli enti convenzionati un tentativo costa circa ${RETAKE_COST_EUR} €.`,
      ],
      chiavi: 'soglia 25 30 domande quindici minuti enti convenzionati linguaviva costo',
    },
    {
      id: 'test-chi', categoria: 'test', domanda: 'Il test ufficiale lo faccio su AddiOFA?',
      risposta: [`No. ${DISCLAIMER} Fai il test con l’ente che scegli. AddiOFA serve a prepararti.`],
      chiavi: 'politecnico affiliazione ufficiale non ufficiale',
    },
    {
      id: 'test-certificazione', categoria: 'test', domanda: 'Ho già una certificazione: devo fare il test?',
      risposta: [
        'Chiedi al Politecnico: decide se la tua certificazione o un test già fatto valgono. AddiOFA non li verifica e non ne tiene conto.',
        OFA_RULES_NOTE,
      ],
      chiavi: 'gia sostenuto certificazione ielts cambridge esonero email polimi',
    },
    {
      id: 'stima-cosa', categoria: 'test', domanda: 'Con una probabilità alta passo di sicuro?',
      risposta: [
        `No. È una stima: la probabilità di fare almeno ${REAL_TEST_PASS_MARK} risposte esatte su ${REAL_TEST_QUESTIONS}. Non dice come andrà il test vero. Più simulazioni fai, più è precisa.`,
        'Nella Home, con il pulsante «i» sotto la probabilità, vedi come la calcoliamo e tra quali valori può stare.',
      ],
      chiavi: 'percentuale stima probabilita superare intervallo',
      vai: { id: 'progressi', testo: 'Apri Progressi', params: { sezione: 'panoramica' } },
    },

    // ---- Lo studio
    {
      id: 'studio-cosa-ce', categoria: 'studio', domanda: 'Cosa trovo nell’app?',
      risposta: [
        `${questions.length} domande con spiegazione, ${schede} lezioni e simulazioni senza limite. Trovi anche ripasso degli errori, statistiche, frasi utili e riepilogo di grammatica. Tutto è aperto.`,
      ],
      chiavi: 'contenuti domande teoria simulazioni frasi prontuario gratis gratuito limiti',
    },
    {
      id: 'studio-da-dove', categoria: 'studio', domanda: 'Da dove comincio?',
      risposta: [
        `Dal test di livello: ${DIAGNOSTIC_QUESTIONS} domande, circa 3 minuti. Ti dà una prima stima e gli argomenti da ripassare. Poi ripassa gli errori e fai una simulazione.`,
      ],
      chiavi: 'diagnostico test di livello iniziare partire primo passo',
    },
    {
      id: 'studio-ripasso', categoria: 'studio', domanda: 'Come sceglie le domande il ripasso?',
      risposta: [
        'Se rispondi bene, la domanda torna dopo sempre più giorni. Se sbagli, torna prima. Il ripasso dà la precedenza alle domande da rivedere e ne aggiunge di nuove.',
      ],
      chiavi: 'ripasso dilazionato intervalli algoritmo spaced repetition errori',
    },

    // ---- I tuoi dati
    {
      id: 'dati-raccolti', categoria: 'dati', domanda: 'Che dati raccogliete?',
      risposta: [
        'Email del Politecnico (obbligatoria), percorso di studi e come ci hai conosciuto. Il nome lo ricaviamo dall’email. Li riceve ATLAS, il servizio di Project che gestisce AddiOFA. I progressi restano nel tuo browser.',
        'C’è un solo consenso, a termini e privacy, mai preselezionato. Comprende la classifica NOI, Agorà e ATLAS.',
      ],
      chiavi: 'privacy gdpr tracciamento account email',
      legale: { sezione: 'privacy', testo: 'Leggi l’informativa privacy' },
    },
    {
      id: 'dati-dove', categoria: 'dati', domanda: 'Dove sono i miei progressi? Se cambio dispositivo?',
      risposta: [
        'Sono nel browser di questo dispositivo. Per spostarli, apri Impostazioni, esportali in un file e importali sull’altro dispositivo. Se cancelli i dati del sito senza una copia, li perdi.',
      ],
      chiavi: 'salvataggio backup esporta importa cancellare browser localstorage',
    },
    {
      id: 'dati-cookie', categoria: 'dati', domanda: 'Usate cookie o statistiche di tracciamento?',
      risposta: ['No. Il browser conserva solo i tuoi progressi, le tue preferenze (come il tema) e la tua iscrizione.'],
      chiavi: 'analytics tracciamento',
      legale: { sezione: 'cookie', testo: 'Leggi la pagina sui cookie' },
    },

    // ---- L'app
    {
      id: 'app-gratis', categoria: 'app', domanda: 'È davvero gratis?',
      risposta: ['Sì. Nessun pagamento e nessun abbonamento. Tutte le funzioni sono aperte.'],
      chiavi: 'costo prezzo pagare gratuito abbonamento',
      legale: { sezione: 'termini', testo: 'Leggi i termini d’uso' },
    },
    {
      id: 'app-offline', categoria: 'app', domanda: 'Funziona senza internet?',
      risposta: ['Sì, dopo aver aperto il sito una volta con la connessione. Domande, correzioni e progressi funzionano anche offline. Per sfide e classifica serve la rete.'],
      chiavi: 'connessione rete offline installare',
    },
    {
      id: 'app-sfide', categoria: 'app', domanda: 'Come funzionano le sfide?',
      risposta: ['La sfida del giorno è la stessa per tutti. Per sfidare un amico giochi, mandi un link e confrontate i risultati. Amici e classifica contano solo chi ha giocato con te su questo dispositivo.'],
      chiavi: 'sfida duello amici classifica link condividi',
      vai: { id: 'sfide', testo: 'Apri Sfide' },
    },
    {
      id: 'app-errore', categoria: 'app', domanda: 'Ho trovato una domanda o una spiegazione sbagliata',
      risposta: ['Segnalala. Apri la pagina Segnala, scegli il tipo e scrivi cosa non va. Prepariamo un testo da copiare e inviare. La segnalazione resta sul tuo dispositivo.'],
      chiavi: 'errore bug segnalare problema sbaglio',
      vai: { id: 'segnala', testo: 'Apri Segnala' },
    },
  ];
}

/** Minuscole e senza accenti: «perché» e «perche» devono trovarsi. */
export function normalizza(testo: string): string {
  return testo.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Le voci che contengono TUTTE le parole cercate (nella domanda, nella risposta o nelle parole chiave), nella categoria scelta. */
export function cercaFaq(voci: readonly VoceFaq[], testo: string, categoria: CategoriaFaq | 'tutte' = 'tutte'): VoceFaq[] {
  const parole = normalizza(testo).split(' ').filter(p => p.length > 0);
  return voci.filter(v => {
    if (categoria !== 'tutte' && v.categoria !== categoria) return false;
    if (parole.length === 0) return true;
    const pagliaio = normalizza([v.domanda, ...v.risposta, v.chiavi ?? ''].join(' '));
    return parole.every(p => pagliaio.includes(p));
  });
}
