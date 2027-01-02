// Conferma dentro la pagina: nell'Artifact alert/confirm/prompt non esistono (confirm risponde sempre "no").
import { useEffect, useRef, type ReactNode } from 'react';
import { ignoraClicBrevemente } from '../lib/utils';
import { useTrappolaFuoco } from '../hooks/useTrappolaFuoco';
import { Pulsante } from '../screens/extra/ui';

interface Props {
  open: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  /** Disegno sopra il titolo (un'illustrazione del Brand Kit, 64-80 px); senza, il dialogo resta com'era. */
  illustrazione?: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ open, title, message, confirmLabel = 'Conferma', cancelLabel = 'Annulla', danger, illustrazione, onConfirm, onCancel }: Props) {
  // il fuoco parte dalla scelta che non perde nulla (Annulla, Resta, Torna alle domande), mai dal pulsante che consegna o cancella
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const prima = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    return () => { prima?.focus?.({ preventScroll: true }); };
  }, [open]);
  const scatola = useRef<HTMLDivElement>(null);
  useTrappolaFuoco(scatola, open, onCancel);
  if (!open) return null;
  return (
    <div ref={scatola} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="dlg-titolo">
      <div className={`w-full max-w-sm rounded-2xl bg-superficie border border-linea p-4 shadow-xl dark:shadow-none${illustrazione ? ' text-center' : ''}`}>
        {illustrazione && <div aria-hidden="true" className="mb-3 flex justify-center">{illustrazione}</div>}
        <h2 id="dlg-titolo" className="text-s3 font-bold text-testo">{title}</h2>
        {message && <p className="mt-2 text-s2 text-testo-tenue">{message}</p>}
        <div className="mt-6 flex gap-3 max-[379px]:flex-col">
          <Pulsante ref={ref} variante="secondario" onClick={onCancel} className="flex-1 sm:max-w-none">{cancelLabel}</Pulsante>
          <Pulsante variante={danger ? 'pericolo' : 'primario'} onClick={() => { ignoraClicBrevemente(); onConfirm(); }} className="flex-1 sm:max-w-none">{confirmLabel}</Pulsante>
        </div>
      </div>
    </div>
  );
}
