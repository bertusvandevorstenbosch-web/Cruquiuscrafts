// Cruquius Crafts site: routering, taalkeuze en weergave.

// Alle blogposts op datum zetten (nieuwste eerst), ongeacht in welke volgorde
// de postbestanden ze toevoegen. ISO-datums sorteren gewoon alfabetisch.
BLOGPOSTS.sort((a, b) => (a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0));

function huidigeTaal() {
  try {
    return localStorage.getItem("cruquiuscrafts-taal") || "nl";
  } catch (e) {
    return "nl";
  }
}

let taal = huidigeTaal();

function t(x) {
  if (x && typeof x === "object") return x[taal] || x.nl;
  return x;
}

function locale() {
  return taal === "en" ? "en-US" : "nl-NL";
}

function euro(bedrag) {
  return "€ " + bedrag.toLocaleString(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function nldatum(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString(locale(), { day: "numeric", month: "long", year: "numeric" });
}

// Contactblok: formulier + direct-mailen-regel. Als functie zodat de labels
// mee-wisselen van taal (het Engelse Over ons is een const die maar één keer
// wordt opgebouwd, dus het formulier mag daar niet statisch in staan).
// Blog-zoekterm blijft staan tijdens het bladeren door posts; het veld toont hem.
let blogZoekterm = "";

// Zoeken zonder gedoe met accenten: "kas" vindt ook "kassen", "smaakt" blijft "smaakt".
function zoekNormaal(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function zoekWoorden(s) {
  return zoekNormaal(String(s || "").replace(/<[^>]+>/g, " ")).split(/[^a-z0-9]+/).filter(Boolean);
}

function zoekWoordMatcht(q, w) {
  return w.startsWith(q) || (w.length >= 3 && q.startsWith(w))
    || (q.length >= 4 && w.length >= 4 && q.slice(0, 4) === w.slice(0, 4))
    || (q.length >= 4 && w.replace(/(en|s)$/, "").startsWith(q))
    || (w.length >= 4 && q.replace(/(en|s)$/, "").startsWith(w));
}

function postMatcht(p, term) {
  const vraag = zoekNormaal(term).split(/\s+/).filter(Boolean);
  if (!vraag.length) return true;
  const hooi = zoekWoorden([p.titel, p.inleiding, p.tekst].map(x => t(x)).join(" "));
  return vraag.every(q => hooi.some(w => zoekWoordMatcht(q, w)));
}

function ontsnapHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function postKaart(p) {
  return `
        <a class="kaart post-kaart" href="#/blog/${p.slug}" style="text-decoration:none; color:inherit;">
          <img class="afbeelding" src="${postCover(p)}" alt="">
          <div class="inhoud">
            <div class="datum">${nldatum(p.datum)} · ${p.auteur}</div>
            <h3>${t(p.titel)}</h3>
            <p class="beschrijving">${t(p.inleiding)}</p>
          </div>
        </a>`;
}

function blogLijstHtml() {
  const term = blogZoekterm.trim();
  const posts = BLOGPOSTS.filter(p => postMatcht(p, term));
  if (term && !posts.length) return `<div class="leeg">${t(TEKSTEN.blogZoekLeeg)}</div>`;
  const regel = !term ? "" : posts.length === 1
    ? `<p class="blog-resultaten">${t(TEKSTEN.blogResultaatVoor)} '${ontsnapHtml(term)}'</p>`
    : `<p class="blog-resultaten">${posts.length} ${t(TEKSTEN.blogResultatenVoor)} '${ontsnapHtml(term)}'</p>`;
  return `${regel}<div class="grid">${posts.map(postKaart).join("")}</div>`;
}

// De verhalen op de plattegrond van het erf. Nieuwe plek? Voeg hier een
// regel toe en teken hem in views.erf (SVG) \u2014 de legenda loopt automatisch mee.
const ERF_VERHALEN = [
  { slug: "kas-aarde-en-bakken", label: { nl: "Kas & kippenhok", en: "Greenhouse & coop" } },
  { slug: "citroenen-van-eigen-boom", label: { nl: "Citroenenboom (in de kas)", en: "Lemon tree (in the greenhouse)" } },
  { slug: "zeep-uit-de-schuur", label: { nl: "Schuur", en: "Shed" } },
  { slug: "de-aardbeienmuur", label: { nl: "Aardbeienmuur", en: "Strawberry wall" } },
  { slug: "knoflook-de-grond-in", label: { nl: "Knoflookbed", en: "Garlic bed" } },
  { slug: "eerste-seizoen", label: { nl: "Verhoogde bedden", en: "Raised beds" } }
];

function erfLabel(slug) {
  const v = ERF_VERHALEN.find(x => x.slug === slug);
  return v ? t(v.label) : slug;
}

function postCover(p) {
  // Een post mag een afbeelding als object {nl, en} hebben (taalbewuste cover).
  return typeof p.afbeelding === "object" ? p.afbeelding[taal] : p.afbeelding;
}

function leestijd(p) {
  const woorden = t(p.tekst).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(woorden / 200));
}

function contactBlok() {
  return `
      <div class="contact-blok">
        <strong>${t(TEKSTEN.contactVraag)}</strong>
        ${contactFormulier(t(TEKSTEN.formulierOnderwerpContact), t(TEKSTEN.formulierBerichtContact), "", false)}
        <p class="formulier-alt">${t(TEKSTEN.contactDirect)}<a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
      </div>`;
}

// Contactformulier via Web3Forms: berichten gaan direct naar het geregistreerde
// mailadres (Berts Gmail) en zijn onafhankelijk van de doorstuuralias van mijn.host.
// De access key mag zichtbaar zijn; het mailadres staat hierdoor nergens in de code.
function contactFormulier(onderwerp, berichtLabel, voorkeurBericht, metFoto) {
  return `
    <form class="contact-formulier" action="https://api.web3forms.com/submit" method="POST">
      <input type="hidden" name="access_key" value="144eb51a-859d-4d77-a095-451c36cb59b5">
      <input type="hidden" name="subject" value="${onderwerp}">
      <input type="hidden" name="from_name" value="Cruquius Crafts website">
      <input type="hidden" name="redirect" value="https://cruquiuscrafts.nl/#/bedankt">
      <input type="checkbox" name="botcheck" style="display:none;" tabindex="-1">
      <div class="formulier-rij">
        <label>${t(TEKSTEN.formulierNaam)}
          <input type="text" name="naam" required>
        </label>
        <label>${t(TEKSTEN.formulierEmail)}
          <input type="email" name="email" required>
        </label>
      </div>
      <label>${berichtLabel}
        <textarea name="bericht" rows="6" required>${voorkeurBericht || ""}</textarea>
      </label>
      ${metFoto ? `<p class="formulier-noot">${t(TEKSTEN.formulierFotoNoot)}</p>` : ""}
      <button class="knop groen" type="submit">${t(TEKSTEN.formulierVerstuur)}</button>
      <p class="formulier-noot">${t(TEKSTEN.formulierToelichting)}</p>
    </form>`;
}

const TEKSTEN = {
  bestelOnderwerp: { nl: "Bestelling: ", en: "Order: " },
  aanmeldOnderwerp: { nl: "Aanmelding workshop: ", en: "Workshop sign-up: " },
  bannerAlt: { nl: "Cruquius Crafts — lokaal, ambachtelijk, met passie", en: "Cruquius Crafts — local, artisanal, with passion" },
  bestelKnop: { nl: "Bestel per mail", en: "Order by email" },
  meldKnop: { nl: "Meld je aan", en: "Sign up" },
  formulierNaam: { nl: "Je naam", en: "Your name" },
  formulierEmail: { nl: "Je e-mailadres", en: "Your email address" },
  formulierBerichtBuurt: { nl: "Je verhaal", en: "Your story" },
  formulierBerichtContact: { nl: "Je bericht", en: "Your message" },
  formulierFotoNoot: {
    nl: "Heb je foto's? Mail ze naar hallo@cruquiuscrafts.nl \u2014 we vragen er zelf ook naar zodra je bericht binnen is.",
    en: "Got photos? Email them to hallo@cruquiuscrafts.nl \u2014 we'll ask for them once your message arrives anyway."
  },
  formulierVerstuur: { nl: "Verstuur", en: "Send" },
  formulierToelichting: {
    nl: "Je bericht komt direct in onze mailbox terecht — we mailen je terug.",
    en: "Your message lands straight in our mailbox — we'll email you back."
  },
  formulierOnderwerpBuurt: { nl: "Buurtverhaal via de website", en: "Neighbourhood story via the website" },
  formulierOnderwerpContact: { nl: "Bericht via de website", en: "Message via the website" },
  contactDirect: { nl: "Liever direct mailen? ", en: "Prefer to email directly? " },
  bedanktKop: { nl: "Bedankt! 🌱", en: "Thank you! 🌱" },
  // Willekeurige bedankt-regel bij elke verzending (kan er ook één bij of uit)
  bedanktTeksten: [
    {
      nl: "Je bericht is onderweg naar onze mailbox. We schrijven terug zodra de kippen het toelaten.",
      en: "Your message is on its way to our mailbox. We'll write back as soon as the chickens allow it."
    },
    {
      nl: "Binnengekomen! Ollie heeft hem al goedgekeurd. Een antwoord van een mens volgt zo snel mogelijk.",
      en: "Received! Ollie has already approved it. A reply from an actual human will follow shortly."
    },
    {
      nl: "Je bericht ligt in de mailbox. We reageren meestal sneller dan de sojasaus \u2014 en die duurde vijf maanden, dus dat moet lukken.",
      en: "Your message is in the mailbox. We usually reply faster than our soy sauce \u2014 which took five months, so the bar is on the floor."
    },
    {
      nl: "Verstuurd! Antwoorden rijpen bij ons doorgaans sneller dan de vissaus. Hoewel.",
      en: "Sent! Our replies usually ripen faster than the fish sauce. Then again."
    },
    {
      nl: "Het is binnen. We schrijven terug voordat de tomaten de kans krijgen de kas weer over te nemen.",
      en: "It made it in. We'll write back before the tomatoes get any ideas about the greenhouse again."
    },
    {
      nl: "Je bericht is veilig aangekomen, ergens tussen de jam en de sambal. We mailen je terug.",
      en: "Your message arrived safely, somewhere between the jam and the sambal. We'll email you back."
    }
  ],
  uitverkocht: { nl: "uitverkocht", en: "sold out" },
  vol: { nl: "vol", en: "full" },
  soort: {
    ceramiek: { nl: "ceramiek", en: "ceramics" },
    keuken: { nl: "keuken", en: "kitchen" }
  },
  perPersoon: { nl: "per persoon", en: "per person" },
  plekken: { nl: "plekken", en: "spots" },
  bekijkWinkel: { nl: "Bekijk de winkel", en: "Visit the shop" },
  nieuwInWinkel: { nl: "Nieuw in de winkel", en: "New in the shop" },
  allesBekijken: { nl: "alles bekijken →", en: "view all →" },
  vanHetBlog: { nl: "Van het blog", en: "From the blog" },
  alleVerhalen: { nl: "alle verhalen →", en: "all stories →" },
  terugNaarBlog: { nl: "← alle verhalen", en: "← all stories" },
  winkelKop: { nl: "Winkel", en: "Shop" },
  winkelIntro: {
    nl: "Alles is handgemaakt en in beperkte hoeveelheid. Bestellen doe je per mail — we sturen je dan de betaal- en afhaalmogelijkheden. Ophalen in " + SITE.plaats.nl + " of afspreken.",
    en: "Everything is handmade and in limited supply. To order, just email us — we'll send you the payment and pickup options. Pick up in " + SITE.plaats.en + " or arrange to meet."
  },
  ceramiekKop: { nl: "🏺 Ceramiek", en: "🏺 Ceramics" },
  keukenKop: { nl: "🫙 Uit de keuken", en: "🫙 From the kitchen" },
  workshopsKop: { nl: "Workshops & evenementen", en: "Workshops & events" },
  workshopsIntro: {
    nl: "Kom langs op de boerderij. Groepen zijn klein, dus meld je op tijd aan per mail.",
    en: "Come visit the farm. Groups are small, so sign up in time by email."
  },
  blogKop: { nl: "Blog", en: "Blog" },
  blogZoek: { nl: "Zoek in de verhalen…", en: "Search the stories…" },
  blogResultaatVoor: { nl: "1 verhaal gevonden voor", en: "1 story found for" },
  blogResultatenVoor: { nl: "verhalen gevonden voor", en: "stories found for" },
  erfKop: { nl: "Het erf", en: "The plot" },
  erfIntro: {
    nl: "Een plattegrond van ons erf. Alles wat aanklikbaar is, heeft een verhaal \u2014 van de kas die in zes weken avonduren verscheen tot de muur vol aardbeien. Niet op schaal getekend: de schuur is in het echt nog indrukwekkender.",
    en: "A map of our plot. Everything you can click has a story \u2014 from the greenhouse that appeared in six weeks of evenings and weekends to the wall full of strawberries. Not drawn to scale: the shed is even more impressive in real life."
  },
  blogZoekLeeg: {
    nl: "Geen verhalen gevonden die hierop passen. Probeer een ander woord — of zoek gewoon even mee met de kippen in de compost.",
    en: "No stories match that. Try a different word — or go rummaging through the compost with the chickens."
  },
  overKop: { nl: "Over ons", en: "About us" },
  verhaalLeeg: { nl: "Dit verhaal bestaat niet (meer).", en: "This story no longer exists." },
  winkelLeeg: { nl: "De winkel is nog even leeg. Zodra de werkplaats of de keuken iets nieuws oplevert, vind je het hier — of stel gerust alvast iets voor per mail.", en: "The shop is empty for now. As soon as the workshop or the kitchen produces something new, you'll find it here — or feel free to already reach out by email." },
  workshopsLeeg: { nl: "Er staat nog geen workshop gepland. Zodra we er een geven, lees je het hier als eerste.", en: "No workshop is scheduled yet. As soon as we host one, you'll read about it here first." },
  buurtKop: { nl: "Van de buurt", en: "From the neighbourhood" },
  buurtIntro: {
    nl: "Wij zijn niet de enigeen die met handen bezig zijn. Op deze pagina laten we buren en bezoekers aan het woord: wat heb jij gemaakt, gekweekt of gebrouwen?",
    en: "We're not the only ones busy making things. On this page, neighbours and visitors get the floor: what have you made, grown or brewed?"
  },
  buurtLeeg: {
    nl: "Ook iets gemaakt of gekweekt waar je trots op bent? Vul hieronder het formulier in — van moestuin tot werkbank, we plaatsen het graag.",
    en: "Made or grown something you're proud of? Fill in the form below — from vegetable garden to workbench, we'd love to share it."
  },
  buurtBericht: {
    nl: "Hallo! Ik heb iets gemaakt of gekweekt en wil graag mijn verhaal delen op Van de buurt.",
    en: "Hi! I made or grew something and would love to share my story on From the neighbourhood."
  },
  buurtThuisKop: { nl: "Ook iets gemaakt of gekweekt?", en: "Made or grown something yourself?" },
  buurtThuisTekst: {
    nl: "De buurt maakt mee. Deel je verhaal op onze pagina Van de buurt.",
    en: "The neighbourhood makes things too. Share your story on our From the neighbourhood page."
  },
  nietGevondenKop: { nl: "Pagina niet gevonden", en: "Page not found" },
  nietGevondenTekst: {
    nl: "De kippen hebben deze pagina begraven. Ze graven graag, en niet altijd op de juiste plek.",
    en: "The chickens have buried this page. They love digging — just not always in the right spot."
  },
  nietGevondenKnop: { nl: "Terug naar de voorpagina", en: "Back to the front page" },
  nuOpHetErf: {
    nl: "Nu op het erf: de moromi rijpt, de zeep hardt, de knoflook groeit stilletjes onder de grond — en de plannen voor 2027 liggen klaar.",
    en: "Around the farm right now: the moromi is ripening, the soap is curing, the garlic is quietly growing underground — and the plans for 2027 are ready and waiting."
  },
  ouderePost: { nl: "← Ouder verhaal", en: "← Older story" },
  nieuwerePost: { nl: "Nieuwer verhaal →", en: "Newer story →" },
  minLezen: { nl: "min lezen", en: "min read" },
  contactVraag: { nl: "Vragen of iets bestellen?", en: "Questions or want to order?" },
  buurtThuisKnop: { nl: "Deel je verhaal →", en: "Share your story →" },
  nav: {
    home: { nl: "Home", en: "Home" },
    winkel: { nl: "Winkel", en: "Shop" },
    workshops: { nl: "Workshops", en: "Workshops" },
    blog: { nl: "Blog", en: "Blog" },
    erf: { nl: "Het erf", en: "The plot" },
    buurt: { nl: "Van de buurt", en: "From the neighbourhood" },
    over: { nl: "Over ons", en: "About us" },
    contact: { nl: "Contact", en: "Contact" }
  },
  footerOndertitel: { nl: "urban boerderij in Cruquius", en: "urban farm in Cruquius" },
  footerAppLink: { nl: "Onze moestuin-app", en: "Our garden app" },
  footerTag: { nl: "Handgemaakt · Seizoensgebonden · Soms mislukt", en: "Handmade · Seasonal · Failures included" },
  privacyKop: { nl: "Privacy", en: "Privacy" },
  privacyTekst: [
    {
      nl: "Op deze site wordt zo weinig mogelijk bijgehouden. De bezoekersstatistieken lopen via GoatCounter: anoniem, zonder cookies en zonder persoonsgegevens. Daarom hoef je hier geen cookiebanner weg te klikken.",
      en: "This site keeps track of as little as possible. Visitor stats run through GoatCounter: anonymous, no cookies, no personal data. Which is why you don't have to click away a cookie banner here."
    },
    {
      nl: "Stuur je ons een bericht via het contactformulier, dan gaan je naam, e-mailadres en bericht via Web3Forms naar hallo@cruquiuscrafts.nl. We gebruiken die gegevens alleen om je te antwoorden — geen nieuwsbrief, geen delen met derden, en als je het wilt halen we ze er weer af.",
      en: "If you send us a message through the contact form, your name, email address and message travel via Web3Forms to hallo@cruquiuscrafts.nl. We use those details only to reply to you — no newsletter, nothing shared with anyone, and if you ask, we'll take them out again."
    },
    {
      nl: "Vragen of nieuwsgierig naar wat we van je hebben? Mail naar hallo@cruquiuscrafts.nl — één berichtje is genoeg.",
      en: "Questions, or curious what we have of yours? Email hallo@cruquiuscrafts.nl — one message is enough."
    }
  ],
  privacySlot: { nl: "We bewaren van iedereen precies evenveel: bijna niets.", en: "Everyone's file here is exactly the same size: nearly empty." },
  bertKop: { nl: "Bert — hout &amp; keuken", en: "Bert — wood &amp; kitchen" },
  bertTekst: {
    nl: "Spiegels en snijplanken uit eigen zaagwerk, fermenten, siropen van echte wortels en fruit — tot de pot dicht moet. Mislukte experimenten? Die lees je gewoon als blogpost.",
    en: "Mirrors and cutting boards from his own saw work, ferments, syrups from real roots and fruit — until the lid goes on. Failed experiments? Those live on as blog posts."
  },
  annaKop: { nl: "Anna — keramiek", en: "Anna — ceramics" },
  annaTekst: {
    nl: "Handgedraaide mokken en schaaltjes waar je liever uit drinkt dan uit je gewone servies. Elk stuk uniek.",
    en: "Hand-thrown mugs and little bowls you'd rather drink from than your everyday tableware. Every piece unique."
  }
};
function productKaart(p) {
  return `
    <div class="kaart">
      <img class="afbeelding" src="${p.afbeelding}" alt="${t(p.naam)}">
      <div class="inhoud">
        <span class="badge ${p.soort === "ceramiek" ? "terracotta" : ""}">${t(TEKSTEN.soort[p.soort])}</span>
        <h3>${t(p.naam)}</h3>
        <p class="beschrijving">${t(p.beschrijving)}</p>
        <div class="prijs">${euro(p.prijs)}</div>
        ${p.opVoorraad
          ? `<a class="knop groen klein" href="mailto:${SITE.email}?subject=${encodeURIComponent(t(TEKSTEN.bestelOnderwerp) + t(p.naam))}">${t(TEKSTEN.bestelKnop)}</a>`
          : `<span class="badge uit">${t(TEKSTEN.uitverkocht)}</span>`}
      </div>
    </div>`;
}

function workshopKaart(w) {
  return `
    <div class="kaart workshop">
      <img class="afbeelding" src="images/workshop-${w.type}.svg" alt="${t(w.naam)}">
      <div class="inhoud">
        <div class="meta-rij">
          <span class="badge ${w.type === "ceramiek" ? "terracotta" : ""}">${t(TEKSTEN.soort[w.type])}</span>
          <span class="badge">${nldatum(w.datum)}</span>
          <span class="badge">${t(w.duur)}</span>
        </div>
        <h3>${t(w.naam)}</h3>
        <p class="beschrijving">${t(w.beschrijving)}</p>
        <div class="prijs">${euro(w.prijs)} <small style="color:var(--grijs); font-weight:400;">${t(TEKSTEN.perPersoon)} · ${w.plekken} ${t(TEKSTEN.plekken)}</small></div>
        ${w.opVoorraad
          ? `<a class="knop primair klein" href="mailto:${SITE.email}?subject=${encodeURIComponent(t(TEKSTEN.aanmeldOnderwerp) + t(w.naam))}">${t(TEKSTEN.meldKnop)}</a>`
          : `<span class="badge uit">${t(TEKSTEN.vol)}</span>`}
      </div>
    </div>`;
}

const views = {};

views.home = function () {
  const laatste = BLOGPOSTS.slice(0, 2);
  const inDeShop = PRODUCTEN.filter(p => p.opVoorraad).slice(0, 3);
  return `
    <section class="banner-sectie">
      <img class="banner" src="images/banner.png" alt="${t(TEKSTEN.bannerAlt)}">
      <div class="hero-knoppen">
        <a class="knop primair" href="#/winkel">${t(TEKSTEN.bekijkWinkel)}</a>
        <a class="knop groen" href="#/workshops">${t(TEKSTEN.nav.workshops)}</a>
      </div>
    </section>

    <section class="sectie">
      <div class="twee-kolommen">
        <div class="kaart persoon">
          <div class="avatar">🪓</div>
          <h3>${t(TEKSTEN.bertKop)}</h3>
          <p>${t(TEKSTEN.bertTekst)}</p>
        </div>
        <div class="kaart persoon">
          <div class="avatar">🏺</div>
          <h3>${t(TEKSTEN.annaKop)}</h3>
          <p>${t(TEKSTEN.annaTekst)}</p>
        </div>
      </div>
    </section>

    ${inDeShop.length ? `
    <section class="sectie">
      <div class="sectie-kop"><h2>${t(TEKSTEN.nieuwInWinkel)}</h2><a href="#/winkel">${t(TEKSTEN.allesBekijken)}</a></div>
      <div class="grid">${inDeShop.map(productKaart).join("")}</div>
    </section>` : ""}

    <div class="nu-op-het-erf">🌱 ${t(TEKSTEN.nuOpHetErf)}</div>

    <section class="sectie">
      <div class="sectie-kop"><h2>${t(TEKSTEN.vanHetBlog)}</h2><a href="#/blog">${t(TEKSTEN.alleVerhalen)}</a></div>
      <div class="grid">
        ${laatste.map(p => `
          <a class="kaart post-kaart" href="#/blog/${p.slug}" style="text-decoration:none; color:inherit;">
            <img class="afbeelding" src="${postCover(p)}" alt="">
            <div class="inhoud">
              <div class="datum">${nldatum(p.datum)}</div>
              <h3>${t(p.titel)}</h3>
              <p class="beschrijving">${t(p.inleiding)}</p>
            </div>
          </a>`).join("")}
      </div>
    </section>

    <section class="sectie">
      <div class="contact-blok" style="text-align:center;">
        <h2 style="margin-bottom:6px;">${t(TEKSTEN.buurtThuisKop)}</h2>
        <p style="margin-bottom:14px;">${t(TEKSTEN.buurtThuisTekst)}</p>
        <a class="knop groen" href="#/buurt">${t(TEKSTEN.buurtThuisKnop)}</a>
      </div>
    </section>`;
};

views.winkel = function () {
  const ceramiek = PRODUCTEN.filter(p => p.soort === "ceramiek");
  const keuken = PRODUCTEN.filter(p => p.soort === "keuken");
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.winkelKop)}</h2></div>
    <p style="max-width:640px; color:var(--grijs); margin-bottom:20px;">
      ${t(TEKSTEN.winkelIntro)}</p>
    ${PRODUCTEN.length === 0 ? `<div class="leeg">${t(TEKSTEN.winkelLeeg)}</div>` : `
    <h2 style="font-size:1.15rem; margin-bottom:12px;">${t(TEKSTEN.ceramiekKop)}</h2>
    <div class="grid">${ceramiek.map(productKaart).join("")}</div>
    <h2 style="font-size:1.15rem; margin:28px 0 12px;">${t(TEKSTEN.keukenKop)}</h2>
    <div class="grid">${keuken.map(productKaart).join("")}</div>`}`;
};

views.workshops = function () {
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.workshopsKop)}</h2></div>
    <p style="max-width:640px; color:var(--grijs); margin-bottom:20px;">
      ${t(TEKSTEN.workshopsIntro)}</p>
    ${WORKSHOPS.length ? `<div class="grid">${WORKSHOPS.map(workshopKaart).join("")}</div>` : `<div class="leeg">${t(TEKSTEN.workshopsLeeg)}</div>`}`;
};

