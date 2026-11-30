// Extra blogpost: habanerosaus (zero waste). Los bestand zodat data.js klein blijft;
// wordt door index.html geladen v\u00f3\u00f3r app.js. De sortering in app.js
// zet de posts automatisch op datum.
// Teksten bestaan in twee talen: pas altijd het nl-deel eerst aan.

const HABANEROPOSTS = [
  {
    slug: "habanerosaus-zero-waste",
    titel: { nl: "Habanerosaus: fermenteren, filteren en niets weggeven", en: "Habanero sauce: ferment, filter, and waste nothing" },
    datum: "2026-09-11",
    auteur: "Bertus",
    afbeelding: "images/20261021_160642_copy_1024x2216.jpg",
    inleiding: {
      nl: "Pepers met druiven fermenteren, blenderen met ananassap, koken, filteren en bottelen. En de pulp wordt sambal: van deze oogst ging niets verloren.",
      en: "Ferment peppers with grapes, blend with pineapple juice, cook, strain and bottle. And the pulp becomes sambal: nothing from this harvest was lost.",
    },
    tekst: {
      nl: `<p>De oogst was een kleurenpalet: groen, rood, oranje en chocolate habanero\u2019s \u2014 de donkerbruine soort, en ja, die heten echt zo. Veel te veel om rauw te snacken en te heet om te negeren, dus werd het weer een project.</p>
<img class="afbeelding" src="images/20261011_122622_copy_1024x2216.jpg" alt="De habanero-oogst: groen, rood, oranje en chocolate" style="margin: 8px 0 16px;">
<h2>Fermenteren met druiven</h2>
<p>Pepers en druiven samen in de pot, met pekel van 2% zout, deksel erop. Daarna twee weken niets doen \u2014 de fermenteertactiek waar ik inmiddels bedreven in ben. De druiven geven suiker en fruitigheid, de pepers geven overtuiging.</p>
<img class="afbeelding" src="images/20261021_151844_copy_1024x2216.jpg" alt="De fermentatiepot: pepers en druiven onder pekel" style="margin: 8px 0 16px;">
<h2>Blender en ananassap</h2>
<p>Na twee weken alles in de blender, met ananassap erbij voor de zoete zure kant.</p>
<h2>Koken, filteren, dikmaken</h2>
<p>Even koken om de fermentatie te stoppen, dan filteren. Het gefilterde sap ingedikt met maizena en gebotteld.</p>
<h2>En de pulp?</h2>
<p>Die gaat niet weg. Wat in de zeef achterblijft is sambal. Saus in de fles, sambal erachteraan: zero waste is hier geen trend maar logica.</p>
<p class="slotzin"><em>Van deze oogst is letterlijk niets weggegooid; het werd alleen sambal in plaats van saus.</em></p>`,
      en: `<p>The harvest was a color palette: green, red, orange and chocolate habaneros \u2014 the dark brown variety, and yes, that's really what they're called. Far too many to snack on raw and too hot to ignore, so naturally it became another project.</p>
<img class="afbeelding" src="images/20261011_122622_copy_1024x2216.jpg" alt="The habanero harvest: green, red, orange and chocolate" style="margin: 8px 0 16px;">
<h2>Fermenting with grapes</h2>
<p>Peppers and grapes together in the jar, in 2% brine, lid on. Then two weeks of doing nothing \u2014 the fermentation technique I've become quite skilled at. The grapes add sugar and fruitiness, the peppers add conviction.</p>
<img class="afbeelding" src="images/20261021_151844_copy_1024x2216.jpg" alt="The fermentation jar: peppers and grapes under brine" style="margin: 8px 0 16px;">
<h2>Blender and pineapple juice</h2>
<p>After two weeks, everything into the blender, with pineapple juice for the sweet-and-sour side.</p>
<h2>Cook, strain, thicken</h2>
<p>A short boil to stop the fermentation, then strain. The strained juice gets thickened with cornstarch and bottled.</p>
<h2>And the pulp?</h2>
<p>That doesn't get thrown out. What's left in the sieve is sambal. Sauce in the bottle, sambal right behind it: zero waste here isn't a trend, it's just logic.</p>
<p class="slotzin"><em>Not a single thing from this harvest was wasted; it just became sambal instead of sauce.</em></p>`
    }
  },
];

// Zet de nieuwe posts vooraan in de bloglijst.
BLOGPOSTS.unshift(...HABANEROPOSTS);
