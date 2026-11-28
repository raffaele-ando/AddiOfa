import { useEffect, useState } from 'react';

/** Tablet e computer con una finestra alta abbastanza: i pulsanti in fondo seguono il contenuto invece di stare fissi in basso, lontani dai campi. */
export const QUERY_SCHERMO_ALTO = '(min-width: 640px) and (min-height: 640px)';

export function useSchermoAlto(): boolean {
  const [alto, setAlto] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(QUERY_SCHERMO_ALTO).matches);
  useEffect(() => {
    if (!window.matchMedia) return;
    const m = window.matchMedia(QUERY_SCHERMO_ALTO);
    const aggiorna = () => setAlto(m.matches);
    aggiorna();
    m.addEventListener('change', aggiorna);
    return () => m.removeEventListener('change', aggiorna);
  }, []);
  return alto;
}