views.buurt = function () {
  const posts = BLOGPOSTS.filter(p => p.buurt);
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.buurtKop)}</h2></div>
    <p style="max-width:640px; color:var(--grijs); margin-bottom:20px;">
      ${t(TEKSTEN.buurtIntro)}</p>
    ${posts.length ? `
    <div class="grid">${posts.map(postKaart).join("")}</div>` : ""}
    <div class="leeg" style="margin-top: ${posts.length ? "26px" : "0"};">
      <p>${t(TEKSTEN.buurtLeeg)}</p>
      ${contactFormulier(t(TEKSTEN.formulierOnderwerpBuurt), t(TEKSTEN.formulierBerichtBuurt), t(TEKSTEN.buurtBericht), true)}
    </div>`;
};

views.blog = function () {
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.blogKop)}</h2></div>
    <div class="blog-zoek">
      <input id="blog-zoekveld" type="search" autocomplete="off" spellcheck="false"
        placeholder="${t(TEKSTEN.blogZoek)}" value="${ontsnapHtml(blogZoekterm)}">
    </div>
    <div id="blog-lijst">${blogLijstHtml()}</div>`;
};

views.erf = function () {
  const svgHotspot = (slug, inhoud) => `
      <a class="erf-hotspot" href="#/blog/${slug}" aria-label="${erfLabel(slug)}">
        <g>${inhoud}</g>
      </a>`;
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.erfKop)}</h2></div>
    <p style="max-width:640px; color:var(--grijs); margin-bottom:20px;">
      ${t(TEKSTEN.erfIntro)}</p>
    <div class="erf-kaart">
      <svg viewBox="0 0 600 800" role="img" xmlns="http://www.w3.org/2000/svg">
        <title>${t(TEKSTEN.erfKop)}</title>
        <rect x="10" y="10" width="580" height="780" rx="16" fill="#eef3ea" stroke="#3d5a3d" stroke-width="9" stroke-dasharray="16 9" stroke-linecap="round"/>
        <g fill="none" stroke="#ddd2b6" stroke-width="14" stroke-linecap="round">
          <path d="M 300 655 L 300 165"/>
          <path d="M 300 290 C 270 285 240 283 212 288"/>
          <path d="M 300 255 C 345 255 390 245 438 240"/>
          <path d="M 300 470 C 340 470 375 468 408 466"/>
        </g>
        <g>
          <rect x="200" y="660" width="200" height="100" rx="8" fill="#f4efe6" stroke="#2c3e2c" stroke-width="2.5"/>
          <rect x="356" y="636" width="16" height="26" rx="3" fill="#a85636"/>
          <text class="klein" x="300" y="716" text-anchor="middle">${t({ nl: "Huis", en: "House" })}</text>
          <rect x="90" y="680" width="100" height="80" rx="8" fill="#e8dfc9" stroke="#d8cdb0" stroke-width="2"/>
          <text class="klein" x="140" y="726" text-anchor="middle">${t({ nl: "Terras", en: "Terrace" })}</text>
          <circle cx="520" cy="700" r="30" fill="#3d5a3d" fill-opacity="0.5"/>
          <circle cx="512" cy="692" r="3" fill="#e2b93b"/>
          <circle cx="530" cy="706" r="3" fill="#e2b93b"/>
        </g>
        <g>
          <circle cx="245" cy="115" r="25" fill="#8a7a55" fill-opacity="0.25" stroke="#8a7a55" stroke-width="2" stroke-dasharray="5 5"/>
          <text class="klein" x="245" y="162" text-anchor="middle">${t({ nl: "Compost", en: "Compost" })}</text>
        </g>
        ${svgHotspot("kas-aarde-en-bakken", `
          <rect class="erf-vlak" x="60" y="240" width="150" height="110" rx="8" fill="#ffffff" stroke="#3d5a3d" stroke-width="2.5"/>
          <line x1="60" y1="262" x2="210" y2="262" stroke="#e4ddcf" stroke-width="2"/>
          <line x1="60" y1="286" x2="210" y2="286" stroke="#e4ddcf" stroke-width="2"/>
          <line x1="60" y1="310" x2="210" y2="310" stroke="#e4ddcf" stroke-width="2"/>
          <text x="120" y="338" text-anchor="middle">${t({ nl: "Kas", en: "Greenhouse" })}</text>
          <rect class="erf-vlak" x="80" y="358" width="110" height="46" rx="8" fill="#c96f4a" fill-opacity="0.4" stroke="#a85636" stroke-width="2.5"/>
          <text class="klein" x="135" y="387" text-anchor="middle">${t({ nl: "Kippenhok", en: "Coop" })}</text>
          <rect class="erf-vlak" x="60" y="412" width="150" height="70" rx="8" fill="none" stroke="#3d5a3d" stroke-width="2.5" stroke-dasharray="7 6"/>
          <text class="klein" x="135" y="452" text-anchor="middle">${t({ nl: "Ren", en: "Run" })}</text>`)}
        ${svgHotspot("citroenen-van-eigen-boom", `
          <circle class="erf-vlak" cx="172" cy="264" r="14" fill="#3d5a3d" fill-opacity="0.75"/>
          <circle cx="168" cy="261" r="2.5" fill="#e2b93b"/>
          <circle cx="176" cy="267" r="2.5" fill="#e2b93b"/>
          <rect class="erf-vlak" x="164" y="277" width="16" height="13" rx="3" fill="#a85636"/>`)}
        ${svgHotspot("zeep-uit-de-schuur", `
          <rect class="erf-vlak" x="430" y="90" width="130" height="95" rx="8" fill="#f4efe6" stroke="#2c3e2c" stroke-width="2.5"/>
          <rect x="470" y="112" width="18" height="52" rx="3" fill="#ddd2b6"/>
          <text x="500" y="150" text-anchor="middle">${erfLabel("zeep-uit-de-schuur")}</text>`)}
        ${svgHotspot("de-aardbeienmuur", `
          <rect class="erf-vlak" x="445" y="205" width="28" height="95" rx="6" fill="#c96f4a" fill-opacity="0.55" stroke="#a85636" stroke-width="2.5"/>
          <line x1="449" y1="228" x2="469" y2="228" stroke="#a85636" stroke-width="1.5"/>
          <line x1="449" y1="248" x2="469" y2="248" stroke="#a85636" stroke-width="1.5"/>
          <line x1="449" y1="268" x2="469" y2="268" stroke="#a85636" stroke-width="1.5"/>
          <line x1="449" y1="288" x2="469" y2="288" stroke="#a85636" stroke-width="1.5"/>
          <text x="440" y="258" text-anchor="end">${erfLabel("de-aardbeienmuur")}</text>`)}
        <g>
          <circle cx="420" cy="345" r="22" fill="#3d5a3d" fill-opacity="0.6"/>
          <rect x="416" y="362" width="8" height="14" rx="2" fill="#8a7a55"/>
          <text class="klein" x="420" y="322" text-anchor="middle">${t({ nl: "Peer", en: "Pear" })}</text>
          <circle cx="545" cy="345" r="22" fill="#3d5a3d" fill-opacity="0.6"/>
          <rect x="541" y="362" width="8" height="14" rx="2" fill="#8a7a55"/>
          <text class="klein" x="545" y="322" text-anchor="middle">${t({ nl: "Appelboom", en: "Apple tree" })}</text>
        </g>
        ${svgHotspot("knoflook-de-grond-in", `
          <rect class="erf-vlak" x="455" y="340" width="55" height="35" rx="6" fill="#3d5a3d" fill-opacity="0.16" stroke="#3d5a3d" stroke-width="2.5"/>
          <text class="klein" x="482" y="398" text-anchor="middle">${erfLabel("knoflook-de-grond-in")}</text>`)}
        ${svgHotspot("eerste-seizoen", `
          <rect class="erf-vlak" x="415" y="440" width="72" height="52" rx="8" fill="#c96f4a" fill-opacity="0.22" stroke="#c96f4a" stroke-width="2.5"/>
          <rect class="erf-vlak" x="497" y="440" width="72" height="52" rx="8" fill="#c96f4a" fill-opacity="0.22" stroke="#c96f4a" stroke-width="2.5"/>
          <rect class="erf-vlak" x="415" y="502" width="72" height="52" rx="8" fill="#c96f4a" fill-opacity="0.22" stroke="#c96f4a" stroke-width="2.5"/>
          <rect class="erf-vlak" x="497" y="502" width="72" height="52" rx="8" fill="#c96f4a" fill-opacity="0.22" stroke="#c96f4a" stroke-width="2.5"/>
          <text x="492" y="585" text-anchor="middle">${erfLabel("eerste-seizoen")}</text>`)}
      </svg>
    </div>
    <ul class="erf-legenda">
      ${ERF_VERHALEN.map(v => `<li><a href="#/blog/${v.slug}">${t(v.label)}</a></li>`).join("")}
    </ul>`;
};

views.blogPost = function (slug) {
  const p = BLOGPOSTS.find(x => x.slug === slug);
  if (!p) return views.nietGevonden();
  const idx = BLOGPOSTS.indexOf(p);
  const nieuwer = BLOGPOSTS[idx - 1];
  const ouder = BLOGPOSTS[idx + 1];
  const nav = (nieuwer || ouder) ? `
    <nav class="post-navigatie">
      ${ouder ? `<a href="#/blog/${ouder.slug}">${t(TEKSTEN.ouderePost)}<br><strong>${t(ouder.titel)}</strong></a>` : "<span></span>"}
      ${nieuwer ? `<a class="volgende" href="#/blog/${nieuwer.slug}">${t(TEKSTEN.nieuwerePost)}<br><strong>${t(nieuwer.titel)}</strong></a>` : ""}
    </nav>` : "";
  return `
    <article class="artikel">
      <a class="terug" href="#/blog">${t(TEKSTEN.terugNaarBlog)}</a>
      <h1>${t(p.titel)}</h1>
      <div class="meta">${nldatum(p.datum)} · ${p.auteur} · ${leestijd(p)} ${t(TEKSTEN.minLezen)}</div>
      <img class="afbeelding" src="${postCover(p)}" alt="${t(p.titel)}">
      <div class="tekst">${t(p.tekst)}</div>
    </article>${nav}`;
};

views.nietGevonden = function () {
  return `
    <div class="leeg">
      <div style="font-size:52px;">🐔</div>
      <h2>${t(TEKSTEN.nietGevondenKop)}</h2>
      <p style="margin-top:10px;">${t(TEKSTEN.nietGevondenTekst)}</p>
      <p style="margin-top:14px;"><a class="knop groen klein" href="#/">${t(TEKSTEN.nietGevondenKnop)}</a></p>
    </div>`;
};

views.over = function () {
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.overKop)}</h2></div>
    <div class="artikel">
      <p>Wij zijn <strong>Bert en Anna</strong>. Op 460 m² in De Cruquius kweken, fermenteren,
      bouwen en maken we van alles, en onder de naam Cruquius Crafts laten we zien hoe dat gaat.
      Inclusief de dingen die mislukken. <strong>Vooral die.</strong></p>
      <p>Bert doet de projecten: een kas die ook kippenhok is, sojasaus die vijf maanden later
      begon dan gepland, een tomatenjungle die hem "gewoon overkwam", jam van de sloot achter
      het huis en zelfgemaakte frisdranksiropen. Anna maakt keramiek en zorgt ervoor dat het
      ook mooi wordt.</p>
      <p>We zijn geen boeren en geen professionals, alleen twee mensen met een grotere
      achtertuin dan verstandig is. Wat we leren, delen we hier. Anna is Amerikaans en haar
      familie leest mee, dus je vindt alles in het Nederlands én het Engels.</p>
            <p>Waarom doen we dit? Eigenlijk voor drie redenen:</p>
      <ol>
        <li><strong>We willen gezonder leven</strong> &mdash; en ja, dat begon met zelfgemaakte
        cider, dat moet je dan maar even voor lief nemen.</li>
        <li><strong>We willen minder afhankelijk van de winkel zijn.</strong> Wat bleek: heel veel is
        verrassend goed zelf te maken &mdash; zonder E-nummers, zonder kleurstoffen, zonder
        ingredi&euml;nten waarvan niemand weet wat ze doen. En als je het niet kunt uitspreken, is het
        meestal ook niet goed voor je.</li>
        <li><strong>We hopen anderen te motiveren hetzelfde te doen.</strong> En dus delen we niet
        alleen wat lukt, maar &oacute;&oacute;k onze missers &mdash; zodat jij niet dezelfde fouten
        maakt als wij. Lachen om onze fouten mag trouwens ook.</li>
      </ol>
      <p>Dan de rest van het team: <strong>Ollie</strong> (hond, houdt toezicht),
      <strong>Miles</strong> (kat, houdt zich erbuiten) en <strong>vijf kippen</strong>.
      Lucy had even pensioen genomen, maar is weer aan het werk.</p>
      <p class="slotzin"><em>Van zaadje tot sambal.</em></p>
      ${contactBlok()}
    </div>`;
};

