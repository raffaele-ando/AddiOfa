// Dopo un aggiornamento del sito una pagina aperta da prima chiede file che non esistono più
// («Failed to fetch dynamically imported module», MIME text/html): basta ricaricare, una volta sola per evitare giri a vuoto.
const CHIAVE = 'addiofa_ricaricata_dopo_aggiornamento';

export function eErroreDiAggiornamento(e: unknown): boolean {
  const m = e instanceof Error ? `${e.name} ${e.message}` : String(e);
  return /dynamically imported module|Importing a module script failed|error loading dynamically imported|MIME type|ChunkLoadError|Loading chunk/i.test(m);
}

/** Ricarica la pagina se non è già stato fatto negli ultimi 10 secondi; restituisce true se ricarica. */
export function ricaricaDopoAggiornamento(): boolean {
  try {
    const prima = Number(sessionStorage.getItem(CHIAVE) || 0);
    if (Date.now() - prima < 10_000) return false;
    sessionStorage.setItem(CHIAVE, String(Date.now()));
  } catch { /* senza sessionStorage si ricarica comunque una volta */ }
  window.location.reload();
  return true;
}
