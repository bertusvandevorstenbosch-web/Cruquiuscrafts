# CONCEPT — Blogpost "Plannen voor 2027"

**STATUS:** concept, wacht op foto's van Bert (o.a. nieuwjaarsgroet als hoofdfoto). PLAATSEN TUSSEN KERST EN OUD EN NIEUW (rond 27-30 december 2026).
Dit bestand wordt NIET door index.html geladen en is dus onzichtbaar op de site.
Zodra de post live gaat: dit bestand verwijderen en de post in js/blog-plannen.js zetten
(script-tag in index.html na blog-habanero.js).

- Slug: `plannen-voor-2027`
- Datum: de dag van plaatsen, tussen kerst en oud en nieuw (voorlopig 2026-12-27; uiteindelijke datum = plaatsingsdag)
- Auteur: Bertus
- Hoofdfoto/cover: **nieuwjaarsgroet, per taal** (Bert geleverd, verwerkt):
  - NL: `images/blog-plannen-cover-nl.jpg` ("Wij wensen jullie een fijne en gezonde 2027 toe!")
  - EN: `images/blog-plannen-cover-en.jpg` ("We wish you a Happy and Healthy 2027 — Cheers!", kopregel volledig Engels: LOCAL - HANDCRAFTED - WITH PASSION; vervangen 30-11 de oudere kaart met Nederlandse kopregel)
  - Beide 1254x1254 JPG, ±550 KB. Oorspronkelijke PNG's (3,3 MB, namen met spaties) zijn verwijderd.
  - TECHNIEK: `afbeelding` wordt in deze post een object `{ nl: ..., en: ... }`;
    `views.blogPost` en de bloglijst moeten daarom bij plaatsen afbeeldingen met
    `typeof p.afbeelding === "object" ? p.afbeelding[taal] : p.afbeelding` oppakken.
    Cover niet inline herhalen (conventie). 🎯-SVG niet meer nodig.
- Foto's: covers (nieuwjaarsgroet nl/en) + intro-foto's (kussenbox, kas) zijn binnen. Rest: optioneel.

## Interne links (in beide talen)

- tomaten snoeien → `#/blog/de-tomatenjungle`
- groene muur / aardbeientoren → `#/blog/de-aardbeienmuur`
- kas met kippenhok → `#/blog/kas-aarde-en-bakken` (laatste deel kas-serie; evt. verwijzen naar `kas-de-fundering` als start)
- knoflook → `#/blog/knoflook-de-grond-in`
- zeep/luffa → `#/blog/zeep-uit-de-schuur`
- vissaus → `#/blog/zelf-vissaus-maken`
- (evt. in intro: cider `#/blog/appel-en-peren-cider`, citroen `#/blog/citroenen-van-eigen-boom`, habanero `#/blog/habanerosaus-zero-waste`, sojasaus `#/blog/sojasaus-gestart`)

## NL-tekst (definitief, Bert goedgekeurd op 30-11)

