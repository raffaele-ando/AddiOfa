# Giro 1: griglia, spazi, tipografia, cornici

Revisione di design su http://127.0.0.1:4181. Le misure sono in px CSS, lette dal DOM o dagli scatti 2x.

## Telefono, 360 (tema chiaro)
- [media] home-360-chiaro: tra titolo di sezione e card ci sono 16 px («Le tue aree», «Simulazione», «Andamento»), ma 12 dove c'è il sottotitolo → 12 ovunque, come da SISTEMA
- [media] home-360-chiaro: tre colonne di testo in tre card impilate: 84 px (avviso), 96 px (azione blu, cerchio da 48), 85 px (lezioni) → cerchio da 40 nell'azione e 1 px di bordo trasparente sulle card senza filo, così tutto parte da 85
- [bassa] home-360-chiaro: card «Andamento» con spazio interno 12, le altre 16 → 16
- [bassa] home-360-chiaro: «Continua l’allenamento» 19/800, gli altri titoli s3 sono 700 → 700
- [media] ricco-home-360-chiaro: «Per livello» sta a 12 px dalla lista sopra e a 8 px dalla sua: il gruppo non si stacca → 24 sopra, 8 sotto
- [media] percorso-360-chiaro: il cerchio di stato è 3 px più in alto del centro riga (centro 563 contro 566 di numero e minuti), in tutte le 31 righe → svg `block` o `flex` sul contenitore
- [bassa] percorso-360-chiaro: la barra cambia lunghezza quando il conteggio è corto («0 di 6») → larghezza fissa al conteggio
- [media] amici-360-chiaro: pulsante dello stato vuoto a x 20 (largo 320) mentre la pagina è a 16; in stato-vuoto e offline è a 24 (312) → 328 pieni, uno solo ovunque
- [media] ricco-amici-360-chiaro: spazio interno 12 (avatar a x 29, testo a 81, freccia che finisce a 331), nella card sotto 33/85/327 → 16
- [media] condividi-360-chiaro: riquadro del messaggio con interno 12, icone in cerchio (altrove tessere r12) e «Messaggi» grigio col filo accanto a due blu → interno 16, tre tessere uguali
- [media] frasi-360-chiaro: 8 px tra le card, 12 nel Riepilogo di grammatica che è la pagina gemella → 12
- [media] simulazione-dettaglio-360-chiaro: «Soglia 25» finisce a x 334, oltre lo spazio interno della card (327): 9 px dal filo → rimpicciolire l'arco o spostare l'etichetta dentro
- [media] simulazione-dettaglio-360-chiaro: sotto il punteggio cinque righe centrate con sei stili (12/600, 12/500, 15/400, 12/700, 15/700, 12/800) che vanno a capo a caso; la soglia è scritta due volte → una riga «Soglia 25» sull'arco, una riga di dati (data · tempo) con un solo stile
- [media] simulazione-dettaglio-360-chiaro: il pulsante principale è «Vedi le correzioni» e subito sotto si legge «Correzioni non salvate» → senza correzioni il pulsante primario non va mostrato
- [bassa] sfida-gioco-360-chiaro: pulsante unico della schermata alto 48 con testo s2, nell'onboarding 56 con s3 → 56
- [media] teoria-lezione-360-chiaro: nelle card «Errori» le frasi partono a x 69 e la spiegazione a 65 (4 px), e le frasi sono 16/24, corpo fuori scala → icone in colonna da 24, frasi 15/24
- [alta] ricco-progressi-360-chiaro: «5 h 51 min» è largo 99 px in una tessera da 101, tocca i due bordi (interno 4) → 15/800 per il tempo, oppure «5 h 51» o due righe
- [alta] ricco-progressi-calendario-360-chiaro: «1 h 47 min» esce di 2-3 px dal bordo destro della tessera e non è centrato → stessa correzione, con `whitespace-nowrap` e corpo che scende
- [alta] ricco-obiettivi-360-chiaro: «74% probabilità / ora» va a capo sotto il numero e «Obiettivo / 70%» si spezza accanto: riga rotta alta 72 px → etichetta sotto il numero, «Obiettivo 70%» che non va a capo
- [media] segnala-360-chiaro: «Spiegazione» sta a 1 px dai bordi della tessera (71,6 su 76) → griglia 2×2 sotto i 380 px
- [media] ricco-progressi-argomenti-360-chiaro: «Quantificatori» e «Past Simple» passano sopra il bordo della ragnatela (circa 10 px) → raggio più piccolo o etichette laterali a capo
- [media] completa-profilo-360-chiaro, onboarding-2, test-iniziale: striscia bianca di 15 px sopra il pulsante: la sfumatura arriva a #FFF ma la pagina è #F7F9FD → sfumare verso il colore della pagina

