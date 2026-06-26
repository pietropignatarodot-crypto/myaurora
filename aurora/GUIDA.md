# Aurora — guida rapida

## Cos'è
Una piccola web-app (PWA) che si installa sul telefono come un'app vera, con icona propria. Funziona anche offline, una volta installata.

## Come metterla online (serve un hosting gratuito)
I file vanno caricati da qualche parte accessibile via https, perché un service worker (necessario per l'installazione e l'offline) richiede una connessione sicura. Il modo più semplice e gratuito:

1. Vai su **netlify.com** (o **vercel.com**), crea un account gratuito.
2. Trascina la cartella `aurora` (quella dentro lo zip) nell'area "Deploy".
3. In pochi secondi ti darà un link tipo `https://aurora-xyz.netlify.app`.
4. Apri quel link dal telefono di Aurora.

In alternativa, se preferisci, puoi caricare la cartella su **GitHub Pages**.

## Come la installa lei sul telefono
**iPhone (Safari):** apre il link → tocca l'icona di condivisione (il quadrato con la freccia in su) → "Aggiungi a Home".

**Android (Chrome):** apre il link → menu con i 3 puntini in alto a destra → "Installa app" o "Aggiungi a schermata Home".

Da quel momento l'app si chiama **Aurora**, ha la sua icona rosa, e si apre a schermo intero come un'app normale.

## La prima volta che la apre
Le verrà chiesto il "tuo numero" nella schermata di contatto — quello è il **tuo numero**, da inserire al posto suo la prima volta (o farglielo inserire lei stessa). Da lì i bottoni "Chiamami" e "Scrivimi un messaggio" lo useranno sempre. Il numero resta salvato sul telefono, anche offline.

## Cosa contiene l'app
- **Respira con me** — cerchio che si espande e si stringe, inspira/espira, senza numeri da contare.
- **Tieni occupate le mani** — un'area da premere e stringere, pensata come alternativa sicura al farsi male, più altri piccoli gesti suggeriti (stringere un cuscino, premere i palmi, ecc).
- **Torna qui, nella stanza** — grounding 5-4-3-2-1, un passo alla volta.
- **Scrivimi o chiamami** — contatto diretto con te in un tap, più messaggi di rassicurazione da leggere mentre aspetta risposta.

## Se vuoi modificare qualcosa
Tutti i testi sono dentro `index.html` e `app.js` (per le frasi di rassicurazione, cercale nell'array `reassurePhrases`). I colori sono in cima a `style.css`, nelle variabili che iniziano con `--rose-`.
