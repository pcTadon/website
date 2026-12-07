/* =====================================================================
   COLIN H-TECH — outils interactifs
   Configurateur de projet, convertisseur d'unités, loi d'Ohm, code
   couleur des résistances, indice IP, quiz du Permis Réussi.
   Chaque outil ne s'active que si son conteneur existe dans la page.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CHT; if (!C) return;
  var SHOP = !!(window.SITE_CONFIG && window.SITE_CONFIG.shop);   // false : pas de budget ni de prix dans le configurateur
  var D = window.SITE_DATA || {};
  var doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function L(fr, en) { return C.lang === "en" ? en : fr; }
  function T(o) { return C.t(o); }
  function fmt(n, sig) {
    if (!isFinite(n)) return "—";
    var loc = C.lang === "fr" ? "fr-BE" : "en-GB";
    try { return new Intl.NumberFormat(loc, { maximumSignificantDigits: sig || 6 }).format(n); } catch (e) { return String(+n.toPrecision(sig || 6)); }
  }
  function num(v) { if (v == null) return NaN; v = String(v).trim().replace(/\s/g, "").replace(",", "."); return v === "" ? NaN : parseFloat(v); }

  /* ---------- Configurateur de projet ---------- */
  var TYPES = [
    { id: "vitrine", price: 300, fr: "Site vitrine", en: "Showcase website" },
    { id: "app", price: 800, fr: "Application web / dashboard", en: "Web app / dashboard" },
    { id: "maintenance", price: 150, fr: "Maintenance de site", en: "Website maintenance" },
    { id: "data", price: 200, fr: "Analyse de données", en: "Data analysis" },
    { id: "ml", price: 0, fr: "Machine learning / IA", en: "Machine learning / AI" },
    { id: "auto", price: 0, fr: "Automatisme (PLC, SCADA, IoT)", en: "Automation (PLC, SCADA, IoT)" },
    { id: "sante", price: 0, fr: "Dispositifs médicaux & conformité", en: "Medical devices & compliance" },
    { id: "formation", price: 0, fr: "Formation sur mesure", en: "Tailored training" }
  ];
  var OPTIONS = [
    { id: "multi", fr: "Plusieurs langues", en: "Several languages" },
    { id: "shop", fr: "Vente / paiement en ligne", en: "Online sales / payment" },
    { id: "ai", fr: "Assistant IA", en: "AI assistant" },
    { id: "dash", fr: "Tableau de bord", en: "Dashboard" },
    { id: "seo", fr: "Référencement avancé", en: "Advanced SEO" },
    { id: "host", fr: "Hébergement & mise en ligne", en: "Hosting & go-live" },
    { id: "train", fr: "Formation à la prise en main", en: "Hands-on training" },
    { id: "doc", fr: "Documentation technique", en: "Technical documentation" }
  ];
  var DELAYS = [
    { id: "free", fr: "Pas pressé", en: "No rush" }, { id: "month", fr: "Dans le mois", en: "Within a month" }, { id: "urgent", fr: "Urgent", en: "Urgent" }
  ];
  var BUDGETS = [
    { id: "b1", fr: "Moins de 500 €", en: "Under €500" }, { id: "b2", fr: "500 – 1 500 €", en: "€500 – 1,500" },
    { id: "b3", fr: "1 500 – 5 000 €", en: "€1,500 – 5,000" }, { id: "b4", fr: "Plus de 5 000 €", en: "Over €5,000" }, { id: "b0", fr: "Je ne sais pas encore", en: "Not sure yet" }
  ];
  function initConfigurator() {
    var box = $("#configurator"); if (!box) return;
    var state = { type: "vitrine", opts: [], delay: "month", budget: "b0" };
    function radios(name, list, cur) {
      return '<div class="opt-grid" role="radiogroup">' + list.map(function (x) {
        return '<label class="opt"><input type="radio" name="' + name + '" value="' + x.id + '"' + (x.id === cur ? " checked" : "") + "><span>" + C.esc(L(x.fr, x.en)) + "</span></label>";
      }).join("") + "</div>";
    }
    function checks(list, cur) {
      return '<div class="opt-grid">' + list.map(function (x) {
        return '<label class="opt"><input type="checkbox" name="opts" value="' + x.id + '"' + (cur.indexOf(x.id) > -1 ? " checked" : "") + "><span>" + C.icon("plus") + C.esc(L(x.fr, x.en)) + "</span></label>";
      }).join("") + "</div>";
    }
    function brief() {
      var ty = TYPES.filter(function (x) { return x.id === state.type; })[0];
      var opts = OPTIONS.filter(function (o) { return state.opts.indexOf(o.id) > -1; }).map(function (o) { return L(o.fr, o.en); });
      var de = DELAYS.filter(function (x) { return x.id === state.delay; })[0], bu = BUDGETS.filter(function (x) { return x.id === state.budget; })[0];
      return { ty: ty, opts: opts, de: de, bu: bu, desc: $("#cfg-desc", box) ? $("#cfg-desc", box).value.trim() : "" };
    }
    function text(b) {
      return (SHOP ? L("Demande de devis via le configurateur", "Quote request from the project builder") : L("Description de projet via le configurateur", "Project description from the project builder")) + "\n" +
        L("Projet : ", "Project: ") + L(b.ty.fr, b.ty.en) + "\n" +
        L("Options : ", "Options: ") + (b.opts.join(", ") || "—") + "\n" +
        L("Délai : ", "Timing: ") + L(b.de.fr, b.de.en) + "\n" +
        (SHOP ? L("Budget : ", "Budget: ") + L(b.bu.fr, b.bu.en) : "") + (b.desc ? "\n" + L("Description : ", "Description: ") + b.desc : "");
    }
    function draw() {
      var desc = $("#cfg-desc", box) ? $("#cfg-desc", box).value : "";
      box.innerHTML = '<div class="config-grid"><div class="config-steps">' +
        "<div><h3>" + C.esc(L("1. Votre projet", "1. Your project")) + "</h3>" + radios("type", TYPES, state.type) + "</div>" +
        "<div><h3>" + C.esc(L("2. Options utiles", "2. Useful options")) + "</h3>" + checks(OPTIONS, state.opts) + "</div>" +
        "<div><h3>" + C.esc(L("3. Délai souhaité", "3. Preferred timing")) + "</h3>" + radios("delay", DELAYS, state.delay) + "</div>" +
        (SHOP ? "<div><h3>" + C.esc(L("4. Budget indicatif", "4. Indicative budget")) + "</h3>" + radios("budget", BUDGETS, state.budget) + "</div>" : "") +
        '<div class="field"><label for="cfg-desc">' + C.esc(SHOP ? L("5. En quelques mots (facultatif)", "5. In a few words (optional)") : L("4. En quelques mots (facultatif)", "4. In a few words (optional)")) + '</label><textarea id="cfg-desc" rows="3" placeholder="' + C.esc(L("Ex. site pour un cabinet de kiné, 5 pages, prise de rendez-vous…", "E.g. website for a physiotherapy practice, 5 pages, appointment booking…")) + '"></textarea></div>' +
        '</div><aside class="brief" aria-live="polite"></aside></div>';
      $("#cfg-desc", box).value = desc;
      summary();
    }
    function summary() {
      var b = brief(), aside = $(".brief", box);
      var priceTxt = b.ty.price ? L("À partir de ", "From ") + C.price(b.ty.price) : L("Sur devis", "On quote");
      aside.innerHTML = '<span class="chip chip-teal">' + C.esc(L("Votre demande", "Your request")) + '</span>' + (SHOP ? '<p class="brief-price price" style="margin-top:12px">' + C.esc(priceTxt) + '</p><p class="muted" style="font-size:.92rem;margin:0">' +
        C.esc(L("Tarif de départ indicatif ; le prix exact figure dans le devis, envoyé sous 24 h.", "Indicative starting price; the exact price is in the quote, sent within 24 hours.")) + "</p>" : '<p class="muted" style="font-size:.92rem;margin:12px 0 0">' + C.esc(L("Nous vous répondons sous 24 h.", "We reply within 24 hours.")) + "</p>") +
        "<dl><dt>" + C.esc(L("Projet", "Project")) + "</dt><dd>" + C.esc(L(b.ty.fr, b.ty.en)) + "</dd><dt>" + C.esc(L("Options", "Options")) + "</dt><dd>" + C.esc(b.opts.join(", ") || "—") + "</dd><dt>" +
        C.esc(L("Délai", "Timing")) + "</dt><dd>" + C.esc(L(b.de.fr, b.de.en)) + "</dd>" + (SHOP ? "<dt>" + C.esc(L("Budget", "Budget")) + "</dt><dd>" + C.esc(L(b.bu.fr, b.bu.en)) + "</dd>" : "") + "</dl>" +
        '<div class="grid" style="gap:10px"><button type="button" class="btn btn-primary btn-block" data-cfg-send>' + C.icon("send") + C.esc(L("Envoyer ma demande", "Send my request")) + "</button>" +
        '<a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="' + C.esc(C.wa(text(b))) + '">WhatsApp</a></div>';
    }
    box.addEventListener("change", function (e) {
      var el = e.target;
      if (el.name === "type") state.type = el.value;
      else if (el.name === "delay") state.delay = el.value;
      else if (el.name === "budget") state.budget = el.value;
      else if (el.name === "opts") state.opts = $$('input[name="opts"]:checked', box).map(function (i) { return i.value; });
      summary();
    });
    box.addEventListener("input", function (e) { if (e.target.id === "cfg-desc") summary(); });
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-cfg-send]")) {
        try { sessionStorage.setItem("chtech.brief", text(brief())); } catch (er) {}
        location.href = "contact.html?sujet=devis&brief=1#formulaire";
      }
    });
    draw();
    C.on("lang", draw);
  }

  /* ---------- Convertisseur d'unités ---------- */
  var UNITS = {
    pressure: { fr: "Pression", en: "Pressure", u: [["Pa", 1], ["kPa", 1e3], ["MPa", 1e6], ["bar", 1e5], ["mbar", 100], ["psi", 6894.757293], ["atm", 101325], ["mmHg", 133.322387], ["mH₂O (mCE)", 9806.65], ["inHg", 3386.389]] },
    temperature: { fr: "Température", en: "Temperature", u: [["°C"], ["°F"], ["K"]] },
    power: { fr: "Puissance", en: "Power", u: [["W", 1], ["kW", 1e3], ["MW", 1e6], [{ fr: "ch (cheval-vapeur)", en: "PS (metric hp)" }, 735.49875], ["hp", 745.699872], ["BTU/h", 0.29307107], ["kcal/h", 1.163]] },
    flow: { fr: "Débit", en: "Flow rate", u: [["m³/h", 1 / 3600], ["m³/s", 1], ["L/min", 1 / 60000], ["L/s", 1e-3], ["US gal/min", 6.30901964e-5]] },
    energy: { fr: "Énergie", en: "Energy", u: [["J", 1], ["kJ", 1e3], ["Wh", 3600], ["kWh", 3.6e6], ["cal", 4.184], ["kcal", 4184], ["BTU", 1055.05585]] },
    length: { fr: "Longueur", en: "Length", u: [["mm", 1e-3], ["cm", 1e-2], ["m", 1], ["km", 1e3], ["in", 0.0254], ["ft", 0.3048], ["yd", 0.9144], ["mi", 1609.344]] },
    torque: { fr: "Couple", en: "Torque", u: [["N·m", 1], ["kN·m", 1e3], ["kgf·m", 9.80665], ["lbf·ft", 1.35581795], ["lbf·in", 0.112984829]] }
  };
  function uName(u) { return typeof u[0] === "string" ? u[0] : T(u[0]); }
  function toBase(cat, i, v) {
    if (cat === "temperature") return i === 0 ? v : i === 1 ? (v - 32) * 5 / 9 : v - 273.15;
    return v * UNITS[cat].u[i][1];
  }
  function fromBase(cat, i, v) {
    if (cat === "temperature") return i === 0 ? v : i === 1 ? v * 9 / 5 + 32 : v + 273.15;
    return v / UNITS[cat].u[i][1];
  }
  function initConverter() {
    var box = $("#converter"); if (!box) return;
    var cat = "pressure", from = 3, to = 5, val = "1";
    function draw() {
      var cats = Object.keys(UNITS);
      box.innerHTML = '<div class="tool-io">' +
        '<div class="field"><label for="cv-cat">' + C.esc(L("Grandeur", "Quantity")) + '</label><select id="cv-cat">' + cats.map(function (k) { return '<option value="' + k + '"' + (k === cat ? " selected" : "") + ">" + C.esc(T(UNITS[k])) + "</option>"; }).join("") + "</select></div>" +
        '<div class="field"><label for="cv-val">' + C.esc(L("Valeur", "Value")) + '</label><input id="cv-val" inputmode="decimal" value="' + C.esc(val) + '"></div>' +
        '<div class="field"><label for="cv-from">' + C.esc(L("De", "From")) + '</label><select id="cv-from">' + opts(from) + "</select></div>" +
        '<div class="field"><label for="cv-to">' + C.esc(L("Vers", "To")) + '</label><select id="cv-to">' + opts(to) + "</select></div></div>" +
        '<div class="readout" aria-live="polite"></div><p class="muted" style="margin:12px 0 0;font-size:.92rem" data-all></p>';
      calc();
    }
    function opts(sel) { return UNITS[cat].u.map(function (u, i) { return '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + C.esc(uName(u)) + "</option>"; }).join(""); }
    function calc() {
      var v = num($("#cv-val", box).value), out = $(".readout", box), all = $("[data-all]", box);
      if (isNaN(v)) { out.innerHTML = "<span>" + C.esc(L("Entrez une valeur numérique.", "Enter a numeric value.")) + "</span>"; all.textContent = ""; return; }
      var base = toBase(cat, from, v), r = fromBase(cat, to, base);
      out.innerHTML = "<span>" + C.esc(fmt(v) + " " + uName(UNITS[cat].u[from]) + " =") + "</span><strong>" + C.esc(fmt(r) + " " + uName(UNITS[cat].u[to])) + "</strong>";
      all.textContent = UNITS[cat].u.map(function (u, i) { return fmt(fromBase(cat, i, base), 5) + " " + uName(u); }).join("  |  ");
    }
    box.addEventListener("change", function (e) {
      if (e.target.id === "cv-cat") { cat = e.target.value; from = 0; to = Math.min(1, UNITS[cat].u.length - 1); val = $("#cv-val", box).value; draw(); return; }
      if (e.target.id === "cv-from") from = +e.target.value;
      if (e.target.id === "cv-to") to = +e.target.value;
      calc();
    });
    box.addEventListener("input", function (e) { if (e.target.id === "cv-val") { val = e.target.value; calc(); } });
    draw(); C.on("lang", function () { val = $("#cv-val", box).value; draw(); });
  }

  /* ---------- Loi d'Ohm & puissance ---------- */
  function si(v, unit) {
    if (!isFinite(v)) return "—";
    var a = Math.abs(v), p = [[1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"]];
    for (var i = 0; i < p.length; i++) if (a >= p[i][0] || i === p.length - 1) return fmt(v / p[i][0], 4) + " " + p[i][1] + unit;
  }
  function initOhm() {
    var box = $("#ohm-tool"); if (!box) return;
    var F = [["u", L("Tension U", "Voltage U"), "V"], ["i", L("Courant I", "Current I"), "A"], ["r", L("Résistance R", "Resistance R"), "Ω"], ["p", L("Puissance P", "Power P"), "W"]];
    function draw() {
      F = [["u", L("Tension U", "Voltage U"), "V"], ["i", L("Courant I", "Current I"), "A"], ["r", L("Résistance R", "Resistance R"), "Ω"], ["p", L("Puissance P", "Power P"), "W"]];
      var keep = {}; $$("input", box).forEach(function (i) { keep[i.id] = i.value; });
      box.innerHTML = '<div class="tool-io">' + F.map(function (f) {
        return '<div class="field"><label for="ohm-' + f[0] + '">' + C.esc(f[1]) + " <small>(" + f[2] + ')</small></label><input id="ohm-' + f[0] + '" inputmode="decimal" placeholder="—"></div>';
      }).join("") + '</div><div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-secondary btn-sm" data-ohm-clear>' + C.esc(L("Effacer", "Clear")) + "</button></div>" +
        '<div class="readout" aria-live="polite"></div>';
      Object.keys(keep).forEach(function (k) { var i = $("#" + k, box); if (i) i.value = keep[k]; });
      calc();
    }
    function calc() {
      var v = {}; F.forEach(function (f) { v[f[0]] = num($("#ohm-" + f[0], box).value); });
      var known = F.filter(function (f) { return !isNaN(v[f[0]]); }).map(function (f) { return f[0]; });
      var out = $(".readout", box);
      if (known.length !== 2) { out.innerHTML = "<span>" + C.esc(L("Renseignez exactement deux valeurs : les deux autres sont calculées.", "Fill in exactly two values: the other two are calculated.")) + "</span>"; return; }
      var u = v.u, i = v.i, r = v.r, p = v.p, k = known.join("");
      if (k === "ui") { r = u / i; p = u * i; } else if (k === "ur") { i = u / r; p = u * u / r; } else if (k === "up") { i = p / u; r = u * u / p; }
      else if (k === "ir") { u = i * r; p = i * i * r; } else if (k === "ip") { u = p / i; r = p / (i * i); } else if (k === "rp") { u = Math.sqrt(p * r); i = Math.sqrt(p / r); }
      out.innerHTML = "<span>U</span><strong>" + C.esc(si(u, "V")) + "</strong><span>I</span><strong>" + C.esc(si(i, "A")) + "</strong><span>R</span><strong>" + C.esc(si(r, "Ω")) + "</strong><span>P</span><strong>" + C.esc(si(p, "W")) + "</strong>";
    }
    box.addEventListener("input", calc);
    box.addEventListener("click", function (e) { if (e.target.closest("[data-ohm-clear]")) { $$("input", box).forEach(function (i) { i.value = ""; }); calc(); } });
    draw(); C.on("lang", draw);
  }

  /* ---------- Code couleur des résistances ---------- */
  var COL = [
    { k: "black", fr: "Noir", en: "Black", hex: "#1B1B1B", d: 0, m: 1 }, { k: "brown", fr: "Marron", en: "Brown", hex: "#7A4419", d: 1, m: 10, tol: 1 },
    { k: "red", fr: "Rouge", en: "Red", hex: "#D1332E", d: 2, m: 100, tol: 2 }, { k: "orange", fr: "Orange", en: "Orange", hex: "#F07C1B", d: 3, m: 1e3 },
    { k: "yellow", fr: "Jaune", en: "Yellow", hex: "#F5C518", d: 4, m: 1e4 }, { k: "green", fr: "Vert", en: "Green", hex: "#2E8B3E", d: 5, m: 1e5, tol: 0.5 },
    { k: "blue", fr: "Bleu", en: "Blue", hex: "#1F63C6", d: 6, m: 1e6, tol: 0.25 }, { k: "violet", fr: "Violet", en: "Violet", hex: "#7B3FB0", d: 7, m: 1e7, tol: 0.1 },
    { k: "grey", fr: "Gris", en: "Grey", hex: "#8E959C", d: 8, m: 1e8, tol: 0.05 }, { k: "white", fr: "Blanc", en: "White", hex: "#F4F4F4", d: 9, m: 1e9 },
    { k: "gold", fr: "Or", en: "Gold", hex: "#C9A227", m: 0.1, tol: 5 }, { k: "silver", fr: "Argent", en: "Silver", hex: "#BCC2C8", m: 0.01, tol: 10 }
  ];
  function initResistor() {
    var box = $("#resistor-tool"); if (!box) return;
    var bands = 4, sel = { b1: "yellow", b2: "violet", b3: "black", mul: "red", tol: "gold" };
    function colorsFor(role) {
      return COL.filter(function (c) {
        if (role === "mul") return c.m != null;
        if (role === "tol") return c.tol != null;
        if (role === "b1") return c.d != null && c.d > 0;
        return c.d != null;
      });
    }
    function selectHtml(role, label) {
      return '<div class="field"><label for="rz-' + role + '">' + C.esc(label) + '</label><select id="rz-' + role + '">' + colorsFor(role).map(function (c) {
        return '<option value="' + c.k + '"' + (sel[role] === c.k ? " selected" : "") + ">" + C.esc(L(c.fr, c.en)) + (role === "tol" ? " (±" + fmt(c.tol) + " %)" : role === "mul" ? " (×" + fmt(c.m) + ")" : " (" + c.d + ")") + "</option>";
      }).join("") + "</select></div>";
    }
    function draw() {
      var roles = bands === 4 ? [["b1", L("1er anneau", "1st band")], ["b2", L("2e anneau", "2nd band")], ["mul", L("Multiplicateur", "Multiplier")], ["tol", L("Tolérance", "Tolerance")]]
        : [["b1", L("1er anneau", "1st band")], ["b2", L("2e anneau", "2nd band")], ["b3", L("3e anneau", "3rd band")], ["mul", L("Multiplicateur", "Multiplier")], ["tol", L("Tolérance", "Tolerance")]];
      box.innerHTML = '<div class="opt-grid" style="margin-bottom:16px" role="radiogroup" aria-label="' + C.esc(L("Nombre d’anneaux", "Number of bands")) + '">' +
        [4, 5].map(function (n) { return '<label class="opt"><input type="radio" name="rz-n" value="' + n + '"' + (n === bands ? " checked" : "") + "><span>" + n + " " + C.esc(L("anneaux", "bands")) + "</span></label>"; }).join("") + "</div>" +
        '<div class="bands"><div class="resistor"><div class="resistor-body" aria-hidden="true"></div></div></div>' +
        '<div class="tool-io" style="grid-template-columns:repeat(' + roles.length + ',minmax(0,1fr))">' + roles.map(function (r) { return selectHtml(r[0], r[1]); }).join("") + "</div>" +
        '<div class="readout" aria-live="polite"></div>';
      calc();
    }
    function get(k) { return COL.filter(function (c) { return c.k === k; })[0]; }
    function fmtOhm(v) { return v >= 1e6 ? fmt(v / 1e6, 4) + " MΩ" : v >= 1e3 ? fmt(v / 1e3, 4) + " kΩ" : fmt(v, 4) + " Ω"; }
    function calc() {
      ["b1", "b2", "b3", "mul", "tol"].forEach(function (r) { var s = $("#rz-" + r, box); if (s) sel[r] = s.value; });
      var digits = bands === 4 ? "" + get(sel.b1).d + get(sel.b2).d : "" + get(sel.b1).d + get(sel.b2).d + get(sel.b3).d;
      var v = parseInt(digits, 10) * get(sel.mul).m, tol = get(sel.tol).tol;
      var order = bands === 4 ? ["b1", "b2", "mul", "tol"] : ["b1", "b2", "b3", "mul", "tol"];
      $(".resistor-body", box).innerHTML = order.map(function (r, i) { var c = get(sel[r]); return '<i style="background:' + c.hex + (c.k === "white" ? ";box-shadow:inset 0 0 0 1px #c9c9c9" : "") + (i === order.length - 1 ? ";margin-left:14px" : "") + '"></i>'; }).join("");
      $(".readout", box).innerHTML = "<span>" + C.esc(L("Valeur", "Value")) + "</span><strong>" + C.esc(fmtOhm(v)) + "</strong><span>" + C.esc(L("Tolérance", "Tolerance")) + "</span><strong>± " + C.esc(fmt(tol)) + " %</strong><span>" +
        C.esc(L("Plage", "Range")) + "</span><strong style=\"font-size:1.15rem\">" + C.esc(fmtOhm(v * (1 - tol / 100)) + " – " + fmtOhm(v * (1 + tol / 100))) + "</strong>";
    }
    box.addEventListener("change", function (e) {
      if (e.target.name === "rz-n") { bands = +e.target.value; if (bands === 5 && sel.tol === "gold") sel.tol = "brown"; draw(); return; }
      calc();
    });
    draw(); C.on("lang", draw);
  }

  /* ---------- Indice de protection IP (IEC 60529) ---------- */
  var IP1 = [
    { fr: "Non protégé.", en: "Not protected." },
    { fr: "Protégé contre les corps solides de plus de 50 mm (ex. le dos de la main).", en: "Protected against solid objects over 50 mm (e.g. the back of a hand)." },
    { fr: "Protégé contre les corps solides de plus de 12,5 mm (ex. les doigts).", en: "Protected against solid objects over 12.5 mm (e.g. fingers)." },
    { fr: "Protégé contre les corps solides de plus de 2,5 mm (ex. outils, gros fils).", en: "Protected against solid objects over 2.5 mm (e.g. tools, thick wires)." },
    { fr: "Protégé contre les corps solides de plus de 1 mm (ex. fils fins, vis).", en: "Protected against solid objects over 1 mm (e.g. thin wires, screws)." },
    { fr: "Protégé contre les poussières : entrée limitée, sans dépôt nuisible.", en: "Dust-protected: limited ingress, no harmful deposit." },
    { fr: "Totalement étanche à la poussière.", en: "Completely dust-tight." }
  ];
  var IP2 = [
    { fr: "Non protégé.", en: "Not protected." },
    { fr: "Protégé contre les chutes verticales de gouttes d’eau.", en: "Protected against vertically falling water drops." },
    { fr: "Protégé contre les gouttes d’eau, appareil incliné jusqu’à 15°.", en: "Protected against water drops when tilted up to 15°." },
    { fr: "Protégé contre l’eau en pluie (jusqu’à 60° de la verticale).", en: "Protected against spraying water (up to 60° from vertical)." },
    { fr: "Protégé contre les projections d’eau de toutes directions.", en: "Protected against splashing water from any direction." },
    { fr: "Protégé contre les jets d’eau.", en: "Protected against water jets." },
    { fr: "Protégé contre les jets d’eau puissants.", en: "Protected against powerful water jets." },
    { fr: "Protégé contre l’immersion temporaire (jusqu’à 1 m).", en: "Protected against temporary immersion (up to 1 m)." },
    { fr: "Protégé contre l’immersion prolongée, dans les conditions définies par le fabricant.", en: "Protected against continuous immersion, under conditions set by the manufacturer." },
    { fr: "Protégé contre les jets d’eau à haute pression et haute température (9K).", en: "Protected against high-pressure, high-temperature water jets (9K)." }
  ];
  function initIP() {
    var box = $("#ip-tool"); if (!box) return;
    var a = 6, b = 5;
    function draw() {
      box.innerHTML = '<div class="tool-io" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div class="field"><label for="ip-code">' + C.esc(L("Code IP", "IP code")) + '</label><input id="ip-code" value="IP' + a + (b === 9 ? "9K" : b) + '" autocomplete="off"></div>' +
        '<div class="field"><label for="ip-a">' + C.esc(L("1er chiffre : solides", "1st digit: solids")) + '</label><select id="ip-a">' + IP1.map(function (_, i) { return '<option value="' + i + '"' + (i === a ? " selected" : "") + ">" + i + "</option>"; }).join("") + "</select></div>" +
        '<div class="field"><label for="ip-b">' + C.esc(L("2e chiffre : liquides", "2nd digit: liquids")) + '</label><select id="ip-b">' + IP2.map(function (_, i) { return '<option value="' + i + '"' + (i === b ? " selected" : "") + ">" + (i === 9 ? "9K" : i) + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="ip-out" aria-live="polite"></div>';
      out();
    }
    function out() {
      $(".ip-out", box).innerHTML = '<div class="ip-card"><strong>' + C.esc(L("Solides — ", "Solids — ") + a) + "</strong>" + C.esc(T(IP1[a])) + '</div><div class="ip-card"><strong>' + C.esc(L("Liquides — ", "Liquids — ") + (b === 9 ? "9K" : b)) + "</strong>" + C.esc(T(IP2[b])) + "</div>";
    }
    box.addEventListener("change", function (e) {
      if (e.target.id === "ip-a") a = +e.target.value; else if (e.target.id === "ip-b") b = +e.target.value; else return;
      $("#ip-code", box).value = "IP" + a + (b === 9 ? "9K" : b); out();
    });
    box.addEventListener("input", function (e) {
      if (e.target.id !== "ip-code") return;
      var m = /ip\s*([0-6x])\s*([0-9x])(k?)/i.exec(e.target.value);
      if (!m) return;
      if (m[1].toLowerCase() !== "x") a = +m[1];
      if (m[2].toLowerCase() !== "x") b = +m[2];
      $("#ip-a", box).value = a; $("#ip-b", box).value = b; out();
    });
    draw(); C.on("lang", draw);
  }

  /* ---------- Quiz du Permis Réussi ---------- */
  function initQuiz() {
    var box = $("#quiz"); if (!box) return;
    var Q = ((D.permis || {}).quiz) || [], i = 0, score = 0, answered = false;
    function opts(q) { return Array.isArray(q.options) ? q.options : T(q.options); }
    function draw() {
      if (i >= Q.length) {
        box.innerHTML = '<div class="quiz-top"><span>' + C.esc(L("Résultat", "Result")) + '</span></div><h3>' + C.esc(L("Votre score : ", "Your score: ") + score + " / " + Q.length) + "</h3><p>" +
          C.esc(score === Q.length ? L("Excellent départ ! Le Permis Réussi vous emmènera jusqu’à l’examen.", "Great start! Le Permis Réussi will take you all the way to the exam.") : L("Un bon début. La plateforme complète vous fera progresser pas à pas.", "A good start. The full platform will help you progress step by step.")) +
          '</p><div class="btn-row"><a class="btn btn-primary" href="#liste-attente">' + C.esc(L("Être prévenu du lancement", "Get notified at launch")) + '</a><button type="button" class="btn btn-secondary" data-quiz-restart>' + C.esc(L("Recommencer", "Start again")) + "</button></div>";
        return;
      }
      var q = Q[i]; answered = false;
      box.innerHTML = '<div class="quiz-top"><span>' + C.esc(L("Question ", "Question ") + (i + 1) + " / " + Q.length) + "</span><span>" + C.esc(L("Score : ", "Score: ") + score) + '</span></div><div class="quiz-bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div>' +
        "<h3>" + C.esc(T(q.q)) + '</h3><div class="quiz-options">' + opts(q).map(function (o, k) {
          return '<button type="button" data-quiz-opt="' + k + '"><span class="key">' + "ABC"[k] + "</span>" + C.esc(o) + "</button>";
        }).join("") + '</div><div data-quiz-after></div>';
    }
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-quiz-restart]")) { i = 0; score = 0; draw(); return; }
      if (e.target.closest("[data-quiz-next]")) { i++; draw(); var h = $("h3", box); h && h.focus && h.setAttribute("tabindex", "-1"); h && h.focus(); return; }
      var b = e.target.closest("[data-quiz-opt]"); if (!b || answered) return;
      answered = true;
      var q = Q[i], k = +b.getAttribute("data-quiz-opt");
      if (k === q.answer) score++;
      $$("[data-quiz-opt]", box).forEach(function (x) { var n = +x.getAttribute("data-quiz-opt"); x.disabled = true; if (n === q.answer) x.classList.add("good"); else if (n === k) x.classList.add("bad"); });
      $("[data-quiz-after]", box).innerHTML = '<div class="quiz-explain"><strong>' + C.esc(k === q.answer ? L("Bonne réponse. ", "Correct. ") : L("Pas tout à fait. ", "Not quite. ")) + "</strong>" + C.esc(T(q.explain)) +
        '</div><div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-primary" data-quiz-next>' + C.esc(i === Q.length - 1 ? L("Voir mon score", "See my score") : L("Question suivante", "Next question")) + "</button></div>";
      $("[data-quiz-next]", box).focus();
    });
    draw(); C.on("lang", draw);
  }

  function init() { initConfigurator(); initConverter(); initOhm(); initResistor(); initIP(); initQuiz(); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();

/* Outils : un seul outil ouvert à la fois, choisi dans la grille ; les liens outils.html#factures restent valables */
(function toolPicker() {
  const grid = document.querySelector("[data-tool-grid]"), view = document.getElementById("outil-ouvert");
  if (!grid || !view) return;
  const tools = Array.from(view.querySelectorAll(".tool[id]")), ids = tools.map(t => t.id);
  const smooth = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function show(id, scroll) {
    const ok = ids.indexOf(id) >= 0;
    view.hidden = !ok;
    tools.forEach(t => { t.hidden = t.id !== id; });
    grid.querySelectorAll("[data-open]").forEach(a => { if (a.dataset.open === id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    if (!ok) return;
    window.dispatchEvent(new Event("resize"));
    if (scroll) {
      const h = document.getElementById(id).querySelector("h2");
      view.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
  }
  grid.addEventListener("click", e => {
    const a = e.target.closest("[data-open]"); if (!a) return;
    e.preventDefault(); history.pushState(null, "", "#" + a.dataset.open); show(a.dataset.open, true);
  });
  view.querySelector("[data-close-tool]").addEventListener("click", () => {
    history.pushState(null, "", location.pathname + location.search); show(null);
    document.getElementById("choisir").scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  });
  addEventListener("hashchange", () => show(location.hash.slice(1), true));
  addEventListener("popstate", () => show(location.hash.slice(1), false));
  if (location.hash) setTimeout(() => show(location.hash.slice(1), true), 60);
})();
