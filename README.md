[![Una chitarra a colori piatti con la scritta Come ti senti oggi?](anteprima.png)](https://lucasalici.github.io/cometisentioggi/)

# Come ti senti oggi?

### Una chitarra, quattro voglie e tanti versi di cantautori italiani.

Premi il cuore della chitarra: le corde suonano davvero. Poi scegli di cosa hai voglia — amare, pensare, sognare, ripartire — e arriva un verso di un cantautore o di una cantautrice italiana, con un ritratto disegnato dal vivo a colori piatti e un arpeggio sotto.

**[Provalo qui](https://lucasalici.github.io/cometisentioggi/)**

## Cosa fa

- **Suona:** ogni corda risponde al tocco; il suono nasce nel browser con la Web Audio API.
- **Risponde:** raccoglie tante citazioni di 116 artisti, dal 1939 al 2025, ciascuna accompagnata da una nota sul suo significato.
- **Disegna:** il ritratto cambia palette e paesaggio — mare, luna, stelle, vento — in base alle parole del verso.
- **Salva:** esporta l'immagine in formato 4:5, pronta per Instagram.
- **Fa ascoltare:** apre la ricerca della canzone su YouTube.
- **Si installa:** funziona come app sul telefono, senza passare da uno store.

La citazione del giorno è la stessa per tutti fino a mezzanotte.

## Com'è fatto

HTML, CSS e JavaScript, senza framework e senza server. La grafica viene disegnata nel canvas del browser e il progetto è pubblicato su GitHub Pages.

- `data/quotes.json` contiene le citazioni.
- `archivio/` raccoglie l'antologia completa in Markdown e l'indice degli artisti.
- `strumenti/` contiene gli script per rigenerare i dati e le icone.

Per provarlo in locale basta avviare un piccolo server statico, per esempio con `python3 -m http.server`, perché le citazioni vengono caricate con `fetch`.

## Note

I versi appartengono ai rispettivi autori ed editori.

## La filosofia

Ogni progetto parte da idee mie. Poi le propongo a diverse intelligenze artificiali generative per lo sviluppo delle applicazioni, mettendo a confronto approcci e soluzioni differenti.

Le scelte editoriali e la direzione artistica restano sempre mie. E anche il gusto nel realizzare qualcosa che, da solo, non sarei riuscito a fare.

Le AI mi servono per provare, discutere e costruire.

## Licenza

Il codice è con licenza GPL-3.0 o successiva (file [LICENSE](LICENSE)).

I ritratti e le immagini (cartella `ritratti/`, `anteprima.png`, icone) sono con licenza CC BY-SA 4.0 (file [LICENSE-CONTENUTI](LICENSE-CONTENUTI)).

I versi (`data/quotes.json` e `archivio/`) restano dei rispettivi autori ed editori e non sono coperti da nessuna di queste licenze.

Un progetto di [Luca Salici](https://www.lucasalici.it/).
