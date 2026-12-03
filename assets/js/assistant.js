/* =====================================================================
   COLIN H-TECH — Assistant du site
   Oriente les visiteurs : répond aux questions, propose les bonnes pages,
   fait défiler jusqu'à la bonne section et propose une visite guidée.
   Mode "local" (par défaut) : base de connaissances intégrée, gratuite.
   Mode "ollama" : ton modèle Ollama répond, avec le contenu du site en
   contexte. Mode "api" : serveur au choix (ex. fonction Netlify fournie).
   En cas de panne du modèle, l'assistant repasse en mode local.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CHT; if (!C) return;
  var CFG = window.SITE_CONFIG || {}, D = window.SITE_DATA || {};
  var SHOP = !!CFG.shop;   // false : pas de tarifs, de formations payantes ni de panier
  function nq(s) { return SHOP || typeof s !== "string" ? s : s.replace("Tarif sur devis ; comptez", "Comptez").replace("Priced on quote; allow", "Allow").replace(/ Sur devis\.$/, "").replace(/ On quote\.$/, ""); }
  var doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  var forced = null;
  function AL() { return forced || C.lang; }
  function L(fr, en) { return AL() === "en" ? en : fr; }
  function TT(v) { return C.tIn(v, AL()); }
  function detectLang(text) {
    var q = " " + C.norm(text) + " ", en = 0, fr = 0;
    ["how", "what", "where", "when", "which", "who", "do you", "can i", "can you", "is ", "are ", "the ", "your", "much", "price", "website", "need", "want", "speak", "english", "hello", "hi ", "thanks", "course", "quote", "contact you", "help"].forEach(function (w) { if (q.indexOf(" " + w) > -1) en++; });
    ["comment", "quel", "quelle", "combien", "est-ce", "vous", "votre", "vos", "je ", "j ", "un ", "une ", "le ", "la ", "les ", "des ", "pour", "avec", "bonjour", "merci", "site web", "prix", "tarif", "parlez", "francais", "devis"].forEach(function (w) { if (q.indexOf(" " + w) > -1) fr++; });
    if (/[éèêàùçôîœ]/.test(String(text).toLowerCase())) fr += 2;
    return en > fr ? "en" : fr > en ? "fr" : C.lang;
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  var panel = $("#ai-panel"), log, input, chips;
  if (!panel) return;
  log = $(".ai-log", panel); input = $(".ai-form input", panel); chips = $(".ai-chips", panel);
  var ai = CFG.ai || {}, provider = ai.provider || "local", degraded = false;
  var history = [];
  try { history = JSON.parse(ss("chtech.ai.log") || "[]") || []; } catch (e) { history = []; }

  /* ---------- Connaissances du site ---------- */
  var c = CFG.contact || {};
  function offersText() {
    return (D.offers || []).map(function (o) { return "• " + TT(o.name) + (AL() === "en" ? ": from " : " : à partir de ") + C.price(o.price); }).join("\n");
  }
  function coursesText() {
    return (D.formations || []).map(function (f) { return "• " + TT(f.title) + " — " + C.price(f.price) + (f.hours ? ", " + f.hours + " h" : ""); }).join("\n");
  }
  function pinned() { return (D.news || []).filter(function (n) { return n.pinned; })[0] || (D.news || [])[0]; }
  var A = {
    services: { label: function () { return L("Nos services", "Our services"); }, href: "services.html" },
    prices: SHOP ? { label: function () { return L("Voir les tarifs", "See pricing"); }, href: "services.html#tarifs" } : { label: function () { return L("Nos services", "Our services"); }, href: "services.html" },
    quote: { label: function () { return SHOP ? L("Demander un devis", "Request a quote") : L("Nous contacter", "Contact us"); }, href: "contact.html?sujet=devis" },
    builder: { label: function () { return L("Configurer mon projet", "Build my project brief"); }, href: "outils.html#configurateur" },
    courses: { label: function () { return L("Voir les formations", "See the courses"); }, href: "formations.html" },
    projects: { label: function () { return L("Voir les réalisations", "See our projects"); }, href: "realisations.html" },
    permis: { label: function () { return L("Le Permis Réussi", "Le Permis Réussi"); }, href: "le-permis-reussi.html" },
    waitlist: { label: function () { return L("Être prévenu du lancement", "Get notified at launch"); }, href: "le-permis-reussi.html#liste-attente" },
    contact: { label: function () { return L("Page contact", "Contact page"); }, href: "contact.html" },
    map: { label: function () { return L("Voir la carte", "See the map"); }, href: "contact.html#carte" },
    tools: { label: function () { return L("Outils gratuits", "Free tools"); }, href: "outils.html" },
    news: { label: function () { return L("Toutes les annonces", "All announcements"); }, href: "annonces.html" },
    about: { label: function () { return L("L’entreprise", "The company"); }, href: "entreprise.html" },
    privacy: { label: function () { return L("Confidentialité", "Privacy"); }, href: "confidentialite.html" },
    terms: { label: function () { return L("Conditions générales", "Terms & conditions"); }, href: "conditions.html" },
    faq: { label: function () { return L("Questions fréquentes", "FAQ"); }, href: "index.html#faq" },
    wa: { label: function () { return "WhatsApp"; }, href: function () { return C.wa(C.ui("waHello")); }, ext: true },
    mail: { label: function () { return L("Écrire un e-mail", "Send an e-mail"); }, href: function () { return "mailto:" + c.email; }, ext: true },
    call: { label: function () { return L("Appeler", "Call"); }, href: function () { return "tel:" + String(c.phone || "").replace(/\s/g, ""); }, ext: true },
    cv: { label: function () { return L("Créer mon CV", "Build my CV"); }, href: "cv.html" },
    letter: { label: function () { return L("Écrire ma lettre de motivation", "Write my cover letter"); }, href: "cv.html#createur" },
    invoice: { label: function () { return L("Factures & devis", "Invoices & quotes"); }, href: "outils.html#factures" },
    qr: { label: function () { return L("Générateur de QR code", "QR code generator"); }, href: "outils.html#qr-code" },
    founder: { label: function () { return L("Découvrir le fondateur", "Meet the founder"); }, href: "entreprise.html#fondateur" },
    cvhelp: { label: function () { return L("Faire relire mon CV", "Get my CV reviewed"); }, href: "cv.html#accompagnement" },
    tour: { label: function () { return L("Visite guidée de la page", "Guided tour of this page"); }, act: "tour" },
    search: { label: function () { return L("Rechercher sur le site", "Search the site"); }, act: "search" },
    cart: { label: function () { return L("Ouvrir le panier", "Open the cart"); }, act: "cart" },
    toEN: { label: function () { return "English version"; }, act: "lang-en" },
    toFR: { label: function () { return "Version française"; }, act: "lang-fr" }
  };
  function svcLink(id) { return { label: function () { var g = (D.services || []).filter(function (x) { return x.id === id; })[0]; return g ? TT(g.title) : id; }, href: "services.html#" + id }; }

  var INTENTS = [
    { id: "greet", kw: ["bonjour", "salut", "bonsoir", "coucou", "hello", "hi", "hey", "good morning"], weight: .5,
      a: function () { return [SHOP ? L("Bonjour ! Je suis l’assistant de COLIN H-TECH. Je peux vous orienter vers nos services et tarifs, les formations, les réalisations, Le Permis Réussi 2027 ou nos coordonnées. Que cherchez-vous ?",
        "Hello! I’m the COLIN H-TECH assistant. I can guide you to our services and pricing, courses, projects, Le Permis Réussi 2027 or our contact details. What are you looking for?") : L("Bonjour ! Je suis l’assistant de COLIN H-TECH. Je peux vous orienter vers nos services, les réalisations, les outils gratuits, Le Permis Réussi 2027 ou nos coordonnées. Que cherchez-vous ?", "Hello! I’m the COLIN H-TECH assistant. I can guide you to our services, projects, free tools, Le Permis Réussi 2027 or our contact details. What are you looking for?"), ["services", "prices", "courses", "tour"]]; } },
    { id: "thanks", kw: ["merci", "thanks", "thank you", "parfait", "super", "genial", "top", "cool"], weight: .5,
      a: function () { return [L("Avec plaisir ! Autre chose ?", "My pleasure! Anything else?"), ["quote", "wa"]]; } },
    { id: "cv", weight: 1.4, kw: ["cv", "curriculum", "resume", "candidature", "postuler", "lettre de motivation", "lettre", "cover letter", "job application", "apply", "relecture", "relire", "corriger mon cv", "accompagnement", "coaching", "cv review", "review my cv", "proofread", "proofreading"],
      a: function (q) {
        var base = L("Notre créateur de CV est gratuit : il vous guide étape par étape selon votre métier, propose 5 modèles professionnels et une lettre de motivation, et télécharge le tout en PDF. Vos données restent sur votre appareil.",
          "Our CV builder is free: it guides you step by step for your field, offers 5 professional templates and a cover letter, and downloads everything as a PDF. Your data stays on your device.");
        var ex = (D.extras || []).map(function (x) { return TT(x.title) + L(" : ", ": ") + C.price(x.price); }).join(" · ");
        if (SHOP && ex && /(^|[^a-z])(prix|tarif|tarifs|cout|coute|combien|price|cost|much|review|proofread|proofreading|relecture|relire|accompagnement|coaching|aide|help)([^a-z]|$)/.test(q || "")) base += " " + L("Besoin d’un regard professionnel ? ", "Want a professional eye? ") + ex + ".";
        return [base, ["cv", "letter", "cvhelp"]];
      } },
    { id: "invoice", weight: 1.3, kw: ["facture", "factures", "facturer", "facturation", "invoice", "invoices", "communication structuree", "creer un devis", "faire un devis", "modele de devis", "quote template", "tva"],
      a: function () { return [L("Le générateur de factures et devis est gratuit : TVA belge (21, 12, 6 ou 0 %), communication structurée, QR code de paiement et téléchargement en PDF.", "The invoice and quote generator is free: Belgian VAT (21, 12, 6 or 0%), structured reference, payment QR code and PDF download."), ["invoice", "qr"]]; } },
    { id: "qr", weight: 1.3, kw: ["qr", "qr code", "code qr", "qrcode"],
      a: function () { return [L("Créez un QR code gratuit : lien vers un site, carte de contact, accès Wi-Fi ou virement SEPA, à télécharger en PNG ou SVG.", "Create a free QR code: website link, contact card, Wi-Fi access or SEPA transfer, downloadable as PNG or SVG."), ["qr"]]; } },
    { id: "community", weight: 1.3, kw: ["forum", "communaute", "discuter", "discussion", "discussions", "entraide", "membres", "poser une question", "community", "chat", "talk", "discuss"],
      a: function () { return [L("La Communauté est le forum d’entraide du site : posez vos questions et partagez vos conseils sur le permis, le CV et l’emploi, l’automatisme, le web ou la santé. Lire est libre ; pour publier, un compte gratuit suffit. Les messages sont modérés.", "The Community is the site’s mutual-help forum: ask questions and share tips on driving licences, CVs and jobs, automation, web or health. Reading is open to all; a free account is all you need to post. Messages are moderated."),
        [{ label: function () { return L("Ouvrir la Communauté", "Open the Community"); }, href: "communaute.html#forum" }, { label: function () { return L("Créer un compte", "Create an account"); }, href: "compte.html" }]]; } },
    { id: "account", weight: 1.3, kw: ["compte", "mon compte", "inscription", "inscrire", "s inscrire", "connexion", "connecter", "se connecter", "mot de passe", "profil", "pseudo", "account", "sign up", "sign in", "login", "log in", "password", "register"],
      a: function () { return [L("Votre compte gratuit sert à participer à la Communauté (sujets et réponses). Créez-le ou connectez-vous sur la page Mon compte. Votre e-mail n’est jamais affiché ; seul votre pseudo l’est.", "Your free account lets you take part in the Community (topics and replies). Create it or sign in on the My account page. Your e-mail is never shown, only your username."),
        [{ label: function () { return L("Mon compte", "My account"); }, href: "compte.html" }]]; } },
    { id: "reviews", weight: 1.3, kw: ["avis", "avis client", "avis clients", "temoignage", "temoignages", "laisser un avis", "donner mon avis", "note", "satisfait", "review", "reviews", "testimonial", "testimonials", "feedback"],
      a: function () { return [L("Les avis publiés sur le site viennent uniquement de vrais clients : chaque avis est vérifié avant d’être affiché, avec le prénom et l’initiale du nom. Vous avez travaillé avec nous ? Laissez votre avis en une minute.", "The reviews on the site come only from real clients: each one is checked before it is shown, with the first name and initial. Have you worked with us? Leave your review in a minute."),
        [{ label: function () { return L("Laisser un avis", "Leave a review"); }, href: "avis.html#laisser-un-avis" }, { label: function () { return L("Voir les avis", "See the reviews"); }, href: "avis.html#avis" }]]; } },
    { id: "founder", weight: 1.2, kw: ["fondateur", "founder", "colin", "donfack", "tadonkemwa", "qui dirige", "patron", "createur du site", "who runs", "owner"],
      a: function () { return [L("COLIN H-TECH a été fondée par Colin Donfack Tadonkemwa, technicien automaticien et technologue de la santé. Il suit personnellement chaque projet, de l’analyse du besoin à la mise en service.", "COLIN H-TECH was founded by Colin Donfack Tadonkemwa, an automation technician and health technologist. He personally follows every project, from needs analysis to commissioning."), ["founder", "contact"]]; } },
    { id: "auto", kw: ["automatisme", "automate", "automates", "plc", "siemens", "tia", "ladder", "grafcet", "scada", "ihm", "hmi", "wincc", "factory io", "robot", "robotique", "robotics", "schema electrique", "schemas electriques", "armoire", "eplan", "autocad", "iot", "capteur", "capteurs", "sensor", "node-red", "nodered", "regulation", "pid", "instrumentation", "automation", "industriel", "industrial"],
      a: function () { return [L("En automatisme industriel, nous réalisons : programmation PLC (Siemens TIA Portal, Schneider, Beckhoff — Ladder, FBD, ST, SFC), IHM/SCADA, schémas électriques (EPLAN, AutoCAD Electrical), IoT et acquisition de données, robotique, régulation et instrumentation.\nTarif sur devis ; comptez 2 à 5 jours pour un programme PLC.",
        "In industrial automation we deliver: PLC programming (Siemens TIA Portal, Schneider, Beckhoff — Ladder, FBD, ST, SFC), HMI/SCADA, electrical schematics (EPLAN, AutoCAD Electrical), IoT and data acquisition, robotics, process control and instrumentation.\nPriced on quote; allow 2 to 5 days for a PLC program."), [svcLink("automatisme"), "quote", "projects"]]; } },
    { id: "web", kw: ["site", "sites", "site web", "site vitrine", "website", "web", "application", "app", "appli", "dashboard", "tableau de bord", "refonte", "seo", "referencement", "wordpress", "react", "e-commerce", "boutique en ligne", "landing"],
      a: function () { return [!SHOP ? L("Côté web : site vitrine professionnel (livré en une semaine environ), application web ou dashboard, maintenance et optimisation. Décrivez votre projet : nous vous répondons sous 24 h.", "On the web side: a professional showcase website (delivered in about a week), a web app or dashboard, maintenance and optimisation. Describe your project: we reply within 24 hours.") : L("Côté web : site vitrine professionnel dès 300 € (livré en une semaine environ), application web ou dashboard dès 800 €, maintenance et optimisation dès 150 €. Chaque projet commence par un devis clair.",
        "On the web side: a professional showcase website from €300 (delivered in about a week), a web app or dashboard from €800, maintenance and optimisation from €150. Every project starts with a clear quote."), [svcLink("web"), "builder", "quote"]]; } },
    { id: "data", kw: ["data", "donnees", "machine learning", "apprentissage automatique", "ml", "ia", "intelligence artificielle", "ai", "python", "analyse", "analysis", "power bi", "prediction", "predictif", "base de donnees", "sql", "statistique", "visualisation"],
      a: function () { return [!SHOP ? L("En data et logiciel : analyse et visualisation (Pandas, R, Power BI, Plotly), machine learning (modèles prédictifs, détection d’anomalies) et bases de données.", "In data and software: analysis and visualisation (Pandas, R, Power BI, Plotly), machine learning (predictive models, anomaly detection) and databases.") : L("En data et logiciel : analyse et visualisation (Pandas, R, Power BI, Plotly) dès 200 €, machine learning (modèles prédictifs, détection d’anomalies) et bases de données sur devis.",
        "In data and software: analysis and visualisation (Pandas, R, Power BI, Plotly) from €200, machine learning (predictive models, anomaly detection) and databases on quote."), [svcLink("data"), "quote", "projects"]]; } },
    { id: "sante", kw: ["sante", "medical", "medicaux", "medicale", "dispositif", "dispositifs", "iso 13485", "13485", "mdr", "14971", "hopital", "clinique", "maison de repos", "biomedical", "e-health", "ehealth", "health", "medtech", "conformite"],
      a: function () { return [L("En technologies de la santé : maintenance préventive et corrective de dispositifs médicaux avec traçabilité (ISO 13485), audit et mise en conformité (MDR 2017/745, gestion des risques ISO 14971), e-health et dispositifs connectés. Sur devis.",
        "In health technology: preventive and corrective maintenance of medical devices with traceability (ISO 13485), audit and compliance (MDR 2017/745, ISO 14971 risk management), e-health and connected devices. On quote."), [svcLink("sante"), "quote"]]; } },
    { id: "services", kw: ["service", "services", "prestation", "prestations", "que faites", "que proposez", "domaine", "domaines", "expertise", "what do you do", "offer", "offre"],
      a: function () { return [L("Nous intervenons dans 4 domaines : automatisme industriel, développement web & digital, data science & logiciel, et technologies de la santé. Lequel vous intéresse ?",
        "We work in 4 areas: industrial automation, web & digital development, data science & software, and health technology. Which one interests you?"), [svcLink("automatisme"), svcLink("web"), svcLink("data"), svcLink("sante")]]; } },
    { id: "prices", kw: ["prix", "tarif", "tarifs", "cout", "coute", "combien", "budget", "price", "pricing", "cost", "how much", "cher"],
      a: function () { if (!SHOP) return [L("Les tarifs ne sont pas affichés pour le moment. Décrivez votre projet dans le formulaire de contact : nous vous répondons sous 24 h.", "Prices aren’t shown for now. Describe your project in the contact form: we reply within 24 hours."), ["services", "builder", "quote"]]; return [L("Nos tarifs de départ :\n", "Our starting prices:\n") + offersText() + L("\nAutomatisme, santé et machine learning : sur devis, après analyse du besoin.", "\nAutomation, health and machine learning: on quote, after analysing your needs."), ["prices", "builder", "quote"]]; } },
    { id: "quote", kw: ["devis", "quote", "estimation", "estimate", "chiffrer", "commander un site", "lancer un projet", "start a project", "projet en tete"],
      a: function () { return [L((SHOP ? "Pour un devis" : "Pour parler de votre projet") + " : décrivez votre besoin dans le formulaire de contact (réponse sous 24 h), ou préparez votre demande en 1 minute avec le configurateur de projet.",
        (SHOP ? "For a quote" : "To discuss your project") + ": describe your needs in the contact form (reply within 24 hours), or prepare your request in a minute with the project builder."), ["quote", "builder", "wa"]]; } },
    { id: "courses", kw: ["formation", "formations", "cours", "apprendre", "training", "course", "courses", "learn", "tutoriel", "inscription", "inscrire", "certificat", "attestation", "enrol", "enroll"],
      a: function () { if (!SHOP) return [L("Les formations en ligne sont en préparation : suivez les annonces pour être prévenu de leur ouverture.", "Online courses are being prepared: follow the announcements to be told when they open."), ["news", "quote"]]; return [L("Nos formations en ligne (accès à vie) :\n", "Our online courses (lifetime access):\n") + coursesText() + L("\nAjoutez-les au panier depuis la page Formations ; vous recevez le lien d’accès sous 24 h après paiement.", "\nAdd them to the cart from the Courses page; you receive the access link within 24 hours of payment."), ["courses", "cart"]]; } },
    { id: "permis", kw: ["permis", "code de la route", "theorie", "auto-ecole", "auto ecole", "conduire", "conduite", "driving", "driver", "licence", "license", "examen", "exam", "2027", "permis reussi", "perception des risques", "hazard"],
      a: function () { return [L("Le Permis Réussi est notre plateforme pour réussir la théorie du permis B en Belgique : cours illustrés, panneaux, exercices corrigés, examens blancs et perception des risques. Lancement prévu en 2027 — inscrivez-vous pour être prévenu. En attendant, des cours de théorie individuels sont possibles sur demande.",
        "Le Permis Réussi is our platform for passing the Belgian category B theory test: illustrated lessons, road signs, corrected exercises, mock exams and hazard perception. Launch planned for 2027 — sign up to be notified. In the meantime, one-to-one theory lessons are available on request."), ["permis", "waitlist", "contact"]]; } },
    { id: "contact", kw: ["contact", "contacter", "joindre", "email", "e-mail", "mail", "telephone", "tel", "appeler", "numero", "whatsapp", "call", "phone", "reach", "ecrire"],
      a: function () { return [L("Vous pouvez nous joindre par e-mail (" + c.email + "), par téléphone ou WhatsApp (" + c.phone + "). " + TT(c.response) + ".",
        "You can reach us by e-mail (" + c.email + "), by phone or WhatsApp (" + c.phone + "). " + TT(c.response) + "."), ["wa", "mail", "call", "contact"]]; } },
    { id: "where", kw: ["ou etes", "etes ou", "ou vous trouver", "situe", "situes", "localise", "bases", "based", "adresse", "localisation", "zone", "region", "belgique", "bruxelles", "mons", "wallonie", "namur", "charleroi", "carte", "map", "where", "location", "sur site", "deplacement", "distance", "remote"],
      a: function () { return [L("Zone d’intervention : " + TT(c.area) + ". Les projets web et data se font aussi entièrement à distance.", "Service area: " + TT(c.area) + ". Web and data projects can also be run fully remotely."), ["map", "contact"]]; } },
    { id: "time", weight: 1.3, kw: ["delai", "delais", "combien de temps", "rapide", "urgent", "horaire", "horaires", "heures", "ouvert", "disponible", "disponibilite", "how long", "hours", "opening", "available", "deadline"],
      a: function () { return [L("Nous répondons sous 24 h, " + TT(c.hours).toLowerCase() + ". Repères : un site vitrine prend environ une semaine, un programme PLC 2 à 5 jours ; le délai exact figure dans le devis.",
        "We reply within 24 hours, " + TT(c.hours) + ". As a guide: a showcase website takes about a week, a PLC program 2 to 5 days; the exact lead time is in the quote."), ["quote", "wa"]]; } },
    { id: "pay", kw: ["paiement", "payer", "facture", "virement", "paypal", "carte bancaire", "payconiq", "bancontact", "acompte", "payment", "invoice", "pay", "refund", "rembours"],
      a: function () { return [TT((CFG.payments || {}).note) || L("Le paiement se fait sur facture.", "Payment is made on invoice."), ["terms", "contact"]]; } },
    { id: "projects", kw: ["realisation", "realisations", "projet", "projets", "portfolio", "exemple", "exemples", "reference", "references", "travaux", "project", "projects", "example", "work"],
      a: function () { return [L("Quelques réalisations : ligne de tri automatisée (TIA Portal), dashboard IoT industriel (Node-RED, AWS), analyse de données industrielles, détection de fraude bancaire (machine learning), stéganographie d’images et ce site.", "A few projects: automated sorting line (TIA Portal), industrial IoT dashboard (Node-RED, AWS), industrial data analysis, credit card fraud detection (machine learning), image steganography and this website."), ["projects", "quote"]]; } },
    { id: "tools", kw: ["outil", "outils", "calcul", "calculateur", "convertisseur", "conversion", "ohm", "resistance", "resistances", "indice ip", "ip65", "ip67", "tool", "tools", "calculator", "converter", "unite", "unites", "pression", "pressure", "psi", "bar", "temperature", "puissance", "watt", "volt", "tension", "courant", "debit", "convertir", "convert", "couple", "couleur", "colour", "color"],
      a: function () { return [L("Nos outils gratuits : créateur de CV, factures et devis, QR codes, configurateur de projet, convertisseur d’unités industrielles, loi d’Ohm, code couleur des résistances et indice IP.", "Our free tools: CV builder, invoices and quotes, QR codes, project builder, industrial unit converter, Ohm’s law, resistor colour code and IP rating."),
        [{ label: function () { return L("Convertisseur", "Converter"); }, href: "outils.html#convertisseur" }, { label: function () { return L("Loi d’Ohm", "Ohm’s law"); }, href: "outils.html#ohm" }, { label: function () { return L("Résistances", "Resistors"); }, href: "outils.html#resistances" }, { label: function () { return L("Indice IP", "IP rating"); }, href: "outils.html#indice-ip" }]]; } },
    { id: "news", kw: ["annonce", "annonces", "actualite", "actualites", "nouveaute", "nouveautes", "news", "newsletter", "nouveau", "quoi de neuf", "what s new", "update"],
      a: function () { var n = pinned(); return [L("À la une : ", "Top story: ") + (n ? TT(n.title) + ". " + TT(n.text) : ""), ["news", n && n.link ? { label: function () { return TT(n.cta) || L("En savoir plus", "Read more"); }, href: n.link } : "faq"]]; } },
    { id: "about", kw: ["entreprise", "societe", "qui etes", "a propos", "about", "company", "valeur", "valeurs", "methode", "approche", "colin h-tech", "colin h tech"],
      a: function () { return [L("COLIN H-TECH est une structure d’ingénierie polyvalente basée en Belgique : automatisme, web, data et technologies de la santé, avec une méthode en 5 étapes et une réponse sous 24 h.", "COLIN H-TECH is a versatile engineering practice based in Belgium: automation, web, data and health technology, with a 5-step method and replies within 24 hours."), ["about", "services"]]; } },
    { id: "lang", kw: ["anglais", "english", "francais", "french", "langue", "language", "translate", "traduire"],
      a: function () { return [L("Le site existe en français et en anglais : utilisez le sélecteur FR / EN en haut de page, ou le bouton ci-dessous.", "The site is available in French and English: use the FR / EN switch at the top of the page, or the button below."), [C.lang === "en" ? "toFR" : "toEN"]]; } },
    { id: "privacy", kw: ["rgpd", "gdpr", "donnees personnelles", "vie privee", "confidentialite", "cookie", "cookies", "privacy"],
      a: function () { return [L("Vos données servent uniquement à répondre à vos demandes ; le site n’utilise ni publicité ni pistage. Tout est détaillé dans la politique de confidentialité.", "Your data is used only to answer your requests; the site uses no advertising or tracking. Everything is detailed in the privacy policy."), ["privacy"]]; } },
    { id: "legal", kw: ["mentions", "cgv", "conditions", "retractation", "terms", "legal", "garantie"],
      a: function () { return [L("Les conditions de vente (commandes, livraison, rétractation) et les mentions légales sont accessibles en bas de chaque page.", "The terms of sale (orders, delivery, withdrawal) and the legal notice are linked at the bottom of every page."), ["terms", { label: function () { return L("Mentions légales", "Legal notice"); }, href: "mentions-legales.html" }]]; } },
    { id: "help", kw: ["aide", "help", "perdu", "lost", "naviguer", "navigation", "visite", "guide", "tour", "comment ca marche", "how does", "menu", "trouver", "find", "plan du site", "sitemap"],
      a: function () { return [L("Je vous guide : faites la visite de cette page, ou choisissez une rubrique. Astuce : la loupe en haut (ou Ctrl + K) cherche dans tout le site.", "Let me guide you: take a tour of this page, or pick a section. Tip: the magnifier at the top (or Ctrl + K) searches the whole site."), ["tour", "search", "services", "contact"]]; } },
    { id: "assistant", kw: ["ollama", "chatbot", "assistant", "tu es qui", "who are you", "es-tu", "are you"],
      a: function () { return [L("Je suis l’assistant du site. Je réponds à partir du contenu de COLIN H-TECH" + (provider === "ollama" && !degraded ? ", avec un modèle Ollama." : ".") + " Pour une question précise sur votre projet, rien ne vaut un échange direct.", "I’m the site assistant. I answer from COLIN H-TECH’s content" + (provider === "ollama" && !degraded ? ", using an Ollama model." : ".") + " For a specific question about your project, nothing beats talking directly."), ["wa", "contact"]]; } },
    { id: "jobs", weight: 1.3, kw: ["emploi", "job", "jobs", "travail", "recrutement", "recrute", "offre d emploi", "offres d emploi", "chercher du travail", "trouver un emploi", "chercher un emploi", "trouver du travail", "forem", "actiris", "vdab", "hiring", "career", "vacancy", "vacancies", "find a job"],
      a: function () { return [L("Nous ne publions pas d’offres d’emploi, mais vous pouvez créer gratuitement votre CV et votre lettre ici. Pour les offres, consultez le Forem (Wallonie), Actiris (Bruxelles) ou le VDAB (Flandre).", "We don’t publish job offers, but you can build your CV and cover letter here for free. For job offers, check Le Forem (Wallonia), Actiris (Brussels) or VDAB (Flanders)."), ["cv", "letter"]]; } },
    { id: "partner", kw: ["stage", "partenariat", "partnership", "collaborer", "collaboration", "sous-traitance"],
      a: function () { return [L("Pour un partenariat ou une collaboration, écrivez-nous avec quelques mots sur votre projet : nous répondons sous 24 h.", "For a partnership or collaboration, write to us with a few words about your project: we reply within 24 hours."), [{ label: function () { return L("Nous écrire", "Write to us"); }, href: "contact.html?sujet=partenariat" }]]; } }
  ];

  function hasKw(q, k) {
    var e = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-z0-9])" + e + (k.length <= 4 ? "([^a-z0-9]|$)" : "")).test(q);
  }
  function localAnswer(text) {
    var l = forced = detectLang(text);
    try { var r = localAnswerIn(text); r.lang = l; return r; } finally { forced = null; }
  }
  function localAnswerIn(text) {
    var q = C.norm(text), best = null, bestScore = 0;
    INTENTS.forEach(function (it, idx) {
      var s = 0; it.kw.forEach(function (k) { if (hasKw(q, k)) s += k.length > 6 ? 1.5 : 1; });
      s *= it.weight || 1; s -= idx * 0.001;
      if (s > bestScore) { bestScore = s; best = it; }
    });
    // Formation précise ?
    var course = (D.formations || []).filter(function (f) { return /(^|[^a-z])(formation|formations|cours|course|courses|training|apprendre)([^a-z]|$)/.test(q) && C.norm(TT(f.title)).split(" ").some(function (w) { return w.length > 4 && q.indexOf(w) > -1; }); })[0];
    if (course) {
      return { text: TT(course.title) + " — " + C.price(course.price) + (course.hours ? ", " + course.hours + " h" : "") + ". " + TT(course.text),
        actions: [{ label: function () { return L("Voir la formation", "See the course"); }, href: "formations.html#" + course.id }, { label: function () { return L("Ajouter au panier", "Add to cart"); }, act: "add:" + course.id }] };
    }
    if (best && bestScore >= 0.5) { var r = best.a(q); return { text: nq(r[0]), actions: r[1] }; }
    var found = C.search(text, 4);
    if (found.length) {
      return { text: L("Voici ce que j’ai trouvé sur le site :", "Here is what I found on the site:"),
        actions: found.map(function (e) { return { label: function () { return C.t(e.title); }, href: e.url }; }) };
    }
    return { text: L("Je n’ai pas trouvé de réponse précise. Le plus simple est de nous écrire : réponse sous 24 h.", "I couldn’t find a precise answer. The simplest is to write to us: we reply within 24 hours."), actions: ["wa", "contact", "search"] };
  }

  /* ---------- Modèles (Ollama / API) ---------- */
  function siteContext() {
    var lines = [];
    lines.push(L("Tu es l’assistant du site de COLIN H-TECH (ingénierie et solutions digitales, Belgique).", "You are the assistant on the COLIN H-TECH website (engineering and digital solutions, Belgium)."));
    lines.push(L("Règles : réponds dans la langue du visiteur, en 2 à 5 phrases, avec le vouvoiement. N’invente jamais de prix, de délai, de client ou de référence : utilise uniquement les informations ci-dessous, sinon propose de contacter COLIN H-TECH. Pour orienter, ajoute des liens markdown vers les pages du site, par exemple [Demander un devis](contact.html?sujet=devis).",
      "Rules: answer in the visitor’s language, in 2 to 5 sentences. Never invent prices, lead times, clients or references: only use the information below, otherwise suggest contacting COLIN H-TECH. To guide visitors, add markdown links to site pages, e.g. [Request a quote](contact.html?sujet=devis)."));
    lines.push("Contact: " + c.email + ", " + c.phone + " (WhatsApp), " + TT(c.area) + ", " + TT(c.hours) + ", " + TT(c.response) + ".");
    lines.push("PAGES: " + C.pages.map(function (p) { return C.t(p[2]) + " = " + p[0]; }).join("; ") + "; " + C.tools.map(function (p) { return C.t(p[2]) + " = " + p[0]; }).join("; "));
    (D.services || []).forEach(function (g) {
      lines.push(C.t(g.title).toUpperCase() + " (services.html#" + g.id + "): " + g.items.map(function (it) { return C.t(it.title) + " [" + C.t(it.price) + "]: " + C.t(it.text); }).join(" | "));
    });
    lines.push(L("TARIFS DE DÉPART: ", "STARTING PRICES: ") + offersText().replace(/\n/g, "; "));
    lines.push(L("FORMATIONS (accès à vie, lien d’accès sous 24 h après paiement): ", "COURSES (lifetime access, access link within 24 h of payment): ") + coursesText().replace(/\n/g, "; "));
    lines.push(L("RÉALISATIONS: ", "PROJECTS: ") + (D.projects || []).map(function (p) { return C.t(p.title); }).join(", "));
    lines.push(L("MÉTHODE: ", "METHOD: ") + (D.process || []).map(function (p, i) { return (i + 1) + ". " + C.t(p.title); }).join(", "));
    lines.push(L("ANNONCES: ", "NEWS: ") + (D.news || []).map(function (n) { return C.t(n.title) + " (" + n.date + ")"; }).join("; "));
    lines.push(L("OUTILS GRATUITS: créateur de CV et lettre de motivation (cv.html), factures et devis belges avec QR de paiement (outils.html#factures), QR codes (outils.html#qr-code), convertisseur d’unités, loi d’Ohm, résistances, indice IP. Fondateur: Colin Donfack Tadonkemwa (entreprise.html#fondateur).",
      "FREE TOOLS: CV and cover letter builder (cv.html), Belgian invoices and quotes with payment QR (outils.html#factures), QR codes (outils.html#qr-code), unit converter, Ohm’s law, resistors, IP rating. Founder: Colin Donfack Tadonkemwa (entreprise.html#fondateur)."));
    lines.push(L("SERVICES CV PAYANTS (cv.html#accompagnement): ", "PAID CV SERVICES (cv.html#accompagnement): ") + (D.extras || []).map(function (x) { return C.t(x.title) + " — " + C.price(x.price); }).join("; "));
    lines.push(L("LE PERMIS RÉUSSI: plateforme de théorie du permis B en Belgique, lancement en 2027, liste d’attente sur le-permis-reussi.html#liste-attente ; cours de théorie individuels sur demande.", "LE PERMIS RÉUSSI: Belgian category B theory platform launching in 2027, waiting list at le-permis-reussi.html#liste-attente; one-to-one theory lessons on request."));
    lines.push(L("FAQ: ", "FAQ: ") + (D.faq || []).map(function (f) { return C.t(f.q) + " " + C.t(f.a); }).join(" "));
    lines.push(L("Page actuelle du visiteur: ", "Visitor’s current page: ") + location.pathname.split("/").pop());
    return lines.join("\n");
  }
  function withTimeout(p, ms) { return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error("timeout")); }, ms); })]); }
  function modelAnswer(text) {
    var msgs = history.slice(-10).map(function (m) { return { role: m.r === "u" ? "user" : "assistant", content: m.t }; });
    msgs.push({ role: "user", content: text });
    if (provider === "ollama") {
      var o = ai.ollama || {};
      return withTimeout(fetch(String(o.url || "http://localhost:11434").replace(/\/$/, "") + "/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: o.model || "llama3.2", stream: false, options: { temperature: 0.3 }, messages: [{ role: "system", content: siteContext() }].concat(msgs) })
      }).then(function (r) { if (!r.ok) throw new Error("ollama " + r.status); return r.json(); }).then(function (j) { return (j.message || {}).content || ""; }), 45000);
    }
    if (provider === "api") {
      return withTimeout(fetch((ai.api || {}).endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: msgs, context: siteContext(), lang: C.lang })
      }).then(function (r) { if (!r.ok) throw new Error("api " + r.status); return r.json(); }).then(function (j) { return j.reply || ""; }), 30000);
    }
    return Promise.reject(new Error("local"));
  }
  function parseLinks(txt) {
    var actions = [];
    var out = String(txt || "").replace(/\[([^\]]{1,80})\]\(([^)\s]{1,300})\)/g, function (_, label, url) {
      if (/^(https?:\/\/|mailto:|tel:)/i.test(url) || /^[a-z0-9-]+\.html([?#][^\s]*)?$/i.test(url) || /^#[\w-]+$/.test(url)) {
        actions.push({ label: (function (l) { return function () { return l; }; })(label), href: url, ext: /^(https?:|mailto:|tel:)/i.test(url) && url.indexOf(location.host) < 0 });
      }
      return label;
    }).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/^#+\s*/gm, "").trim();
    return { text: out, actions: actions.slice(0, 4) };
  }

  /* ---------- Affichage ---------- */
  function resolve(a) { return typeof a === "string" ? A[a] : a; }
  function actionHtml(list) {
    list = (list || []).filter(function (k, i, all) { return SHOP || (["courses", "cart", "cvhelp"].indexOf(k) < 0 && !(k === "prices" && all.indexOf("services") > -1)); });
    list = (list || []).map(resolve).filter(Boolean);
    if (!list.length) return "";
    return '<div class="msg-actions">' + list.map(function (a) {
      var label = C.esc(typeof a.label === "function" ? a.label() : a.label);
      if (a.act) return '<button type="button" data-ai-act="' + C.esc(a.act) + '">' + label + "</button>";
      var href = typeof a.href === "function" ? a.href() : a.href;
      return '<a href="' + C.esc(href) + '"' + (a.ext || /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : " data-ai-nav") + ">" + label + "</a>";
    }).join("") + "</div>";
  }
  function bubble(role, text, actions) {
    var d = doc.createElement("div");
    d.className = "msg " + (role === "u" ? "user" : "bot");
    d.innerHTML = C.esc(text) + (role === "u" ? "" : actionHtml(actions));
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }
  function remember(r, t, acts) {
    history.push({ r: r, t: t, a: (acts || []).map(function (a) { a = resolve(a); if (!a) return null; return { l: typeof a.label === "function" ? a.label() : a.label, h: typeof a.href === "function" ? a.href() : a.href, x: a.act || "", e: !!a.ext }; }).filter(Boolean) });
    history = history.slice(-30); ss("chtech.ai.log", JSON.stringify(history));
  }
  function replay() {
    log.innerHTML = "";
    history.forEach(function (m) { bubble(m.r, m.t, (m.a || []).map(function (x) { return x.x ? { label: x.l, act: x.x } : { label: x.l, href: x.h, ext: x.e }; })); });
  }
  function greet() {
    var p = C.page, msg;
    var byPage = {
      services: L("Vous êtes sur les services. Je peux vous indiquer le bon service, les tarifs de départ ou lancer votre demande de devis.", "You are on the services page. I can point you to the right service, the starting prices or start your quote request."),
      formations: L("Vous êtes sur les formations. Je peux vous aider à choisir ou ajouter une formation au panier.", "You are on the courses page. I can help you choose or add a course to the cart."),
      outils: L("Vous êtes sur les outils gratuits. Dites-moi ce que vous voulez calculer.", "You are on the free tools page. Tell me what you want to calculate."),
      permis: L("Bienvenue sur Le Permis Réussi (lancement en 2027). Je peux vous inscrire sur la liste d’attente ou répondre à vos questions.", "Welcome to Le Permis Réussi (launching in 2027). I can add you to the waiting list or answer your questions."),
      contact: L("Besoin d’aide pour nous écrire ? Je peux préparer votre demande ou ouvrir WhatsApp.", "Need help writing to us? I can prepare your request or open WhatsApp."),
      cv: L("Je vous aide à faire votre CV : choisissez votre métier à l’étape 1, puis laissez-vous guider. Une question sur une rubrique ? Demandez-moi.", "I can help with your CV: choose your field in step 1, then follow the guide. A question about a section? Just ask.")
    };
    msg = byPage[p] || L("Bonjour ! Je suis l’assistant de COLIN H-TECH. Je vous aide à trouver un service, un tarif, une formation ou nos coordonnées — et je peux vous faire visiter cette page.",
      "Hello! I’m the COLIN H-TECH assistant. I can help you find a service, a price, a course or our contact details — and I can give you a tour of this page.");
    var acts = p === "permis" ? ["waitlist", "tour", "wa"] : p === "formations" ? ["courses", "cart", "tour"] : p === "cv" ? ["cvhelp", "tour"] : ["tour", "cv", "quote"];
    bubble("b", msg, acts); remember("b", msg, acts);
  }
  function drawChips() {
    var list = [
      [L("Tarifs", "Pricing"), L("Quels sont vos tarifs ?", "What are your prices?")],
      [L("Site web", "Website"), L("Je veux un site web", "I want a website")],
      [L("Automatisme", "Automation"), L("Programmation PLC et SCADA", "PLC and SCADA programming")],
      [L("Créer un CV", "Build a CV"), L("Je veux créer mon CV", "I want to build my CV")],
      [L("Formations", "Courses"), L("Quelles formations proposez-vous ?", "Which courses do you offer?")],
      ["Permis 2027", L("C’est quoi Le Permis Réussi ?", "What is Le Permis Réussi?")],
      [L("Contact", "Contact"), L("Comment vous contacter ?", "How can I contact you?")],
      [L("Visite guidée", "Guided tour"), "__tour"]
    ];
    chips.innerHTML = list.map(function (x) { return '<button type="button" data-ask="' + C.esc(x[1]) + '">' + C.esc(x[0]) + "</button>"; }).join("");
  }
  function statusLine() {
    var s = $(".ai-status", panel); if (!s) return;
    var o = ai.ollama || {};
    s.textContent = provider === "ollama" && !degraded ? L("En ligne — Ollama (" + (o.model || "") + ")", "Online — Ollama (" + (o.model || "") + ")")
      : provider === "api" && !degraded ? L("En ligne — IA", "Online — AI") : L("En ligne — réponses immédiates", "Online — instant answers");
  }
  function say(r) { forced = r.lang || null; try { bubble("b", r.text, r.actions); remember("b", r.text, r.actions); } finally { forced = null; } }
  var busy = false;
  function ask(text) {
    text = String(text || "").trim(); if (!text || busy) return;
    if (text === "__tour") { startTour(); return; }
    bubble("u", text); remember("u", text);
    if (provider === "local" || degraded) { var r = localAnswer(text); setTimeout(function () { say(r); }, 220); return; }
    busy = true;
    var wait = doc.createElement("div"); wait.className = "msg bot"; wait.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; log.appendChild(wait); log.scrollTop = log.scrollHeight;
    modelAnswer(text).then(function (raw) {
      wait.remove(); busy = false;
      if (!raw) throw new Error("empty");
      var p = parseLinks(raw);
      var acts = p.actions.length ? p.actions : localAnswer(text).actions;
      bubble("b", p.text, acts); remember("b", p.text, acts);
    }).catch(function () {
      wait.remove(); busy = false; degraded = true; statusLine();
      say(localAnswer(text));
    });
  }

  /* ---------- Navigation guidée ---------- */
  function highlight(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("tour-focus"); setTimeout(function () { el.classList.remove("tour-focus"); }, 2200);
  }
  function samePage(href) {
    var u; try { u = new URL(href, location.href); } catch (e) { return null; }
    var cur = location.pathname.split("/").pop() || "index.html", tgt = u.pathname.split("/").pop() || "index.html";
    if (u.search && u.search !== location.search) return null;
    return cur === tgt ? u.hash : null;
  }
  var tourSteps = [], tourIdx = 0, tourCard = null;
  function startTour() {
    tourSteps = $$("[data-tour]").filter(function (el) { return el.offsetParent !== null; });
    if (!tourSteps.length) { bubble("b", L("Cette page est courte : tout est visible en faisant défiler.", "This page is short: everything is visible as you scroll.")); return; }
    close(); tourIdx = 0; showStep();
  }
  function showStep() {
    $$(".tour-focus").forEach(function (e) { e.classList.remove("tour-focus"); });
    if (tourIdx < 0 || tourIdx >= tourSteps.length) { endTour(); return; }
    var el = tourSteps[tourIdx], parts = (el.getAttribute("data-tour") || "").split("|");
    var head = el.querySelector("h1,h2") || el.querySelector("h3");
    var title = head ? head.textContent.trim() : "";
    if (!tourCard) { tourCard = doc.createElement("div"); tourCard.className = "tour-card"; tourCard.setAttribute("role", "dialog"); tourCard.setAttribute("aria-live", "polite"); doc.body.appendChild(tourCard); }
    tourCard.innerHTML = '<span class="tour-step">' + C.esc(L("Étape ", "Step ") + (tourIdx + 1) + " / " + tourSteps.length) + "</span><h3 style=\"color:#fff;margin:4px 0 0\">" + C.esc(title) + "</h3><p>" + C.esc(C.lang === "en" && parts[1] ? parts[1] : parts[0]) + "</p>" +
      '<div class="btn-row"><button type="button" class="btn btn-outline-light btn-sm" data-tour-act="end">' + C.esc(L("Terminer", "End tour")) + "</button>" +
      (tourIdx > 0 ? '<button type="button" class="btn btn-outline-light btn-sm" data-tour-act="prev">' + C.esc(L("Précédent", "Previous")) + "</button>" : "") +
      '<button type="button" class="btn btn-light btn-sm" data-tour-act="next">' + C.esc(tourIdx === tourSteps.length - 1 ? L("Terminer la visite", "Finish") : L("Suivant", "Next")) + "</button></div>";
    el.classList.add("tour-focus"); el.scrollIntoView({ behavior: "smooth", block: "center" });
    var nb = $('[data-tour-act="next"]', tourCard); nb && nb.focus({ preventScroll: true });
  }
  function endTour() {
    $$(".tour-focus").forEach(function (e) { e.classList.remove("tour-focus"); });
    if (tourCard) { tourCard.remove(); tourCard = null; }
  }
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tour-act]");
    if (t) { var a = t.getAttribute("data-tour-act"); if (a === "next") { tourIdx++; showStep(); } else if (a === "prev") { tourIdx--; showStep(); } else endTour(); }
  });
  doc.addEventListener("keydown", function (e) { if (tourCard && e.key === "Escape") endTour(); });

  /* ---------- Ouverture / fermeture ---------- */
  var launcher = $("#ai-launch");
  function open() {
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); ss("chtech.ai.open", "1");
    if (launcher) launcher.setAttribute("aria-expanded", "true");
    if (!log.children.length) { if (history.length) replay(); else greet(); }
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() {
    panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); ss("chtech.ai.open", "0");
    if (launcher) { launcher.setAttribute("aria-expanded", "false"); }
  }
  if (launcher) launcher.addEventListener("click", function () { panel.classList.contains("open") ? close() : open(); });
  $$("[data-ai-close]", panel).forEach(function (b) { b.addEventListener("click", close); });
  $$("[data-open-ai]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); open(); }); });
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  $(".ai-form", panel).addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; ask(v); });
  panel.addEventListener("click", function (e) {
    var q = e.target.closest("[data-ask]"); if (q) { ask(q.getAttribute("data-ask")); return; }
    var act = e.target.closest("[data-ai-act]");
    if (act) {
      var a = act.getAttribute("data-ai-act");
      if (a === "tour") startTour();
      else if (a === "search") { close(); C.openSearch && C.openSearch(); }
      else if (a === "cart") { close(); C.openCart(); }
      else if (a === "lang-en" || a === "lang-fr") C.setLang(a.slice(5));
      else if (a.indexOf("add:") === 0) { C.addToCart(a.slice(4)); }
      return;
    }
    var nav = e.target.closest("a[data-ai-nav]");
    if (nav) {
      var hash = samePage(nav.getAttribute("href"));
      if (hash !== null) {
        e.preventDefault();
        var el = hash ? doc.getElementById(hash.slice(1)) : doc.body;
        if (window.innerWidth < 700) close();
        highlight(el || doc.body);
        if (hash && window.history.replaceState) window.history.replaceState(null, "", hash);
      } else { ss("chtech.ai.open", "1"); }
    }
  });

  C.on("lang", function () { drawChips(); statusLine(); });
  drawChips(); statusLine();
  if (ss("chtech.ai.open") === "1") open();
  window.CHT.openAssistant = open;
})();