views.contact = views.over;
views.bedankt = function () {
  const varianten = TEKSTEN.bedanktTeksten;
  const gekozen = varianten[Math.floor(Math.random() * varianten.length)];
  return `
    <div class="leeg">
      <h2>${t(TEKSTEN.bedanktKop)}</h2>
      <p style="margin-top:10px;">${t(gekozen)}</p>
      <p style="margin-top:14px;"><a class="knop groen klein" href="#/">${t(TEKSTEN.nav.home)}</a></p>
    </div>`;
};


views.privacy = function () {
  const paragrafen = TEKSTEN.privacyTekst.map(p => `<p>${t(p)}</p>`).join("\n");
  return `
    <div class="sectie-kop"><h2>${t(TEKSTEN.privacyKop)}</h2></div>
    <div class="artikel">
      ${paragrafen}
      <p class="slotzin"><em>${t(TEKSTEN.privacySlot)}</em></p>
    </div>`;
};


const OVER_EN = `
    <div class="sectie-kop"><h2>${TEKSTEN.overKop.en}</h2></div>
    <div class="artikel">
      <p>We are <strong>Bert and Anna</strong>. On about 5,000 square feet in De Cruquius we grow, ferment,
      build and make all kinds of things — and as Cruquius Crafts we show how it's done,
      including the things that fail. <strong>Especially those.</strong></p>
      <p>Bert does the projects: a greenhouse that doubles as a chicken coop, soy sauce that
      started five months later than planned, a tomato jungle that "just sort of happened",
      jam from whatever grows along the ditch out back, and homemade soda syrups. Anna makes ceramics
      and makes sure it all looks good too.</p>
      <p>We're not farmers and not professionals — just two people with a bigger back garden
      than is sensible. What we learn, we share here. Anna is American and her family reads
      along, so you'll find everything in Dutch and English.</p>
            <p>Why do we do this? Three reasons:</p>
      <ol>
        <li><strong>We want to live healthier</strong> &mdash; and yes, that apparently started with
        homemade cider, we're choosing not to see the irony.</li>
        <li><strong>We want to depend less on the supermarket.</strong> Turns out a surprising amount
        is very makeable at home &mdash; no E-numbers, no colorings, no ingredients you can't
        pronounce. And if you can't pronounce it, it's usually not good for you either.</li>
        <li><strong>We hope to inspire others to do the same.</strong> Which is why we share not only
        what works, but also our mistakes &mdash; so you don't have to make the same ones we did.
        Laughing at our mistakes is allowed too.</li>
      </ol>
      <p>As for the rest of the team: <strong>Ollie</strong> (dog, supervises),
      <strong>Miles</strong> (cat, stays out of it) and <strong>five chickens</strong>.
      Lucy had even taken early retirement, but is back at work.</p>
      <p class="slotzin"><em>From seed to sambal.</em></p>
    </div>`;

