# Come ti senti oggi?

![Anteprima](sito/anteprima.png)

Una chitarra a tutto schermo ti chiede di cosa hai voglia: amare, pensare, sognare o ripartire. Risponde con i versi di una cantautrice o di un cantautore italiano, ne disegna il ritratto e lo accompagna con un arpeggio. L'immagine si salva in formato 4:5.

Online: https://cometisenti.netlify.app/

HTML, CSS e JavaScript senza librerie né build. Disegni e suoni sono generati dal codice.

## Cartelle
- `sito/`: l'app. È la cartella da pubblicare, su Netlify o su qualsiasi hosting di file statici
- `archivio/`: le citazioni originali. Quello in uso è `citazioni-cantautori-1160.md`; il CSV da 700 è la prima versione (`citazioni-700-prima-versione.csv`)
- `ritratti/`: tavole con tutti i volti e i nomi, da consultare
- `strumenti/`: script per rigenerare i dati e le icone

## Provarla sul computer
Aprire `index.html` con un doppio clic non basta: il browser blocca il caricamento delle citazioni. Dalla cartella `sito`:

    python3 -m http.server 8000

poi apri http://localhost:8000

## Pubblicarla
Collega il repository a Netlify: `netlify.toml` indica già la cartella giusta (`sito`), senza comando di build. Ogni push aggiorna il sito.

## Dove si cambiano le cose
- Un volto: la riga dell'artista nella tabella in cima a `sito/portraits.js` (la legenda è lì sopra; `f` = donna, serve all'alternanza)
- Le citazioni: modifica il file in `archivio/`, poi `python3 strumenti/importa_citazioni.py`. Un artista nuovo ha bisogno anche della sua riga in `portraits.js`, altrimenti compare una chitarra
- I colori: `PAL` in `sito/script.js`
- I font: `FONTS` in `sito/script.js`, più il link a Google Fonts in `sito/index.html`
- Accordi e ritmo: `MOODS` in `sito/audio.js`
- L'indirizzo del sito: `SITE` in `sito/script.js` (firma sulle immagini) e i tag `og:` e `twitter:` in `sito/index.html`

## Da ricordare
- `sito/_headers` contiene la regola di sicurezza che evita anche il badge di Netlify: non aggiungere script scritti dentro l'HTML, verrebbero bloccati
- I ritratti sono interpretazioni fatte a memoria, non ricavate da foto
- I versi sono di canzoni protette: per l'uso pubblico verifica i diritti con SIAE o con un legale
