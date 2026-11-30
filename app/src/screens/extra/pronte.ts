import type { ComponentType } from 'react';
import { SCHERMATE } from './registro';

// All'apertura dell'app (prima del primo disegno) si scaricano insieme i file di tutte le schermate: dopo, aprirne una
// è immediato, senza schermate di caricamento. Dalla seconda visita i file arrivano dalla cache del service worker.
const PRONTE = new Map<string, ComponentType>();
let teoria: ComponentType<any> | undefined; // eslint-disable-line @typescript-eslint/no-explicit-any

/** La schermata della teoria già pronta, se `preparaSchermate` è finita. */
export function teoriaPronta() { return teoria; }

/** Componente di una schermata extra già pronto (dopo `preparaSchermate`), senza Suspense. */
export function schermataPronta(id: string): ComponentType | undefined {
  return PRONTE.get(id);
}

/** Si chiama una volta prima del primo disegno; se un file non arriva (rete assente) quella schermata resta a caricamento pigro. */
export function preparaSchermate(): Promise<void> {
  return Promise.all([import('../Theory').then(m => { teoria = m.default; }).catch(() => undefined), ...Object.entries(SCHERMATE).map(([id, s]) =>
    s.carica().then(m => { PRONTE.set(id, m.default); }).catch(() => { /* resta il caricamento pigro */ }))]).then(() => undefined);
}
