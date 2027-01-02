// Informativa breve del passo dei consensi: che cosa si raccoglie, dove va, a che cosa servono i consensi. Il testo intero è in legal/privacy.ts.
import { ECOSYSTEM } from '../../config/ecosystem';
import { CONTACT_EMAIL, TITOLARE } from '../../config/offer';

export const INFORMATIVA_BREVE =
  `Titolare: ${TITOLARE.nome}${TITOLARE.responsabile ? ` (${TITOLARE.responsabile})` : ''}. Per creare la tua iscrizione usiamo email, nome (ricavato dall’email), percorso di studi e come ci hai conosciuto. Li inviamo ad ${ECOSYSTEM.engineName}, il servizio di ${ECOSYSTEM.name}, appena possibile. Fino ad allora restano su questo dispositivo. Il consenso a termini e privacy è unico e obbligatorio. Lo usiamo solo per iscrizione, classifica, Agorà, Project ID e ATLAS. Se lo ritiri, elimini l’account.${CONTACT_EMAIL ? ` Contatto: ${CONTACT_EMAIL}.` : ''}`;
