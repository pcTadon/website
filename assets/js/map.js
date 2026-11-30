/* =====================================================================
   COLIN H-TECH — carte de la zone d'intervention (accueil et Contact)
   Cadre Google Maps (comme sur l'ancien site) : fonctionne en ligne
   comme en ouvrant le fichier directement sur l'ordinateur.
   Réglages : SITE_CONFIG.map dans assets/js/config.js
     - center / zoom : zone affichée
     - embed : lien « Intégrer une carte » de Google Maps ou de Google
       My Maps (facultatif, remplace la vue par défaut)
   ===================================================================== */
(function () {
  "use strict";
  var els = Array.prototype.slice.call(document.querySelectorAll("[data-map], #map"));
  if (!els.length) return;
  var M = (window.SITE_CONFIG || {}).map || {};
  var C = window.CHT;
  function en() { return !!(C && C.lang === "en"); }
  function src() {
    if (M.embed) return M.embed;
    var c = M.center || [50.62, 4.35];
    return "https://maps.google.com/maps?ll=" + c[0] + "," + c[1] + "&z=" + (M.zoom || 8) + "&t=m&hl=" + (en() ? "en" : "fr") + "&output=embed";
  }
  function draw() {
    els.forEach(function (el) {
      el.innerHTML = '<iframe title="' + (en() ? "Service area map" : "Carte de la zone d’intervention") + '" src="' + src() + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
    });
  }
  draw();
  if (C && C.on) C.on("lang", draw);
})();
