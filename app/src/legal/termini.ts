import { ECOSYSTEM } from '../config/ecosystem';
import { AVVERTENZA_INDIPENDENZA, LEGAL_AGGIORNATO, descrizioneTitolare, rigaContatto, type LegalDoc } from './base';

const P = ECOSYSTEM.name;
const A = ECOSYSTEM.engineName;
const ID = ECOSYSTEM.accountName;

export const termini: LegalDoc = {
  titolo: 'Termini d’uso',
  aggiornato: LEGAL_AGGIORNATO,
  sezioni: [
    {
      titolo: 'Che cos’è AddiOFA',
      paragrafi: [
        'AddiOFA è un sito gratuito per prepararti al test d’inglese dell’OFA. Trovi domande con spiegazione in italiano, simulazioni, lezioni, frasi utili e un riepilogo di grammatica. Non si paga nulla e non ci sono funzioni a pagamento.',
        'Il test di livello usa le tue risposte per stimare la probabilità di superare il test. È una stima indicativa: non è una previsione e non è una promessa.',
      ],
    },
    {
      titolo: 'Chi lo pubblica',
      paragrafi: [
        `AddiOFA fa parte di ${P}, insieme a NOI, ${A} e Agorà. ${P} è il progetto studentesco che lo pubblica (${descrizioneTitolare()}).`,
        `${A} è il servizio che custodisce iscrizioni e classifica. NOI è la classifica. Agorà è la pagina di ${P} per gli studenti del Politecnico. Il ${ID} è l’account facoltativo.`,
        ...rigaContatto(),
      ],
    },
    {
      titolo: 'Che cosa non è',
      paragrafi: [
        AVVERTENZA_INDIPENDENZA,
        'Il nome del Politecnico compare solo per dire a quale test ti prepari. Non garantiamo che usando AddiOFA supererai il test, né che le domande siano uguali a quelle del test vero.',
        'Le regole dell’OFA e del test (date, formato, soglie, enti, costi) possono cambiare. Controllale sempre sul sito dell’Ateneo. Se trovi differenze, vale ciò che dice il Politecnico.',
      ],
    },
    {
      titolo: 'Come si usa',
      paragrafi: [
        'Puoi usare il sito per studiare quanto vuoi. Tutte le domande, le lezioni e le simulazioni sono aperte.',
        'All’inizio ti chiediamo email del Politecnico, corso di studi e un solo consenso, a termini e privacy. Il nome lo ricaviamo dall’email e lo puoi correggere.',
        'I tuoi progressi, il profilo, gli obiettivi e le sfide restano nel browser di questo dispositivo. Se cancelli i dati del sito o cambi dispositivo li perdi. Per conservarli, esportali prima dalle Impostazioni.',
        `Se ${A} non è raggiungibile o sei senza connessione, l’app funziona lo stesso. L’iscrizione resta sul dispositivo e parte appena possibile.`,
      ],
    },
    {
      titolo: 'Dati veri e email',
      paragrafi: [
        'Scrivi i tuoi dati veri e il tuo indirizzo email. Non usare quello di un’altra persona.',
        'L’email resta «non verificata» finché non apri il link di verifica, dove è disponibile. Per questo ti dà diritto solo a ciò che vedi nella schermata «Project ID».',
        'L’informativa sulla privacy spiega come trattiamo i dati. Puoi cambiarli o cancellarli da «Project ID».',
      ],
    },
    {
      titolo: `${ID}, NOI e Agorà`,
      paragrafi: [
        `Il ${ID} serve a ritrovare l’iscrizione. Il consenso a termini e privacy comprende la classifica NOI. Di chi partecipa si vedono @nome utente, domande imparate e miglior punteggio.`,
        'Scegli un @nome utente che non offenda nessuno. Se offende, possiamo toglierlo dalla classifica. L’app invia i punteggi e nessuno li controlla: la classifica è un gioco, non una prova di merito.',
        'Agorà è su Instagram. Quando apri il suo profilo lasci AddiOFA e valgono le regole di Instagram.',
      ],
    },
    {
      titolo: 'Sfide e link',
      paragrafi: [
        'La sfida con un amico passa da un link. Il link contiene la sfida e il nome che hai scelto. Chi lo riceve vede quel nome e il tuo risultato, quindi mandalo solo a chi vuoi. La classifica tra amici conta solo le persone che hanno giocato con te su questo dispositivo.',
      ],
    },
    {
      titolo: 'Contenuti',
      paragrafi: [
        'Domande, spiegazioni e lezioni servono a esercitarti. Puoi usarle per studiare e condividere un link al sito. Non puoi presentarle come materiale ufficiale del Politecnico né venderle.',
      ],
    },
    {
      titolo: 'Errori e responsabilità',
      paragrafi: [
        'Offriamo il servizio così com’è, senza garanzie sull’esito del test. Facciamo il possibile perché domande e spiegazioni siano corrette. Se trovi un errore, usa «Segnala un problema o un’idea» nel Profilo.',
        'Nulla in questi termini limita i diritti che la legge ti riconosce.',
      ],
    },
    {
      titolo: 'Modifiche ai termini',
      paragrafi: [
        'Possiamo aggiornare questi termini, per esempio quando cambia il servizio o la legge. La data in cima indica l’ultima versione.',
      ],
    },
    {
      titolo: 'Legge applicabile',
      paragrafi: [
        'Per questi termini vale la legge italiana. Se vivi in un altro Paese, restano valide le tutele che la sua legge garantisce sempre ai consumatori.',
      ],
    },
  ],
};
