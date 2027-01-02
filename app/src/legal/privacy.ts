import { ECOSYSTEM } from '../config/ecosystem';
import { LEGAL_AGGIORNATO, descrizioneTitolare, rigaContatto, testoCancellazioneIscrizione, type LegalDoc } from './base';
import { CONTACT_EMAIL } from '../config/offer';

const P = ECOSYSTEM.name;
const A = ECOSYSTEM.engineName;
const ID = ECOSYSTEM.accountName;

export const privacy: LegalDoc = {
  titolo: 'Informativa sulla privacy',
  aggiornato: LEGAL_AGGIORNATO,
  sezioni: [
    {
      titolo: 'In breve',
      paragrafi: [
        'AddiOFA si usa senza account. Domande, simulazioni e progressi restano nel tuo browser.',
        `All’inizio ti chiediamo tre cose: la tua email del Politecnico (obbligatoria), che cosa studi e come ci hai conosciuto. Il nome lo ricaviamo dall’email. Inviamo questi dati ad ${A}, il servizio di ${P}, appena possibile.`,
        `Ti chiediamo un solo consenso, a termini e privacy. È obbligatorio e mai preselezionato. Comprende classifica NOI, Agorà, ${ID}, ${A} e le email con le novità.`,
        `I nomi che trovi in questa pagina: NOI è la classifica tra studenti. Agorà è la community di ${P}. Il ${ID} è l’accesso con Google. ${A} è il servizio che riceve l’iscrizione.`,
        `Non usiamo cookie di tracciamento né strumenti di statistica. Non ci sono pubblicità e non vendiamo dati. Non facciamo profilazione commerciale senza il tuo consenso.`,
        `Usare il ${ID} è una tua scelta. Se lo usi, vale lo stesso consenso.`,
      ],
    },
    {
      titolo: 'Chi è il titolare',
      paragrafi: [
        `Titolare del trattamento: ${descrizioneTitolare()}. ${P} è il progetto studentesco che pubblica AddiOFA, NOI, ${A} e Agorà.`,
        'Progetto studentesco indipendente, non affiliato al Politecnico di Milano. Il Politecnico non è titolare né responsabile di questi dati.',
        ...rigaContatto(),
      ],
    },
    {
      titolo: 'Quali dati trattiamo',
      paragrafi: ['Solo questi, e solo nei casi indicati:'],
      elenco: [
        'Sul tuo dispositivo, mai inviati: risposte, simulazioni, ripasso, statistiche, obiettivi, badge, sfide.',
        'Sul tuo dispositivo, mai inviati: profilo scelto (nome, corso) e preferenze (tema, suoni).',
        `Con l’iscrizione, ad ${A}: la tua email del Politecnico. Ne controlliamo formato e dominio. È «verificata» solo se apri il link di verifica.`,
        `Con l’iscrizione, ad ${A}: il nome, che ricaviamo dall’email. Per esempio nome.cognome@… diventa «Nome Cognome». Lo puoi correggere.`,
        `Con l’iscrizione, ad ${A}: il percorso di studi (scuola, sede, livello, corso, anno).`,
        `Con l’iscrizione, ad ${A}: come ci hai conosciuto (gruppo o chat, Instagram, amici, altro).`,
        `Con l’iscrizione, ad ${A}: il consenso a termini e privacy, con data e versione del testo che hai visto.`,
        `Se scegli «Accedi con Google»: nome, foto ed email del tuo account Google, un identificativo del ${ID} e il @nome utente.`,
        'Se scegli «Accedi con Google»: i permessi che concedi e il loro registro (concessione, modifica e revoca, con data).',
        'Se partecipi alla classifica NOI: @nome utente, domande imparate e miglior punteggio in simulazione. Gli altri partecipanti li vedono.',
        'Dati tecnici di connessione, come l’indirizzo IP, nei registri di chi ospita il sito e il servizio. ATLAS ne conserva per un’ora solo un’impronta, cioè un codice ricavato dai dati, per limitare le richieste ripetute.',
      ],
    },
    {
      titolo: 'Che cosa non raccogliamo',
      paragrafi: [
        'Matricola, codice fiscale, telefono, indirizzo di casa e posizione.',
        'Nemmeno le singole risposte che dai e il contenuto delle tue sessioni di studio.',
        'Nessuno strumento di statistica o di pubblicità osserva come usi il sito.',
      ],
    },
    {
      titolo: 'Perché li trattiamo e su quale base',
      paragrafi: ['Ogni dato ha uno scopo. Ogni scopo ha una base giuridica, cioè il motivo per cui la legge ci permette di usarlo:'],
      elenco: [
        `Creare e conservare la tua iscrizione e, se lo scegli, il ${ID}: esecuzione del servizio che chiedi (art. 6.1.b GDPR).`,
        'Sapere quante persone usano AddiOFA, per esempio per corso e sede: legittimo interesse del titolare (art. 6.1.f GDPR). Usiamo solo numeri complessivi, mai per decisioni su di te. Puoi opporti in ogni momento.',
        `Classifica NOI, ${ID} e personalizzazione ${A}: unico consenso a termini e privacy (art. 6.1.a e 6.1.b GDPR). Non ci sono permessi separati da scegliere.`,
        `Messaggi da ${P} e Agorà all’indirizzo che hai indicato: unico consenso a termini e privacy (art. 6.1.a e 6.1.b GDPR). Se non lo accetti, non ti scriviamo.`,
        'Sicurezza e limite delle richieste ripetute: legittimo interesse (art. 6.1.f GDPR).',
        'Il consenso a termini e privacy è obbligatorio per usare l’app con iscrizione, classifica e Project ID. Se lo ritiri, elimini l’account e i dati collegati. L’uso dei dati fatto prima resta lecito.',
      ],
    },
    {
      titolo: 'Con chi li condividiamo',
      paragrafi: ['Non vendiamo né cediamo i dati. Possono trattarli, per conto del titolare, questi fornitori:'],
      elenco: [
        `Cloudflare: ospita il servizio ${A} e il suo database (regione Europa occidentale). Può ospitare anche il sito. Vede i dati di connessione.`,
        'Google (Firebase Authentication), solo se scegli «Accedi con Google»: serve a provare che l’account è tuo.',
        `Google (Firebase Authentication), solo se scegli «Verifica con un link»: ti invia un link per provare che l’indirizzo è tuo. La verifica resta sul tuo dispositivo e ${A} non la riceve.`,
        'In questi due casi Google può trasferire i dati fuori dallo Spazio economico europeo, con le garanzie previste dal GDPR.',
        'Instagram: solo se apri il profilo di Agorà dal link. Da quel momento lasci AddiOFA e valgono le regole di Instagram.',
        'Gli altri partecipanti alla classifica vedono solo @nome utente, domande imparate e miglior punteggio, e solo se partecipi.',
      ],
    },
    {
      titolo: 'Quanto restano',
      paragrafi: [
        'Sul dispositivo: finché non li cancelli. Puoi farlo dal browser o dalle Impostazioni, con «Cancella i dati di questo dispositivo».',
        `Su ${A}: iscrizione e registro dei consensi restano finché non chiedi di cancellarli o elimini il ${ID}. L’impronta delle richieste si cancella dopo un’ora. Non c’è una cancellazione automatica per inattività.`,
      ],
    },
    {
      titolo: 'I tuoi diritti e come esercitarli',
      paragrafi: [
        'Puoi accedere ai tuoi dati, correggerli, cancellarli e riceverli in un formato leggibile. Puoi limitarne il trattamento, opporti e ritirare i consensi in ogni momento. Rispondiamo a ogni richiesta entro un mese.',
        'Nell’app trovi:',
      ],
      elenco: [
        'Impostazioni › «Esporta i tuoi dati»: una copia dei dati del dispositivo (progressi, profilo, iscrizione).',
        '«Project ID» › «Copia i dati su ATLAS»: una copia dei dati su ATLAS. Serve l’accesso.',
        '«Project ID» › «Modifica», se l’iscrizione non è collegata: correggi email, nome, percorso di studi, come ci hai conosciuto e consensi. Quando salvi, l’iscrizione si aggiorna e registriamo il cambio dei consensi.',
        '«Project ID» › «Modifica», se l’iscrizione è collegata: cambi percorso di studi e come ci hai conosciuto. I permessi sono compresi nel consenso unico: per toglierli tutti scollega AddiOFA o elimina il Project ID.',
        'Email, nome e consensi di un’iscrizione collegata, compreso quello ai messaggi: li ritiri eliminando il Project ID.',
        `Impostazioni › «Cancella i dati di questo dispositivo» toglie i dati dal tuo dispositivo.`,
        `Per cancellare ciò che è già su ${A}. ${testoCancellazioneIscrizione()}`,
        ...(CONTACT_EMAIL ? [`Se pensi che qualcuno abbia usato il tuo indirizzo senza il tuo consenso, scrivi a ${CONTACT_EMAIL}. Verifichiamo la richiesta e cancelliamo l’iscrizione.`] : []),
        'Reclamo: puoi rivolgerti al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ],
    },
    {
      titolo: 'Email non verificata',
      paragrafi: [
        'Controlliamo solo il formato e il dominio dell’email. Questo non prova che l’indirizzo sia tuo, quindi la chiamiamo «non verificata».',
        'Dove è disponibile, «Verifica con un link» ti invia un link. Quando lo apri, l’email diventa «verificata» sul tuo dispositivo. ATLAS continua a registrarla come non verificata.',
        'Nessun diritto e nessuna funzione di studio dipende da questo. Scrivi solo il tuo indirizzo.',
      ],
    },
    {
      titolo: 'Sicurezza',
      paragrafi: [
        `Le comunicazioni con ${A} usano una connessione cifrata (HTTPS). Solo il titolare accede ai dati delle iscrizioni, con una password che non è nel sito. Nessun sistema è perfetto. Se una violazione ti riguarda, ti avvisiamo come richiede la legge.`,
      ],
    },
    {
      titolo: 'Minori',
      paragrafi: [
        'L’iscrizione è pensata per chi è iscritto o sta per iscriversi al Politecnico. Per iscriverti e dare i consensi devi avere almeno 14 anni. Sotto questa età serve il consenso di chi esercita la responsabilità genitoriale. Se condividi un link di sfida, scegli un nome di fantasia.',
      ],
    },
    {
      titolo: 'Aggiornamenti',
      paragrafi: [
        'Se cambiano i dati raccolti o gli scopi, aggiorniamo questa pagina e la data in alto. Poi ti chiediamo di nuovo i consensi interessati. Registriamo la versione del testo insieme alla tua scelta.',
      ],
    },
  ],
};
