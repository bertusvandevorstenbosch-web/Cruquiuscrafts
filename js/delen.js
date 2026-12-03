// Deelbalk onder elke blogpost: WhatsApp, Facebook, e-mail, link kopiëren en
// de Instagram-vensterknop. De klassieke diensten delen gewoon een link; voor
// Instagram opent de knop het venster uit js/instagram.js met afbeelding en
// bijschrift (die deelt niet via een URL).
// Zelfstandig bestand, zonder dependencies: werkt op de statische
// blogpagina's én in de hash-versie van de site, en mag door
// tools/genereer-blogpaginas.js in Node worden ingelezen (daarom staat er
// bovenin geen DOM-code).

(function () {
  var DOMEIN = "https://cruquiuscrafts.nl";

  var TEKSTEN = {
    nl: {
      label: "Delen:",
      whatsapp: "\ud83d\udcac WhatsApp",
      facebook: "\ud83d\udcd8 Facebook",
      email: "\u2709\ufe0f E-mail",
      link: "\ud83d\udd17 Link",
      gekopieerd: "\u2713 Gekopieerd",
      instagram: "\ud83d\udcf8 Instagram"
    },
    en: {
      label: "Share:",
      whatsapp: "\ud83d\udcac WhatsApp",
      facebook: "\ud83d\udcd8 Facebook",
      email: "\u2709\ufe0f Email",
      link: "\ud83d\udd17 Link",
      gekopieerd: "\u2713 Copied",
      instagram: "\ud83d\udcf8 Instagram"
    }
  };

  function taal() {
    try {
      return localStorage.getItem("cruquiuscrafts-taal") === "en" ? "en" : "nl";
    } catch (e) {
      return "nl";
    }
  }

  function teksten() {
    return TEKSTEN[taal()];
  }

  function titelVan(p) {
    return typeof p.titel === "object" ? (p.titel[taal()] || p.titel.nl) : p.titel;
  }

  function inleidingVan(p) {
    var inl = typeof p.inleiding === "object" ? (p.inleiding[taal()] || p.inleiding.nl) : p.inleiding;
    return String(inl).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function postUrl(p) {
    return DOMEIN + "/blog/" + p.slug + "/";
  }

  function kopieerLink(knop, url) {
    function gelukt() {
      var L = teksten();
      knop.textContent = L.gekopieerd;
      setTimeout(function () { knop.textContent = L.link; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(gelukt, function () { valTerug(); });
    } else {
      valTerug();
    }
    function valTerug() {
      var hulp = document.createElement("textarea");
      hulp.value = url;
      document.body.appendChild(hulp);
      hulp.select();
      try {
        document.execCommand("copy");
        gelukt();
      } catch (e) {}
      hulp.remove();
    }
  }

  var DelenBalk = {
    html: function (p) {
      var L = teksten();
      var url = postUrl(p);
      var titel = titelVan(p);
      var wa = "https://wa.me/?text=" + encodeURIComponent(titel + "\n" + url);
      var fb = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url) +
        "&quote=" + encodeURIComponent(titel);
      var mail = "mailto:?subject=" + encodeURIComponent(titel) +
        "&body=" + encodeURIComponent(inleidingVan(p) + "\n\n" + url);
      // Het Instagram-item reist mee op de click-afhandelaar in js/instagram.js
      // (class ig-knop + data-post) en opent daar het venster met afbeelding.
      return '<span class="deel-label">' + L.label + "</span> " +
        '<a class="deel-item" target="_blank" rel="noopener" href="' + wa + '">' + L.whatsapp + "</a> " +
        '<a class="deel-item" target="_blank" rel="noopener" href="' + fb + '">' + L.facebook + "</a> " +
        '<a class="deel-item" href="' + mail + '">' + L.email + "</a> " +
        '<button type="button" class="deel-item deel-link-knop" data-url="' + url + '">' + L.link + "</button> " +
        '<button type="button" class="deel-item ig-knop" data-post="' + p.slug + '">' + L.instagram + "</button>";
    }
  };

  if (typeof window !== "undefined") window.DelenBalk = DelenBalk;

  try {
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("click", function (e) {
        var doel = e.target;
        var knop = doel && doel.closest ? doel.closest(".deel-link-knop") : null;
        if (knop) kopieerLink(knop, knop.getAttribute("data-url"));
      });
    }
  } catch (e) {}
})();
