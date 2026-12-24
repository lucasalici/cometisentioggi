# Come ti senti oggi?

![Anteprima](anteprima.png)

Una chitarra a tutto schermo ti chiede di cosa hai voglia: amare, pensare, sognare o ripartire. Risponde con i versi di una cantautrice o di un cantautore italiano, ne disegna il ritratto e lo accompagna con un arpeggio. L'immagine si salva in formato 4:5.

Online: https://lucasalici.github.io/cometisentioggi/

HTML, CSS e JavaScript senza librerie né build. Disegni e suoni sono generati dal codice.

## Cartelle
- `index.html`, `style.css`, `script.js`, `portraits.js`, `audio.js`, `data/` e le icone: l'app
- `archivio/`: le citazioni originali. `citazioni-cantautori-1160.md`
- `ritratti/`: tavole con tutti i volti e i nomi, da consultare
- `strumenti/`: script per rigenerare i dati e le icone

## Provarla sul computer
Aprire `index.html` con un doppio clic non basta: il browser blocca il caricamento delle citazioni. Dalla cartella del progetto:

    python3 -m http.server 8000

poi apri http://localhost:8000

## Pubblicarla
In Settings, Pages: "Deploy from a branch", ramo `main`, cartella `/ (root)`. Ogni modifica aggiorna il sito.

## Dove si cambiano le cose
- Un volto: la riga dell'artista nella tabella in cima a `portraits.js` (la legenda è lì sopra; `f` = donna, serve all'alternanza)
- Le citazioni: modifica il file in `archivio/`, poi `python3 strumenti/importa_citazioni.py`. Un artista nuovo ha bisogno anche della sua riga in `portraits.js`, altrimenti compare una chitarra
- I colori: `PAL` in `script.js`
- I font: `FONTS` in `script.js`, più il link a Google Fonts in `index.html`
- Accordi e ritmo: `MOODS` in `audio.js`
- L'indirizzo del sito: `SITE` in `script.js` (firma sulle immagini) e i tag `og:` e `twitter:` in `index.html`

## Da ricordare
- I ritratti sono interpretazioni fatte a memoria, non ricavate da foto
- I versi sono di canzoni protette: per l'uso pubblico verifica i diritti con SIAE o con un legale
