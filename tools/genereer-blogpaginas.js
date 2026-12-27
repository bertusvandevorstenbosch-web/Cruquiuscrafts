// Genereert per blogpost een echte HTML-pagina (blog/<slug>/index.html), een
// overzicht op blog/index.html en een sitemap.xml met alle adressen.
// Waarom: de site draait op #/hash-adressen, en die zien zoekmachines niet.
// Deze pagina's maken elke post afzonderlijk vindbaar op Google, met de
// interactieve versie als doorklik.
// Geen dependencies: node tools/genereer-blogpaginas.js

const fs = require("fs");
const path = require("path");

const html = fs.readFileSync("index.html", "utf8");
const domein = fs.readFileSync("CNAME", "utf8").trim();
const basis = "https://" + domein;

const scriptBestanden = ["js/data.js"].concat(
  [...html.matchAll(/<script src="js\/([^"]+)"><\/script>/g)]
    .map(m => "js/" + m[1])
    .filter(f => f !== "js/app.js" && f !== "js/data.js")
);

const leeg = { innerHTML: "", addEventListener() {}, querySelectorAll() { return []; } };
global.document = {
  getElementById: () => leeg,
  querySelector: () => null,
  querySelectorAll: () => [],
  documentElement: { lang: "" }
};
global.window = { addEventListener() {}, scrollTo() {} };
global.localStorage = { getItem: () => null, setItem() {} };
global.location = { hash: "" };

const gevonden = scriptBestanden.filter(f => fs.existsSync(f));
eval(gevonden.map(f => fs.readFileSync(f, "utf8")).join("\n;\n") + "\n;\n" + `globalThis.__posts = BLOGPOSTS;`);

const posts = globalThis.__posts;

// Zelfde volgorde als de site (js/app.js): nieuwste eerst. De sortering staat
// daar in app.js, dat bewust níét wordt ingelezen, dus hier herhalen.
posts.sort((a, b) => (a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0));

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function leestijd(tekst) {
  const woorden = tekst.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(woorden / 200));
}

function nldatum(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}

function cover(p) {
  const c = typeof p.afbeelding === "object" ? p.afbeelding.nl : p.afbeelding;
  return basis + "/" + c;
}

// De balk komt uit js/delen.js, dat hierboven samen met data.js en
// js/instagram.js is ingelezen; in Node levert het de NL-versie op.
function delenBalk(p) {
  const hulp = (typeof window !== "undefined" && window.DelenBalk) ||
    (typeof DelenBalk !== "undefined" && DelenBalk);
  return hulp ? hulp.html(p) : "";
}

function tekstMetAbsoluteAfbeeldingen(tekst) {
  return String(tekst)
    .replace(/src="images\//g, 'src="' + basis + '/images/')
    // Interne links werken op statische pagina's alleen met echte paden:
    // href="#/blog/x" (voor de site) wordt hier href=".../blog/x/".
    .replace(/href="#\/blog\/([^"]+)"/g, 'href="' + basis + '/blog/$1/"');
}

function schrijf(relatief, inhoud) {
  const vol = path.join(process.cwd(), relatief);
  fs.mkdirSync(path.dirname(vol), { recursive: true });
  fs.writeFileSync(vol, inhoud);
  console.log("geschreven:", relatief);
}

// Menu zoals op de site; Blog wijst naar het overzicht met echte paden.
// Header die exact gelijk is aan die van de interactieve site (index.html),
// zodat het menu niet verspringt als je van de site naar /blog/ navigeert.
// Thema-knop werkt hier zelfstandig (zelfde localStorage-sleutel als de site);
// de taal-knop zet de voorkeur op EN en gaat naar de interactieve versie, die
// de Engelstalige teksten toont.
function statischeHeader(interactief) {
  return `
    <a href="/#/" class="logo">
      <img src="/images/logo.svg" alt="" class="logo-img">
      <span>Cruquius <em>Crafts</em></span>
    </a>
    <nav class="site-nav">
      <a href="/#/">Home</a>
      <a href="/#/winkel">Winkel</a>
      <a href="/#/workshops">Workshops</a>
      <a href="/blog/">Blog</a>
      <a href="/#/buurt">Van de buurt</a>
      <a href="/#/over">Over ons</a>
    </nav>
    <button id="thema-knop" class="taal-knop" type="button" aria-label="Donkere of lichte weergave">🌙</button>
    <button id="taal-knop" class="taal-knop" type="button" aria-label="Switch language">EN</button>
    <script>
    (function () {
      var thema = "licht";
      try { thema = localStorage.getItem("cruquiuscrafts-thema") || "licht"; } catch (e) {}
      document.documentElement.setAttribute("data-thema", thema);
      var themaKnop = document.getElementById("thema-knop");
      function zetIcoon() {
        if (themaKnop) themaKnop.textContent = document.documentElement.getAttribute("data-thema") === "donker" ? "☀️" : "🌙";
      }
      zetIcoon();
      if (themaKnop) themaKnop.addEventListener("click", function () {
        var nieuw = document.documentElement.getAttribute("data-thema") === "donker" ? "licht" : "donker";
        document.documentElement.setAttribute("data-thema", nieuw);
        try { localStorage.setItem("cruquiuscrafts-thema", nieuw); } catch (e) {}
        zetIcoon();
      });
      var taalKnop = document.getElementById("taal-knop");
      if (taalKnop) taalKnop.addEventListener("click", function () {
        try { localStorage.setItem("cruquiuscrafts-taal", "en"); } catch (e) {}
        location.href = "${interactief}";
      });
    })();
    </script>`;
}

