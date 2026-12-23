# Giro 4: griglia, spazi, cornici, allineamenti, tipografia, gerarchia

App viva su 127.0.0.1:4187. Misure in px CSS.
**Giro sospeso su richiesta dell'utente: risultati parziali, nessun conteggio definitivo.**

## Difetti
Alti: nessuno finora. Medi: nessuno finora.

- [bassa, da riverificare] community-400-scuro: «Milano.» resta da sola sull'ultima riga della nota in fondo, mentre in Profilo la stessa frase è già bilanciata → `text-balance` (screens/extra/progetto/Esplora.tsx). Visto a occhio nella cattura, una sola volta.

## Stato
- Visto (solo catture `g4-400`, tema scuro, una passata su tavole ridotte): da `agora` a `ricco-amici` in ordine alfabetico. `landing` solo fin dove arriva la cattura; `frasi`, `percorso`, `prontuario`, `legale-privacy` solo per la parte catturata.
- Da vedere: il resto di 400 scuro (da `ricco-atlas` in poi), 1280 chiaro, 360 e 768 (catture non ancora presenti alla sospensione). Tutto il vivo: iscrizione dopo l'email, risultato del test di livello, risultato di una sfida, fine di un allenamento, ATLAS con «Dettagli» nelle tre schede, 30 giorni del calendario, «Se non lo superi» e domande della landing, Termini e Cookie, fondo degli elenchi lunghi, tenuta della colonna a 768.
- Prossimo passo: nella cartella `rg4/` dello scratchpad ci sono le tavole pronte `t400-05…09` (scuro) e `t1280-00…24` (chiaro), da guardare. Poi `python3 onb.py <larghezza> <light|dark> 0` percorre iscrizione e test e salva le foto in `rg4/f/`: la prima versione si fermava a «Da dove parti», la correzione era in prova quando il giro è stato sospeso, quindi non è confermata.