Afgelopen januari begonnen we met een lijstje: alles wat er moet gebeuren rondom huis, tuin en schuur. Het is inmiddels december, en het lijstje heeft precies gedaan wat lijstjes doen: een deel is af, een deel schuift door. Wat er af is: [de kas met geïntegreerd kippenhok en nieuwe ren](#/blog/kas-aarde-en-bakken) staat er, en de kussenbox die ook als hangtafel functioneert is klaar. En het doorgeschoven deel? Dat staat hieronder — de allereerste editie van onze jaarlijkse opschuifdienst.

<img class="afbeelding" src="images/20260509_164637_copy_333x720.jpg" alt="De kussenbox, die ook als hangtafel functioneert" style="margin: 8px 0 16px;">
<img class="afbeelding" src="images/IMG-20260520-WA0000_copy_1280x720.jpg" alt="De afgebouwde kas met geintegreerd kippenhok" style="margin: 8px 0 16px;">

(Foto's in datumvolgorde: kussenbox 9 mei, kas 20 mei. Alt-teksten bovenaan checken op accenten zoals in de andere posts: "geïntegreerd".)

### Meegenomen van 2026

- **De tomaten snoeien**, in plaats van een jungle te creëren. In 2026 volledig mislukt — [de jungle is gedocumenteerd op deze blog](#/blog/de-tomatenjungle). 2027 wordt een nieuwe poging, en wie ons in augustus betrapt mag hierboven wijzen.
- **De grond tussen garage en buren ophogen en straten.** Stond in januari als eerste op het lijstje, en is inmiddels ook de eerste die doorschuift.
- **Een houten rookkast maken.** Want met al die fermenten en gepekelde vis moet het roken ook maar eens serieus genomen worden.
- **Het oude kippenhok ombouwen tot hondenhok.** Bij spontane regenbuien kan Ollie er droog zitten als hij buiten is.
- **Drie of vier verhoogde bedden** voor groenteteelt. De moestuin mag uit de grond en op hoogte.
- **Een groene muur met fruit en vruchten** naast de garage, zo'n 12 meter lang. Aan de voet van de struiken gaan [de aardbeien](#/blog/de-aardbeienmuur). De aardbeientoren is daarmee verleden tijd: praktisch was hij niet, hij droogde sneller uit dan we konden gieten. Wat de toren wordt? Misschien kruiden, die zijn wat vergevender voor droogte.

[FOTO: plek naast garage waar de muur komt — Bert uploadt nog]

### Nieuw in 2027

- **Pressure cannen.** Staat al langer op de wensenlijst, maar het is een hele investering — en het is niet alleen de pan: je hebt ook potten, deksels en een plek nodig. Of het er volgend jaar van kan hangt van de oogst af. Maar als die goed is: groenten, soep en bouillon in potten die maandenlang op de plank goed blijven.
- **Luffa kweken**, zodat ik kan douchen met [zeep](#/blog/zeep-uit-de-schuur) en spons uit eigen tuin. Het badhoekje wordt langzaam volledig zelfvoorzienend.
- **De knoflook oogsten.** Zit sinds september [in de grond](#/blog/knoflook-de-grond-in), dus het grootste werk is al gedaan — ik hoef alleen op tijd te zijn.
- **Vissaus bottelen.** [De elf-maandenfoto](#/blog/zelf-vissaus-maken) liet het al zien: de saus is er bijna. Eén fles per keer openen en ondertussen een nieuwe batch starten — het solera-principe, maar dan met ansjovis.

### En dan: de app

Onder het mom "als je het zelf niet bouwt, bouw je het zelf" hebben we dit jaar iets gemaakt dat nergens gevraagd om werd: een moestuin-app. Met de planner, de taken per gewas, de oogstregistratie en de weerswaarschuwingen erin — alles wat op onze keukenkastje-lijstjes stond, maar dan op de telefoon. In 2027 wordt hij het **testjaar**: een heel seizoen lang runt deze tuin erop. Werkt hij zo goed als wij denken? Blijft hij leuk, ook in augustus met de tomaten? Als het antwoord ja is, willen we hem in 2028 graag met je delen. En wie er tussentijds nieuwsgierig naar is: stuur gerust een berichtje.

**Slotzin:** *Dit staat er nu zwart op wit. In december 2027 lees je hier wat er van terechtkwam — naar alle waarschijnlijkheid deels opnieuw opgeschoven.*

## EN-tekst (idiomatisch, basisversie)

In January we started our very first list: everything that needs doing around the house, garden and shed. It's now December, and the list has done exactly what lists do: some of it got finished, some of it got postponed. What got finished: [the greenhouse with its built-in chicken coop and new run](#/blog/kas-aarde-en-bakken) is standing, and the cushion box that doubles as a hanging table is done. As for the postponed part — below you'll find the very first edition of our annual postponement service.

### Carried over from 2026

- **Prune the tomatoes**, instead of creating a jungle. In 2026 that failed completely — [the jungle is documented on this blog](#/blog/de-tomatenjungle). 2027 will be a new attempt, and if you catch us with jungle 2.0 in August, feel free to point upward.
- **Raise and pave the ground between the garage and the neighbors.** First on the list in January, and now the first to be postponed.
- **Build a wooden smoker cabinet.** With all those ferments and brined fish, the smoking deserves to be taken seriously too.
- **Turn the old chicken coop into a dog house.** During sudden rain showers, Ollie can stay dry in there when he's outside.
- **Build three or four raised beds** for growing vegetables. The vegetable garden gets to come up off the ground.
- **A green wall with fruit and berries** next to the garage, about forty feet long. At the foot of the shrubs go [the strawberries](#/blog/de-aardbeienmuur). The strawberry tower has retired with that: practical it wasn't — it dried out faster than we could water it. What will the tower become? Maybe herbs, which are more forgiving of drought.

### New in 2027

- **Pressure canning.** It's been on the wish list for a while, but it's a serious investment — and it's not just the canner: you also need jars, lids and somewhere to put it all. Whether it happens next year depends on the harvest. But if that's a good one: vegetables, soup and stock in jars that keep for months on the shelf.
- **Growing luffa**, so I can shower with [soap](#/blog/zeep-uit-de-schuur) and a sponge from our own garden. The bathroom corner is becoming fully self-sufficient, slowly but surely.
- **Harvesting the garlic.** It's been [in the ground](#/blog/knoflook-de-grond-in) since September, so the hardest work is done — I just have to be there on time.
- **Bottling the fish sauce.** [The eleven-month photo](#/blog/zelf-vissaus-maken) already showed it: the sauce is nearly there. Open one jar at a time and start a new batch in the meantime — the solera system, but with anchovies.

### And then: the app

Under the motto "if you can't buy it, build it yourself", this year we made something nobody asked for: a vegetable-garden app. With the planner, the per-crop tasks, the harvest log and the weather warnings built in — everything that used to live on the little lists on the kitchen cabinet, but on your phone. In 2027 it becomes the **test year**: for a full season, this garden runs on it. Does it work as well as we think? Is it still fun in August, with the tomatoes? If the answer is yes, we'd love to share it with you in 2028. And if you're curious in the meantime: feel free to send us a message.

**Slotzin EN:** *It's all in writing now. In December 2027 you can read here what came of it — odds are part of it gets postponed all over again.*

## Te doen bij plaatsen

1. Foto's van Bert invoegen op de [FOTO]-plekken (covers niet inline herhalen, conventies).
2. Cover-SVG images/blog-plannen.svg maken.
3. Naar js/blog-plannen.js converteren (schema van de andere posts, datum 2026-12-01) + script-tag in index.html.
4. Smoke-test + push + Pages-build check, zoals altijd.