views.overEn = function () {
  return OVER_EN + contactBlok();
};

function render() {
  const hash = location.hash.replace(/^#\/?/, "");
  const delen = hash.split("/");
  const app = document.getElementById("app");

  let html;
  if (hash === "") html = views.home();
  else if (delen[0] === "winkel") html = views.winkel();
  else if (delen[0] === "workshops") html = views.workshops();
  else if (delen[0] === "buurt") html = views.buurt();
  else if (delen[0] === "blog" && delen[1]) html = views.blogPost(delen[1]);
  else if (delen[0] === "blog") html = views.blog();
  else if (delen[0] === "erf") html = views.erf();
  else if (delen[0] === "over" || delen[0] === "contact") html = taal === "en" ? views.overEn() : views.over();
  else if (delen[0] === "bedankt") html = views.bedankt();
  else if (delen[0] === "privacy") html = views.privacy();
  else html = views.nietGevonden();

  app.innerHTML = html;
  app.querySelectorAll("img").forEach(i => { i.loading = "lazy"; });
  const zoekveld = document.getElementById("blog-zoekveld");
  if (zoekveld) {
    zoekveld.addEventListener("input", () => {
      blogZoekterm = zoekveld.value;
      const lijst = document.getElementById("blog-lijst");
      if (lijst) lijst.innerHTML = blogLijstHtml();
    });
  }
  document.querySelectorAll("#nav a").forEach(a => {
    const href = a.getAttribute("href");
    const sleutel = href.replace(/^#\//, "") || "home";
    const label = t(TEKSTEN.nav[sleutel]);
    if (label) a.textContent = label;
    a.classList.toggle("actief", href === "#/" + (delen[0] || ""));
  });
  const contactLink = document.getElementById("footer-contact");
  if (contactLink) contactLink.textContent = t(TEKSTEN.nav.contact);
  const privacyLink = document.getElementById("footer-privacy");
  if (privacyLink) privacyLink.textContent = t(TEKSTEN.privacyKop);
  const appLink = document.getElementById("footer-app-link");
  if (appLink) appLink.textContent = t(TEKSTEN.footerAppLink);
  const ondertitel = document.getElementById("footer-ondertitel");
  if (ondertitel) ondertitel.textContent = t(TEKSTEN.footerOndertitel);
  const tag = document.getElementById("footer-tag");
  if (tag) tag.textContent = t(TEKSTEN.footerTag);
  document.documentElement.lang = taal;
  if (!(delen[0] === "blog" && delen[1])) window.scrollTo(0, 0);
}

function zetTaalKnop() {
  const knop = document.getElementById("taal-knop");
  if (!knop) return;
  knop.textContent = taal === "nl" ? "EN" : "NL";
}

document.getElementById("taal-knop").addEventListener("click", () => {
  taal = taal === "nl" ? "en" : "nl";
  try {
    localStorage.setItem("cruquiuscrafts-taal", taal);
  } catch (e) {}
  zetTaalKnop();
  render();
});

window.addEventListener("hashchange", render);
zetTaalKnop();
render();
