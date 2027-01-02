// Verifica dell'email con un link (Firebase Auth `sendSignInLinkToEmail`). Questo file è la parte PURA: impostazioni del link, riconoscimento del
// ritorno dal link, confronto tra l'email del link e quella del profilo, traduzione degli errori in una riga onesta. Le chiamate vere a Firebase
// stanno in lib/firebase.ts. Regola: `emailVerificata` diventa true SOLO dopo un `signInWithEmailLink` riuscito per la stessa email del profilo;
// in ogni altro caso (errore, offline, provider non abilitato, dominio non autorizzato) l'etichetta resta «non verificata» e si dice perché.

/** Dove si salva (nel browser) l'email a cui si è inviato il link: serve al ritorno per completare l'accesso. */
export const CHIAVE_VERIFICA_EMAIL = 'addiofa_verifica_email';

export interface ImpostazioniLink { url: string; handleCodeInApp: true }

/** Il link riporta alla stessa pagina, senza parametri: l'app la riconosce dal codice che Firebase aggiunge. */
export function impostazioniLink(base: { origin: string; pathname: string }): ImpostazioniLink {
  return { url: `${base.origin}${base.pathname}`, handleCodeInApp: true };
}

/** Vero se l'indirizzo sembra un link di accesso via email di Firebase (mode=signIn e oobCode). Serve a non caricare Firebase per niente. */
export function sembraLinkDiAccesso(search: string): boolean {
  const q = new URLSearchParams(search);
  return q.get('mode') === 'signIn' && !!q.get('oobCode');
}

/** L'email del link coincide con quella del profilo (senza badare a maiuscole e spazi)? Solo allora si può segnare «verificata». */
export function emailCoincide(profilo: string | undefined, link: string | null | undefined): boolean {
  if (!profilo || !link) return false;
  return profilo.trim().toLowerCase() === link.trim().toLowerCase();
}

export type FaseVerifica = 'invio' | 'ritorno';

/** Una riga vera per ogni errore che Firebase può dare. Mai «verificata»: l'etichetta resta «non verificata». */
export function messaggioVerifica(codice: string | undefined, fase: FaseVerifica = 'invio'): string {
  switch (codice) {
    case 'auth/operation-not-allowed':
      return 'La verifica con un link non è attiva su questo sito. L’email resta non verificata.';
    case 'auth/unauthorized-continue-uri':
    case 'auth/invalid-continue-uri':
    case 'auth/missing-continue-uri':
      return 'La verifica non funziona da questo indirizzo. L’email resta non verificata.';
    case 'auth/network-request-failed':
      return 'Il servizio non risponde. Controlla la connessione e riprova più tardi.';
    case 'auth/too-many-requests':
    case 'auth/quota-exceeded':
      return 'Troppi tentativi. Riprova più tardi.';
    case 'auth/invalid-email':
      return 'A questo indirizzo non si può inviare il link. Controllalo.';
    case 'auth/expired-action-code':
      return 'Il link è scaduto. Chiedine uno nuovo.';
    case 'auth/invalid-action-code':
      return 'Il link non è valido o l’hai già usato. Chiedine uno nuovo.';
    case 'auth/user-disabled':
      return 'Non possiamo verificare questo indirizzo.';
    case 'nessuna-email-salvata':
      return 'Apri il link nello stesso browser da cui l’hai chiesto.';
    case 'email-diversa':
      return 'Il link è per un indirizzo diverso da quello del profilo. L’email resta non verificata.';
    default:
      return fase === 'invio' ? 'Il link non è partito. L’email resta non verificata.' : 'La verifica non è riuscita. L’email resta non verificata.';
  }
}
