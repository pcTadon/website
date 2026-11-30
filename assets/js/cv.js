/* =====================================================================
   COLIN H-TECH — créateur de CV et de lettre de motivation
   Parcours guidé par métier, 5 modèles, aperçu en direct, PDF gratuit.
   Les données restent sur l'appareil du visiteur (stockage local).
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CHT; if (!C) return;
  var app = document.getElementById("cv-app"); if (!app) return;
  var doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function L(fr, en) { return C.lang === "en" ? en : fr; }
  var esc = C.esc, ic = C.icon;
  function nl(s) { return esc(s).replace(/\n/g, "<br>"); }
  var KEY = "chtech.cv.v1";

  /* ---------- Contenu d'aide par métier ---------- */
  var SECTORS = [
    { id: "tech", icon: "factory", fr: "Technique & industrie", en: "Technical & industry",
      skills: { fr: ["Lecture de plans et schémas", "Maintenance préventive et corrective", "Automates programmables (PLC)", "Électricité industrielle", "Diagnostic de pannes", "Sécurité au travail (VCA)", "Habilitation électrique (BA4/BA5)", "Outillage et mesures"],
                en: ["Reading plans and schematics", "Preventive and corrective maintenance", "Programmable logic controllers (PLC)", "Industrial electrics", "Fault diagnosis", "Workplace safety (VCA)", "Electrical clearance (BA4/BA5)", "Tools and measurement"] },
      qualities: { fr: ["Rigueur", "Autonomie", "Esprit d’équipe", "Sens de la sécurité", "Réactivité"], en: ["Rigour", "Autonomy", "Team spirit", "Safety awareness", "Responsiveness"] },
      profile: { fr: "Technicien rigoureux, je diagnostique et répare les installations industrielles en garantissant la sécurité et la continuité de la production. Je souhaite mettre mes compétences en maintenance et en automatisme au service d’une équipe exigeante.",
                 en: "A rigorous technician, I diagnose and repair industrial installations while keeping production safe and running. I want to bring my maintenance and automation skills to a demanding team." },
      tips: { fr: ["Indiquez vos habilitations et certificats (VCA, BA4/BA5, permis cariste…).", "Citez les machines, marques et logiciels que vous maîtrisez.", "Chiffrez vos résultats : temps d’arrêt réduit, interventions réalisées."],
              en: ["List your clearances and certificates (VCA, BA4/BA5, forklift licence…).", "Name the machines, brands and software you know.", "Quantify your results: reduced downtime, number of interventions."] } },
    { id: "sante", icon: "heart-pulse", fr: "Santé & soins", en: "Healthcare",
      skills: { fr: ["Soins de base et hygiène", "Prise des paramètres vitaux", "Dossier patient informatisé", "Gestion des urgences", "Accompagnement des patients et des familles", "Respect du secret professionnel", "Travail en équipe pluridisciplinaire", "Premiers secours"],
                en: ["Basic care and hygiene", "Taking vital signs", "Electronic patient records", "Emergency management", "Supporting patients and families", "Professional confidentiality", "Multidisciplinary teamwork", "First aid"] },
      qualities: { fr: ["Empathie", "Écoute", "Calme sous pression", "Discrétion", "Fiabilité"], en: ["Empathy", "Listening", "Calm under pressure", "Discretion", "Reliability"] },
      profile: { fr: "Professionnel(le) de santé à l’écoute, j’accompagne les patients avec bienveillance et rigueur, dans le respect des protocoles d’hygiène et de sécurité. Je souhaite rejoindre une équipe soignante engagée.",
                 en: "A caring healthcare professional, I support patients with kindness and rigour, following hygiene and safety protocols. I would like to join a committed care team." },
      tips: { fr: ["Mentionnez vos agréments et numéros professionnels si votre métier en demande.", "Précisez les services ou les types de patients avec lesquels vous avez travaillé.", "Mettez en avant les formations continues suivies."],
              en: ["Mention your professional registrations if your job requires them.", "Specify the departments or types of patients you have worked with.", "Highlight the continuing training you have completed."] } },
    { id: "it", icon: "code-xml", fr: "Informatique & digital", en: "IT & digital",
      skills: { fr: ["Développement web (HTML, CSS, JavaScript)", "Python", "Bases de données SQL", "Git et GitHub", "Cloud (AWS, Azure)", "Méthodes agiles (Scrum)", "Support utilisateurs", "Cybersécurité de base"],
                en: ["Web development (HTML, CSS, JavaScript)", "Python", "SQL databases", "Git and GitHub", "Cloud (AWS, Azure)", "Agile methods (Scrum)", "User support", "Basic cybersecurity"] },
      qualities: { fr: ["Curiosité", "Logique", "Autonomie", "Esprit d’équipe", "Résolution de problèmes"], en: ["Curiosity", "Logical thinking", "Autonomy", "Team spirit", "Problem solving"] },
      profile: { fr: "Développeur passionné, je conçois des applications fiables et faciles à utiliser, du besoin jusqu’à la mise en production. J’aime apprendre de nouvelles technologies et travailler en équipe agile.",
                 en: "A passionate developer, I build reliable, easy-to-use applications, from requirements to production. I enjoy learning new technologies and working in agile teams." },
      tips: { fr: ["Ajoutez un lien vers votre GitHub ou votre portfolio.", "Classez vos compétences : langages, outils, méthodes.", "Décrivez un projet concret et le résultat obtenu."],
              en: ["Add a link to your GitHub or portfolio.", "Group your skills: languages, tools, methods.", "Describe one concrete project and its result."] } },
    { id: "vente", icon: "shopping-cart", fr: "Commerce & vente", en: "Sales & retail",
      skills: { fr: ["Accueil et conseil client", "Techniques de vente", "Négociation", "Prospection", "Gestion de caisse", "Merchandising", "Outils CRM", "Gestion des réclamations"],
                en: ["Customer welcome and advice", "Sales techniques", "Negotiation", "Prospecting", "Cash handling", "Merchandising", "CRM tools", "Complaint handling"] },
      qualities: { fr: ["Sens du contact", "Persuasion", "Dynamisme", "Résistance au stress", "Orientation résultats"], en: ["People skills", "Persuasion", "Energy", "Stress resistance", "Results-driven"] },
      profile: { fr: "Commercial(e) dynamique, j’aime conseiller les clients et atteindre des objectifs ambitieux. Je mets mon sens du contact et ma persévérance au service de la satisfaction client.",
                 en: "An energetic salesperson, I enjoy advising customers and reaching ambitious targets. I put my people skills and perseverance at the service of customer satisfaction." },
      tips: { fr: ["Chiffrez vos résultats : chiffre d’affaires, objectifs atteints, panier moyen.", "Citez les produits ou secteurs que vous connaissez.", "Mettez en avant les langues parlées avec les clients."],
              en: ["Quantify your results: turnover, targets met, average basket.", "Name the products or sectors you know.", "Highlight the languages you use with customers."] } },
    { id: "admin", icon: "file-text", fr: "Administration & bureau", en: "Office & administration",
      skills: { fr: ["Suite Office (Word, Excel, Outlook)", "Accueil physique et téléphonique", "Gestion d’agenda", "Classement et archivage", "Facturation", "Rédaction de courriers", "Encodage de données", "Organisation de réunions"],
                en: ["Office suite (Word, Excel, Outlook)", "Front desk and phone reception", "Diary management", "Filing and archiving", "Invoicing", "Letter writing", "Data entry", "Meeting organisation"] },
      qualities: { fr: ["Organisation", "Discrétion", "Précision", "Polyvalence", "Aisance relationnelle"], en: ["Organisation", "Discretion", "Accuracy", "Versatility", "Interpersonal ease"] },
      profile: { fr: "Assistant(e) organisé(e) et polyvalent(e), je gère l’accueil, l’agenda et le suivi administratif avec précision. Je souhaite apporter mon sens de l’organisation à une équipe dynamique.",
                 en: "An organised, versatile assistant, I handle reception, diaries and administrative follow-up with precision. I want to bring my organisational skills to a dynamic team." },
      tips: { fr: ["Indiquez votre niveau réel sur Excel (tableaux, formules, tableaux croisés dynamiques).", "Mentionnez les logiciels métiers utilisés.", "Précisez les langues utilisées au téléphone."],
              en: ["State your real Excel level (tables, formulas, pivot tables).", "Mention the business software you have used.", "Specify the languages you use on the phone."] } },
    { id: "logistique", icon: "route", fr: "Logistique & transport", en: "Logistics & transport",
      skills: { fr: ["Préparation de commandes", "Gestion de stock", "Réception et contrôle des marchandises", "Conduite de chariot élévateur", "Scanner et logiciel WMS", "Chargement et déchargement", "Respect des délais", "Permis C / CE"],
                en: ["Order picking", "Stock management", "Goods receipt and inspection", "Forklift driving", "Scanner and WMS software", "Loading and unloading", "Meeting deadlines", "C / CE driving licence"] },
      qualities: { fr: ["Ponctualité", "Endurance", "Rigueur", "Sens des responsabilités", "Esprit d’équipe"], en: ["Punctuality", "Stamina", "Rigour", "Sense of responsibility", "Team spirit"] },
      profile: { fr: "Préparateur de commandes fiable et ponctuel, je travaille vite et avec précision, dans le respect des règles de sécurité. Je souhaite rejoindre une équipe logistique performante.",
                 en: "A reliable, punctual order picker, I work quickly and accurately while following safety rules. I want to join an efficient logistics team." },
      tips: { fr: ["Indiquez vos permis et brevets (cariste, C, CE, ADR…).", "Mentionnez les horaires acceptés (nuit, week-end, pauses).", "Précisez les volumes ou cadences atteints."],
              en: ["List your licences and certificates (forklift, C, CE, ADR…).", "Mention the schedules you accept (nights, weekends, shifts).", "Specify the volumes or rates you achieved."] } },
    { id: "horeca", icon: "users", fr: "Horeca & services", en: "Hospitality & services",
      skills: { fr: ["Service en salle", "Accueil des clients", "Prise de commandes", "Hygiène alimentaire (HACCP)", "Préparation de boissons", "Mise en place", "Gestion de la caisse", "Horaires coupés"],
                en: ["Table service", "Welcoming guests", "Taking orders", "Food hygiene (HACCP)", "Drink preparation", "Mise en place", "Cash handling", "Split shifts"] },
      qualities: { fr: ["Sourire", "Rapidité", "Polyvalence", "Résistance au stress", "Esprit d’équipe"], en: ["Friendliness", "Speed", "Versatility", "Stress resistance", "Team spirit"] },
      profile: { fr: "Serveur(se) souriant(e) et efficace, j’assure un service rapide et chaleureux, même en période de rush. Je souhaite rejoindre un établissement qui met l’expérience client au premier plan.",
                 en: "A friendly, efficient server, I deliver fast and warm service, even during rush hours. I would like to join a venue that puts the guest experience first." },
      tips: { fr: ["Mentionnez les langues parlées avec la clientèle.", "Indiquez vos disponibilités (soirées, week-ends, saisons).", "Citez le type d’établissement : brasserie, hôtel, événementiel."],
              en: ["Mention the languages you speak with guests.", "State your availability (evenings, weekends, seasons).", "Name the type of venue: brasserie, hotel, events."] } },
    { id: "construction", icon: "wrench", fr: "Construction & bâtiment", en: "Construction",
      skills: { fr: ["Lecture de plans", "Maçonnerie", "Coffrage et ferraillage", "Pose de carrelage", "Sécurité de chantier (VCA)", "Travail en hauteur", "Conduite d’engins de chantier", "Finitions"],
                en: ["Reading plans", "Bricklaying", "Formwork and reinforcement", "Tiling", "Site safety (VCA)", "Working at height", "Operating site machinery", "Finishing work"] },
      qualities: { fr: ["Endurance", "Précision", "Ponctualité", "Esprit d’équipe", "Sens de la sécurité"], en: ["Stamina", "Precision", "Punctuality", "Team spirit", "Safety awareness"] },
      profile: { fr: "Ouvrier qualifié et polyvalent, je réalise des travaux de gros œuvre et de finition dans le respect des plans, des délais et des règles de sécurité.",
                 en: "A skilled, versatile worker, I carry out structural and finishing work in line with plans, deadlines and safety rules." },
      tips: { fr: ["Indiquez vos certificats (VCA, travail en hauteur, engins).", "Citez les chantiers ou types de travaux réalisés.", "Précisez si vous avez votre propre outillage ou un véhicule."],
              en: ["List your certificates (VCA, working at height, machinery).", "Name the sites or types of work you have done.", "State whether you have your own tools or a vehicle."] } },
    { id: "etudiant", icon: "graduation-cap", fr: "Étudiant / premier emploi", en: "Student / first job",
      skills: { fr: ["Outils numériques", "Recherche d’informations", "Communication écrite et orale", "Gestion du temps", "Travail en équipe", "Langues étrangères", "Bureautique", "Service client"],
                en: ["Digital tools", "Information research", "Written and oral communication", "Time management", "Teamwork", "Foreign languages", "Office software", "Customer service"] },
      qualities: { fr: ["Motivation", "Curiosité", "Apprentissage rapide", "Fiabilité", "Adaptabilité"], en: ["Motivation", "Curiosity", "Quick learner", "Reliability", "Adaptability"] },
      profile: { fr: "Étudiant(e) motivé(e) et curieux(se), j’apprends vite et je m’adapte facilement. Mes jobs étudiants m’ont appris le sens du service et le travail en équipe ; je cherche une première expérience pour mettre ces qualités en pratique.",
                 en: "A motivated, curious student, I learn fast and adapt easily. My student jobs taught me customer service and teamwork; I am looking for a first experience to put these qualities into practice." },
      tips: { fr: ["Placez votre formation avant vos expériences.", "Valorisez jobs étudiants, stages, bénévolat et projets scolaires.", "Gardez un CV d’une seule page."],
              en: ["Put your education before your experience.", "Highlight student jobs, internships, volunteering and school projects.", "Keep your CV to one page."] } }
  ];
  var VERBS = { fr: ["Géré", "Conçu", "Développé", "Réalisé", "Organisé", "Coordonné", "Amélioré", "Réduit", "Formé", "Assuré", "Contrôlé", "Accueilli"],
                en: ["Managed", "Designed", "Developed", "Delivered", "Organised", "Coordinated", "Improved", "Reduced", "Trained", "Ensured", "Inspected", "Welcomed"] };
  var HEAD = {
    fr: { profile: "Profil", exp: "Expérience professionnelle", edu: "Formation", skills: "Compétences", qual: "Qualités", lang: "Langues", interests: "Centres d’intérêt", contact: "Coordonnées", certs: "Certificats & permis", present: "Aujourd’hui", native: "Langue maternelle", licence: "Permis", name: "Prénom Nom", role: "Poste recherché" },
    en: { profile: "Profile", exp: "Work experience", edu: "Education", skills: "Skills", qual: "Strengths", lang: "Languages", interests: "Interests", contact: "Contact", certs: "Certificates & licences", present: "Present", native: "Native", licence: "Driving licence", name: "First Last", role: "Target position" },
    nl: { profile: "Profiel", exp: "Werkervaring", edu: "Opleiding", skills: "Vaardigheden", qual: "Sterke punten", lang: "Talen", interests: "Interesses", contact: "Contact", certs: "Certificaten & rijbewijzen", present: "Heden", native: "Moedertaal", licence: "Rijbewijs", name: "Voornaam Naam", role: "Gewenste functie" },
    de: { profile: "Profil", exp: "Berufserfahrung", edu: "Ausbildung", skills: "Kenntnisse", qual: "Stärken", lang: "Sprachen", interests: "Interessen", contact: "Kontakt", certs: "Zertifikate & Führerscheine", present: "Heute", native: "Muttersprache", licence: "Führerschein", name: "Vorname Name", role: "Gewünschte Stelle" }
  };
  var LEVELS = ["native", "C2", "C1", "B2", "B1", "A2", "A1"];
  var LEVEL_DOTS = { native: 5, C2: 5, C1: 4, B2: 3, B1: 3, A2: 2, A1: 1 };
  var TEMPLATES = [
    { id: "moderne", fr: "Moderne", en: "Modern" }, { id: "elegant", fr: "Élégant", en: "Elegant" }, { id: "minimal", fr: "Minimal", en: "Minimal" },
    { id: "creatif", fr: "Créatif", en: "Creative" }, { id: "compact", fr: "Compact", en: "Compact" }
  ];
  var COLORS = ["#0A7E8C", "#0F2A44", "#2F6BFF", "#6D4AFF", "#C2185B", "#D9692A", "#2E7D32", "#37474F"];
  var FONTS = [["barlow", "Barlow"], ["montserrat", "Montserrat"], ["lora", "Lora"]];

  /* ---------- État ---------- */
  function blank() {
    return { v: 1, mode: "cv", step: 0, lstep: 0, sector: "", cvLang: C.lang === "en" ? "en" : "fr", template: "moderne", color: COLORS[0], font: "barlow", photoShape: "round",
      person: { firstName: "", lastName: "", title: "", email: "", phone: "", city: "", linkedin: "", website: "", licence: "", photo: "" },
      profile: "", experiences: [], education: [], skills: [], qualities: [], languages: [], certs: "", interests: "",
      letter: { company: "", recipient: "", address: "", position: "", city: "", date: new Date().toISOString().slice(0, 10), subject: "", greeting: "", intro: "", why: "", bring: "", closing: "", signoff: "" } };
  }
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  if (!S || S.v !== 1) S = blank();
  var b = blank(); Object.keys(b).forEach(function (k) { if (S[k] === undefined) S[k] = b[k]; });
  Object.keys(b.person).forEach(function (k) { if (S.person[k] === undefined) S.person[k] = ""; });
  Object.keys(b.letter).forEach(function (k) { if (S.letter[k] === undefined) S.letter[k] = b.letter[k]; });
  var saveT;
  function save() { clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 250); }
  function getPath(p) { return p.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
  function setPath(p, v) { var ks = p.split("."), o = S; for (var i = 0; i < ks.length - 1; i++) o = o[ks[i]]; o[ks[ks.length - 1]] = v; }
  function sector() { return SECTORS.filter(function (s) { return s.id === S.sector; })[0]; }
  function cvl() { return S.cvLang === "en" ? "en" : S.cvLang === "fr" ? "fr" : (C.lang === "en" ? "en" : "fr"); }
  function H() { return HEAD[S.cvLang] || HEAD.fr; }

  /* ---------- Étapes ---------- */
  var STEPS = [["goal", "Objectif", "Goal"], ["contact", "Coordonnées", "Contact details"], ["profile", "Profil", "Profile"], ["exp", "Expériences", "Experience"],
    ["edu", "Formations", "Education"], ["skills", "Compétences", "Skills"], ["more", "Langues & plus", "Languages & more"], ["design", "Modèle & PDF", "Template & PDF"]];
  var LSTEPS = [["l-to", "Destinataire", "Recipient"], ["l-body", "Contenu", "Content"], ["design", "Modèle & PDF", "Template & PDF"]];
  function steps() { return S.mode === "letter" ? LSTEPS : STEPS; }
  function cur() { return S.mode === "letter" ? S.lstep : S.step; }
  function setCur(i) { if (S.mode === "letter") S.lstep = i; else S.step = i; }

  function completion() {
    var p = S.person, pts = 0, max = 9;
    if (p.firstName && p.lastName) pts++; if (p.title) pts++; if (p.email || p.phone) pts++; if (p.city) pts++;
    if (S.profile.length > 60) pts++; if (S.experiences.length) pts++; if (S.education.length) pts++;
    if (S.skills.length >= 4) pts++; if (S.languages.length) pts++;
    return Math.round(pts / max * 100);
  }
  function stepDone(id) {
    var p = S.person;
    return { goal: !!S.sector, contact: !!(p.firstName && (p.email || p.phone)), profile: S.profile.length > 60, exp: S.experiences.length > 0, edu: S.education.length > 0,
      skills: S.skills.length >= 4, more: S.languages.length > 0, design: false, "l-to": !!S.letter.company, "l-body": !!(S.letter.intro && S.letter.bring), }[id];
  }

  /* ---------- Champs ---------- */
  function field(path, label, opts) {
    opts = opts || {};
    var v = getPath(path); v = v == null ? "" : v;
    var id = "cv-" + path.replace(/\./g, "-");
    var input = opts.area ? '<textarea id="' + id + '" data-bind="' + path + '" rows="' + (opts.rows || 4) + '"' + (opts.ph ? ' placeholder="' + esc(opts.ph) + '"' : "") + ">" + esc(v) + "</textarea>"
      : '<input id="' + id + '" data-bind="' + path + '" type="' + (opts.type || "text") + '" value="' + esc(v) + '"' + (opts.ph ? ' placeholder="' + esc(opts.ph) + '"' : "") + (opts.list ? ' list="' + opts.list + '"' : "") + (opts.auto ? ' autocomplete="' + opts.auto + '"' : "") + ">";
    return '<div class="field' + (opts.full ? " full" : "") + '"><label for="' + id + '">' + esc(label) + (opts.opt ? " <small>" + esc(L("(facultatif)", "(optional)")) + "</small>" : "") + "</label>" + input + (opts.help ? '<small class="muted">' + esc(opts.help) + "</small>" : "") + "</div>";
  }
  function tip(list) {
    list = (list || []).filter(Boolean); if (!list.length) return "";
    return '<div class="cvb-tip">' + ic("lightbulb") + "<div>" + (list.length === 1 ? esc(list[0]) : "<ul>" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>") + "</div></div>";
  }
  function head(title, lead) { return "<h2>" + esc(title) + '</h2><p class="cvb-lead">' + esc(lead) + "</p>"; }

  function stepHtml() {
    var id = steps()[cur()][0], sec = sector(), lg = cvl();
    var p = S.person, out = "";
    if (id === "goal") {
      out += head(L("Quel emploi visez-vous ?", "What job are you aiming for?"), L("Choisissez votre domaine : les conseils, exemples et compétences proposés s’adaptent.", "Choose your field: the tips, examples and suggested skills adapt to it."));
      out += '<div class="sectors">' + SECTORS.map(function (s) { return '<button type="button" class="sector" data-sector="' + s.id + '" aria-pressed="' + (S.sector === s.id) + '">' + ic(s.icon) + esc(L(s.fr, s.en)) + "</button>"; }).join("") + "</div>";
      out += '<div class="cvb-grid">' + field("person.title", L("Intitulé du poste recherché", "Job title you are looking for"), { full: true, ph: L("Ex. Technicien de maintenance", "E.g. Maintenance technician") }) +
        '<div class="field full"><label for="cv-lang">' + esc(L("Langue du CV", "CV language")) + '</label><select id="cv-lang" data-bind="cvLang">' +
        [["fr", "Français"], ["en", "English"], ["nl", "Nederlands"], ["de", "Deutsch"]].map(function (o) { return '<option value="' + o[0] + '"' + (S.cvLang === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
        '</select><small class="muted">' + esc(L("Les titres des rubriques du CV seront traduits automatiquement.", "Section headings on the CV are translated automatically.")) + "</small></div></div>";
      out += '<p style="margin:18px 0 0"><button type="button" class="btn btn-ghost btn-sm" data-act="sample">' + ic("sparkles") + esc(L("Voir un exemple rempli", "See a filled-in example")) + "</button></p>";
      if (sec) out += tip(sec.tips[C.lang === "en" ? "en" : "fr"]);
    }
    if (id === "contact") {
      out += head(L("Vos coordonnées", "Your contact details"), L("Juste l’essentiel pour qu’un recruteur vous joigne facilement.", "Just what a recruiter needs to reach you easily."));
      out += tip([L("Une adresse e-mail sobre (prénom.nom@…) fait plus professionnel. En Belgique, la date de naissance et l’état civil ne sont pas obligatoires sur un CV.", "A plain e-mail address (first.last@…) looks more professional. In Belgium, date of birth and marital status are not required on a CV.")]);
      out += '<div class="cvb-grid">' + field("person.firstName", L("Prénom", "First name"), { auto: "given-name" }) + field("person.lastName", L("Nom", "Last name"), { auto: "family-name" }) +
        field("person.email", "E-mail", { type: "email", auto: "email" }) + field("person.phone", L("Téléphone", "Phone"), { type: "tel", auto: "tel" }) +
        field("person.city", L("Ville", "City"), { ph: L("Ex. Mons", "E.g. Brussels"), auto: "address-level2" }) + field("person.licence", L("Permis de conduire", "Driving licence"), { opt: true, ph: L("Ex. B", "E.g. B") }) +
        field("person.linkedin", "LinkedIn", { opt: true, ph: "linkedin.com/in/…" }) + field("person.website", L("Site ou portfolio", "Website or portfolio"), { opt: true }) + "</div>";
      out += '<div class="field" style="margin-top:14px"><label>' + esc(L("Photo", "Photo")) + " <small>" + esc(L("(facultatif)", "(optional)")) + '</small></label><div class="photo-pick"><span class="ph" style="' + (p.photo ? "background-image:url(" + p.photo + ")" : "") + '">' + (p.photo ? "" : ic("user")) + '</span>' +
        '<label class="btn btn-secondary btn-sm" style="cursor:pointer">' + ic("upload") + esc(L("Choisir une photo", "Choose a photo")) + '<input type="file" accept="image/*" data-act="photo" hidden></label>' +
        (p.photo ? '<button type="button" class="btn btn-ghost btn-sm" data-act="nophoto">' + esc(L("Retirer", "Remove")) + "</button>" : "") + "</div><small class=\"muted\">" + esc(L("Votre photo reste sur votre appareil : elle n’est envoyée nulle part.", "Your photo stays on your device: it is never uploaded.")) + "</small></div>";
    }
    if (id === "profile") {
      out += head(L("Votre profil en quelques lignes", "Your profile in a few lines"), L("3 à 4 phrases : qui vous êtes, ce que vous savez faire, ce que vous cherchez.", "3 to 4 sentences: who you are, what you can do, what you are looking for."));
      out += field("profile", L("Profil", "Profile"), { area: true, rows: 6, help: S.profile.length + " " + L("caractères (idéal : 300 à 500)", "characters (ideal: 300 to 500)") });
      if (sec) out += '<div class="cvb-tip">' + ic("sparkles") + "<div>" + esc(L("Exemple pour votre domaine :", "Example for your field:")) + "<br><em>« " + esc(sec.profile[lg]) + " »</em><div class=\"sugg\"><button type=\"button\" data-act=\"useprofile\">" + esc(L("Utiliser cet exemple et l’adapter", "Use this example and adapt it")) + "</button></div></div></div>";
      else out += tip([L("Choisissez votre domaine à l’étape 1 pour recevoir un exemple adapté.", "Choose your field in step 1 to get a tailored example.")]);
    }
    if (id === "exp") {
      out += head(L("Vos expériences", "Your experience"), L("Commencez par la plus récente. Jobs étudiants, stages et bénévolat comptent aussi.", "Start with the most recent. Student jobs, internships and volunteering count too."));
      out += tip([L("Une ligne par mission, avec un verbe d’action. Cliquez sur un verbe pour l’ajouter à la mission en cours d’écriture.", "One line per task, starting with an action verb. Click a verb to add it to the task you are writing.")].concat(sec ? [sec.tips[C.lang === "en" ? "en" : "fr"][2]] : []));
      out += S.experiences.map(function (e, i) { return entry("experiences", i, e.role || L("Nouvelle expérience", "New experience"),
        '<div class="cvb-grid">' + field("experiences." + i + ".role", L("Poste", "Job title")) + field("experiences." + i + ".company", L("Entreprise", "Company")) +
        field("experiences." + i + ".start", L("Début", "Start"), { type: "month" }) + field("experiences." + i + ".end", L("Fin", "End"), { type: "month" }) +
        field("experiences." + i + ".city", L("Lieu", "Location"), { opt: true }) + '<div class="field" style="justify-content:end"><label class="mini-check"><input type="checkbox" data-bind="experiences.' + i + '.current"' + (e.current ? " checked" : "") + ">" + esc(L("Poste actuel", "Current job")) + "</label></div>" +
        field("experiences." + i + ".details", L("Missions (une par ligne)", "Tasks (one per line)"), { area: true, rows: 4, full: true, ph: L("Ex. Géré la maintenance de 12 lignes de production", "E.g. Managed maintenance for 12 production lines") }) + "</div>"); }).join("");
      out += '<button type="button" class="btn btn-secondary" data-act="add" data-list="experiences">' + ic("plus") + esc(L("Ajouter une expérience", "Add an experience")) + "</button>";
      out += '<div class="sugg" style="margin-top:16px">' + VERBS[lg].map(function (v) { return '<button type="button" data-verb="' + esc(v) + '">' + esc(v) + "</button>"; }).join("") + "</div>";
    }
    if (id === "edu") {
      out += head(L("Vos formations", "Your education"), L("Diplômes, formations et certificats, du plus récent au plus ancien.", "Degrees, courses and certificates, most recent first."));
      out += S.education.map(function (e, i) { return entry("education", i, e.degree || L("Nouvelle formation", "New course"),
        '<div class="cvb-grid">' + field("education." + i + ".degree", L("Diplôme ou formation", "Degree or course"), { full: true }) + field("education." + i + ".school", L("École ou organisme", "School or provider")) +
        field("education." + i + ".city", L("Lieu", "Location"), { opt: true }) + field("education." + i + ".start", L("Début", "Start"), { type: "month" }) + field("education." + i + ".end", L("Fin", "End"), { type: "month" }) +
        field("education." + i + ".details", L("Détails", "Details"), { area: true, rows: 2, full: true, opt: true, ph: L("Ex. Stage de fin d’études chez…", "E.g. Final-year internship at…") }) + "</div>"); }).join("");
      out += '<button type="button" class="btn btn-secondary" data-act="add" data-list="education">' + ic("plus") + esc(L("Ajouter une formation", "Add a course")) + "</button>";
    }
    if (id === "skills") {
      out += head(L("Vos compétences", "Your skills"), L("6 à 10 compétences précises valent mieux qu’une longue liste vague.", "6 to 10 precise skills beat a long, vague list."));
      out += tagBox("skills", L("Compétences techniques", "Technical skills"), sec ? sec.skills[lg] : []);
      out += tagBox("qualities", L("Qualités personnelles", "Personal strengths"), sec ? sec.qualities[lg] : []);
      if (!sec) out += tip([L("Choisissez votre domaine à l’étape 1 pour voir des suggestions.", "Choose your field in step 1 to see suggestions.")]);
    }
    if (id === "more") {
      out += head(L("Langues et informations utiles", "Languages and useful extras"), L("Les niveaux européens (A1 à C2) sont compris partout.", "European levels (A1 to C2) are understood everywhere."));
      out += S.languages.map(function (l, i) {
        return '<div class="entry"><div class="cvb-grid" style="grid-template-columns:1fr 1fr auto;align-items:end">' + field("languages." + i + ".name", L("Langue", "Language"), { list: "cv-langs" }) +
          '<div class="field"><label for="cv-lvl-' + i + '">' + esc(L("Niveau", "Level")) + '</label><select id="cv-lvl-' + i + '" data-bind="languages.' + i + '.level">' + LEVELS.map(function (v) { return '<option value="' + v + '"' + (l.level === v ? " selected" : "") + ">" + (v === "native" ? esc(L("Langue maternelle", "Native")) : v) + "</option>"; }).join("") + "</select></div>" +
          '<button type="button" class="icon-btn" data-act="del" data-list="languages" data-i="' + i + '" aria-label="' + esc(L("Supprimer", "Delete")) + '">' + ic("trash-2") + "</button></div></div>";
      }).join("");
      out += '<datalist id="cv-langs">' + (C.lang === "en" ? ["French", "Dutch", "English", "German", "Spanish", "Italian", "Arabic", "Portuguese"] : ["Français", "Néerlandais", "Anglais", "Allemand", "Espagnol", "Italien", "Arabe", "Portugais"]).map(function (x) { return "<option value=\"" + x + "\">"; }).join("") + "</datalist>";
      out += '<button type="button" class="btn btn-secondary" data-act="add" data-list="languages">' + ic("plus") + esc(L("Ajouter une langue", "Add a language")) + "</button>";
      out += '<div class="cvb-grid" style="margin-top:18px">' + field("certs", L("Certificats et permis (un par ligne)", "Certificates and licences (one per line)"), { area: true, rows: 3, full: true, opt: true, ph: L("Ex. VCA de base\nPermis cariste", "E.g. VCA basic\nForklift licence") }) +
        field("interests", L("Centres d’intérêt", "Interests"), { full: true, opt: true, ph: L("Ex. Football, bénévolat, photographie", "E.g. Football, volunteering, photography") }) + "</div>";
    }
    if (id === "l-to") {
      out += head(L("À qui écrivez-vous ?", "Who are you writing to?"), L("Ces informations personnalisent l’en-tête et les phrases proposées.", "This personalises the header and the suggested sentences."));
      out += tip([L("Une lettre adressée à une personne précise est toujours plus efficace : cherchez le nom du recruteur dans l’annonce ou sur LinkedIn.", "A letter addressed to a named person always works better: look for the recruiter’s name in the ad or on LinkedIn.")]);
      out += '<div class="cvb-grid">' + field("letter.company", L("Entreprise", "Company")) + field("letter.position", L("Poste visé", "Position"), { ph: S.person.title || "" }) +
        field("letter.recipient", L("Destinataire", "Recipient"), { opt: true, ph: L("Ex. Madame Dupont, responsable RH", "E.g. Ms Smith, HR manager") }) + field("letter.address", L("Adresse de l’entreprise", "Company address"), { opt: true }) +
        field("letter.city", L("Lieu d’envoi", "Place"), { ph: S.person.city || "" }) + field("letter.date", L("Date", "Date"), { type: "date" }) + "</div>";
      out += tip([L("Vos coordonnées (nom, e-mail, téléphone) sont reprises de votre CV : complétez l’étape « Coordonnées » du CV si besoin.", "Your details (name, e-mail, phone) come from your CV: complete the CV “Contact details” step if needed.")]);
    }
    if (id === "l-body") {
      out += head(L("Le contenu de votre lettre", "The content of your letter"), L("Quatre paragraphes courts suffisent. Cliquez sur « Proposer » pour partir d’un exemple, puis personnalisez-le.", "Four short paragraphs are enough. Click “Suggest” to start from an example, then personalise it."));
      out += '<p style="margin:0 0 16px"><button type="button" class="btn btn-secondary btn-sm" data-act="suggestall">' + ic("sparkles") + esc(L("Proposer toute la lettre", "Suggest the whole letter")) + "</button></p>";
      out += '<div class="cvb-grid">' + field("letter.subject", L("Objet", "Subject"), { full: true, ph: subjectDefault() }) + field("letter.greeting", L("Formule d’appel", "Greeting"), { full: true, ph: greetDefault() }) + "</div>";
      [["intro", L("Accroche : le poste et votre intérêt", "Opening: the job and your interest")], ["why", L("Pourquoi cette entreprise", "Why this company")], ["bring", L("Ce que vous apportez", "What you bring")], ["closing", L("Conclusion et demande d’entretien", "Closing and interview request")]].forEach(function (x) {
        out += '<div class="field" style="margin-top:14px"><label for="cv-letter-' + x[0] + '">' + esc(x[1]) + '</label><textarea id="cv-letter-' + x[0] + '" data-bind="letter.' + x[0] + '" rows="4">' + esc(S.letter[x[0]]) + '</textarea><div class="sugg"><button type="button" data-suggest="' + x[0] + '">' + ic("sparkles") + esc(L("Proposer un texte", "Suggest a text")) + "</button></div></div>";
      });
      out += '<div class="cvb-grid" style="margin-top:14px">' + field("letter.signoff", L("Formule de politesse", "Sign-off"), { area: true, rows: 2, full: true, ph: signDefault() }) + "</div>";
    }
    if (id === "design") {
      out += head(L("Modèle, couleurs et téléchargement", "Template, colours and download"), L("Changez de modèle à tout moment : votre contenu est conservé.", "Switch templates at any time: your content is kept."));
      out += '<div class="field"><label>' + esc(L("Modèle", "Template")) + '</label><div class="tpls">' + TEMPLATES.map(function (t) { return '<button type="button" class="tpl" data-tpl="' + t.id + '" aria-pressed="' + (S.template === t.id) + '">' + thumb(t.id) + esc(L(t.fr, t.en)) + "</button>"; }).join("") + "</div></div>";
      out += '<div class="field" style="margin-top:16px"><label>' + esc(L("Couleur", "Colour")) + '</label><div class="swatches">' + COLORS.map(function (c) { return '<button type="button" data-color="' + c + '" aria-pressed="' + (S.color === c) + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }).join("") + "</div></div>";
      out += '<div class="cvb-grid" style="margin-top:16px"><div class="field"><label for="cv-font">' + esc(L("Police", "Font")) + '</label><select id="cv-font" data-bind="font">' + FONTS.map(function (f) { return '<option value="' + f[0] + '"' + (S.font === f[0] ? " selected" : "") + ">" + f[1] + "</option>"; }).join("") + "</select></div>" +
        '<div class="field"><label for="cv-shape">' + esc(L("Forme de la photo", "Photo shape")) + '</label><select id="cv-shape" data-bind="photoShape"><option value="round"' + (S.photoShape === "round" ? " selected" : "") + ">" + esc(L("Ronde", "Round")) + '</option><option value="square"' + (S.photoShape === "square" ? " selected" : "") + ">" + esc(L("Carrée", "Square")) + "</option></select></div></div>";
      out += tip([L("Pour les grandes entreprises qui trient les CV avec un logiciel, préférez le modèle Minimal : une seule colonne, lue sans erreur.", "For large companies that screen CVs with software, choose the Minimal template: a single column that reads cleanly."),
        L("Au moment d’enregistrer, choisissez « Enregistrer au format PDF » comme destination.", "When saving, choose “Save as PDF” as the destination.")]);
      out += '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="print">' + ic("download") + esc(S.mode === "letter" ? L("Télécharger ma lettre en PDF", "Download my letter as PDF") : L("Télécharger mon CV en PDF", "Download my CV as PDF")) + "</button>" +
        '<button type="button" class="btn btn-secondary" data-act="export">' + ic("file-down") + esc(L("Sauvegarder (fichier)", "Save (file)")) + "</button>" +
        '<label class="btn btn-ghost" style="cursor:pointer">' + ic("upload") + esc(L("Reprendre une sauvegarde", "Load a saved file")) + '<input type="file" accept="application/json,.json" data-act="import" hidden></label></div>';
      out += '<p style="margin:16px 0 0"><button type="button" class="btn btn-ghost btn-sm" data-act="reset">' + ic("rotate-ccw") + esc(L("Tout effacer et recommencer", "Clear everything and start again")) + "</button></p>";
    }
    return out;
  }
  function entry(list, i, title, inner) {
    return '<div class="entry"><div class="entry-head"><strong>' + esc(title) + '</strong><span class="entry-tools">' +
      (i > 0 ? '<button type="button" class="icon-btn" data-act="up" data-list="' + list + '" data-i="' + i + '" aria-label="' + esc(L("Monter", "Move up")) + '">' + ic("arrow-up") + "</button>" : "") +
      '<button type="button" class="icon-btn" data-act="del" data-list="' + list + '" data-i="' + i + '" aria-label="' + esc(L("Supprimer", "Delete")) + '">' + ic("trash-2") + "</button></span></div>" + inner + "</div>";
  }
  function tagBox(key, label, sugg) {
    var have = S[key].map(function (x) { return x.toLowerCase(); });
    return '<div class="field" style="margin-bottom:18px"><label>' + esc(label) + '</label><div class="tags" data-tags="' + key + '">' +
      (S[key].length ? S[key].map(function (x, i) { return "<span>" + esc(x) + '<button type="button" data-untag="' + key + '" data-i="' + i + '" aria-label="' + esc(L("Retirer", "Remove")) + '">' + ic("x") + "</button></span>"; }).join("") : "<em>" + esc(L("Cliquez sur une suggestion ou écrivez la vôtre.", "Click a suggestion or type your own.")) + "</em>") +
      '</div><div class="add-row"><input type="text" data-newtag="' + key + '" placeholder="' + esc(L("Ajouter…", "Add…")) + '" aria-label="' + esc(label) + '"><button type="button" class="btn btn-secondary btn-sm" data-addtag="' + key + '">' + esc(L("Ajouter", "Add")) + "</button></div>" +
      (sugg.length ? '<div class="sugg">' + sugg.map(function (s) { return '<button type="button" data-tag="' + key + '" data-val="' + esc(s) + '"' + (have.indexOf(s.toLowerCase()) > -1 ? " disabled" : "") + ">+ " + esc(s) + "</button>"; }).join("") + "</div>" : "") + "</div>";
  }
  function thumb(id) {
    var m = {
      moderne: '<i style="left:0;top:0;bottom:0;width:34%;background:var(--teal)"></i><i style="left:42%;top:10%;width:46%;height:6%"></i><i style="left:42%;top:22%;width:50%;height:3%"></i><i style="left:42%;top:30%;width:50%;height:3%"></i><i style="left:42%;top:42%;width:50%;height:3%"></i>',
      elegant: '<i style="left:25%;top:8%;width:50%;height:6%"></i><i style="left:10%;top:20%;width:80%;height:1.5%;background:var(--teal)"></i><i style="left:10%;top:28%;width:52%;height:3%"></i><i style="left:70%;top:28%;width:20%;height:3%"></i><i style="left:10%;top:36%;width:52%;height:3%"></i>',
      minimal: '<i style="left:10%;top:8%;width:55%;height:6%"></i><i style="left:10%;top:22%;width:18%;height:3%;background:var(--teal)"></i><i style="left:34%;top:22%;width:56%;height:3%"></i><i style="left:34%;top:30%;width:56%;height:3%"></i><i style="left:34%;top:38%;width:56%;height:3%"></i>',
      creatif: '<i style="left:0;top:0;width:100%;height:22%;background:var(--teal)"></i><i style="right:10%;top:15%;width:22%;height:15%;border-radius:50%;background:#cfd8e0"></i><i style="left:0;top:22%;bottom:0;width:30%;background:var(--teal-50)"></i><i style="left:38%;top:36%;width:52%;height:3%"></i>',
      compact: '<i style="left:8%;top:6%;width:60%;height:5%"></i><i style="left:8%;top:14%;width:84%;height:1.5%;background:var(--teal)"></i><i style="left:8%;top:20%;width:56%;height:2.5%"></i><i style="left:8%;top:26%;width:56%;height:2.5%"></i><i style="left:70%;top:20%;width:22%;height:2.5%"></i>'
    };
    return '<span class="tpl-thumb">' + m[id] + "</span>";
  }

  /* ---------- Textes proposés pour la lettre ---------- */
  function fill(s) {
    var keep = /^(Python|Excel|Word|Outlook|Office|Linux|Windows|Revit|Siemens|Microsoft|Google|Canva|Photoshop|Figma|React|Docker|Java|Git|Agile|Scrum|Lean)\b/;
    function lc1(x) { x = String(x || "").trim(); return /^[A-ZÀ-Ý][a-zà-ÿ]/.test(x) && !keep.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x; }
    var pos = lc1(S.letter.position || S.person.title) || L("[poste]", "[position]"), co = S.letter.company || L("[entreprise]", "[company]");
    var sk = S.skills.slice(0, 3).map(lc1).join(", ") || L("[vos compétences clés]", "[your key skills]");
    return s.replace(/\{poste\}/g, pos).replace(/\{entreprise\}/g, co).replace(/\{competences\}/g, sk);
  }
  function subjectDefault() { return fill(cvl() === "en" ? "Application for the position of {poste}" : "Candidature au poste de {poste}"); }
  function greetDefault() { return cvl() === "en" ? (S.letter.recipient ? "Dear " + S.letter.recipient + "," : "Dear Sir or Madam,") : "Madame, Monsieur,"; }
  function signDefault() { return cvl() === "en" ? (S.letter.recipient ? "Yours sincerely," : "Yours faithfully,") : "Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées."; }
  var SUGG = {
    intro: { fr: "Actuellement à la recherche d’un poste de {poste}, je vous adresse ma candidature avec un grand intérêt pour {entreprise}.", en: "I am writing to apply for the position of {poste} at {entreprise}, which I read about with great interest." },
    why: { fr: "{entreprise} est reconnue pour la qualité de son travail. Rejoindre vos équipes me permettrait de contribuer à des projets concrets et de continuer à progresser dans un environnement exigeant.", en: "{entreprise} is known for the quality of its work. Joining your team would allow me to contribute to concrete projects and keep growing in a demanding environment." },
    bring: { fr: "Au fil de mes expériences, j’ai développé des compétences en {competences}. Rigoureux(se) et motivé(e), je suis prêt(e) à mettre ces atouts au service de votre équipe dès mon arrivée.", en: "Through my experience, I have developed skills in {competences}. Rigorous and motivated, I am ready to put these strengths to work for your team from day one." },
    closing: { fr: "Je me tiens à votre disposition pour un entretien afin de vous présenter plus en détail ma motivation. Dans l’attente de votre retour, je vous remercie pour l’attention portée à ma candidature.", en: "I would welcome the opportunity to discuss my application with you in an interview. Thank you for considering my application; I look forward to hearing from you." }
  };

  /* ---------- Rendu des documents ---------- */
  function ym(v) { var m = /^(\d{4})-(\d{2})$/.exec(v || ""); return m ? m[2] + "/" + m[1] : (v || ""); }
  function period(e) { var a = ym(e.start), z = e.current ? H().present : ym(e.end); return a && z ? a + " – " + z : a || z; }
  function bullets(t) {
    var lines = String(t || "").split(/\n+/).map(function (x) { return x.replace(/^\s*[-•*]\s*/, "").trim(); }).filter(Boolean);
    return lines.length ? "<ul>" + lines.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
  }
  function sec(title, body, cls) { return body ? '<section class="sec' + (cls ? " " + cls : "") + '"><h2 class="sec-t">' + esc(title) + "</h2>" + body + "</section>" : ""; }
  function photo(size) { var p = S.person.photo; return p ? '<div class="photo ' + (S.photoShape || "round") + '" style="background-image:url(' + p + ')"></div>' : ""; }
  function contactItems() {
    var p = S.person, out = [];
    if (p.email) out.push(["mail", p.email]); if (p.phone) out.push(["phone", p.phone]); if (p.city) out.push(["map-pin", p.city]);
    if (p.linkedin) out.push(["linkedin", p.linkedin.replace(/^https?:\/\/(www\.)?/, "")]); if (p.website) out.push(["globe", p.website.replace(/^https?:\/\//, "")]);
    if (p.licence) out.push(["car", H().licence + " " + p.licence]);
    return out;
  }
  function contactList() { var it = contactItems(); return it.length ? '<div class="contact-list">' + it.map(function (x) { return "<div>" + ic(x[0], "ci") + "<span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>" : ""; }
  function contactLine() { var it = contactItems(); return it.length ? '<div class="contact-line">' + it.map(function (x) { return "<span>" + ic(x[0], "ci") + esc(x[1]) + "</span>"; }).join("") + "</div>" : ""; }
  function nameHtml() { var n = (S.person.firstName + " " + S.person.lastName).trim(); return n ? esc(n) : '<span class="ph">' + esc(H().name) + "</span>"; }
  function roleHtml() { return S.person.title ? esc(S.person.title) : '<span class="ph">' + esc(H().role) + "</span>"; }
  function expHtml(list) {
    return list.map(function (e) {
      var where = [e.company, e.city].filter(Boolean).join(", ");
      return '<div class="item"><div class="item-h"><strong>' + esc(e.role || e.degree || "") + '</strong><span class="date">' + esc(period(e)) + "</span></div>" + (where || e.school ? '<div class="item-s">' + esc(where || [e.school, e.city].filter(Boolean).join(", ")) + "</div>" : "") + bullets(e.details) + "</div>";
    }).join("");
  }
  function minimalItems(list) {
    return list.map(function (e) {
      var where = e.school ? [e.school, e.city].filter(Boolean).join(", ") : [e.company, e.city].filter(Boolean).join(", ");
      return '<div class="item"><span class="date">' + esc(period(e)) + '</span><div><div class="item-h"><strong>' + esc(e.role || e.degree || "") + "</strong></div>" + (where ? '<div class="item-s">' + esc(where) + "</div>" : "") + bullets(e.details) + "</div></div>";
    }).join("");
  }
  function chips(list) { return list.length ? '<div class="chips">' + list.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" : ""; }
  function langs() {
    return S.languages.filter(function (l) { return l.name; }).map(function (l) {
      var n = LEVEL_DOTS[l.level] || 3, dots = ""; for (var i = 0; i < 5; i++) dots += '<i class="' + (i < n ? "on" : "") + '"></i>';
      return '<div class="lang-row"><span>' + esc(l.name) + ' <small style="opacity:.75">' + esc(l.level === "native" ? H().native : l.level || "") + '</small></span><span class="dots">' + dots + "</span></div>";
    }).join("");
  }
  function blocks() {
    var h = H();
    return {
      profile: sec(h.profile, S.profile ? "<p>" + nl(S.profile) + "</p>" : ""),
      exp: sec(h.exp, expHtml(S.experiences)),
      edu: sec(h.edu, expHtml(S.education)),
      skills: sec(h.skills, chips(S.skills)),
      qual: sec(h.qual, chips(S.qualities)),
      lang: sec(h.lang, langs()),
      certs: sec(h.certs, bullets(S.certs)),
      interests: sec(h.interests, S.interests ? "<p>" + esc(S.interests) + "</p>" : ""),
      contact: sec(h.contact, contactList())
    };
  }
  function docClass(extra) { return "doc t-" + S.template + " f-" + S.font + (extra ? " " + extra : ""); }
  function docStyle() { var c = S.color || COLORS[0]; return "--accent:" + c + ";--accent-soft:" + hexA(c, 0.12); }
  function hexA(h, a) { var m = /^#?([0-9a-f]{6})$/i.exec(h || ""); if (!m) return "rgba(10,126,140," + a + ")"; var n = parseInt(m[1], 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
  function renderCV() {
    var B = blocks(), t = S.template, student = S.sector === "etudiant";
    var mainOrder = student ? B.profile + B.edu + B.exp : B.profile + B.exp + B.edu;
    var html;
    if (t === "moderne") {
      html = '<div class="side-bg"></div><aside class="side">' + photo() + B.contact + B.skills + B.qual + B.lang + B.certs + B.interests + '</aside><main class="main"><h1 class="name">' + nameHtml() + '</h1><div class="role">' + roleHtml() + "</div>" + mainOrder + "</main>";
    } else if (t === "elegant") {
      html = '<header class="head">' + photo() + '<h1 class="name">' + nameHtml() + '</h1><div class="role">' + roleHtml() + "</div>" + contactLine() + '</header><div class="cols"><main>' + mainOrder + "</main><aside>" + B.skills + B.qual + B.lang + B.certs + B.interests + "</aside></div>";
    } else if (t === "minimal") {
      var h = H();
      var ex = sec(h.exp, minimalItems(S.experiences)), ed = sec(h.edu, minimalItems(S.education));
      html = '<header class="head"><div><h1 class="name">' + nameHtml() + '</h1><div class="role">' + roleHtml() + "</div>" + contactLine() + "</div>" + photo() + "</header>" + B.profile + (student ? ed + ex : ex + ed) +
        '<div class="grid2"><div>' + B.skills + B.qual + "</div><div>" + B.lang + B.certs + B.interests + "</div></div>";
    } else if (t === "creatif") {
      html = '<header class="band"><h1 class="name">' + nameHtml() + '</h1><div class="role">' + roleHtml() + "</div>" + photo() + '</header><div class="body"><aside class="side">' + B.contact + B.skills + B.qual + B.lang + B.certs + B.interests + '</aside><main class="main">' + mainOrder + "</main></div>";
    } else {
      html = '<header class="head">' + photo() + '<div><h1 class="name">' + nameHtml() + '</h1><div class="role">' + roleHtml() + "</div>" + contactLine() + '</div></header><div class="cols"><main>' + mainOrder + "</main><aside>" + B.skills + B.qual + B.lang + B.certs + B.interests + "</aside></div>";
    }
    return '<article class="' + docClass(S.person.photo ? "has-photo" : "") + '" style="' + docStyle() + '" lang="' + esc(S.cvLang) + '">' + html + "</article>";
  }
  function letterDate() {
    var d = S.letter.date ? new Date(S.letter.date + "T12:00:00") : new Date(), loc = { fr: "fr-BE", en: "en-GB", nl: "nl-BE", de: "de-BE" }[S.cvLang] || "fr-BE", txt;
    try { txt = new Intl.DateTimeFormat(loc, { day: "numeric", month: "long", year: "numeric" }).format(d); } catch (e) { txt = S.letter.date; }
    var city = S.letter.city || S.person.city;
    if (S.cvLang === "fr") return (city ? city + ", le " : "Le ") + txt;
    return (city ? city + ", " : "") + txt;
  }
  function renderLetter() {
    var p = S.person, l = S.letter, ph = function (s) { return '<span class="ph">' + esc(s) + "</span>"; };
    var para = function (k) { return l[k] ? "<p>" + nl(l[k]) + "</p>" : "<p>" + ph(fill(SUGG[k][cvl()])) + "</p>"; };
    var to = [l.company, l.recipient, l.address].filter(Boolean).map(function (x) { return "<div>" + esc(x) + "</div>"; }).join("");
    var from = [p.city, p.phone, p.email].filter(Boolean).map(function (x) { return "<div>" + esc(x) + "</div>"; }).join("");
    var html = '<div class="l-bar"></div><div class="l-top"><div class="l-from"><div class="name">' + nameHtml() + '</div><div class="role">' + (p.title ? esc(p.title) : "") + "</div>" + from + '</div><div class="l-to">' + (to || ph(cvl() === "en" ? "Company" : "Entreprise")) + "</div></div>" +
      '<div class="l-date">' + esc(letterDate()) + '</div><div class="l-subject">' + esc(cvl() === "en" ? "Subject: " : "Objet : ") + esc(l.subject || subjectDefault()) + "</div>" +
      '<div class="l-body"><p>' + esc(l.greeting || greetDefault()) + "</p>" + para("intro") + para("why") + para("bring") + para("closing") +
      "<p>" + nl(l.signoff || signDefault()) + '</p></div><div class="l-sign"><strong>' + nameHtml() + "</strong></div>";
    return '<article class="' + docClass("letter " + (S.template === "creatif" ? "t-creatif-l" : "")) + '" style="' + docStyle() + '" lang="' + esc(S.cvLang) + '">' + html + "</article>";
  }
  function docHtml() { return S.mode === "letter" ? renderLetter() : renderCV(); }

  /* ---------- Aperçu ---------- */
  var stage, scaler, pagesEl, renderT;
  function renderPreview() {
    clearTimeout(renderT);
    renderT = setTimeout(function () {
      scaler.innerHTML = docHtml();
      var d = $(".doc", scaler), w = stage.clientWidth - 36, s = Math.min(1, w / 794);
      scaler.style.transform = "scale(" + s + ")";
      var h = d.scrollHeight, pages = Math.max(1, Math.ceil((h - 4) / 1123));
      d.style.minHeight = (pages * 1123) + "px";
      for (var i = 1; i < pages; i++) { var g = doc.createElement("div"); g.className = "page-guide"; g.style.top = (i * 1123) + "px"; g.innerHTML = "<span>" + esc(L("Page ", "Page ") + (i + 1)) + "</span>"; d.appendChild(g); }
      scaler.style.height = (pages * 1123) + "px";
      stage.style.height = (pages * 1123 * s + 36) + "px";
      pagesEl.innerHTML = ic(pages > 1 ? "triangle-alert" : "check") + esc(pages > 1 ? L(pages + " pages — essayez le modèle Compact pour tenir sur une page.", pages + " pages — try the Compact template to fit on one page.") : L("Tient sur une page A4", "Fits on one A4 page"));
      var pr = $(".cvb-progress", app);
      if (pr) { var c = completion(); $(".bar i", pr).style.width = c + "%"; $("span", pr).textContent = L("CV complété à ", "CV ") + c + (C.lang === "en" ? "% complete" : " %"); }
    }, 90);
  }

  /* ---------- Interface ---------- */
  function draw(keepFocus) {
    var st = steps(), i = Math.min(cur(), st.length - 1);
    setCur(i);
    var form = $(".cvb-form", app);
    form.innerHTML = '<div class="cvb-top"><div class="cvb-mode" role="group" aria-label="' + esc(L("Document", "Document")) + '">' +
      '<button type="button" data-mode="cv" aria-pressed="' + (S.mode === "cv") + '">' + ic("file-text") + esc(L("Mon CV", "My CV")) + "</button>" +
      '<button type="button" data-mode="letter" aria-pressed="' + (S.mode === "letter") + '">' + ic("mail") + esc(L("Lettre de motivation", "Cover letter")) + "</button></div>" +
      (S.mode === "cv" ? '<div class="cvb-progress"><span></span><div class="bar"><i style="width:0"></i></div></div>' : "") + "</div>" +
      '<div class="cvb-steps" role="list">' + st.map(function (s, k) { return '<button type="button" role="listitem" data-step="' + k + '"' + (k === i ? ' aria-current="step"' : "") + ' class="' + (stepDone(s[0]) ? "done" : "") + '"><b>' + (stepDone(s[0]) && k !== i ? "✓" : k + 1) + "</b>" + esc(L(s[1], s[2])) + "</button>"; }).join("") + "</div>" +
      '<div class="cvb-body">' + stepHtml() + "</div>" +
      '<div class="cvb-nav"><button type="button" class="btn btn-secondary" data-nav="-1"' + (i === 0 ? " disabled" : "") + ">" + esc(L("Précédent", "Previous")) + "</button>" +
      '<a class="btn btn-ghost cvb-see" href="#cv-preview">' + ic("eye") + esc(L("Aperçu", "Preview")) + "</a>" +
      (i < st.length - 1 ? '<button type="button" class="btn btn-primary" data-nav="1">' + esc(L("Suivant", "Next")) + ic("arrow-right") + "</button>" : '<button type="button" class="btn btn-primary" data-act="print">' + ic("download") + esc(L("Télécharger en PDF", "Download as PDF")) + "</button>") + "</div>";
    var cs = $(".cvb-steps [aria-current]", form); if (cs && cs.scrollIntoView) cs.scrollIntoView({ block: "nearest", inline: "center" });
    renderPreview();
  }
  function rerenderKeepScroll() { var y = scrollY; draw(); window.scrollTo(0, y); }
  var lastArea = null;
  app.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches('textarea[data-bind^="experiences."]')) lastArea = e.target; });
  app.addEventListener("input", function (e) {
    var el = e.target, p = el.getAttribute("data-bind"); if (!p) return;
    setPath(p, el.type === "checkbox" ? el.checked : el.value); save();
    if (p === "profile") { var help = el.parentNode.querySelector("small"); if (help) help.textContent = S.profile.length + " " + L("caractères (idéal : 300 à 500)", "characters (ideal: 300 to 500)"); }
    if (/\.(role|degree)$/.test(p)) { var h = el.closest(".entry"); if (h) $(".entry-head strong", h).textContent = el.value || "…"; }
    renderPreview();
  });
  app.addEventListener("change", function (e) {
    var el = e.target, p = el.getAttribute("data-bind");
    if (p) { setPath(p, el.type === "checkbox" ? el.checked : el.value); save(); if (p === "cvLang") rerenderKeepScroll(); else renderPreview(); }
    if (el.getAttribute("data-act") === "photo" && el.files && el.files[0]) readPhoto(el.files[0]);
    if (el.getAttribute("data-act") === "import" && el.files && el.files[0]) importFile(el.files[0]);
  });
  app.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.hasAttribute("data-newtag")) { e.preventDefault(); addTag(e.target.getAttribute("data-newtag"), e.target.value); }
  });
  var resetArmed = false;
  app.addEventListener("click", function (e) {
    var t = e.target.closest("button,[data-step]"); if (!t || !app.contains(t)) return;
    if (t.hasAttribute("data-mode")) { S.mode = t.getAttribute("data-mode"); save(); draw(); return; }
    if (t.hasAttribute("data-step")) { setCur(+t.getAttribute("data-step")); save(); draw(); return; }
    if (t.hasAttribute("data-nav")) { setCur(cur() + +t.getAttribute("data-nav")); save(); draw(); var f = $(".cvb-form", app); if (f.getBoundingClientRect().top < 0) f.scrollIntoView({ behavior: "smooth" }); return; }
    if (t.hasAttribute("data-sector")) { S.sector = t.getAttribute("data-sector"); save(); rerenderKeepScroll(); return; }
    if (t.hasAttribute("data-tpl")) { S.template = t.getAttribute("data-tpl"); save(); rerenderKeepScroll(); return; }
    if (t.hasAttribute("data-color")) { S.color = t.getAttribute("data-color"); save(); rerenderKeepScroll(); return; }
    if (t.hasAttribute("data-tag")) { addTag(t.getAttribute("data-tag"), t.getAttribute("data-val")); return; }
    if (t.hasAttribute("data-addtag")) { var k = t.getAttribute("data-addtag"), inp = $('[data-newtag="' + k + '"]', app); addTag(k, inp.value); return; }
    if (t.hasAttribute("data-untag")) { S[t.getAttribute("data-untag")].splice(+t.getAttribute("data-i"), 1); save(); rerenderKeepScroll(); return; }
    if (t.hasAttribute("data-verb")) {
      var ta = lastArea && app.contains(lastArea) ? lastArea : $('textarea[data-bind^="experiences."]', app);
      if (!ta) { C.toast(L("Ajoutez d’abord une expérience.", "Add an experience first.")); return; }
      var v = ta.value, add = (v && !/\n$/.test(v) ? "\n" : "") + t.getAttribute("data-verb") + " ";
      ta.value = v + add; ta.dispatchEvent(new Event("input", { bubbles: true })); ta.focus(); return;
    }
    if (t.hasAttribute("data-suggest")) {
      var key = t.getAttribute("data-suggest"); S.letter[key] = fill(SUGG[key][cvl()]); save(); rerenderKeepScroll(); return;
    }
    var act = t.getAttribute("data-act");
    if (act === "add") { var list = t.getAttribute("data-list"); S[list].push(list === "languages" ? { name: "", level: "B2" } : {}); save(); rerenderKeepScroll(); return; }
    if (act === "del") { S[t.getAttribute("data-list")].splice(+t.getAttribute("data-i"), 1); save(); rerenderKeepScroll(); return; }
    if (act === "up") { var l2 = S[t.getAttribute("data-list")], j = +t.getAttribute("data-i"); var tmp = l2[j - 1]; l2[j - 1] = l2[j]; l2[j] = tmp; save(); rerenderKeepScroll(); return; }
    if (act === "useprofile") { var sc = sector(); if (sc) { S.profile = sc.profile[cvl()]; save(); rerenderKeepScroll(); var a = $('[data-bind="profile"]', app); a && a.focus(); } return; }
    if (act === "nophoto") { S.person.photo = ""; save(); rerenderKeepScroll(); return; }
    if (act === "sample") { loadSample(); return; }
    if (act === "suggestall") {
      var n = 0; ["intro", "why", "bring", "closing"].forEach(function (k) { if (!String(S.letter[k] || "").trim()) { S.letter[k] = fill(SUGG[k][cvl()]); n++; } });
      save(); rerenderKeepScroll();
      C.toast(n ? L("Lettre proposée : personnalisez chaque paragraphe.", "Letter suggested: personalise each paragraph.") : L("Vos paragraphes sont déjà remplis : utilisez « Proposer un texte » pour en remplacer un.", "Your paragraphs are already filled in: use “Suggest a text” to replace one."));
      return;
    }
    if (act === "print") { doPrint(); return; }
    if (act === "export") { exportFile(); return; }
    if (act === "reset") {
      if (!resetArmed) { resetArmed = true; t.innerHTML = ic("rotate-ccw") + esc(L("Cliquez encore pour tout effacer", "Click again to clear everything")); setTimeout(function () { resetArmed = false; }, 4000); return; }
      S = blank(); save(); resetArmed = false; draw(); C.toast(L("Tout est effacé.", "Everything has been cleared.")); return;
    }
  });
  function addTag(k, v) {
    v = String(v || "").trim(); if (!v) return;
    if (S[k].map(function (x) { return x.toLowerCase(); }).indexOf(v.toLowerCase()) < 0) S[k].push(v);
    save(); rerenderKeepScroll(); var inp = $('[data-newtag="' + k + '"]', app); if (inp) inp.focus();
  }
  function readPhoto(file) {
    var r = new FileReader();
    r.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(im.width, im.height), cv = doc.createElement("canvas"); cv.width = cv.height = 420;
        cv.getContext("2d").drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 420, 420);
        S.person.photo = cv.toDataURL("image/jpeg", 0.86); save(); rerenderKeepScroll();
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  }
  function exportFile() {
    var blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
    var a = doc.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "mon-cv-" + (S.person.lastName || "sauvegarde").toLowerCase().replace(/[^a-z0-9]+/gi, "-") + ".json";
    doc.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function importFile(file) {
    var r = new FileReader();
    r.onload = function () {
      try { var o = JSON.parse(r.result); if (!o || o.v !== 1 || !o.person) throw 0; S = o; save(); draw(); C.toast(L("Sauvegarde chargée.", "Saved file loaded.")); }
      catch (e) { C.toast(L("Ce fichier n’est pas une sauvegarde de CV valide.", "This file is not a valid CV save.")); }
    };
    r.readAsText(file);
  }
  function loadSample() {
    var en = cvl() === "en";
    S.sector = S.sector || "tech";
    S.person = { firstName: "Alex", lastName: "Martin", title: en ? "Maintenance technician" : "Technicien de maintenance", email: "alex.martin@exemple.be", phone: "+32 470 00 00 00", city: en ? "Brussels" : "Bruxelles", linkedin: "", website: "", licence: "B", photo: S.person.photo || "" };
    S.profile = (SECTORS.filter(function (s) { return s.id === S.sector; })[0] || SECTORS[0]).profile[en ? "en" : "fr"];
    S.experiences = [
      { role: en ? "Maintenance technician" : "Technicien de maintenance", company: en ? "Example Industries" : "Industries Exemple", city: en ? "Charleroi" : "Charleroi", start: "2023-03", end: "", current: true,
        details: en ? "Managed preventive maintenance on 8 production lines\nReduced machine downtime through faster diagnosis\nTrained 3 new operators" : "Géré la maintenance préventive de 8 lignes de production\nRéduit les arrêts machines grâce à un diagnostic plus rapide\nFormé 3 nouveaux opérateurs" },
      { role: en ? "Electrician (internship)" : "Électricien (stage)", company: en ? "Example Electric" : "Électricité Exemple", city: "Namur", start: "2022-02", end: "2022-06", current: false,
        details: en ? "Wired industrial control cabinets\nCarried out tests and measurements" : "Câblé des armoires de commande industrielles\nRéalisé les essais et les mesures" }
    ];
    S.education = [{ degree: en ? "Bachelor in automation" : "Bachelier en automatisation", school: en ? "Example University College" : "Haute École Exemple", city: en ? "Brussels" : "Bruxelles", start: "2019-09", end: "2022-06", details: "" }];
    var sc = SECTORS.filter(function (s) { return s.id === S.sector; })[0] || SECTORS[0];
    S.skills = sc.skills[en ? "en" : "fr"].slice(0, 6); S.qualities = sc.qualities[en ? "en" : "fr"].slice(0, 4);
    S.languages = [{ name: en ? "French" : "Français", level: "native" }, { name: en ? "English" : "Anglais", level: "B2" }, { name: en ? "Dutch" : "Néerlandais", level: "A2" }];
    S.certs = en ? "VCA basic\nForklift licence" : "VCA de base\nPermis cariste"; S.interests = en ? "Football, volunteering, electronics" : "Football, bénévolat, électronique";
    var Lt = S.letter;
    if (!(Lt.intro || Lt.why || Lt.bring || Lt.closing)) {
      Lt.company = Lt.company || (en ? "Example Manufacturing" : "Exemple Production SA"); Lt.city = Lt.city || (en ? "Brussels" : "Bruxelles");
      ["intro", "why", "bring", "closing"].forEach(function (k) { Lt[k] = fill(SUGG[k][en ? "en" : "fr"]); });
    }
    save(); draw(); C.toast(L("Exemple chargé : remplacez les textes par les vôtres.", "Example loaded: replace the texts with your own."));
  }
  function doPrint() {
    if (S.mode === "cv" && !(S.person.firstName || S.person.lastName)) { C.toast(L("Ajoutez au moins votre nom avant de télécharger.", "Add at least your name before downloading.")); return; }
    var html = docHtml().replace(/<span class="ph">[^<]*<\/span>/g, "");
    C.printDoc(html, L("Enregistrez au format PDF dans la fenêtre d’impression.", "Choose “Save as PDF” in the print window."));
  }

  /* ---------- Démarrage ---------- */
  app.innerHTML = '<div class="cvb"><div class="cvb-form"></div><div class="cvb-preview" id="cv-preview"><div class="cvb-toolbar"><span class="cvb-pages"></span><button type="button" class="btn btn-primary btn-sm" data-act="print">' + ic("download") + '<span class="dl-label"></span></button></div><div class="cvb-stage"><div class="cvb-scale"></div></div></div></div>';
  stage = $(".cvb-stage", app); scaler = $(".cvb-scale", app); pagesEl = $(".cvb-pages", app);
  function labels() { $(".dl-label", app).textContent = L("Télécharger en PDF", "Download as PDF"); }
  labels(); draw();
  addEventListener("resize", renderPreview);
  C.on("lang", function () { labels(); draw(); });
})();
