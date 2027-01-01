/** Da quale domanda riprendere un allenamento dopo una ricarica: la prima non ancora risolta. Chi ricarica dopo aver visto l'esito ma prima di «Avanti»
 *  non rifà la stessa domanda con la risposta già letta (e non la conta due volte). Se erano tutte fatte, restituisce la lunghezza: si va al riepilogo. */
export function indiceDiRipresa(ids: readonly string[], fatte: readonly string[], indice: number): number {
  let i = Math.max(0, Math.min(ids.length, Math.floor(indice) || 0));
  while (i < ids.length && fatte.includes(ids[i])) i++;
  return i;
}