## Computer, 1280 (tema chiaro)
- ricco-home, ricco-progressi (tre schede), ricco-sfide, landing: guardate; colonna e margini coerenti (896 px), difetti sotto
- [media] simulazione-risultato-1280-chiaro: nelle correzioni «Spiegazione ⌄» e «Segnala un errore» sono attaccati (0 px tra i due pulsanti, x 351,6) → 24 px, oppure «Segnala» a destra
- [media] simulazione-risultato (360, 400, 1280): il titolo «Correzioni» è a 16 px dalla card sopra, altrove tra sezioni ci sono 32 → 32
- [media] esercizi-1280-chiaro: nella barra in alto manca il pulsante del profilo, presente in tutte le altre pagine (Home e Sfide lo hanno a x 1044) → mostrarlo sempre
- [media] allenamento-1280-chiaro: domanda larga 608, ma pannello bianco delle risposte e barra del tempo larghi 960 e tagliati a metà pagina → tutta la larghezza della finestra o la colonna da 608
- [media] ricco-esercizi, ricco-sfide, simulazioni, percorso (1280): pulsanti pieni lunghi 862 px con testo da 150 → larghezza massima 360 sul computer
- [bassa] home-1280 (e tutte): il filo sotto la barra va da 160 a 1120, il contenuto da 192 a 1088 → pieno schermo o 896
- [bassa] ricco-home-1280-chiaro: colonna sinistra finisce a circa 660, la destra a 1125: metà pagina vuota → spostare «Andamento» a sinistra
- [bassa] ricco-profilo-1280-chiaro: cinque badge sparsi con circa 105 px di vuoto tra l’uno e l’altro → gruppo a sinistra con 12 px, o tutti e 12

## Landing (360, 768, 1280) e tema scuro (400, 768)
- [media] landing-360-chiaro: «25/30» quasi tocca l’anello (3 px per lato: numero 69 px in un foro da circa 76) → numero 19/24 o anello da 128 con tratto più sottile
- [bassa] landing-360-chiaro: card «25 risposte esatte su 30» in due colonne con testo da 154 px, cinque a capo → sotto i 480 px anello sopra e testo sotto
- [media] landing (tutte): spazio interno delle card 16, 20 e 24 nella stessa pagina (schede, domande e «Il test in cifre», riquadri blu) → 16 sul telefono, 24 solo per i due riquadri con foto
- [media] landing-1280-chiaro: il telefono in primo piano esce dalla griglia (finisce a circa 1267, margine a 1208) e resta a 13 px dalla finestra → riportarlo dentro 1208
- [media] allenamento, simulazione-esame, simulazione-risultato (tutte): il trattino della parola mancante sta 8-11 px sopra la linea di base, si legge come un «—»; in Progressi e nella landing è «____» sulla base → bordo inferiore allineato alla base, uguale ovunque
- [bassa] allenamento-400: due barre una sotto l’altra (domande, vuota alla prima, e tempo, blu piena): quella blu sembra l’avanzamento → tempo in grigio o solo nella pillola
- [media] legale-privacy-400-scuro: titolo ripetuto due volte (15 px nella barra, 24 sotto) e linguette diverse dalle altre (icona sopra, scelta più scura della traccia, testo non blu) → barra standard s4 e stesso componente a linguette
- [bassa] ricco-classifica-768-scuro: il primo posto del podio perde l’oro, i gradini si vedono appena → tinta oro anche nello scuro
- [bassa] ricco-simulazioni-768-scuro: i cerchi delle tre icone sono dello stesso colore della card e spariscono → tessera `superficie-2`
