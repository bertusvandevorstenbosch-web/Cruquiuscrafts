# 🌱 Cruquius Crafts

De website van urban boerderij **Cruquius Crafts** (Cruquius): blog, kleine webshop
(ceramiek + producten uit de moestuin) en workshops.

## Online

Via GitHub Pages: `https://bertusvandevorstenbosch-web.github.io/Cruquiuscrafts/`
(later te koppelen aan eigen domein, bijv. cruquiuscrafts.nl)

## Inhoud beheren (zonder code-ervaring)

Alle teksten, producten, workshops en blogposts staan in **één bestand**:
[`js/data.js`](js/data.js). Open het bestand, pas de tekst aan, en sla op —
de site werkt direct bij.

- **Eigen nummer/e-mail**: pas bovenin `SITE` aan (`whatsappNummer` met landcode, bijv. `31612345678`)
- **Product toevoegen**: kopieer een blok tussen `{ ... }` in `PRODUCTEN`, verander naam/prijs/beschrijving
- **Foto's**: zet je foto in de map `images/` en vul de bestandsnaam in bij `afbeelding`
- **Uitverkocht**: zet `opVoorraad: false`
- **Blogpost schrijven**: kopieer een blok in `BLOGPOSTS`; tekst mag gewone HTML bevatten (`<p>`, `<h2>`, `<ul>`)
- **Tweetalig (NL/EN)**: vrijwel elk tekstveld is `{ nl: "...", en: "..." }` — pas altijd het `nl`-deel aan en het `en`-deel mee als je kunt. Bezoekers wisselen met de taalknop rechtsboven; de keuze wordt onthouden in de browser.

## Bestellen

Klanten bestellen via een vooringevuld WhatsApp-bericht (nummer instelbaar in `SITE`).
Betaling regelen jullie onderling (Tikkie, iDEAL-verzoek, contant bij afhalen).

### Later: echte iDEAL-betalingen

Maak een gratis **Mollie**-account aan, maak per product een betaallink, en zet die
in het productblok als extra veld (bijv. `betaalLink: "https://mollie.com/..."`).
De site kan daarmee uitgebreid worden zonder herbouw.

## Technisch

- Statische site: HTML/CSS/JavaScript, geen dependencies, geen build-stap, geen tracking
- Werkt op elke gratis statische host (GitHub Pages, Netlify, Cloudflare Pages)
- Blog en shop draaien op hash-routering (`#/blog/...`), dus geen server nodig
- Tweetalig: taalkeuze via knop in de header, opgeslagen in localStorage (`cruquiuscrafts-taal`)
- Donker/licht: themaknop in de header, opgeslagen in localStorage (`cruquiuscrafts-thema`); zonder keuze volgt de site de systeemvoorkeur

## RSS

De blog heeft een RSS-feed: [`feed.xml`](https://cruquiuscrafts.nl/feed.xml).
Bezoekers kunnen hem in een RSS-lezer kwijt en zien zo automatisch nieuwe posts.

De feed wordt bijgewerkt door een GitHub Actions-workflow: bij elke push naar
`main` draait `node tools/genereer-feed.js`, die de posts uit de blogbestanden
leest (dezelfde scripts als `index.html`). Een nieuwe post in `index.html`
zetten is dus genoeg — de feed loopt automatisch mee.
Wil je de feed handmatig regenereren, draai dan lokaal:

```bash
node tools/genereer-feed.js
```

## Vindbaarheid (SEO)

Zoekmachines kunnen de `#/blog/...`-adressen niet lezen. Daarom genereert de
zelfde workflow per post een echte pagina op `blog/<slug>/index.html`, plus een
overzicht op `blog/index.html` en een `sitemap.xml` met alle adressen. Elke
pagina linkt door naar de interactieve versie op de site.

Regenereren (of laat de workflow het doen bij elke push):

```bash
node tools/genereer-blogpaginas.js
```

Belangrijk voor vindbaarheid: meld de site eenmalig aan bij
[Google Search Console](https://search.google.com/search-console) en
[Bing Webmaster Tools](https://www.bing.com/webmasters) en dien daar de
`sitemap.xml` in. Daarna regelt de workflow de rest.