function postPagina(p) {
  const titel = p.titel.nl;
  const beschrijving = p.inleiding.nl.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const tekst = tekstMetAbsoluteAfbeeldingen(p.tekst.nl);
  const url = basis + "/blog/" + p.slug + "/";
  const interactief = basis + "/#/blog/" + p.slug;
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(titel)} — Cruquius Crafts</title>
  <meta name="description" content="${escapeHtml(beschrijving)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${escapeHtml(titel)}">
  <meta property="og:description" content="${escapeHtml(beschrijving)}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="article">
  <meta property="og:image" content="${cover(p)}">
  <meta property="article:published_time" content="${p.datum}">
  <link rel="stylesheet" href="/css/style.css">
  <link rel="alternate" type="application/rss+xml" title="Cruquius Crafts — blog" href="/feed.xml">
  <script type="application/ld+json">
  ${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: titel,
    description: beschrijving,
    image: cover(p),
    datePublished: p.datum,
    author: { "@type": "Person", name: p.auteur },
    url: url,
    mainEntityOfPage: url
  }, null, 2)}
  </script>
</head>
<body>
  <header class="site-header">
    ${statischeHeader(interactief)}
  </header>
  <main>
    <article class="artikel">
      <a class="terug" href="${interactief}">&larr; dit verhaal op de site</a>
      <h1>${escapeHtml(titel)}</h1>
      <div class="meta">${nldatum(p.datum)} &middot; ${escapeHtml(p.auteur)} &middot; ${leestijd(p.tekst.nl)} min lezen</div>
      <div class="post-acties">${delenBalk(p)}</div>
      <img class="afbeelding" src="${cover(p)}" alt="${escapeHtml(titel)}">
      <div class="tekst">${tekst}</div>
    </article>
    <div class="contact-blok" style="text-align:center;">
      <strong>Leuk dat je meeleest!</strong>
      <p style="margin-top:8px;">Op <a href="${basis}/">cruquiuscrafts.nl</a> vind je alle verhalen, de werkplaats en de moestuin &mdash; en je kunt een berichtje achterlaten.</p>
    </div>
  </main>
  <footer class="site-footer">
    <div><strong>Cruquius Crafts</strong> &mdash; urban boerderij in Cruquius</div>
    <div class="footer-tag">Handgemaakt &middot; Seizoensgebonden &middot; Soms mislukt</div>
  </footer>
  <script src="/js/instagram.js"></script>
</body>
</html>
`;
}

function overzichtPagina() {
  const interactief = basis + "/#/blog";
  const rijen = posts.map(p => `
    <a class="kaart post-kaart" href="/blog/${p.slug}/" style="text-decoration:none; color:inherit;">
      <img class="afbeelding" src="${cover(p)}" alt="">
      <div class="inhoud">
        <div class="datum">${nldatum(p.datum)} &middot; ${escapeHtml(p.auteur)}</div>
        <h3>${escapeHtml(p.titel.nl)}</h3>
        <p class="beschrijving">${escapeHtml(p.inleiding.nl)}</p>
      </div>
    </a>`).join("\n");
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog — alle verhalen — Cruquius Crafts</title>
  <meta name="description" content="Alle verhalen van de urban boerderij Cruquius Crafts in Cruquius: kas, kippen, fermenteren, zeep, ceramiek en de moestuin.">
  <link rel="canonical" href="${basis}/blog/">
  <link rel="alternate" type="application/rss+xml" title="Cruquius Crafts — blog" href="/feed.xml">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <header class="site-header">
    ${statischeHeader(interactief)}
  </header>
  <main>
    <div class="sectie-kop"><h2>Blog &mdash; alle verhalen</h2></div>
    <div class="grid">${rijen}
    </div>
    <div class="contact-blok" style="text-align:center; margin-top:26px;">
      <strong>Op de hoogte blijven?</strong>
      <p style="margin-top:8px;">Volg de blog via <a href="/feed.xml">RSS</a> of lees verder op <a href="${basis}/">cruquiuscrafts.nl</a>.</p>
    </div>
  </main>
  <footer class="site-footer">
    <div><strong>Cruquius Crafts</strong> &mdash; urban boerderij in Cruquius</div>
    <div class="footer-tag">Handgemaakt &middot; Seizoensgebonden &middot; Soms mislukt</div>
  </footer>
</body>
</html>
`;
}

function sitemap() {
  const vandaag = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: basis + "/", lastmod: vandaag },
    { loc: basis + "/blog/", lastmod: vandaag }
  ].concat(posts.map(p => ({ loc: basis + "/blog/" + p.slug + "/", lastmod: p.datum })));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>monthly</changefreq>
  </url>`).join("\n")}
</urlset>
`;
}

// Oude pagina's van verdwenen posts opruimen, zodat blog/ altijd precies de
// live posts weerspiegelt.
const blogDir = "blog";
const slugs = new Set(posts.map(p => p.slug));
if (fs.existsSync(blogDir)) {
  for (const d of fs.readdirSync(blogDir)) {
    if (!slugs.has(d) && fs.statSync(path.join(blogDir, d)).isDirectory()) {
      fs.rmSync(path.join(blogDir, d), { recursive: true, force: true });
      console.log("verwijderd: blog/" + d + " (post bestaat niet meer)");
    }
  }
}

for (const p of posts) schrijf("blog/" + p.slug + "/index.html", postPagina(p));
schrijf("blog/index.html", overzichtPagina());
schrijf("sitemap.xml", sitemap());
console.log("klaar:", posts.length, "postpagina's + overzicht + sitemap");
