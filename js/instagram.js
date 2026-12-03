// Instagram-hulpje: maakt van een blogpost een kant-en-klare Instagram-post.
// Werkt zonder server: tekent de post-afbeelding + titel op een canvas van
// 1080x1080 (download als png) en zet een bijschrift klaar om te kopiëren.
// Instagram heeft geen web-upload, dus de laatste stap doe je in de app.
// Zelfstandig bestand: werkt op de statische blogpagina's én in de
// hash-versie van de site, en mag door tools/genereer-blogpaginas.js in Node
// worden ingelezen (daarom staat er bovenin geen DOM-code).

(function () {
  var GROOTTE = 1080;

  var TEKSTEN = {
    nl: {
      knop: "\ud83d\udcf8 Instagram-post maken",
      kop: "Instagram-post maken",
      download: "\ud83d\udcbe Afbeelding downloaden",
      kopieer: "\ud83d\udccb Tekst kopi\u00ebren",
      kopieerHashtags: "#\ufe0f\u20e3 Hashtags",
      delen: "\ud83d\udce4 Delen",
      gekopieerd: "Tekst gekopieerd!",
      sluit: "Sluiten",
      bijschrift: "Bijschrift (aan te passen):",
      hint: "Tip: Instagram maakt links in bijschriften niet klikbaar — zet cruquiuscrafts.nl in je bio. Op je telefoon opent \ud83d\udce4 Delen meteen het deelfrontend; op computer: download de afbeelding en plak de tekst in de app.",
      bijschriftLink: "Lees het hele verhaal op cruquiuscrafts.nl — de link staat in de bio.",
      hashtags: "#urbanboerderij #moestuin #zelfvoorzienend #zelfmaken #handgemaakt #kas #fermenteren #cruquius #haarlem #haarlemmermeer",
      mislukt: "Afbeelding maken lukte niet op dit apparaat \u2014 probeer het in een andere browser."
    },
    en: {
      knop: "\ud83d\udcfa Create Instagram post",
      kop: "Create Instagram post",
      download: "\ud83d\udcbe Download image",
      kopieer: "\ud83d\udccb Copy caption",
      kopieerHashtags: "#\ufe0f\u20e3 Hashtags",
      delen: "\ud83d\udce4 Share",
      gekopieerd: "Caption copied!",
      sluit: "Close",
      bijschrift: "Caption (editable):",
      hint: "Tip: Instagram doesn't make caption links clickable — put cruquiuscrafts.nl in your bio. On your phone, \ud83d\udce4 Share opens the share sheet directly; on desktop, download the image and paste the caption in the app.",
      bijschriftLink: "Read the full story at cruquiuscrafts.nl — link in bio.",
      hashtags: "#urbanfarm #growyourown #selfsufficient #diy #handmade #greenhouse #fermentation #slowliving #fromscratch #haarlem",
      mislukt: "Could not create the image on this device \u2014 try another browser."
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

  function coverVan(p) {
    var a = p.afbeelding;
    if (a && typeof a === "object") return a[taal()] || a.nl;
    return a;
  }

  function bijschrift(p) {
    var L = teksten();
    return titelVan(p) + "\n\n" + inleidingVan(p) + "\n\n" + L.bijschriftLink + "\n\n" + L.hashtags;
  }

  function tekstOpCanvas(ctx, regel, x, y, maxBreedte) {
    var woorden = regel.split(/\s+/);
    var huidige = "";
    var regels = [];
    for (var i = 0; i < woorden.length; i++) {
      var probeer = huidige ? huidige + " " + woorden[i] : woorden[i];
      if (ctx.measureText(probeer).width > maxBreedte && huidige) {
        regels.push(huidige);
        huidige = woorden[i];
      } else {
        huidige = probeer;
      }
    }
    if (huidige) regels.push(huidige);
    return regels;
  }

  function teken(p, canvas, img) {
    var ctx = canvas.getContext("2d");
    var S = canvas.width;
    ctx.fillStyle = "#2c3e2c";
    ctx.fillRect(0, 0, S, S);
    if (img && img.width && img.height) {
      var zijde = Math.min(img.width, img.height);
      var sx = (img.width - zijde) / 2;
      var sy = (img.height - zijde) / 2;
      try {
        ctx.drawImage(img, sx, sy, zijde, zijde, 0, 0, S, S);
      } catch (e) {}
    }
    var grad = ctx.createLinearGradient(0, S * 0.3, 0, S);
    grad.addColorStop(0, "rgba(20,28,20,0)");
    grad.addColorStop(1, "rgba(20,28,20,0.92)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    ctx.font = "700 62px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
    ctx.fillStyle = "#ffffff";
    var regels = tekstOpCanvas(ctx, titelVan(p), 0, 0, S - 144);
    if (regels.length > 4) {
      regels = regels.slice(0, 4);
      regels[3] = regels[3].replace(/.{0,2}$/, "\u2026");
    }
    var tussendoor = 74;
    var y = S - 170 - (regels.length - 1) * tussendoor;
    for (var i = 0; i < regels.length; i++) {
      ctx.fillText(regels[i], 72, y + i * tussendoor);
    }

    ctx.font = "600 32px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillText("Cruquius Crafts \u00b7 cruquiuscrafts.nl", 72, S - 72);
  }

  function kanDelen() {
    try {
      if (navigator.share && navigator.canShare) {
        var proef = new File([""], "proef.png", { type: "image/png" });
        return navigator.canShare({ files: [proef] });
      }
    } catch (e) {}
    return false;
  }

  function laadAfbeelding(src, klaar) {
    var img = new Image();
    img.onload = function () { klaar(img); };
    img.onerror = function () { klaar(null); };
    img.src = src;
  }

  function sluit() {
    var venster = document.getElementById("ig-venster");
    if (venster) venster.remove();
  }

  function kopieerTekst(tekst, knop, L, standaard) {
    function gelukt() {
      knop.textContent = L.gekopieerd;
      setTimeout(function () { knop.textContent = standaard; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(tekst).then(gelukt, function () { valTerug(); });
    } else {
      valTerug();
    }
    function valTerug() {
      var hulp = document.createElement("textarea");
      hulp.value = tekst;
      document.body.appendChild(hulp);
      hulp.select();
      try {
        document.execCommand("copy");
        gelukt();
      } catch (e) {}
      hulp.remove();
    }
  }

  function openVenster(p) {
    var L = teksten();
    sluit();

    var venster = document.createElement("div");
    venster.id = "ig-venster";
    venster.className = "ig-venster";
    venster.innerHTML =
      '<div class="ig-doos">' +
      '  <button type="button" class="ig-sluit" aria-label="' + L.sluit + '">\u00d7</button>' +
      "  <h3>" + L.kop + "</h3>" +
      '  <canvas id="ig-canvas" width="' + GROOTTE + '" height="' + GROOTTE + '" class="ig-voorbeeld"></canvas>' +
      '  <label class="ig-label">' + L.bijschrift + "</label>" +
      '  <textarea class="ig-bijschrift" id="ig-bijschrift"></textarea>' +
      '  <div class="ig-acties">' +
      '    <button type="button" class="knop groen klein" id="ig-delen"></button>' +
      '    <button type="button" class="knop groen klein" id="ig-download"></button>' +
      '    <button type="button" class="knop licht klein" id="ig-kopieer"></button>' +
      '    <button type="button" class="knop licht klein" id="ig-hashtags"></button>' +
      "  </div>" +
      '  <p class="ig-hint">' + L.hint + "</p>" +
      "</div>";
    document.body.appendChild(venster);

    venster.querySelector(".ig-sluit").addEventListener("click", sluit);
    venster.addEventListener("click", function (e) {
      if (e.target === venster) sluit();
    });
    document.addEventListener("keydown", function sluitBijEsc(e) {
      if (e.key === "Escape") {
        sluit();
        document.removeEventListener("keydown", sluitBijEsc);
      }
    });

    var canvas = venster.querySelector("#ig-canvas");
    var bijschriftVeld = venster.querySelector("#ig-bijschrift");
    bijschriftVeld.value = bijschrift(p);

    var delen = venster.querySelector("#ig-delen");
    if (kanDelen()) {
      delen.textContent = L.delen;
      delen.addEventListener("click", function () {
        try {
          canvas.toBlob(function (blob) {
            if (!blob) {
              venster.querySelector(".ig-hint").textContent = L.mislukt;
              return;
            }
            var bestand = new File([blob], "instagram-" + p.slug + ".png", { type: "image/png" });
            navigator.share({ files: [bestand], text: bijschriftVeld.value }).catch(function () {});
          }, "image/png");
        } catch (e) {
          venster.querySelector(".ig-hint").textContent = L.mislukt;
        }
      });
    } else {
      delen.style.display = "none";
    }

    var download = venster.querySelector("#ig-download");
    download.textContent = L.download;
    download.addEventListener("click", function () {
      try {
        canvas.toBlob(function (blob) {
          if (!blob) {
            venster.querySelector(".ig-hint").textContent = L.mislukt;
            return;
          }
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "instagram-" + p.slug + ".png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
        }, "image/png");
      } catch (e) {
        venster.querySelector(".ig-hint").textContent = L.mislukt;
      }
    });

    var kopieer = venster.querySelector("#ig-kopieer");
    kopieer.textContent = L.kopieer;
    kopieer.addEventListener("click", function () {
      kopieerTekst(bijschriftVeld.value, kopieer, L, L.kopieer);
    });

    var hashtagKnop = venster.querySelector("#ig-hashtags");
    hashtagKnop.textContent = L.kopieerHashtags;
    hashtagKnop.addEventListener("click", function () {
      kopieerTekst(teksten().hashtags, hashtagKnop, L, L.kopieerHashtags);
    });

    laadAfbeelding(coverVan(p), function (img) {
      teken(p, canvas, img);
    });
  }

  var CruquiusInstagram = {
    knopHtml: function (p) {
      return '<button type="button" class="knop groen klein ig-knop" data-post="' +
        p.slug + '">' + teksten().knop + "</button>";
    },
    open: function (slug) {
      var p = (typeof BLOGPOSTS !== "undefined" ? BLOGPOSTS : []).find(function (x) { return x.slug === slug; });
      if (p) openVenster(p);
    }
  };

  if (typeof window !== "undefined") window.CruquiusInstagram = CruquiusInstagram;

  // Eén click-listener voor alle knoppen, ook knoppen die later in de pagina
  // worden gezet (de hash-versie van de site bouwt de artikelweergave opnieuw
  // op bij elke navigatie). Bewust zonder inline onclick: sommige browsers en
  // privacy-extensies blokkeren die.
  try {
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("click", function (e) {
        var doel = e.target;
        var knop = doel && doel.closest ? doel.closest(".ig-knop") : null;
        if (knop) CruquiusInstagram.open(knop.getAttribute("data-post"));
      });
    }
  } catch (e) {}
})();
