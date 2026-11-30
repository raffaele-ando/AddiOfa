import { useEffect, useState, type ReactNode } from 'react';

/**
 * Indicatore di attesa che compare solo se l'attesa è vera (oltre `ritardo` ms). Le domande e i dati stanno nel dispositivo
 * e di solito sono pronti in pochi millisecondi: mostrare subito un caricamento sarebbe solo un lampo inutile a ogni clic.
 */
export function AttesaDiscreta({ ritardo = 600, children }: { ritardo?: number; children: ReactNode }) {
  const [visibile, setVisibile] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisibile(true), ritardo);
    return () => clearTimeout(t);
  }, [ritardo]);
  return visibile ? <>{children}</> : null;
}
