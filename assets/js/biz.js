/* =====================================================================
   COLIN H-TECH — outils pour indépendants et PME
   1. Générateur de factures et devis (TVA belge, communication
      structurée, QR code de paiement SEPA) — impression en PDF.
   2. Générateur de QR codes (lien, contact, Wi-Fi, paiement).
   Tout se calcule dans le navigateur : rien n'est envoyé.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CHT; if (!C) return;
  var doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function L(fr, en) { return C.lang === "en" ? en : fr; }
  var esc = C.esc, ic = C.icon;
  function num(v) { v = String(v == null ? "" : v).replace(/\s/g, "").replace(",", "."); var n = parseFloat(v); return isNaN(n) ? 0 : n; }
  function money(n) { try { return new Intl.NumberFormat(C.lang === "en" ? "en-GB" : "fr-BE", { style: "currency", currency: "EUR" }).format(n); } catch (e) { return n.toFixed(2) + " €"; } }

  /* ---------- Outils bancaires ---------- */
  function cleanIban(s) { return String(s || "").replace(/\s+/g, "").toUpperCase(); }
  function ibanValid(s) {
    s = cleanIban(s); if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
    var r = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, function (c) { return c.charCodeAt(0) - 55; }), m = 0;
    for (var i = 0; i < r.length; i++) m = (m * 10 + +r[i]) % 97;
    return m === 1;
  }
  function fmtIban(s) { return cleanIban(s).replace(/(.{4})/g, "$1 ").trim(); }
  // Communication structurée belge : 10 chiffres + 2 chiffres de contrôle (modulo 97)
  function ogm(ref) {
    var d = String(ref || "").replace(/\D/g, "");
    if (!d) return "";
    d = ("0000000000" + d).slice(-10);
    var c = 0; for (var i = 0; i < d.length; i++) c = (c * 10 + +d[i]) % 97;
    if (c === 0) c = 97;
    var all = d + (c < 10 ? "0" + c : "" + c);
    return "+++" + all.slice(0, 3) + "/" + all.slice(3, 7) + "/" + all.slice(7) + "+++";
  }
  function epc(o) {
    // EPC069-12 (QR « Girocode ») — lu par les applications bancaires européennes
    return ["BCD", "002", "1", "SCT", (o.bic || "").replace(/\s/g, "").toUpperCase(), String(o.name || "").slice(0, 70), cleanIban(o.iban),
      o.amount > 0 ? "EUR" + o.amount.toFixed(2) : "", "", "", String(o.text || "").slice(0, 140)].join("\n").replace(/\n+$/, "");
  }
  function qrSvg(text, opts) {
    opts = opts || {};
    if (!window.qrcode) return "";
    var q = window.qrcode(0, opts.ecc || "M");
    window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs["UTF-8"];
    q.addData(text, "Byte"); q.make();
    var n = q.getModuleCount(), m = 4, size = n + m * 2, path = "";
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) path += "M" + (c + m) + " " + (r + m) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + " " + size + '" shape-rendering="crispEdges"' + (opts.px ? ' width="' + opts.px + '" height="' + opts.px + '"' : "") + '><rect width="100%" height="100%" fill="' + (opts.bg || "#fff") + '"/><path d="' + path + '" fill="' + (opts.fg || "#000") + '"/></svg>';
  }

  /* =================================================================
     1. FACTURES & DEVIS
     ================================================================= */
  var IKEY = "chtech.invoice.v1";
  function today(d) { var x = new Date(); x.setDate(x.getDate() + (d || 0)); return x.toISOString().slice(0, 10); }
  function blankInv() {
    return { type: "facture", number: new Date().getFullYear() + "-001", date: today(0), due: today(30), franchise: false,
      from: { name: "", address: "", vat: "", email: "", phone: "", iban: "", bic: "" },
      to: { name: "", address: "", vat: "" },
      lines: [{ desc: "", qty: "1", price: "", vat: "21" }],
      notes: "" };
  }
  function initInvoice() {
    var box = $("#invoice-tool"); if (!box) return;
    var S; try { S = JSON.parse(localStorage.getItem(IKEY) || "null"); } catch (e) { S = null; }
    if (!S || !S.from) S = blankInv();
    var t;
    function save() { clearTimeout(t); t = setTimeout(function () { try { localStorage.setItem(IKEY, JSON.stringify(S)); } catch (e) {} }, 250); }
    function get(p) { return p.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
    function set(p, v) { var k = p.split("."), o = S; for (var i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = v; }
    function f(path, label, o) {
      o = o || {}; var v = get(path); v = v == null ? "" : v; var id = "inv-" + path.replace(/\./g, "-");
      var inp = o.area ? '<textarea id="' + id + '" data-bind="' + path + '" rows="' + (o.rows || 2) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : "") + ">" + esc(v) + "</textarea>"
        : '<input id="' + id + '" data-bind="' + path + '" type="' + (o.type || "text") + '" value="' + esc(v) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : "") + (o.mode ? ' inputmode="' + o.mode + '"' : "") + ">";
      return '<div class="field' + (o.full ? " full" : "") + '"><label for="' + id + '">' + esc(label) + "</label>" + inp + "</div>";
    }
    function totals() {
      var by = {}, ht = 0;
      S.lines.forEach(function (l) { var x = num(l.qty) * num(l.price), r = S.franchise ? 0 : num(l.vat); ht += x; by[r] = (by[r] || 0) + x; });
      var tva = 0, rows = Object.keys(by).sort(function (a, b) { return b - a; }).map(function (r) { var v = by[r] * r / 100; tva += v; return { rate: r, base: by[r], vat: v }; });
      return { ht: ht, tva: tva, ttc: ht + tva, rows: rows };
    }
    function form() {
      var isF = S.type === "facture";
      return '<div class="cvb-grid" style="margin-bottom:14px"><div class="field"><label for="inv-type">' + esc(L("Document", "Document")) + '</label><select id="inv-type" data-bind="type"><option value="facture"' + (isF ? " selected" : "") + ">" + esc(L("Facture", "Invoice")) + '</option><option value="devis"' + (!isF ? " selected" : "") + ">" + esc(L("Devis", "Quote")) + "</option></select></div>" +
        f("number", L("Numéro", "Number")) + f("date", L("Date", "Date"), { type: "date" }) + f("due", isF ? L("Échéance", "Due date") : L("Valable jusqu’au", "Valid until"), { type: "date" }) + "</div>" +
        "<h3>" + esc(L("Vous (émetteur)", "You (issuer)")) + '</h3><div class="cvb-grid">' + f("from.name", L("Nom ou entreprise", "Name or company")) + f("from.vat", L("N° d’entreprise / TVA", "Company / VAT number"), { ph: "BE 0123.456.789" }) +
        f("from.address", L("Adresse", "Address"), { area: true, full: true }) + f("from.email", "E-mail", { type: "email" }) + f("from.phone", L("Téléphone", "Phone")) +
        f("from.iban", "IBAN", { ph: "BE68 5390 0754 7034" }) + f("from.bic", L("BIC (facultatif)", "BIC (optional)")) + "</div>" +
        '<h3 style="margin-top:18px">' + esc(L("Client", "Customer")) + '</h3><div class="cvb-grid">' + f("to.name", L("Nom ou entreprise", "Name or company")) + f("to.vat", L("N° TVA (si entreprise)", "VAT number (if business)")) + f("to.address", L("Adresse", "Address"), { area: true, full: true }) + "</div>" +
        '<h3 style="margin-top:18px">' + esc(L("Prestations et produits", "Services and products")) + "</h3>" +
        S.lines.map(function (l, i) {
          return '<div class="entry"><div class="cvb-grid" style="grid-template-columns:1fr 1fr 1fr auto;align-items:end">' + f("lines." + i + ".desc", L("Description", "Description"), { full: true }) +
            f("lines." + i + ".qty", L("Quantité", "Quantity"), { mode: "decimal" }) + f("lines." + i + ".price", L("Prix HTVA (€)", "Price excl. VAT (€)"), { mode: "decimal" }) +
            '<div class="field"><label for="inv-v' + i + '">' + esc(L("TVA", "VAT")) + '</label><select id="inv-v' + i + '" data-bind="lines.' + i + '.vat"' + (S.franchise ? " disabled" : "") + ">" + ["21", "12", "6", "0"].map(function (r) { return '<option value="' + r + '"' + (l.vat === r ? " selected" : "") + ">" + r + " %</option>"; }).join("") + "</select></div>" +
            '<button type="button" class="icon-btn" data-del="' + i + '" aria-label="' + esc(L("Supprimer la ligne", "Delete line")) + '"' + (S.lines.length < 2 ? " disabled" : "") + ">" + ic("trash-2") + "</button></div></div>";
        }).join("") +
        '<button type="button" class="btn btn-secondary btn-sm" data-addline>' + ic("plus") + esc(L("Ajouter une ligne", "Add a line")) + "</button>" +
        '<label class="check" style="margin-top:16px"><input type="checkbox" data-bind="franchise"' + (S.franchise ? " checked" : "") + "><span>" + esc(L("Régime de franchise des petites entreprises (pas de TVA facturée)", "Small business VAT exemption scheme (no VAT charged)")) + "</span></label>" +
        '<div class="cvb-grid" style="margin-top:14px">' + f("notes", L("Conditions et remarques", "Terms and notes"), { area: true, rows: 3, full: true, ph: isF ? L("Paiement à 30 jours. Merci pour votre confiance.", "Payment within 30 days. Thank you for your business.") : L("Devis valable 30 jours.", "Quote valid for 30 days.") }) + "</div>" +
        '<div class="btn-row" style="margin-top:16px"><button type="button" class="btn btn-primary" data-printinv>' + ic("download") + esc(isF ? L("Télécharger la facture en PDF", "Download invoice as PDF") : L("Télécharger le devis en PDF", "Download quote as PDF")) + '</button><button type="button" class="btn btn-ghost" data-newinv>' + esc(L("Nouveau document", "New document")) + "</button></div>" +
        '<p class="muted" style="font-size:.9rem;margin:14px 0 0">' + esc(L("Modèle indicatif : vérifiez les mentions obligatoires avec votre comptable. Vos informations restent dans ce navigateur.", "Indicative template: check the mandatory mentions with your accountant. Your information stays in this browser.")) + "</p>";
    }
    function fdate(s) { if (!s) return ""; try { return new Intl.DateTimeFormat(C.lang === "en" ? "en-GB" : "fr-BE").format(new Date(s + "T12:00:00")); } catch (e) { return s; } }
    function render() {
      var T = totals(), isF = S.type === "facture", com = isF ? ogm(S.number) : "", iv = ibanValid(S.from.iban);
      var qr = isF && iv && T.ttc > 0 && S.from.name ? qrSvg(epc({ name: S.from.name, iban: S.from.iban, bic: S.from.bic, amount: Math.round(T.ttc * 100) / 100, text: com }), { px: 112 }) : "";
      var title = isF ? L("FACTURE", "INVOICE") : L("DEVIS", "QUOTE");
      var lines = S.lines.filter(function (l) { return l.desc || num(l.price); }).map(function (l) {
        var x = num(l.qty) * num(l.price);
        return "<tr><td>" + esc(l.desc) + '</td><td class="r">' + esc(String(l.qty || "")) + '</td><td class="r">' + money(num(l.price)) + '</td><td class="r">' + (S.franchise ? "—" : esc(l.vat) + " %") + '</td><td class="r">' + money(x) + "</td></tr>";
      }).join("") || '<tr><td colspan="5" style="color:#9aa5b1">' + esc(L("Ajoutez une prestation…", "Add a service…")) + "</td></tr>";
      var rows = T.rows.filter(function (r) { return r.base; }).map(function (r) { return "<tr><td>" + esc(L("TVA ", "VAT ") + r.rate + " %") + " (" + esc(L("base ", "base ")) + money(r.base) + ')</td><td class="r">' + money(r.vat) + "</td></tr>"; }).join("");
      return '<article class="doc inv" style="--accent:#0F2A44">' +
        '<div class="inv-top"><div><div class="inv-from">' + (esc(S.from.name) || '<span class="ph">' + esc(L("Votre entreprise", "Your company")) + "</span>") + "</div><div class=\"inv-addr\">" + esc(S.from.address).replace(/\n/g, "<br>") + "</div>" +
        (S.from.vat ? "<div>" + esc(S.from.vat) + "</div>" : "") + (S.from.email ? "<div>" + esc(S.from.email) + "</div>" : "") + (S.from.phone ? "<div>" + esc(S.from.phone) + "</div>" : "") + "</div>" +
        '<div class="inv-title"><h1>' + title + "</h1><div>" + esc(L("N° ", "No. ")) + esc(S.number) + "</div><div>" + esc(L("Date : ", "Date: ")) + fdate(S.date) + "</div><div>" + esc(isF ? L("Échéance : ", "Due: ") : L("Valable jusqu’au : ", "Valid until: ")) + fdate(S.due) + "</div></div></div>" +
        '<div class="inv-to"><small>' + esc(isF ? L("Facturé à", "Billed to") : L("Destinataire", "Prepared for")) + "</small><strong>" + (esc(S.to.name) || '<span class="ph">' + esc(L("Client", "Customer")) + "</span>") + "</strong><div>" + esc(S.to.address).replace(/\n/g, "<br>") + "</div>" + (S.to.vat ? "<div>" + esc(L("TVA : ", "VAT: ")) + esc(S.to.vat) + "</div>" : "") + "</div>" +
        '<table class="inv-lines"><thead><tr><th>' + esc(L("Description", "Description")) + '</th><th class="r">' + esc(L("Qté", "Qty")) + '</th><th class="r">' + esc(L("Prix HTVA", "Price excl. VAT")) + '</th><th class="r">' + esc(L("TVA", "VAT")) + '</th><th class="r">' + esc(L("Total HTVA", "Total excl. VAT")) + "</th></tr></thead><tbody>" + lines + "</tbody></table>" +
        '<div class="inv-sum"><div class="inv-pay">' +
        (isF && S.from.iban ? "<div><strong>" + esc(L("Paiement", "Payment")) + "</strong></div><div>IBAN : " + esc(fmtIban(S.from.iban)) + (iv ? "" : ' <span style="color:#C2413A">(' + esc(L("à vérifier", "check")) + ")</span>") + "</div>" + (S.from.bic ? "<div>BIC : " + esc(S.from.bic) + "</div>" : "") + (com ? "<div>" + esc(L("Communication : ", "Reference: ")) + "<strong>" + esc(com) + "</strong></div>" : "") : "") +
        (qr ? '<div class="inv-qr">' + qr + "<small>" + esc(L("Scannez avec votre application bancaire", "Scan with your banking app")) + "</small></div>" : "") +
        '</div><table class="inv-tot"><tr><td>' + esc(L("Total HTVA", "Total excl. VAT")) + '</td><td class="r">' + money(T.ht) + "</td></tr>" + rows +
        '<tr class="grand"><td>' + esc(L("Total TVAC", "Total incl. VAT")) + '</td><td class="r">' + money(T.ttc) + "</td></tr></table></div>" +
        (S.franchise ? '<p class="inv-mention">' + esc(L("Régime particulier de franchise des petites entreprises.", "Special exemption scheme for small businesses (VAT not applicable).")) + "</p>" : "") +
        (S.notes ? '<p class="inv-notes">' + esc(S.notes).replace(/\n/g, "<br>") + "</p>" : "") +
        (!isF ? '<div class="inv-agree"><div>' + esc(L("Bon pour accord (date et signature) :", "Approved (date and signature):")) + "</div></div>" : "") +
        "</article>";
    }
    var preview;
    function drawPreview() {
      preview.innerHTML = render();
      var w = preview.parentNode.clientWidth - 36, s = Math.min(1, w / 794), d = $(".doc", preview);
      preview.style.transform = "scale(" + s + ")"; preview.parentNode.style.height = (d.scrollHeight * s + 36) + "px";
    }
    function draw() {
      $(".inv-form", box).innerHTML = form(); drawPreview();
    }
    box.innerHTML = '<div class="cvb"><div class="cvb-form"><div class="cvb-body inv-form"></div></div><div class="cvb-preview"><div class="cvb-stage"><div class="cvb-scale"></div></div></div></div>';
    preview = $(".cvb-scale", box);
    var pt;
    box.addEventListener("input", function (e) { var p = e.target.getAttribute("data-bind"); if (!p) return; set(p, e.target.type === "checkbox" ? e.target.checked : e.target.value); save(); clearTimeout(pt); pt = setTimeout(drawPreview, 80); });
    box.addEventListener("change", function (e) { var p = e.target.getAttribute("data-bind"); if (!p) return; set(p, e.target.type === "checkbox" ? e.target.checked : e.target.value); save(); if (p === "type" || p === "franchise") draw(); else drawPreview(); });
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-addline")) { S.lines.push({ desc: "", qty: "1", price: "", vat: "21" }); save(); draw(); }
      else if (b.hasAttribute("data-del")) { S.lines.splice(+b.getAttribute("data-del"), 1); save(); draw(); }
      else if (b.hasAttribute("data-newinv")) { var keep = S.from, n = String(S.number || "").replace(/(\d+)(?!.*\d)/, function (m) { return String(+m + 1).padStart(m.length, "0"); }); S = blankInv(); S.from = keep; S.number = n; save(); draw(); C.toast(L("Nouveau document prêt : vos coordonnées sont conservées.", "New document ready: your details are kept.")); }
      else if (b.hasAttribute("data-printinv")) {
        var ok = S.lines.some(function (l) { return l.desc && num(l.price); });
        if (!S.from.name || !ok) { C.toast(L("Indiquez au moins votre nom et une prestation avec son prix.", "Enter at least your name and one service with its price.")); return; }
        C.printDoc(render().replace(/<span class="ph">[^<]*<\/span>/g, ""), L("Enregistrez au format PDF dans la fenêtre d’impression.", "Choose “Save as PDF” in the print window."));
      }
    });
    draw(); addEventListener("resize", drawPreview); C.on("lang", draw);
  }

  /* =================================================================
     2. QR CODES
     ================================================================= */
  function initQR() {
    var box = $("#qr-tool"); if (!box) return;
    var S = { type: "url", url: "https://", text: "", first: "", last: "", org: "", tel: "", email: "", site: "", ssid: "", pass: "", sec: "WPA", hidden: false, name: "", iban: "", amount: "", msg: "", fg: "#0F2A44" };
    function wifiEsc(s) { return String(s).replace(/([\\;,:"])/g, "\\$1"); }
    function payload() {
      if (S.type === "url") return S.url.trim();
      if (S.type === "text") return S.text;
      if (S.type === "vcard") return ["BEGIN:VCARD", "VERSION:3.0", "N:" + S.last + ";" + S.first + ";;;", "FN:" + (S.first + " " + S.last).trim(), S.org ? "ORG:" + S.org : "", S.tel ? "TEL;TYPE=CELL:" + S.tel : "", S.email ? "EMAIL:" + S.email : "", S.site ? "URL:" + S.site : "", "END:VCARD"].filter(Boolean).join("\n");
      if (S.type === "wifi") return "WIFI:T:" + (S.sec === "nopass" ? "nopass" : S.sec) + ";S:" + wifiEsc(S.ssid) + ";" + (S.sec !== "nopass" ? "P:" + wifiEsc(S.pass) + ";" : "") + (S.hidden ? "H:true;" : "") + ";";
      if (S.type === "pay") return ibanValid(S.iban) && S.name ? epc({ name: S.name, iban: S.iban, amount: Math.round(num(S.amount) * 100) / 100, text: S.msg }) : "";
      return "";
    }
    function inp(k, label, o) { o = o || {}; return '<div class="field' + (o.full ? " full" : "") + '"><label for="qr-' + k + '">' + esc(label) + '</label><input id="qr-' + k + '" data-k="' + k + '" type="' + (o.type || "text") + '" value="' + esc(S[k]) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : "") + "></div>"; }
    function fields() {
      if (S.type === "url") return inp("url", L("Adresse du site", "Website address"), { full: true, ph: "https://" });
      if (S.type === "text") return '<div class="field full"><label for="qr-text">' + esc(L("Texte", "Text")) + '</label><textarea id="qr-text" data-k="text" rows="3">' + esc(S.text) + "</textarea></div>";
      if (S.type === "vcard") return inp("first", L("Prénom", "First name")) + inp("last", L("Nom", "Last name")) + inp("org", L("Entreprise", "Company")) + inp("tel", L("Téléphone", "Phone"), { type: "tel" }) + inp("email", "E-mail", { type: "email" }) + inp("site", L("Site web", "Website"));
      if (S.type === "wifi") return inp("ssid", L("Nom du réseau (SSID)", "Network name (SSID)")) + inp("pass", L("Mot de passe", "Password")) +
        '<div class="field"><label for="qr-sec">' + esc(L("Sécurité", "Security")) + '</label><select id="qr-sec" data-k="sec">' + [["WPA", "WPA / WPA2 / WPA3"], ["WEP", "WEP"], ["nopass", L("Aucune", "None")]].map(function (o) { return '<option value="' + o[0] + '"' + (S.sec === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>";
      return inp("name", L("Bénéficiaire", "Beneficiary")) + inp("iban", "IBAN", { ph: "BE68 5390 0754 7034" }) + inp("amount", L("Montant (€, facultatif)", "Amount (€, optional)")) + inp("msg", L("Communication", "Reference"), { ph: "+++123/4567/89002+++" });
    }
    function draw() {
      var types = [["url", L("Lien", "Link")], ["text", L("Texte", "Text")], ["vcard", L("Carte de contact", "Contact card")], ["wifi", "Wi-Fi"], ["pay", L("Paiement SEPA", "SEPA payment")]];
      box.innerHTML = '<div class="config-grid"><div><div class="opt-grid" role="radiogroup" style="margin-bottom:16px">' + types.map(function (t) { return '<label class="opt"><input type="radio" name="qr-type" value="' + t[0] + '"' + (S.type === t[0] ? " checked" : "") + "><span>" + esc(t[1]) + "</span></label>"; }).join("") + "</div>" +
        '<div class="cvb-grid">' + fields() + '<div class="field"><label for="qr-fg">' + esc(L("Couleur", "Colour")) + '</label><input id="qr-fg" data-k="fg" type="color" value="' + esc(S.fg) + '" style="height:48px;padding:4px"></div></div>' +
        (S.type === "pay" ? '<p class="muted" style="font-size:.9rem;margin-top:12px">' + esc(L("Le QR « paiement » remplit automatiquement le virement dans les applications bancaires compatibles. Vérifiez toujours les informations avant de valider.", "The payment QR pre-fills the transfer in compatible banking apps. Always check the details before confirming.")) + "</p>" : "") +
        '</div><aside class="brief" style="text-align:center"><div class="qr-out"></div><div class="btn-row" style="justify-content:center;margin-top:14px"><button type="button" class="btn btn-primary btn-sm" data-dl="png">' + ic("download") + 'PNG</button><button type="button" class="btn btn-secondary btn-sm" data-dl="svg">SVG</button></div></aside></div>';
      out();
    }
    function out() {
      var p = payload(), o = $(".qr-out", box);
      if (!p || p === "https://") { o.innerHTML = '<p class="muted" style="margin:40px 0">' + esc(S.type === "pay" ? L("Indiquez un bénéficiaire et un IBAN valide.", "Enter a beneficiary and a valid IBAN.") : L("Complétez les champs pour créer votre QR code.", "Fill in the fields to create your QR code.")) + "</p>"; return; }
      o.innerHTML = qrSvg(p, { fg: S.fg, ecc: S.type === "pay" ? "M" : "Q" });
      var sv = $("svg", o); if (sv) { sv.style.width = "100%"; sv.style.maxWidth = "260px"; sv.style.height = "auto"; }
    }
    function download(kind) {
      var p = payload();
      if (!p || p === "https://") { C.toast(S.type === "pay" ? L("Indiquez un bénéficiaire et un IBAN valide.", "Enter a beneficiary and a valid IBAN.") : L("Complétez d’abord les champs du QR code.", "Fill in the QR code fields first.")); return; }
      var svg = qrSvg(p, { fg: S.fg, ecc: S.type === "pay" ? "M" : "Q" }), a = doc.createElement("a");
      if (kind === "svg") { a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); a.download = "qr-code.svg"; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 300); return; }
      var img = new Image(); img.onload = function () {
        var cv = doc.createElement("canvas"); cv.width = cv.height = 1024; var x = cv.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0, 1024, 1024);
        a.href = cv.toDataURL("image/png"); a.download = "qr-code.png"; doc.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 300);
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    box.addEventListener("input", function (e) { var k = e.target.getAttribute("data-k"); if (!k) return; S[k] = e.target.value; out(); });
    box.addEventListener("change", function (e) { if (e.target.name === "qr-type") { S.type = e.target.value; draw(); } else { var k = e.target.getAttribute("data-k"); if (k) { S[k] = e.target.value; out(); } } });
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-dl]"); if (b) download(b.getAttribute("data-dl")); });
    draw(); C.on("lang", draw);
  }

  function init() { initInvoice(); initQR(); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
  window.CHT.qrSvg = qrSvg;
})();
