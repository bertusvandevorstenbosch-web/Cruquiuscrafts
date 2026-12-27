// Genereert feed.xml (RSS) uit dezelfde blogbestanden die index.html laadt.
// Geen dependencies: draait met gewone Node (node tools/genereer-feed.js).
// In de GitHub Actions-workflow (.github/workflows/feed.yml) gebeurt dat
// automatisch bij elke push naar main, dus nieuwste posts komen vanzelf in de feed.

const fs = require("fs");

const html = fs.readFileSync("index.html", "utf8");
const domein = fs.readFileSync("CNAME", "utf8").trim();
const basis = "https://" + domein + "/";

// Scriptlijst uit index.html halen: nieuwe post in index.html = automatisch in de feed.
const scriptBestanden = ["js/data.js"].concat(
  [...html.matchAll(/<script src="js\/([^"]+)"><\/script>/g)]
    .map(m => "js/" + m[1])
    .filter(f => f !== "js/app.js" && f !== "js/data.js")
);

// Minimale DOM-stub: app.js en de blogbestanden verwachten een browseromgeving.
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
const code = gevonden.map(f => fs.readFileSync(f, "utf8")).join("\n;\n");
eval(code + "\n;\n" + `globalThis.__posts = BLOGPOSTS;`);

const posts = globalThis.__posts;

// Nieuwste eerst, zoals op de site (js/app.js) — een RSS-feed hoort dat ook te zijn.
posts.sort((a, b) => (a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0));

function xmlEscape(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cdata(s) {
  return "<![CDATA[" + String(s).replace(/\]\]>/g, "]]&gt;") + "]]>";
}

function rfc822(iso) {
  return new Date(iso + "T08:00:00Z").toUTCString();
}

const items = posts.map(p => `
    <item>
      <title>${xmlEscape(p.titel.nl)}</title>
      <link>${basis}blog/${p.slug}/</link>
      <guid isPermaLink="true">${basis}blog/${p.slug}/</guid>
      <pubDate>${rfc822(p.datum)}</pubDate>
      <description>${xmlEscape(p.inleiding.nl)}</description>
      <content:encoded>${cdata(p.tekst.nl
        .replace(/src="images\//g, 'src="' + basis + 'images/')
        // Interne links in de feed moeten absolute URL's zijn:
        .replace(/href="#\/blog\/([^"]+)"/g, 'href="' + basis + '/blog/$1/"'))}</content:encoded>
    </item>`).join("\n");

const laatste = posts[0] && posts[0].datum;
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Cruquius Crafts — blog</title>
    <link>${basis}</link>
    <description>Verhalen van de urban boerderij in Cruquius: kas, kippen, fermenteren, ceramiek en alles wat daartussen groeit.</description>
    <language>nl-nl</language>
    <lastBuildDate>${rfc822(laatste)}</lastBuildDate>
    <atom:link rel="self" type="application/rss+xml" href="${basis}feed.xml" xmlns:atom="http://www.w3.org/2005/Atom"/>${items}
  </channel>
</rss>
`;

fs.writeFileSync("feed.xml", feed.replace(/\n{3,}/g, "\n\n"));
console.log("feed.xml geschreven met", posts.length, "posts");
