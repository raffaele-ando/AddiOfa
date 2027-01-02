import { ECOSYSTEM } from '../config/ecosystem';
import { LEGAL_AGGIORNATO, type LegalDoc } from './base';

export const cookie: LegalDoc = {
  titolo: 'Cookie e dati nel dispositivo',
  aggiornato: LEGAL_AGGIORNATO,
  sezioni: [
    {
      titolo: 'In breve',
      paragrafi: [
        'AddiOFA non usa cookie di tracciamento, di profilazione o di terze parti. Non usa strumenti di statistica o pubblicità. Per questo non vedi nessun banner.',
        'Salva alcuni dati nella memoria del browser, solo per farti ritrovare ciò che hai fatto.',
      ],
    },
    {
      titolo: 'Che cosa salviamo nel dispositivo',
      paragrafi: [
        'Usiamo la memoria locale del browser (localStorage). Resta sul tuo dispositivo e non parte quando apri una pagina. Sono dati tecnici, necessari al servizio che hai chiesto. Ecco i principali, con il nome che hanno nel browser:',
      ],
      elenco: [
        'ofa_polimi_app_state: progressi, simulazioni, profilo, obiettivi, badge e sfide. Contiene anche l’iscrizione: email, nome, percorso di studi, provenienza e consensi.',
        `addiofa_progetto_coda: lo stato dell’invio dell’iscrizione ad ${ECOSYSTEM.engineName} e, finché non partono, i dati da inviare.`,
        'addiofa_verifica_email: l’indirizzo per cui chiedi il link di verifica. Si cancella quando apri il link.',
        'theme: tema chiaro o scuro.',
        'sound_muted: suoni attivi o spenti.',
        'Pochi altri dati tecnici dello stesso tipo, per esempio l’ultimo test di livello.',
      ],
    },
    {
      titolo: 'Se accedi con Google',
      paragrafi: [
        `Solo se scegli «Accedi con Google» per il ${ECOSYSTEM.accountName}, la finestra di accesso è di Google e vale la sua informativa. Firebase, il servizio di Google per gli accessi, salva nel browser (IndexedDB) i dati per ricordarti. Sono dati tecnici, necessari all’accesso che hai chiesto. Per cancellarli, esci dall’account.`,
      ],
    },
    {
      titolo: 'Come cancellarli',
      paragrafi: [
        'In AddiOFA apri Impostazioni e scegli «Cancella i dati di questo dispositivo». Cancelli anche l’iscrizione salvata e il collegamento. In alternativa, cancella i dati del sito dalle impostazioni del browser.',
        'Cancellandoli perdi i progressi. Se vuoi tenerli, esportali prima.',
        'Per ogni altro trattamento di dati personali vedi l’informativa sulla privacy.',
      ],
    },
  ],
};
