# Testi: come si scrive in AddiOFA

Regole comuni a sei fonti: [ISO 24495-1](https://www.iso.org/standard/78907.html) (chi legge trova ciò che gli serve, lo capisce e lo usa), [Google](https://developers.google.com/style/highlights), [Microsoft](https://learn.microsoft.com/style-guide/welcome/), [Apple](https://developer.apple.com/design/human-interface-guidelines/writing), [Write the Docs](https://www.writethedocs.org/guide/) con [The Good Docs Project](https://www.thegooddocsproject.dev/), [Scrivere chiaro](https://op.europa.eu/it/publication-detail/-/publication/3879747d-7a3c-411b-a3a0-55c14e2ba732) della Commissione europea. Le guide inglesi valgono per il metodo; per la lingua vale l'italiano.

## Regole
1. **Prima ciò che serve.** La risposta o l'azione sta nella prima frase; il perché viene dopo.
2. **Un'idea per frase.** Media sotto 20 parole, massimo 25. Tre o più cose diventano un elenco.
3. **Voce diretta.** «Tu», presente, verbo attivo. «Calcoliamo la stima», non «la stima viene calcolata».
4. **Parole comuni.** Niente burocratese né gergo. Un termine tecnico necessario si spiega la prima volta.
5. **Pulsanti:** un verbo che dice cosa succede («Inizia la simulazione»). Niente «clicca», niente «qui».
6. **Maiuscola solo all'inizio** e nei nomi propri. Punto nelle frasi, non in titoli, etichette e pulsanti. Niente esclamativi.
7. **Errori:** che cosa è successo, poi che cosa fare. Niente colpe, niente codici, niente istruzioni che chi legge non può seguire.
8. **Chi legge non ha genere.** «Il tuo risultato», non «Come sei andato»; «In dubbio», non «Se non sei sicuro».
9. **Numeri in cifre**, apostrofo curvo (’), virgolette «».
10. **Mai promettere** ciò che l'app non fa, mai dire verificato ciò che non lo è.

## Glossario: un nome per cosa
| Si scrive | Non si scrive |
|---|---|
| test di livello | quiz diagnostico, diagnostico |
| lezione | scheda di teoria, scheda |
| riepilogo di grammatica | prontuario |
| risposte esatte, sbagliate, senza risposta | giuste, corrette, vuote, saltate |
| sfida del giorno, sfida con un amico | duello, partita, gara |
| iscrizione | registrazione |
| accesso, accedi | login, effettuare l'accesso |
| dispositivo | telefono, computer |
| soglia | sufficienza, voto minimo |

«Browser» si usa solo dove conta che i dati stanno lì (privacy, cookie, aiuto).

La prova `app/tests/unit/testi.test.ts` controlla lunghezza delle frasi, glossario, parole vietate ed esclamativi.

## Prova con lettori veri (da fare)
ISO 24495-1 chiede di provare i testi con chi li userà. Cinque domande per 3-5 studenti, senza aiutarli:
1. Nella pagina iniziale: a che cosa serve AddiOFA?
2. Dopo il test di livello: che cosa vuol dire la percentuale, e che cosa faresti adesso?
3. Dove vanno la tua email e i tuoi progressi?
4. Come sposti i progressi su un altro dispositivo?
5. Hai trovato una domanda sbagliata: che cosa fai?

Se due persone su cinque sbagliano o esitano, il testo si riscrive.

## Frasi legali da far rivedere a un professionista
- Il consenso unico e obbligatorio che comprende anche le email con le novità.
- La base giuridica doppia (art. 6.1.a e 6.1.b) per classifica e messaggi.
- Il ritiro del consenso che elimina l'account.
- L'uso da parte di chi ha meno di 14 anni.
