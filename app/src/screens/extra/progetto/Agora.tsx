// «Agorà» (concept 49 schermate 13-14, 13): la pagina di Project per gli studenti del Politecnico. Dentro AddiOFA non ci sono discussioni né utenti:
// la schermata dice che cos'è e porta al profilo Instagram. Nessun numero di follower (l'app non può conoscerlo).
import { Icona } from '../../../brand/icone/Icona';
import { useExtra } from '../contesto';
import { Pagina, Sezione, Testata } from './comuni';
import { useInvio } from './hooks';
import { GruppoRighe, Riga } from '../ui';
import { AGORA_URL, ECOSYSTEM } from '../../../config/ecosystem';
import { playTapSound } from '../../../lib/audio';

export default function Agora() {
  const { appState, vai } = useExtra();
  const invio = useInvio();
  return (
    <Pagina titolo={ECOSYSTEM.agoraName}>
      <Testata nome="messaggi-supporto" />
      <p data-testo-ok className="mt-3 text-center text-s2 leading-6 text-testo">
        La pagina di Project per gli studenti del Politecnico.
      </p>

      <a href={AGORA_URL} target="_blank" rel="noopener noreferrer" onClick={() => playTapSound()}
        className="brand-premibile mx-auto mt-6 flex w-full sm:max-w-[360px] min-h-12 items-center justify-center gap-2 rounded-xl bg-azione px-4 py-3 text-s2 font-bold text-azione-su">
        <Icona nome="instagram" size={20} />Apri su Instagram
      </a>
      <p data-testo-ok className="mt-2 text-center text-s1 text-testo-tenue">Si apre Instagram, fuori da AddiOFA. Qui non ci sono commenti.</p>

      <Sezione id="agora-messaggi" titolo="Novità">
        <GruppoRighe etichetta="Novità">
          <Riga icona="email" titolo="L'email per le novità" sottotitolo={invio?.stato === 'inviata' ? "Le novità di Project e Agorà arrivano all'email della tua iscrizione: la vedi in Project ID" : "Le novità di Project e Agorà arriveranno all'email della tua iscrizione quando sarà inviata: lo stato è in Project ID"} onClick={() => vai('projectid')} />
        </GruppoRighe>
      </Sezione>
    </Pagina>
  );
}
