// Extra blogpost: knoflook planten. Los bestand zodat data.js klein blijft;
// wordt door index.html geladen v\u00f3\u00f3r app.js. De sortering in app.js
// zet de posts automatisch op datum.
// Teksten bestaan in twee talen: pas altijd het nl-deel eerst aan.

const KNOFLOOKPOSTS = [
  {
    slug: "knoflook-de-grond-in",
    titel: { nl: "Knoflook de grond in", en: "Garlic goes in the ground" },
    datum: "2026-09-11",
    auteur: "Bertus",
    afbeelding: "images/20260911_171322_copy_1024x2216.jpg",
    inleiding: {
      nl: "Gekochte teentjes, gaatjes in de aarde en karton eroverheen: knoflook planten is tuinieren met rente op rente. De oogst volgend jaar zomer.",
      en: "Bought cloves, holes in the soil and cardboard on top: planting garlic is gardening with compound interest. Harvest next summer.",
    },
    tekst: {
      nl: `<p>September is knoflooktijd: de teentjes de grond in v\u00f3\u00f3r de winter, zodat ze in de zomer bolletjes opleveren. Knoflook is een van de weinige dingen in de tuin waar je bijna niets voor hoeft te doen \u2014 de plant doet het werk, jij regelt alleen de planning.</p>
<img class="afbeelding" src="images/20260911_164325_copy_1024x2216.jpg" alt="De knoflookteentjes, klaar om de grond in te gaan" style="margin: 8px 0 16px;">
<p>De teentjes kwamen uit een kartonnen doos \u2014 gekocht, dit jaar nog niet van eigen bodem. Eerst het plantbed: de grond los en gaatjes steken. Elk teentje met de punt omhoog erin, zo\u2019n vijf centimeter diep, met ruimte om zich te kunnen bolvormen.</p>
<img class="afbeelding" src="images/20260911_165604_copy_1024x2216.jpg" alt="Gekochte teentjes in een kartonnen doos" style="margin: 8px 0 16px;">
<p>Daarna karton eroverheen en gewicht erop. Onkruid krijgt zo geen kans en de aarde blijft op zijn plek; in het voorjaar steken de groene sprieten er vanzelf doorheen.</p>
<img class="afbeelding" src="images/20260911_172549_copy_1024x473.jpg" alt="Karton en hout op het plantbed: het onkruid wordt geweigerd" style="margin: 8px 0 16px;">
<p class="slotzin"><em>Dit telt niet als plan voor 2027. Dit telt als belofte.</em></p>`,
      en: `<p>September is garlic time: the cloves go into the ground before winter, so that by summer they have turned into bulbs. Garlic is one of the few things in the garden that asks almost nothing of you \u2014 the plant does the work, you just handle the scheduling.</p>
<img class="afbeelding" src="images/20260911_164325_copy_1024x2216.jpg" alt="The garlic cloves, ready to go into the ground" style="margin: 8px 0 16px;">
<p>The cloves came from a cardboard box \u2014 bought; this year, not from our own soil. First the bed: loosen the soil and make holes. Each clove goes in pointy side up, about two inches deep, with room to form a bulb.</p>
<img class="afbeelding" src="images/20260911_165604_copy_1024x2216.jpg" alt="Bought cloves in a cardboard box" style="margin: 8px 0 16px;">
<p>Then cardboard goes over the top, weighted down. The weeds don't stand a chance and the soil stays in place; in spring the green shoots push straight through.</p>
<img class="afbeelding" src="images/20260911_172549_copy_1024x473.jpg" alt="Cardboard and wood on the bed: the weeds are declined" style="margin: 8px 0 16px;">
<p class="slotzin"><em>This doesn't count as a plan for 2027. This counts as a promise.</em></p>`
    }
  },
];

// Zet de nieuwe posts vooraan in de bloglijst.
BLOGPOSTS.unshift(...KNOFLOOKPOSTS);
