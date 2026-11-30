// Extra blogpost: zeep. Los bestand zodat data.js klein blijft;
// wordt door index.html geladen vóór app.js. De sortering in app.js
// zet de posts automatisch op datum.
// Teksten bestaan in twee talen: pas altijd het nl-deel eerst aan.

const ZEEPPOSTS = [
  {
    slug: "zeep-uit-de-schuur",
    titel: { nl: "Zeep maken met wat er toevallig in de schuur lag", en: "Making soap out of whatever happened to be in the shed" },
    datum: "2026-11-28",
    auteur: "Bertus",
    afbeelding: "images/20261129_094014_copy_1280x591.jpg",
    inleiding: {
      nl: "Een kilo natriumhydroxide zonder herinnering, rozenblaadjes uit de tuin en een leermoment met plasticfolie: mijn eerste zeep. Nu is het een kwestie van vier tot zes weken geduld.",
      en: "A kilo of sodium hydroxide with no memory attached, rose leaves from the garden, and a lesson about plastic wrap: my first soap. Now it just needs four to six weeks of patience.",
    },
    tekst: {
      nl: `<p>Soms begint een project met een vraag, en soms met een kilo natriumhydroxide waarvan je niet meer weet waarom je het ooit kocht. Bij mij was het het tweede. Ik had 3 kg liggen, 99,5% zuiver, voor iets met pretzels of seitan, geen idee meer. Toen ik me afvroeg of zelf zeep maken eigenlijk moeilijk is, was het antwoord dus al in huis.</p>
<h2>Wat is loog eigenlijk?</h2>
<p>Natriumhydroxide, opgelost in water, heet loog. Het bijt in huid en ogen, dus bril, handschoenen en lange mouwen zijn geen overbodige luxe. Zeep ontstaat pas als olie met loog reageert, en daarna is de loog verbruikt. Vroeger maakte men loog van houtas: regenwater door een vat as laten lopen en de sterkte testen met een ei. Die zeep werd zacht, want houtas geeft kalium in plaats van natrium.</p>
<p>En voor de zekerheid: alle projecten hier doe je op eigen risico \u2014 bij loog dubbel en dwars. Lees je goed in en volg de veiligheidsinstructies op de verpakking.</p>
<h2>Het recept</h2>
<p>Olijfolie, kokosolie en zonnebloemolie, met een beetje minder loog dan strikt nodig. Die marge heet superfat en maakt de zeep milder en vergevingsgezinder. De hoeveelheden reken je uit met een lye calculator, nooit op gevoel.</p>
<h2>De geur uit eigen tuin</h2>
<p>Ik wilde geen potje geurolie, maar iets uit de tuin. Ik plukte blaadjes van een roos waarvan ik de naam niet weet, maar die heerlijk ruikt. Die liet ik drogen en zette ze in olie op de vensterbank. De infusie ruikt naar honing. Een deel van de gedroogde blaadjes ging fijngemalen in de zeep zelf.</p>
<h2>Het leermoment</h2>
<p>Ik dekte de mal af met plasticfolie. Die zakte in de zeep. Gelukkig is dat alleen een schoonheidsfoutje en snij je de bovenkant er gewoon af. Volgende keer een deksel of een plank, geen folie op het oppervlak.</p>
<img class="afbeelding" src="images/20261129_093831_copy_1280x591.jpg" alt="Het zeepblok op bakpapier, met de fijngemalen rozenblaadjes zichtbaar" style="margin: 8px 0 16px;">
<h2>Nu wachten</h2>
<!-- FOTO1: hier komt de foto van de afgemaakte zeep (rond kerst / begin januari) -->
<p>Zeep moet 4 tot 6 weken drogen. Het water verdampt, de pH daalt en de reep wordt harder en milder. Rond kerst of begin januari weet ik hoe hij is geworden.</p>
<h2>Is het natuurlijk?</h2>
<p>Bijna. De oli\u00ebn en rozen zijn plantaardig en uit de tuin, de natriumhydroxide is fabrieksmatig gemaakt. Bij elke zeep, trouwens.</p>
<p class="slotzin"><em>Volgend seizoen wil ik luffa kweken om mijn eigen sponzen te maken. Dan kan ik douchen met zeep en spons uit eigen tuin.</em></p>`,
      en: `<p>Sometimes a project starts with a question, and sometimes with a kilo of sodium hydroxide you no longer remember buying. For me it was the second one. I had 3 kg lying around, 99.5% pure, for something involving pretzels or seitan \u2014 no idea what, anymore. So when I started wondering whether making your own soap is actually difficult, it turned out the answer was already in the house.</p>
<h2>What is lye, actually?</h2>
<p>Sodium hydroxide, dissolved in water, is called lye. It burns skin and eyes, so goggles, gloves and long sleeves are not an optional extra. Soap only forms once oil reacts with the lye, and after that the lye is used up. In the old days people made lye from wood ash: run rainwater through a barrel of ash and test the strength with an egg. That soap stayed soft, because wood ash gives potassium instead of sodium.</p>
<p>And to be safe: everything here you do at your own risk \u2014 with lye, doubly so. Read up properly and follow the safety instructions on the packaging.</p>
<h2>The recipe</h2>
<p>Olive oil, coconut oil and sunflower oil, with slightly less lye than strictly required. That margin is called superfat, and it makes the soap milder and more forgiving. You work out the amounts with a lye calculator, never by feel.</p>
<h2>The scent from our own garden</h2>
<p>I didn't want a bottle of fragrance oil; I wanted something from the garden. I picked leaves from a rose whose name I don't know, but which smells wonderful. I dried them and put them in oil on the windowsill. The infusion smells like honey. Part of the dried leaves went into the soap itself, finely ground.</p>
<h2>The learning moment</h2>
<p>I covered the mold with plastic wrap. It sank into the soap. Luckily that's purely a cosmetic flaw \u2014 you just slice the top off. Next time: a lid or a board, never wrap on the surface.</p>
<img class="afbeelding" src="images/20261129_093831_copy_1280x591.jpg" alt="The soap block on parchment paper, with the ground rose leaves visible" style="margin: 8px 0 16px;">
<h2>Now we wait</h2>
<!-- FOTO1: the finished-soap photo goes here (around Christmas / early January) -->
<p>Soap needs 4 to 6 weeks to cure. The water evaporates, the pH drops, and the bar gets harder and milder. Around Christmas or early January I'll know how it turned out.</p>
<h2>Is it natural?</h2>
<p>Almost. The oils and the roses are plant-based and from the garden; the sodium hydroxide is made in a factory. Then again, so is every soap.</p>
<p class="slotzin"><em>Next season I want to grow luffa to make my own sponges. Then I can shower with soap and sponge straight from the garden.</em></p>`
    }
  },
];

// Zet de nieuwe posts vooraan in de bloglijst.
BLOGPOSTS.unshift(...ZEEPPOSTS);
