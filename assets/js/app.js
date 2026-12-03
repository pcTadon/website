/* =====================================================================
   COLIN H-TECH — moteur du site (langue, rendu, recherche, panier,
   formulaires, barre d'annonce, rail de progression, oscilloscope).
   Aucun framework. Fonctionne aussi en local (double-clic sur index.html).
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var D = window.SITE_DATA || {};
  if (!(window.SITE_CONFIG && window.SITE_CONFIG.shop) && D.news) D.news = D.news.filter(function (n) { return n.cat !== "formation" && n.link !== "formations.html"; });   // annonces des formations payantes masquées
  var I = window.I18N || { en: {}, ui: {}, meta: {} };
  var doc = document, root = doc.documentElement;
  root.classList.add("js");

  /* ---------- Outils ---------- */
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " "); }

  var params = new URLSearchParams(location.search);
  var lang = params.get("lang");
  if (lang !== "fr" && lang !== "en") lang = store("chtech.lang");
  if (lang !== "fr" && lang !== "en") lang = "fr";

  function typo(s) {
    if (lang !== "fr" || typeof s !== "string") return s;
    return s.replace(/ ([:;!?»])/g, " $1").replace(/« /g, "« ");
  }
  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return typo(String(v));
    if (Array.isArray(v)) return v;
    var out = v[lang] != null ? v[lang] : v.fr;
    return Array.isArray(out) ? out.map(typo) : typo(out);
  }
  function ui(k) { var e = (I.ui || {})[k]; return e ? t(e) : k; }
  function tIn(v, l) { var keep = lang; lang = l === "en" ? "en" : "fr"; try { return t(v); } finally { lang = keep; } }
  var SHOP = !!(window.SITE_CONFIG && window.SITE_CONFIG.shop);
  function price(n) {
    try { return new Intl.NumberFormat(lang === "fr" ? "fr-BE" : "en-GB", { style: "currency", currency: (CFG.payments || {}).currency || "EUR", maximumFractionDigits: 0 }).format(n); }
    catch (e) { return n + " €"; }
  }
  function monthYear(s) {
    var p = String(s || "").split("-"); if (p.length < 2) return s || "";
    try { var r = new Intl.DateTimeFormat(lang === "fr" ? "fr-BE" : "en-GB", { month: "long", year: "numeric" }).format(new Date(+p[0], +p[1] - 1, 1)); return r.charAt(0).toUpperCase() + r.slice(1); }
    catch (e) { return s; }
  }
  function icon(n, cls) { return '<svg class="i' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function imgSrc(name, w) {
    if (!name) return { src: "", remote: "" };
    if (/^(https?:)?\/\//.test(name) || name.indexOf("/") > -1) return { src: name, remote: "" };
    var id = (D.images || {})[name];
    /* Photos servies directement par le CDN d'Unsplash (rapide, formats modernes) ;
       sans identifiant connu, on prend le fichier local assets/img/<nom>.jpg */
    if (id) return { src: "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + (w || 1200) + "&q=75", remote: "" };
    return { src: "assets/img/" + name + ".jpg", remote: "" };
  }
  function img(name, alt, opts) {
    opts = opts || {};
    var s = imgSrc(name, opts.w);
    if (!s.src) return "";
    return '<img src="' + esc(s.src) + '"' + (s.remote ? ' data-remote="' + esc(s.remote) + '"' : "") + ' alt="' + esc(alt || "") + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"' + (opts.cls ? ' class="' + opts.cls + '"' : "") + ">";
  }
  function wa(text) { return "https://wa.me/" + ((CFG.contact || {}).whatsapp || "") + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function mailto(subject, body) { return "mailto:" + ((CFG.contact || {}).email || "") + "?subject=" + encodeURIComponent(subject || "") + "&body=" + encodeURIComponent(body || ""); }

  var listeners = {};
  function on(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); }
  function emit(ev, a) { (listeners[ev] || []).forEach(function (fn) { try { fn(a); } catch (e) { console.error(e); } }); }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast"); if (!el) { el = doc.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); doc.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  /* ---------- Langue : textes fixes ---------- */
  var page = root.getAttribute("data-page") || "home";
  function applyStatic() {
    root.lang = lang;
    $$("[data-i18n]").forEach(function (el) {
      if (el.__fr == null) el.__fr = el.innerHTML;
      var k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" && I.en[k] != null ? I.en[k] : el.__fr;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); if (p.length < 2) return;
        var a = p[0].trim(), k = p[1].trim();
        el.__fra = el.__fra || {};
        if (el.__fra[a] == null) el.__fra[a] = el.getAttribute(a) || "";
        el.setAttribute(a, lang === "en" && I.en[k] != null ? I.en[k] : el.__fra[a]);
      });
    });
    var m = (I.meta || {})[page];
    if (m && m[lang]) {
      doc.title = m[lang].title;
      var d = $('meta[name="description"]'); if (d) d.setAttribute("content", m[lang].desc);
    }
    $$("[data-lang-btn]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang)); });
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; store("chtech.lang", l);
    applyStatic(); renderAll(); emit("lang", l);
  }

  /* ---------- Rendus à partir de data.js ---------- */
  var R = {};
  R.pillars = function () {
    return (D.pillars || []).map(function (p) {
      return '<a class="pillar reveal tilt" href="' + esc(p.link) + '">' + img(p.img, t(p.title), { w: 1400 }) +
        '<div class="pillar-body"><span class="pillar-icon">' + icon(p.icon) + "</span><h3>" + esc(t(p.title)) + "</h3><p>" + esc(t(p.text)) + "</p>" +
        '<div class="chips">' + (p.tags || []).map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</div>" +
        '<span class="pillar-go">' + esc(ui("discover")) + icon("arrow-right") + "</span></div></a>";
    }).join("");
  };
  R.stats = function () {
    return '<div class="container">' + (D.stats || []).map(function (s) {
      return '<div class="stat"><span class="stat-value" data-count="' + esc(s.value) + '" data-suffix="' + esc(s.suffix || "") + '">' + esc(s.value) + esc(s.suffix || "") + '</span><span class="stat-label">' + esc(t(s.label)) + "</span></div>";
    }).join("") + "</div>";
  };
  function techItem(x) {
    return '<span class="tech">' + (x[1] ? '<img src="assets/logos/' + esc(x[1]) + '.svg" alt="" loading="lazy" width="26" height="26">' : "") + esc(x[0]) + "</span>";
  }
  R.marquee = function () {
    var items = (D.tech || []).map(techItem).join("");
    return '<div class="marquee-track">' + items + '<span aria-hidden="true" style="display:contents">' + items + "</span></div>";
  };
  R.techGrid = function () { return (D.tech || []).map(techItem).join(""); };
  R.services = function () {
    return (D.services || []).map(function (g) {
      return '<section class="svc-group" id="' + esc(g.id) + '" data-rail="' + esc(t(g.title)) + '"><div class="svc-aside reveal">' +
        '<div class="svc-media">' + img(g.img, t(g.title), { w: 1200 }) + "</div>" +
        "<h2>" + icon(g.icon) + esc(t(g.title)) + '</h2><p class="muted">' + esc(t(g.intro)) + "</p>" +
        '<a class="btn btn-primary" href="contact.html?sujet=' + esc(g.id) + '">' + icon("send") + esc(ui("askQuote")) + "</a></div>" +
        '<div class="svc-items">' + g.items.map(function (it) {
          return '<article class="svc-item reveal"><span class="card-icon">' + icon(it.icon) + "</span><h3>" + esc(t(it.title)) + "</h3><p>" + esc(t(it.text)) + "</p>" +
            '<div class="svc-price">' + (SHOP ? '<span class="price">' + esc(t(it.price)) + '</span>' : "<span></span>") + '<a href="contact.html?sujet=' + esc(g.id) + "&amp;service=" + encodeURIComponent(t(it.title)) + '">' + esc(ui("ask")) + "</a></div></article>";
        }).join("") + "</div></section>";
    }).join("");
  };
  R.offers = function () {
    return (D.offers || []).map(function (o) {
      return '<article class="offer reveal' + (o.featured ? " featured" : "") + '">' + (o.featured ? '<span class="chip chip-teal offer-flag">' + esc(ui("idealStart")) + "</span>" : "") +
        '<span class="card-icon">' + icon(o.icon) + "</span><h3>" + esc(t(o.name)) + '</h3><div class="offer-price"><small>' + esc(ui("from")) + '</small><strong class="price">' + esc(price(o.price)) + "</strong></div>" +
        "<ul>" + t(o.features).map(function (f) { return "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>"; }).join("") + "</ul>" +
        '<a class="btn ' + (o.featured ? "btn-primary" : "btn-secondary") + ' btn-block" href="contact.html?sujet=devis&amp;offre=' + esc(o.id) + '">' + esc(ui("askQuote")) + "</a></article>";
    }).join("");
  };
  R.process = function () {
    return (D.process || []).map(function (s, i) {
      return '<div class="step reveal"><span class="step-num">' + (i + 1) + "</span><div><h3>" + esc(t(s.title)) + "</h3><p>" + esc(t(s.text)) + "</p></div></div>";
    }).join("");
  };
  R.values = function () {
    return (D.values || []).map(function (v) {
      return '<article class="card reveal"><span class="card-icon">' + icon(v.icon) + "</span><h3>" + esc(t(v.title)) + "</h3><p>" + esc(t(v.text)) + "</p></article>";
    }).join("");
  };
  var CAT = {
    auto: { fr: "Automatisme", en: "Automation" }, web: { fr: "Web", en: "Web" }, data: { fr: "Data & IA", en: "Data & AI" }, securite: { fr: "Sécurité", en: "Security" },
    annonce: { fr: "Annonce", en: "Announcement" }, nouveaute: { fr: "Nouveauté", en: "What’s new" }, formation: { fr: "Formation", en: "Training" }, entreprise: { fr: "Entreprise", en: "Company" }
  };
  function project(p) {
    var link = p.link ? '<a class="link-more" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(t(p.linkLabel || ui("seeProject"))) + icon("arrow-up-right") + "</a>" : "";
    return '<article class="project reveal tilt" id="p-' + esc(p.id) + '" data-cat="' + esc(p.cat) + '"><div class="project-media">' + img(p.img, t(p.title), { w: 1000 }) + "</div>" +
      '<div class="project-body"><span class="project-kicker">' + esc(t(p.kicker)) + "</span><h3>" + esc(t(p.title)) + "</h3><p>" + esc(t(p.text)) + "</p>" +
      '<div class="project-foot"><div class="chips">' + (p.tags || []).map(function (x) { return '<span class="chip">' + esc(x) + "</span>"; }).join("") + "</div>" + link + "</div></div></article>";
  }
  function upcomingCard() {
    return '<article class="project upcoming reveal" data-cat="all"><div class="project-media">' + img("road-sign", "", { w: 1000 }) + "</div>" +
      '<div class="project-body"><span class="project-kicker">' + esc(ui("upcoming2027")) + "</span><h3>Le Permis Réussi</h3><p>" + esc(ui("permisShort")) + "</p>" +
      '<div class="project-foot"><span class="chip chip-signal"><span class="led orange"></span>' + esc(ui("launch2027")) + '</span><a class="link-more" href="le-permis-reussi.html">' + esc(ui("discover")) + icon("arrow-right") + "</a></div></div></article>";
  }
  R.projects = function (el) {
    var n = +el.getAttribute("data-limit") || 0;
    var list = (D.projects || []).slice(0, n || undefined);
    return list.map(project).join("") + (el.hasAttribute("data-upcoming") ? upcomingCard() : "");
  };
  R.projectFilters = function () {
    var cats = ["all"]; (D.projects || []).forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    return cats.map(function (c, i) {
      return '<button type="button" class="filter" data-filter="' + c + '" aria-pressed="' + (i === 0) + '">' + esc(c === "all" ? ui("all") : t(CAT[c] || { fr: c, en: c })) + "</button>";
    }).join("");
  };
  function course(f) {
    var hours = f.hours ? f.hours + " h" : "";
    var stripe = ((CFG.payments || {}).stripeLinks || {})[f.id];
    return '<article class="course reveal tilt' + (f.bundle ? " bundle" : "") + '" id="' + esc(f.id) + '"><div class="course-media">' + img(f.img, t(f.title), { w: 1000 }) +
      '<span class="chip">' + esc(t(f.level)) + (hours ? ", " + hours : "") + "</span></div>" +
      '<div class="course-body"><h3>' + esc(t(f.title)) + "</h3><p>" + esc(t(f.text)) + "</p><ul>" + t(f.points).map(function (x) { return "<li>" + icon("check") + "<span>" + esc(x) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="course-foot"><div class="course-price price">' + esc(price(f.price)) + "<small>" + esc(ui("lifetime")) + "</small></div>" +
      '<div class="btn-row">' + (stripe ? '<a class="btn btn-secondary btn-sm" href="' + esc(stripe) + '" target="_blank" rel="noopener">' + esc(ui("payNow")) + "</a>" : "") +
      '<button type="button" class="btn btn-primary btn-sm" data-add="' + esc(f.id) + '">' + icon("shopping-cart") + esc(ui("addToCart")) + "</button></div></div></div></article>";
  }
  R.formations = function (el) {
    var n = +el.getAttribute("data-limit") || 0;
    var ids = (el.getAttribute("data-ids") || "").split(",").filter(Boolean);
    var list = ids.length ? (D.formations || []).filter(function (f) { return ids.indexOf(f.id) > -1; }) : (D.formations || []).slice(0, n || undefined);
    return list.map(course).join("");
  };
  function faqHtml(list) {
    return (list || []).map(function (f) {
      return "<details><summary>" + esc(t(f.q)) + icon("plus") + "</summary><p>" + esc(t(f.a)) + "</p></details>";
    }).join("");
  }
  R.faq = function () { return faqHtml(D.faq); };
  R.formationsFaq = function () { return faqHtml(D.formationsFaq); };
  R.cvFaq = function () { return faqHtml(D.cvFaq); };
  R.extras = function () {
    return (D.extras || []).map(function (x) {
      return '<article class="offer reveal' + (x.featured ? " featured" : "") + '"><span class="card-icon">' + icon(x.icon || "sparkles") + "</span><h3>" + esc(t(x.title)) + '</h3><div class="offer-price"><strong class="price">' + esc(price(x.price)) + "</strong><small>" + esc(t(x.level)) + "</small></div>" +
        "<p class=\"muted\">" + esc(t(x.text)) + "</p><ul>" + t(x.points || { fr: [], en: [] }).map(function (f) { return "<li>" + icon("check") + "<span>" + esc(f) + "</span></li>"; }).join("") + "</ul>" +
        '<button type="button" class="btn ' + (x.featured ? "btn-primary" : "btn-secondary") + ' btn-block" data-add="' + esc(x.id) + '">' + icon("shopping-cart") + esc(ui("order")) + "</button></article>";
    }).join("");
  };
  /* Avis clients : uniquement les vrais avis validés et copiés dans data.js (reviews) */
  function stars(n) {
    var out = ""; for (var i = 1; i <= 5; i++) out += '<span class="' + (i <= n ? "on" : "") + '">★</span>';
    return '<span class="stars" role="img" aria-label="' + esc(n + " / 5") + '">' + out + "</span>";
  }
  function reviewSvc(id) {
    var s = (D.reviewServices || []).filter(function (x) { return x.id === id; })[0];
    return s ? t({ fr: s.fr, en: s.en }) : (id && typeof id === "object" ? t(id) : String(id || ""));
  }
  R.reviews = function (el) {
    var list = (D.reviews || []).concat(D.reviewsDb || []).filter(function (r) { return r && r.text && +r.rating >= 1; });
    var wrap = el.closest("[data-reviews-block]");
    if (!list.length) {
      if (el.hasAttribute("data-hide-empty")) { if (wrap) wrap.hidden = true; return ""; }
      return '<div class="reviews-empty">' + icon("message-square-quote") + "<p>" + esc(ui("reviewsEmpty")) + '</p><a class="btn btn-primary" href="avis.html#laisser-un-avis">' + icon("star") + esc(ui("leaveReview")) + "</a></div>";
    }
    if (wrap) wrap.hidden = false;
    var n = +el.getAttribute("data-limit") || 0;
    var avg = list.reduce(function (a, r) { return a + Math.min(5, +r.rating); }, 0) / list.length;
    var avgTxt = (Math.round(avg * 10) / 10).toFixed(1); if (lang === "fr") avgTxt = avgTxt.replace(".", ",");
    var sorted = list.slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
    return '<div class="reviews-sum">' + stars(Math.floor(avg + 0.25)) + "<strong>" + avgTxt + " / 5</strong><span>" + list.length + " " + esc(ui(list.length > 1 ? "reviewN" : "review1")) + "</span></div>" +
      '<div class="reviews">' + sorted.slice(0, n || undefined).map(function (r) {
        return '<figure class="review"><div class="review-top">' + stars(Math.min(5, +r.rating)) + (r.date ? "<time>" + esc(monthYear(r.date)) + "</time>" : "") + "</div>" +
          '<blockquote lang="' + esc(r.lang || "fr") + '">' + esc(r.text) + "</blockquote><figcaption><strong>" + esc(r.name) + "</strong>" + (r.service ? "<span>" + esc(reviewSvc(r.service)) + "</span>" : "") + "</figcaption></figure>";
      }).join("") + "</div>";
  };
  R.reviewOptions = function (el) {
    var v = el.value || el.getAttribute("data-value") || "";
    return '<option value="">' + esc(ui("reviewPick")) + "</option>" + (D.reviewServices || []).map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (s.id === v ? " selected" : "") + ">" + esc(t({ fr: s.fr, en: s.en })) + "</option>";
    }).join("");
  };
  function newsItem(n) {
    var cta = n.link ? '<a class="link-more" href="' + esc(n.link) + '">' + esc(t(n.cta) || ui("readMore")) + icon("arrow-right") + "</a>" : "";
    return '<article class="news-item reveal' + (n.pinned ? " pinned" : "") + '" id="' + esc(n.id) + '" data-cat="' + esc(n.cat) + '"><div class="news-media">' + img(n.img, "", { w: 1000 }) + "</div>" +
      '<div class="news-body"><div class="news-meta"><span class="chip' + (n.cat === "annonce" ? " chip-signal" : "") + '">' + esc(t(CAT[n.cat] || { fr: n.cat, en: n.cat })) + "</span><time>" + esc(monthYear(n.date)) + "</time></div>" +
      "<h3>" + esc(t(n.title)) + "</h3><p>" + esc(t(n.text)) + "</p>" + cta + "</div></article>";
  }
  function sortedNews() {
    return (D.news || []).slice().sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.date).localeCompare(String(a.date)); });
  }
  R.news = function (el) { var n = +el.getAttribute("data-limit") || 0; return sortedNews().slice(0, n || undefined).map(newsItem).join(""); };
  R.newsFilters = function () {
    var cats = ["all"]; (D.news || []).forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    return cats.map(function (c, i) {
      return '<button type="button" class="filter" data-filter="' + c + '" aria-pressed="' + (i === 0) + '">' + esc(c === "all" ? ui("allNews") : t(CAT[c] || { fr: c, en: c })) + "</button>";
    }).join("");
  };
  R.permisFeatures = function () {
    return ((D.permis || {}).features || []).map(function (f) {
      return '<article class="card reveal"><span class="card-icon" style="background:var(--signal-50);color:var(--signal-600)">' + icon(f.icon) + "</span><h3>" + esc(t(f.title)) + "</h3><p>" + esc(t(f.text)) + "</p></article>";
    }).join("");
  };
  R.roadmap = function () {
    return ((D.permis || {}).roadmap || []).map(function (s, i) {
      var st = s.status === "done" ? '<span class="chip chip-ok">✓ ' + esc(ui("doneStep")) + "</span>" : s.status === "now" ? '<span class="chip chip-signal"><span class="led orange live"></span>' + esc(ui("inProgress")) + "</span>" : s.status === "launch" ? '<span class="chip chip-dark">' + esc(ui("goal")) + "</span>" : '<span class="chip">' + esc(ui("next")) + "</span>";
      return '<div class="rm reveal ' + esc(s.status) + '"><div class="rm-num"><span>' + (i + 1) + "</span>" + st + "</div><h3>" + esc(t(s.title)) + "</h3><p>" + esc(t(s.text)) + "</p></div>";
    }).join("");
  };
  R.resources = function () {
    return (D.resources || []).map(function (r) {
      var title = t(r.title);
      var btn = r.url ? '<a class="btn btn-secondary btn-sm" href="' + esc(r.url) + '" download>' + icon("download") + esc(ui("download")) + "</a>"
        : '<a class="btn btn-secondary btn-sm" href="contact.html?sujet=ressource&amp;ressource=' + encodeURIComponent(title) + '">' + esc(ui("request")) + "</a>";
      return '<div class="resource"><span class="card-icon">' + icon(r.icon) + "</span><div><strong>" + esc(title) + "</strong><small>" + esc(t(r.meta)) + "</small></div>" + btn + "</div>";
    }).join("");
  };
  R.contactList = function () {
    var c = CFG.contact || {};
    var items = [
      ["mail", ui("email"), c.email, "mailto:" + c.email],
      ["phone", ui("phone"), c.phone, "tel:" + String(c.phone || "").replace(/\s/g, "")],
      ["message-circle", "WhatsApp", c.phone, wa(ui("waHello"))],
      ["map-pin", ui("area"), t(c.area), ""],
      ["clock", ui("hours"), t(c.hours) + ". " + t(c.response) + ".", ""]
    ];
    return items.map(function (x) {
      var inner = '<span class="card-icon">' + icon(x[0]) + "</span><span><small>" + esc(x[1]) + "</small><strong>" + esc(x[2]) + "</strong></span>";
      return x[3] ? '<a class="contact-item" href="' + esc(x[3]) + '"' + (x[3].indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>" : '<div class="contact-item">' + inner + "</div>";
    }).join("");
  };
  R.socials = function () {
    var s = CFG.social || {}, map = { linkedin: "linkedin-mono", youtube: "youtube", github: "github-mono", tiktok: "tiktok" };
    var out = Object.keys(map).filter(function (k) { return s[k]; }).map(function (k) {
      return '<a href="' + esc(s[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '"><img src="assets/logos/' + map[k] + '.svg" alt="" width="20" height="20"' + (k === "youtube" ? "" : ' style="filter:brightness(0) invert(1)"') + "></a>";
    });
    out.push('<a href="' + esc(wa()) + '" target="_blank" rel="noopener" aria-label="WhatsApp"><img src="assets/logos/whatsapp.svg" alt="" width="20" height="20" style="filter:brightness(0) invert(1)"></a>');
    return out.join("");
  };
  R.footerServices = function () {
    return (D.services || []).map(function (g) { return '<li><a href="services.html#' + esc(g.id) + '">' + esc(t(g.title)) + "</a></li>"; }).join("");
  };
  R.contactInline = function () {
    var c = CFG.contact || {};
    return '<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></li><li><a href="tel:' + esc(String(c.phone || "").replace(/\s/g, "")) + '">' + esc(c.phone) + "</a></li>" +
      '<li><a href="' + esc(wa(ui("waHello"))) + '" target="_blank" rel="noopener">WhatsApp</a></li><li>' + esc(t(c.area)) + "</li><li>" + esc(t(c.hours)) + "</li>";
  };

  function renderAll() {
    $$("[data-render]").forEach(function (el) {
      var fn = R[el.getAttribute("data-render")];
      if (fn) { el.innerHTML = fn(el); }
    });
    $$("[data-cfg]").forEach(function (el) {
      var path = el.getAttribute("data-cfg").split("."), v = CFG;
      path.forEach(function (k) { v = v == null ? v : v[k]; });
      el.textContent = t(v);
    });
    $$("[data-cfg-line]").forEach(function (el) {
      var path = el.getAttribute("data-cfg-line").split("."), v = CFG;
      path.forEach(function (k) { v = v == null ? v : v[k]; });
      el.hidden = !t(v);
    });
    $$("[data-wa]").forEach(function (el) { el.setAttribute("href", wa(ui(el.getAttribute("data-wa") || "waHello"))); });
    $$("[data-mailto]").forEach(function (el) { el.setAttribute("href", "mailto:" + (CFG.contact || {}).email); });
    $$("[data-tel]").forEach(function (el) { el.setAttribute("href", "tel:" + String((CFG.contact || {}).phone || "").replace(/\s/g, "")); });
    $$(".filters").forEach(function (f) { f.__state && applyFilter(f, f.__state); });
    observeReveal();
    announce();
    cartBadge();
    buildRail();
    emit("rendered");
  }

  /* ---------- Filtres (réalisations, annonces) ---------- */
  function applyFilter(bar, cat) {
    bar.__state = cat;
    $$("[data-filter]", bar).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === cat)); });
    var target = $(bar.getAttribute("data-target"));
    if (!target) return;
    $$("[data-cat]", target).forEach(function (it) {
      var c = it.getAttribute("data-cat");
      it.hidden = !(cat === "all" || c === cat || c === "all");
    });
  }
  doc.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]");
    if (b) { var bar = b.closest(".filters"); if (bar) applyFilter(bar, b.getAttribute("data-filter")); }
  });

  /* ---------- Apparition discrète ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveal() {
    $$(".reveal:not(.in)").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  /* ---------- Barre d'annonce (plusieurs annonces épinglées = défilement) ---------- */
  var annTimer = 0;
  function announce() {
    var bar = $("#announce"); if (!bar) return;
    clearInterval(annTimer);
    var here = location.pathname.split("/").pop() || "index.html";
    var list = sortedNews().filter(function (x) { return x.pinned && store("chtech.ann." + x.id) !== "1" && !(x.link && x.link.split("#")[0] === here); });
    if (!list.length) { bar.hidden = true; return; }
    var k = 0, box = $(".announce-text", bar);
    function show(n) {
      $(".announce-title", bar).textContent = t(n.title);
      $(".announce-sub", bar).textContent = t(n.text).split(/[.:]\s/)[0] + ".";
      var a = $(".announce-link", bar); a.href = n.link || "annonces.html#" + n.id; a.textContent = t(n.cta) || ui("readMore");
    }
    show(list[0]); bar.hidden = false;
    $(".announce-close", bar).onclick = function () { list.forEach(function (n) { store("chtech.ann." + n.id, "1"); }); bar.hidden = true; clearInterval(annTimer); };
    if (list.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      annTimer = setInterval(function () {
        if (bar.matches(":hover")) return;
        k = (k + 1) % list.length; box.classList.add("swap");
        setTimeout(function () { show(list[k]); box.classList.remove("swap"); }, 280);
      }, 6500);
    }
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    var nav = $("#mobile-nav"), btn = $("#menu-btn");
    if (!nav || !btn) return;
    function set(o) { nav.classList.toggle("open", o); btn.setAttribute("aria-expanded", String(o)); doc.body.style.overflow = o ? "hidden" : ""; if (o) { var f = $("a,button", nav); f && f.focus(); } else btn.focus(); }
    btn.addEventListener("click", function () { set(true); });
    $$("[data-close-menu]", nav).forEach(function (b) { b.addEventListener("click", function () { set(false); }); });
    nav.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  }

  /* ---------- Rail de progression ---------- */
  var railSecs = [];
  function buildRail() {
    var rail = $("#rail"); if (!rail) return;
    var secs = $$("[data-rail]");
    if (secs.length < 3) { rail.hidden = true; return; }
    rail.hidden = false;
    $$(".rail-node", rail).forEach(function (n) { n.remove(); });
    railSecs = secs.map(function (s) {
      var label = s.getAttribute("data-rail"); var parts = label.split("|");
      var b = doc.createElement("button"); b.type = "button"; b.className = "rail-node";
      b.innerHTML = "<span>" + esc(lang === "en" && parts[1] ? parts[1] : parts[0]) + "</span>";
      b.setAttribute("aria-label", lang === "en" && parts[1] ? parts[1] : parts[0]);
      b.addEventListener("click", function () { s.scrollIntoView({ behavior: "smooth", block: "start" }); });
      rail.appendChild(b); return { el: s, node: b };
    });
    placeRail();
  }
  function placeRail() {
    var rail = $("#rail"); if (!rail || rail.hidden || !railSecs.length) return;
    var h = rail.clientHeight, total = Math.max(1, doc.documentElement.scrollHeight - innerHeight);
    railSecs.forEach(function (r) {
      var y = Math.min(1, Math.max(0, (r.el.getBoundingClientRect().top + scrollY - innerHeight * 0.3) / total));
      r.y = y; r.node.style.top = (y * h) + "px";
    });
    var p = Math.min(1, scrollY / total);
    $(".rail-fill", rail).style.height = (p * h) + "px";
    railSecs.forEach(function (r) { r.node.classList.toggle("on", r.y <= p + 0.002); });
  }

  /* ---------- Recherche ---------- */
  var PAGES = [
    ["index.html", "home", { fr: "Accueil", en: "Home" }, { fr: "Ingénierie polyvalente : automatisme, web, data, technologies de la santé", en: "Versatile engineering: automation, web, data, health technology" }],
    ["services.html", "settings", SHOP ? { fr: "Services & tarifs", en: "Services & pricing" } : { fr: "Services", en: "Services" }, SHOP ? { fr: "Tous nos services et tarifs de départ, devis", en: "All our services and starting prices, quotes" } : { fr: "Tous nos services : automatisme, web, data, santé", en: "All our services: automation, web, data, health" }],
    ["realisations.html", "layers", { fr: "Réalisations", en: "Projects" }, { fr: "Projets en automatisme, web, data et sécurité", en: "Projects in automation, web, data and security" }],
    ["formations.html", "graduation-cap", { fr: "Formations", en: "Courses" }, { fr: "Formations en ligne avec accès à vie, panier, inscription", en: "Online courses with lifetime access, cart, enrolment" }],
    ["outils.html", "calculator", { fr: "Outils gratuits", en: "Free tools" }, { fr: "Configurateur de projet, convertisseur d’unités, loi d’Ohm, résistances, indice IP, ressources", en: "Project builder, unit converter, Ohm’s law, resistors, IP rating, resources" }],
    ["annonces.html", "megaphone", { fr: "Annonces & actualités", en: "News & announcements" }, { fr: "Nouveautés, lancements et annonces", en: "Updates, launches and announcements" }],
    ["le-permis-reussi.html", "car", { fr: "Le Permis Réussi (2027)", en: "Le Permis Réussi (2027)" }, { fr: "Théorie du permis B en Belgique, liste d’attente, quiz, cours de théorie", en: "Belgian category B driving theory, waiting list, quiz, theory lessons" }],
    ["cv.html", "file-text", { fr: "Créer mon CV gratuit", en: "Free CV builder" }, { fr: "CV guidé par métier, modèles professionnels, lettre de motivation, PDF gratuit", en: "Guided CV by field, professional templates, cover letter, free PDF" }],
    ["entreprise.html", "building", { fr: "L’entreprise et son fondateur", en: "The company and its founder" }, { fr: "Fondateur Colin Donfack Tadonkemwa, approche, valeurs, méthode, technologies", en: "Founder Colin Donfack Tadonkemwa, approach, values, method, technologies" }],
    ["communaute.html", "users", { fr: "Communauté", en: "Community" }, { fr: "Forum, questions, entraide : permis, CV et emploi, automatisme, web, santé", en: "Forum, questions, mutual help: driving licence, CV and jobs, automation, web, health" }],
    ["compte.html", "user", { fr: "Mon compte", en: "My account" }, { fr: "Connexion, inscription, profil, mot de passe", en: "Sign in, sign up, profile, password" }],
    ["avis.html", "star", { fr: "Avis clients", en: "Client reviews" }, { fr: "Avis vérifiés de vrais clients, laisser un avis, témoignage", en: "Verified reviews from real clients, leave a review, testimonial" }],
    ["contact.html", "mail", { fr: "Contact & devis", en: "Contact & quotes" }, { fr: "Formulaire, e-mail, téléphone, WhatsApp, carte, horaires", en: "Form, e-mail, phone, WhatsApp, map, opening hours" }]
  ];
  var TOOLS = [
    ["outils.html#factures", "receipt-euro", { fr: "Factures & devis", en: "Invoices & quotes" }, { fr: "Facture belge avec TVA, communication structurée et QR code de paiement, en PDF", en: "Belgian invoice with VAT, structured reference and payment QR code, as PDF" }],
    ["outils.html#qr-code", "qr-code", { fr: "Générateur de QR code", en: "QR code generator" }, { fr: "Lien, carte de contact, Wi-Fi, paiement SEPA", en: "Link, contact card, Wi-Fi, SEPA payment" }],
    ["cv.html", "file-text", { fr: "Créateur de CV et lettre de motivation", en: "CV and cover letter builder" }, { fr: "Curriculum vitae, candidature, emploi, modèles, PDF", en: "Résumé, job application, templates, PDF" }],
    ["outils.html#configurateur", "sparkles", { fr: "Configurateur de projet", en: "Project builder" }, { fr: "Préparer sa demande de devis", en: "Prepare your quote request" }],
    ["outils.html#convertisseur", "ruler", { fr: "Convertisseur d’unités", en: "Unit converter" }, { fr: "Pression, température, puissance, débit, énergie, longueur", en: "Pressure, temperature, power, flow, energy, length" }],
    ["outils.html#ohm", "zap", { fr: "Loi d’Ohm & puissance", en: "Ohm’s law & power" }, { fr: "Tension, courant, résistance, puissance", en: "Voltage, current, resistance, power" }],
    ["outils.html#resistances", "cable", { fr: "Code couleur des résistances", en: "Resistor colour code" }, { fr: "Valeur et tolérance, 4 ou 5 anneaux", en: "Value and tolerance, 4 or 5 bands" }],
    ["outils.html#indice-ip", "shield-check", { fr: "Indice de protection IP", en: "IP rating" }, { fr: "Poussière et eau selon la norme IEC 60529", en: "Dust and water per IEC 60529" }]
  ];
  function buildIndex() {
    var idx = [];
    function add(url, ic, title, text, type) { idx.push({ url: url, icon: ic, title: title, text: text, type: type }); }
    PAGES.filter(function (p) { return SHOP || p[0] !== "formations.html"; }).forEach(function (p) { add(p[0], p[1], p[2], p[3], { fr: "Page", en: "Page" }); });
    TOOLS.forEach(function (p) { add(p[0], p[1], p[2], p[3], { fr: "Outil", en: "Tool" }); });
    (D.services || []).forEach(function (g) {
      g.items.forEach(function (it) { add("services.html#" + g.id, it.icon, it.title, { fr: it.text.fr + (SHOP ? " " + it.price.fr : ""), en: it.text.en + (SHOP ? " " + it.price.en : "") }, g.title); });
    });
    (SHOP ? D.offers || [] : []).forEach(function (o) { add("services.html#tarifs", o.icon, o.name, { fr: "À partir de " + o.price + " € " + o.features.fr.join(", "), en: "From €" + o.price + " " + o.features.en.join(", ") }, { fr: "Tarif", en: "Pricing" }); });
    (D.projects || []).forEach(function (p) { add("realisations.html#p-" + p.id, "layers", p.title, { fr: p.text.fr + " " + p.tags.join(" "), en: p.text.en + " " + p.tags.join(" ") }, { fr: "Réalisation", en: "Project" }); });
    (SHOP ? D.formations || [] : []).forEach(function (f) { add("formations.html#" + f.id, f.icon, f.title, { fr: f.text.fr + " " + f.price + " €", en: f.text.en + " €" + f.price }, { fr: "Formation", en: "Course" }); });
    (D.news || []).forEach(function (n) { add("annonces.html#" + n.id, "megaphone", n.title, n.text, { fr: "Annonce", en: "News" }); });
    (D.faq || []).concat(D.formationsFaq || []).forEach(function (f) { add("index.html#faq", "circle-help", f.q, f.a, { fr: "Question fréquente", en: "FAQ" }); });
    (D.resources || []).forEach(function (r) { add("outils.html#ressources", r.icon, r.title, r.meta, { fr: "Ressource", en: "Resource" }); });
    (SHOP ? D.extras || [] : []).forEach(function (x) { add("cv.html#accompagnement", x.icon || "sparkles", x.title, x.text, { fr: "Service", en: "Service" }); });
    return idx;
  }
  var INDEX = null;
  function search(q, max) {
    INDEX = INDEX || buildIndex();
    var toks = norm(q).split(/[^a-z0-9€+#]+/).filter(function (w) { return w.length > 1 && ["le", "la", "les", "de", "des", "du", "un", "une", "et", "en", "pour", "the", "and", "for", "of", "to", "a", "je", "vous", "est", "il", "y", "quel", "quels", "quelle", "what", "how"].indexOf(w) < 0; });
    if (!toks.length) return [];
    var res = INDEX.map(function (e) {
      var ti = norm(t(e.title)), tx = norm(t(e.text) + " " + t(e.type)), sc = 0, hit = 0;
      toks.forEach(function (w) {
        var stem = w.length > 4 ? w.slice(0, w.length - 1) : w;
        if (ti.indexOf(stem) > -1) { sc += 3; hit++; } else if (tx.indexOf(stem) > -1) { sc += 1; hit++; }
      });
      return { e: e, s: sc + (hit === toks.length ? 2 : 0), h: hit };
    }).filter(function (r) { return r.h > 0; });
    res.sort(function (a, b) { return b.s - a.s; });
    return res.slice(0, max || 8).map(function (r) { return r.e; });
  }
  function initSearch() {
    var box = $("#search"); if (!box) return;
    var input = $("input", box), out = $(".search-results", box), active = -1, lastFocus = null;
    function open() { lastFocus = doc.activeElement; box.classList.add("open"); input.value = ""; draw(); setTimeout(function () { input.focus(); }, 20); }
    function close() { box.classList.remove("open"); lastFocus && lastFocus.focus && lastFocus.focus(); }
    function draw() {
      var q = input.value.trim();
      var list = q ? search(q, 8) : PAGES.slice(1).map(function (p) { return { url: p[0], icon: p[1], title: p[2], text: p[3], type: { fr: "Page", en: "Page" } }; });
      active = -1;
      out.innerHTML = list.length ? list.map(function (e) {
        return '<a href="' + esc(e.url) + '"><span class="card-icon">' + icon(e.icon || "search") + "</span><span><strong>" + esc(t(e.title)) + "</strong><small>" + esc(t(e.type)) + " — " + esc(String(t(e.text)).slice(0, 110)) + "</small></span></a>";
      }).join("") : '<div class="search-empty">' + esc(ui("noResult")) + "</div>";
    }
    input.addEventListener("input", draw);
    input.addEventListener("keydown", function (e) {
      var links = $$("a", out);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); if (!links.length) return;
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (l, i) { l.classList.toggle("active", i === active); });
        links[active].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") { var l = links[active > -1 ? active : 0]; if (l) { e.preventDefault(); location.href = l.href; close(); } }
    });
    box.addEventListener("click", function (e) { if (e.target === box) close(); if (e.target.closest(".search-results a")) close(); });
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    $$("[data-open-search]").forEach(function (b) { b.addEventListener("click", open); });
    doc.addEventListener("keydown", function (e) {
      var typing = /input|textarea|select/i.test((doc.activeElement || {}).tagName || "");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
    });
    CHT.openSearch = open;
  }

  /* ---------- Panier (formations) ---------- */
  var cart = [];
  try { cart = JSON.parse(store("chtech.cart") || "[]") || []; } catch (e) { cart = []; }
  function saveCart() { store("chtech.cart", JSON.stringify(cart)); cartBadge(); }
  function findCourse(id) { return (D.formations || []).concat(D.extras || []).filter(function (f) { return f.id === id; })[0]; }
  function cartBadge() {
    $$("[data-cart-count]").forEach(function (b) { b.textContent = cart.length; b.hidden = !cart.length; });
  }
  function addToCart(id) {
    var f = findCourse(id); if (!f) return;
    if (cart.indexOf(id) < 0) cart.push(id);
    saveCart(); toast(f.kind === "service" ? ui("addedService") : ui("added")); drawCart(); openCart();
  }
  function cartTotal() { return cart.reduce(function (s, id) { var f = findCourse(id); return s + (f ? f.price : 0); }, 0); }
  function drawCart() {
    var body = $("#cart-body"); if (!body) return;
    cart = cart.filter(findCourse);
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty">' + icon("shopping-cart") + "<p>" + esc(ui("cartEmpty")) + '</p><a class="btn btn-secondary" href="formations.html">' + esc(ui("seeCourses")) + "</a></div>";
      return;
    }
    var pay = CFG.payments || {};
    var methods = [["invoice", ui("payInvoice")]];
    if (pay.paypalMe) methods.push(["paypal", "PayPal"]);
    if (pay.payconiq) methods.push(["payconiq", "Payconiq / Bancontact"]);
    body.innerHTML = cart.map(function (id) {
      var f = findCourse(id);
      return '<div class="cart-line"><div><strong>' + esc(t(f.title)) + "</strong><small>" + esc(t(f.level)) + '</small></div><span class="price">' + esc(price(f.price)) + '</span><button type="button" class="icon-btn" data-remove="' + esc(id) + '" aria-label="' + esc(ui("remove")) + '">' + icon("trash-2") + "</button></div>";
    }).join("") + '<div class="cart-total"><span>' + esc(ui("total")) + '</span><span class="price">' + esc(price(cartTotal())) + "</span></div>" +
      '<form class="form" id="order-form" novalidate><div class="field"><label for="o-name">' + esc(ui("yourName")) + '</label><input id="o-name" name="name" autocomplete="name" required></div>' +
      '<div class="field"><label for="o-email">' + esc(ui("yourEmail")) + '</label><input id="o-email" name="email" type="email" autocomplete="email" required></div>' +
      '<div class="field"><label for="o-pay">' + esc(ui("payMethod")) + '</label><select id="o-pay" name="pay">' + methods.map(function (m) { return '<option value="' + m[0] + '">' + esc(m[1]) + "</option>"; }).join("") + "</select></div>" +
      '<label class="check"><input type="checkbox" name="consent" required><span>' + ui("orderConsent") + "</span></label>" +
      '<button class="btn btn-primary btn-block" type="submit">' + icon("send") + esc(ui("sendOrder")) + "</button>" +
      '<a class="btn btn-wa btn-block" data-order-wa href="#">' + esc(ui("orderWa")) + "</a>" +
      '<p class="muted" style="font-size:.9rem;margin:0">' + esc(t(pay.note)) + '</p><div class="form-status" role="status"></div></form>';
    var form = $("#order-form");
    function summary() {
      return cart.map(function (id) { var f = findCourse(id); return "- " + t(f.title) + " : " + price(f.price); }).join("\n") + "\n" + ui("total") + " : " + price(cartTotal());
    }
    $("[data-order-wa]", form).addEventListener("click", function (e) {
      e.preventDefault(); window.open(wa(ui("orderWaText") + "\n" + summary()), "_blank", "noopener");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      var fd = new FormData(form), st = $(".form-status", form);
      var pay = $("#o-pay", form); var payTxt = pay.options[pay.selectedIndex].text;
      var msg = ui("orderIntro") + "\n\n" + summary() + "\n\n" + ui("payMethod") + " : " + payTxt + "\n" + ui("language") + " : " + lang.toUpperCase();
      submitMail(form, { name: fd.get("name"), email: fd.get("email"), subject: "[Commande] " + cart.length + " formation(s) — " + price(cartTotal()), message: msg }, function () {
        var svc = cart.some(function (id) { var f = findCourse(id); return f && f.kind === "service"; });
        st.className = "form-status ok"; st.innerHTML = esc(ui(svc ? "orderOkService" : "orderOk")) + afterPayHtml(fd.get("pay"));
        cart = []; saveCart();
      });
    });
  }
  function afterPayHtml(m) {
    var p = CFG.payments || {};
    if (m === "paypal" && p.paypalMe) return '<div class="btn-row"><a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="' + esc(p.paypalMe) + '">PayPal</a></div>';
    if (m === "payconiq" && p.payconiq) return '<div class="btn-row"><a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="' + esc(p.payconiq) + '">Payconiq</a></div>';
    return "";
  }
  function openCart() { var d = $("#cart"), s = $("#scrim"); if (!d) return; drawCart(); d.classList.add("open"); s && s.classList.add("open"); d.setAttribute("aria-hidden", "false"); setTimeout(function () { var c = $(".drawer-head button", d); c && c.focus(); }, 50); }
  function closeCart() { var d = $("#cart"), s = $("#scrim"); if (!d) return; d.classList.remove("open"); s && s.classList.remove("open"); d.setAttribute("aria-hidden", "true"); }
  doc.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"); if (a) { addToCart(a.getAttribute("data-add")); return; }
    var r = e.target.closest("[data-remove]"); if (r) { cart = cart.filter(function (x) { return x !== r.getAttribute("data-remove"); }); saveCart(); drawCart(); return; }
    if (e.target.closest("[data-open-cart]")) { openCart(); return; }
    if (e.target.closest("[data-close-cart]") || e.target.id === "scrim") closeCart();
  });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  /* ---------- Envoi des formulaires (EmailJS, puis e-mail / WhatsApp) ---------- */
  function stamp() {
    try { return new Intl.DateTimeFormat("fr-BE", { dateStyle: "long", timeStyle: "short" }).format(new Date()); } catch (e) { return new Date().toLocaleString(); }
  }
  function sendMail(p) {
    var c = CFG.emailjs || {};
    if (!c.publicKey || !c.serviceId || !c.templateId) return Promise.reject(new Error("emailjs-off"));
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { ctrl && ctrl.abort(); }, 15000);
    return fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl ? ctrl.signal : undefined,
      body: JSON.stringify({ service_id: c.serviceId, template_id: c.templateId, user_id: c.publicKey,
        template_params: { name: p.name, email: p.email, reply_to: p.email, subject: p.subject, title: p.subject, message: p.message, time: stamp() } })
    }).then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error("emailjs " + r.status); return r; });
  }
  function validate(form) {
    var ok = true;
    $$("[required]", form).forEach(function (f) {
      var bad = f.type === "checkbox" ? !f.checked : !String(f.value || "").trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.setAttribute("aria-invalid", String(bad)); if (bad && ok) { f.focus(); ok = false; }
    });
    if (!ok) { var st = $(".form-status", form); if (st) { st.className = "form-status err"; st.textContent = ui("fixFields"); } }
    return ok;
  }
  function submitMail(form, p, done) {
    var btn = $('[type="submit"]', form), st = $(".form-status", form), label = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = esc(ui("sending"));
    sendMail(p).then(function () {
      btn.disabled = false; btn.innerHTML = label; form.reset(); done && done();
      if (!done && st) { st.className = "form-status ok"; st.textContent = ui("sentOk"); }
    }).catch(function () {
      btn.disabled = false; btn.innerHTML = label;
      if (st) {
        st.className = "form-status err";
        st.innerHTML = esc(ui("sendFail")) + '<div class="btn-row"><a class="btn btn-secondary btn-sm" href="' + esc(mailto(p.subject, p.message + "\n\n— " + p.name + " (" + p.email + ")")) + '">' + icon("mail") + esc(ui("viaEmail")) + '</a><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + esc(wa(p.subject + "\n" + p.message)) + '">WhatsApp</a></div>';
      }
    });
  }
  var SUBJECTS = { automatisme: 1, web: 1, data: 1, sante: 1, formation: 1, devis: 1, permis: 1, partenariat: 1, ressource: 1, autre: 1 };
  function initContactForm() {
    var form = $("#contact-form"); if (!form) return;
    var sel = $("#c-subject", form), msg = $("#c-message", form);
    var sujet = params.get("sujet");
    if (sujet && SUBJECTS[sujet]) sel.value = sujet;
    var offre = params.get("offre"), service = params.get("service"), formation = params.get("formation"), ressource = params.get("ressource");
    var pre = "";
    if (offre) { var o = (D.offers || []).filter(function (x) { return x.id === offre; })[0]; if (o) { sel.value = "devis"; pre = ui("preOffer") + " " + t(o.name) + " (" + ui("from").toLowerCase() + " " + price(o.price) + ")."; } }
    if (service) pre = ui("preService") + " " + service + ".";
    if (formation) { var f = findCourse(formation); if (f) { sel.value = "formation"; pre = ui("preCourse") + " " + t(f.title) + "."; } }
    if (ressource) { sel.value = "ressource"; pre = ui("preResource") + " " + ressource + "."; }
    if (params.get("brief")) { try { var b = sessionStorage.getItem("chtech.brief"); if (b) { sel.value = "devis"; pre = b; } } catch (e) {} }
    if (pre && !msg.value) msg.value = pre + "\n\n";
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validate(form)) return;
      var fd = new FormData(form), subjTxt = sel.options[sel.selectedIndex].text;
      var lines = [fd.get("message"), "", "—", ui("phone") + " : " + (fd.get("phone") || "-"), ui("company") + " : " + (fd.get("company") || "-"), (SHOP ? ui("budget") + " : " + (fd.get("budget") || "-") : ""), ui("language") + " : " + lang.toUpperCase()];
      submitMail(form, { name: fd.get("name"), email: fd.get("email"), subject: "[Site] " + subjTxt, message: lines.join("\n") });
    });
  }
  function initSmallForms() {
    $$("[data-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault(); if (!validate(form)) return;
        var fd = new FormData(form), kind = form.getAttribute("data-form");
        var subject = kind === "waitlist" ? "[Le Permis Réussi] Liste d’attente" : "[Annonces] Inscription";
        var message = (kind === "waitlist" ? ui("waitlistMsg") : ui("subscribeMsg")) + "\n" + ui("language") + " : " + lang.toUpperCase() + (fd.get("profile") ? "\n" + ui("profile") + " : " + fd.get("profile") : "");
        submitMail(form, { name: fd.get("name") || fd.get("email"), email: fd.get("email"), subject: subject, message: message }, function () {
          var st = $(".form-status", form); if (st) { st.className = "form-status ok"; st.textContent = kind === "waitlist" ? ui("waitlistOk") : ui("subscribeOk"); } else toast(ui("subscribeOk"));
        });
      });
    });
  }

  /* ---------- Base de données Supabase (avis) : requêtes REST légères, clé publique uniquement ---------- */
  function sbRest(path, opts) {
    var S = CFG.supabase || {};
    if (!S.url || !S.key || !window.fetch) return Promise.reject(new Error("supabase-off"));
    opts = opts || {};
    var h = { apikey: S.key, "Content-Type": "application/json" }, k;
    for (k in (opts.headers || {})) h[k] = opts.headers[k];
    opts.headers = h;
    return fetch(S.url.replace(/\/$/, "") + "/rest/v1/" + path, opts).then(function (r) { if (!r.ok) throw new Error("supabase " + r.status); return r; });
  }
  function loadDbReviews() {
    if (!$('[data-render="reviews"]')) return;
    sbRest("reviews?select=name,rating,service,body,lang,created_at&status=eq.approved&order=created_at.desc&limit=60")
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        D.reviewsDb = (rows || []).map(function (x) { return { name: x.name, rating: x.rating, service: x.service, text: x.body, lang: x.lang, date: String(x.created_at || "").slice(0, 7) }; });
        $$('[data-render="reviews"]').forEach(function (el) { el.innerHTML = R.reviews(el); });
      }).catch(function () {});
  }

  /* ---------- Formulaire d'avis client (enregistré dans la base, publié après validation) ---------- */
  function initReviewForm() {
    var form = $("#review-form"); if (!form) return;
    var sel = $("#r-service", form), txt = $("#r-text", form), cnt = $(".review-count", form);
    var pre = params.get("service"); if (pre) { sel.setAttribute("data-value", pre); sel.value = pre; }
    if (params.get("ref")) $("#r-ref", form).value = params.get("ref").slice(0, 40);
    if (params.get("nom")) $("#r-name", form).value = params.get("nom").slice(0, 40);
    function count() { if (cnt) cnt.textContent = txt.value.length + " / 1000 " + ui("chars"); if (txt.value.trim().length >= 20) txt.removeAttribute("aria-invalid"); }
    txt.addEventListener("input", count); count();
    form.addEventListener("change", function (e) { if (e.target.name === "rating") { var st = $(".form-status", form); if (st && st.classList.contains("err")) { st.className = "form-status"; st.textContent = ""; } } });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var st = $(".form-status", form), fd = new FormData(form);
      var rating = +fd.get("rating") || 0;
      if (!rating) { st.className = "form-status err"; st.textContent = ui("reviewNeedRating"); $(".rating input", form).focus(); return; }
      if (!validate(form)) return;
      var text = String(fd.get("text") || "").trim();
      if (text.length < 20) { txt.setAttribute("aria-invalid", "true"); txt.focus(); st.className = "form-status err"; st.textContent = ui("reviewTooShort"); return; }
      if (String(fd.get("website") || "").trim()) { form.reset(); count(); st.className = "form-status ok"; st.textContent = ui("reviewOk"); return; }
      var name = String(fd.get("name") || "").trim(), email = String(fd.get("email") || "").trim(), ref = String(fd.get("ref") || "").trim(), svc = fd.get("service") || "autre";
      var svcFr = ((D.reviewServices || []).filter(function (x) { return x.id === svc; })[0] || { fr: svc }).fr;
      var d = new Date(), ym = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
      var bar = new Array(rating + 1).join("★") + new Array(6 - rating).join("☆");
      var block = "{ name: " + JSON.stringify(name) + ", rating: " + rating + ", date: \"" + ym + "\", service: \"" + svc + "\", lang: \"" + lang + "\", text: " + JSON.stringify(text) + " },";
      var msg = ["Nouvel avis client envoyé depuis le site.", "",
        "Note : " + bar + " (" + rating + "/5)", "Nom affiché : " + name, "E-mail (jamais publié) : " + email, "Prestation : " + svcFr,
        "N° de facture / commande : " + (ref || "non indiqué"), "Langue du site : " + lang.toUpperCase(), "", "Avis :", text, "",
        "Le client a accepté la publication de son avis avec son prénom et l’initiale de son nom.", "",
        "POUR PUBLIER CET AVIS (après avoir vérifié que c’est bien un client) :",
        "copie la ligne ci-dessous dans assets/js/data.js, entre les crochets de « reviews: [ ] », enregistre, puis remets le site en ligne.", "",
        block].join("\n");
      var subject = "[Avis client] " + bar + " " + rating + "/5 — " + name;
      var admin = (CFG.siteUrl || "") + "admin.html";
      var msgDb = msg.split("POUR PUBLIER CET AVIS")[0] + "L’avis est enregistré et attend ta validation : ouvre l’espace administration du site pour le publier ou le refuser.\n" + admin;
      var btn = $('[type="submit"]', form), label = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = esc(ui("sending"));
      sbRest("reviews", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ name: name, rating: rating, service: svc, body: text, lang: lang === "en" ? "en" : "fr" }) })
        .then(function () {
          btn.disabled = false; btn.innerHTML = label;
          sendMail({ name: name, email: email, subject: subject, message: msgDb }).catch(function () {});
          form.reset(); count(); st.className = "form-status ok"; st.textContent = ui("reviewOk");
        })
        .catch(function () {
          btn.disabled = false; btn.innerHTML = label;
          submitMail(form, { name: name, email: email, subject: subject, message: msg }, function () {
            count(); st.className = "form-status ok"; st.textContent = ui("reviewOk");
          });
        });
    });
  }

  /* ---------- Bandeau confidentialité ---------- */
  function initPrivacy() {
    var n = $("#privacy-note"); if (!n) return;
    if (store("chtech.privacy") === "1") return;
    n.hidden = false;
    $("button", n).addEventListener("click", function () { store("chtech.privacy", "1"); n.hidden = true; });
  }

  /* ---------- Oscilloscope d'accueil (signature visuelle) ---------- */
  function initScope() {
    var box = $("#scope"); if (!box) return;
    var cv = $("canvas", box), ctx = cv.getContext("2d"), tabs = $$("[role=tab]", box);
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var CH = [
      { f: function (x) { return 0.62 * Math.tanh(9 * Math.sin(2 * Math.PI * x / 1.6)); } },
      { f: function (x) { var m = ((x % 2) + 2) % 2; return 0.62 * Math.exp(-Math.pow((m - 0.55) / 0.16, 2)) * Math.sin(2 * Math.PI * 7 * x) + 0.38 * Math.exp(-Math.pow((m - 1.35) / 0.11, 2)) * Math.sin(2 * Math.PI * 9 * x); } },
      { f: function (x) { return 0.34 * Math.sin(1.3 * x) + 0.2 * Math.sin(3.7 * x + 1) + 0.1 * Math.sin(9.1 * x + 2) + 0.05 * Math.sin(23 * x) + 0.03 * Math.sin(41 * x + 0.5); } },
      { f: function (x) { var m = ((x % 1.4) + 1.4) % 1.4; function g(c, w) { return Math.exp(-Math.pow((m - c) / w, 2)); } return 0.12 * g(0.25, 0.045) - 0.16 * g(0.45, 0.013) + 0.92 * g(0.5, 0.016) - 0.28 * g(0.555, 0.016) + 0.24 * g(0.84, 0.07) - 0.15; } }
    ];
    var cur = 0, prev = 0, mix = 1, off = 0, last = 0, auto = !reduce, timer = 0, visible = true, raf = 0;
    function size() { var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); ctx.setTransform(d, 0, 0, d, 0, 0); }
    function draw() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(143,169,194,.12)"; ctx.lineWidth = 1; ctx.beginPath();
      for (var gx = 0; gx <= w; gx += w / 10) { ctx.moveTo(gx + .5, 0); ctx.lineTo(gx + .5, h); }
      for (var gy = 0; gy <= h; gy += h / 4) { ctx.moveTo(0, gy + .5); ctx.lineTo(w, gy + .5); }
      ctx.stroke();
      var span = 4.2, n = Math.max(120, Math.round(w)), a = mix < 1 ? mix * mix * (3 - 2 * mix) : 1;
      ctx.beginPath();
      for (var i = 0; i <= n; i++) {
        var x = off + span * i / n, y = CH[cur].f(x) * a + CH[prev].f(x) * (1 - a);
        var px = w * i / n, py = h / 2 - y * h * 0.38;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.lineWidth = 2; ctx.strokeStyle = "#3FE0B8"; ctx.shadowColor = "rgba(63,224,184,.55)"; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      var ye = CH[cur].f(off + span) * a + CH[prev].f(off + span) * (1 - a);
      ctx.fillStyle = "#E8863A"; ctx.beginPath(); ctx.arc(w - 4, h / 2 - ye * h * 0.38, 4, 0, 7); ctx.fill();
    }
    function loop(ts) {
      raf = 0; if (!visible || doc.hidden) return;
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      off += dt * 0.55; if (mix < 1) mix = Math.min(1, mix + dt * 1.8);
      draw(); raf = requestAnimationFrame(loop);
    }
    function start() { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(loop); } }
    function label(i) {
      var name = $(".scope-name", box), sub = $(".scope-sub", box);
      if (name) name.textContent = tabs[i].getAttribute("data-label-" + lang) || tabs[i].textContent.trim();
      if (sub) sub.textContent = tabs[i].getAttribute("data-sub-" + lang) || "";
    }
    function select(i, user) {
      if (i === cur && mix >= 1) { label(i); if (user) stopAuto(); return; }
      prev = cur; cur = i; mix = reduce ? 1 : 0;
      tabs.forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      label(i);
      $$("[data-domain]").forEach(function (a) { a.classList.toggle("is-live", +a.getAttribute("data-domain") === i); });
      if (user) stopAuto();
      if (reduce) draw();
    }
    function stopAuto() { auto = false; clearInterval(timer); }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { select(i, true); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var j = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4; select(j, true); tabs[j].focus(); }
      });
    });
    $$("[data-domain]").forEach(function (a) { a.addEventListener("mouseenter", function () { select(+a.getAttribute("data-domain"), true); }); });
    size(); select(0); draw();
    addEventListener("resize", function () { size(); draw(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(box);
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) start(); });
    if (auto) timer = setInterval(function () { if (auto && visible && !doc.hidden) select((cur + 1) % 4); }, 4800);
    on("lang", function () { label(cur); });
    start();
  }

  /* ---------- Divers ---------- */
  function initHashFlash() {
    function flash() {
      if (!location.hash) return;
      var el = doc.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el && el.classList.contains("news-item")) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
    }
    addEventListener("hashchange", flash); setTimeout(flash, 400);
  }

  /* ---------- Impression propre d'un document A4 (CV, lettre, facture) ---------- */
  function printDoc(html, hint) {
    var root = $("#print-root");
    if (!root) { root = doc.createElement("div"); root.id = "print-root"; doc.body.appendChild(root); }
    root.innerHTML = html;
    var st = doc.createElement("style"); st.id = "print-page"; st.textContent = "@page{size:A4;margin:0}"; doc.head.appendChild(st);
    doc.body.classList.add("print-mode");
    function done() { doc.body.classList.remove("print-mode"); root.innerHTML = ""; st.remove(); removeEventListener("afterprint", done); }
    addEventListener("afterprint", done);
    if (hint) toast(hint);
    setTimeout(function () { window.print(); }, 350);
  }

  /* ---------- API publique (assistant, outils, carte) ---------- */
  var CHT = window.CHT = {
    get lang() { return lang; }, t: t, tIn: tIn, ui: ui, esc: esc, icon: icon, img: img, price: price, norm: norm, search: search,
    wa: wa, mailto: mailto, sendMail: sendMail, toast: toast, on: on, setLang: setLang, page: page,
    pages: PAGES, tools: TOOLS, openCart: openCart, addToCart: addToCart, printDoc: printDoc
  };

  /* ---------- Démarrage ---------- */
  function init() {
    applyStatic(); renderAll();
    $$("[data-lang-btn]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); }); });
    initMenu(); initSearch(); initContactForm(); initReviewForm(); loadDbReviews(); initSmallForms(); initPrivacy(); initScope(); initHashFlash();
    $$("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
    var tick = false;
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(function () { placeRail(); tick = false; }); } }, { passive: true });
    addEventListener("resize", placeRail);
    addEventListener("load", placeRail);
    emit("ready");
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
