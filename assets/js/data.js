/* =====================================================================
   COLIN H-TECH — CONTENU DU SITE
   ---------------------------------------------------------------------
   Services, réalisations, formations, annonces, FAQ, ressources.
   Pour ajouter un élément : copier un bloc { ... } existant (avec sa
   virgule), changer les textes FR/EN, enregistrer. Les pages, la
   recherche et l'assistant se mettent à jour tout seuls.
   Images : nom d'une photo de la liste « images » en bas du fichier,
   ou nom d'un fichier que tu ajoutes dans assets/img (ex. "mon-projet").
   ===================================================================== */
window.SITE_DATA = {

  /* ---------- 4 PÔLES (accueil, entreprise) ---------- */
  pillars: [
    { id: "automatisme", icon: "factory", img: "auto-robot", link: "services.html#automatisme",
      title: { fr: "Automatisme industriel", en: "Industrial automation" },
      text: { fr: "Programmation PLC, IHM/SCADA, schémas électriques, IoT et robotique : des installations fiables, documentées et prêtes à produire.",
              en: "PLC programming, HMI/SCADA, electrical schematics, IoT and robotics: reliable, documented systems ready for production." },
      tags: ["TIA Portal", "SCADA", "EPLAN", "Node-RED"] },
    { id: "web", icon: "code-xml", img: "web-desk", link: "services.html#web",
      title: { fr: "Développement web & digital", en: "Web & digital development" },
      text: { fr: "Sites vitrines, applications web et tableaux de bord : rapides, bien référencés et simples à gérer.",
              en: "Showcase websites, web apps and dashboards: fast, search-friendly and easy to manage." },
      tags: ["HTML / CSS / JS", "React", "Flask", "SEO"] },
    { id: "data", icon: "chart-line", img: "data-laptop", link: "services.html#data",
      title: { fr: "Data science & logiciel", en: "Data science & software" },
      text: { fr: "Analyse, visualisation et machine learning pour transformer vos données en décisions.",
              en: "Analysis, visualisation and machine learning that turn your data into decisions." },
      tags: ["Python", "Pandas", "scikit-learn", "Power BI"] },
    { id: "sante", icon: "heart-pulse", img: "med-or", link: "services.html#sante",
      title: { fr: "Technologies de la santé", en: "Health technology" },
      text: { fr: "Maintenance de dispositifs médicaux, conformité MDR / ISO 13485 et solutions e-health.",
              en: "Medical device maintenance, MDR / ISO 13485 compliance and e-health solutions." },
      tags: ["ISO 13485", "MDR 2017/745", "ISO 14971", "E-health"] }
  ],

  /* ---------- SERVICES (page Services) ----------
     price : texte libre FR/EN ("Sur devis", "À partir de 300 €"…)      */
  services: [
    { id: "automatisme", icon: "factory", img: "auto-hmi",
      title: { fr: "Automatisme industriel", en: "Industrial automation" },
      intro: { fr: "De l’automate à l’armoire électrique : nous concevons, programmons et documentons vos installations.",
               en: "From the PLC to the control cabinet: we design, program and document your installations." },
      items: [
        { icon: "cpu", title: { fr: "Programmation PLC", en: "PLC programming" },
          text: { fr: "Siemens S7 / TIA Portal, Schneider M340, Beckhoff. Ladder, FBD, ST, SFC. Projet complet de A à Z.",
                  en: "Siemens S7 / TIA Portal, Schneider M340, Beckhoff. Ladder, FBD, ST, SFC. Complete projects from A to Z." },
          price: { fr: "Sur devis — 2 à 5 jours", en: "On quote — 2 to 5 days" } },
        { icon: "monitor", title: { fr: "Interface IHM / SCADA", en: "HMI / SCADA interfaces" },
          text: { fr: "Supervision temps réel, alarmes, historiques. WinCC, Factory IO. Tableaux de bord de production.",
                  en: "Real-time supervision, alarms, history. WinCC, Factory IO. Production dashboards." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "circuit-board", title: { fr: "Schémas électriques CAO", en: "Electrical CAD schematics" },
          text: { fr: "EPLAN Electric P8, AutoCAD Electrical. Normes IEC 60364 et EN 60204. Armoires industrielles.",
                  en: "EPLAN Electric P8, AutoCAD Electrical. IEC 60364 and EN 60204 standards. Industrial control cabinets." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "radio", title: { fr: "IoT & acquisition de données", en: "IoT & data acquisition" },
          text: { fr: "Capteurs connectés, Node-RED, AWS IoT. Acquisition temps réel, historisation, alertes.",
                  en: "Connected sensors, Node-RED, AWS IoT. Real-time acquisition, data logging, alerts." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "bot", title: { fr: "Robotique industrielle", en: "Industrial robotics" },
          text: { fr: "Programmation et intégration de robots (Industrie 4.0). Simulation, mise en service, sécurité.",
                  en: "Robot programming and integration (Industry 4.0). Simulation, commissioning, safety." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "gauge", title: { fr: "Régulation & instrumentation", en: "Process control & instrumentation" },
          text: { fr: "PID, régulateurs, capteurs et actionneurs. Mesures industrielles, étalonnage, maintenance.",
                  en: "PID loops, controllers, sensors and actuators. Industrial measurement, calibration, maintenance." },
          price: { fr: "Sur devis", en: "On quote" } }
      ] },
    { id: "web", icon: "code-xml", img: "web-code",
      title: { fr: "Développement web & digital", en: "Web & digital development" },
      intro: { fr: "Des outils numériques sur mesure, rapides et prêts à être mis en ligne.",
               en: "Custom digital tools, fast and ready to go live." },
      items: [
        { icon: "globe", title: { fr: "Site vitrine professionnel", en: "Professional showcase website" },
          text: { fr: "Responsive, référencement (SEO), formulaire de contact, animations. HTML/CSS/JS. Délai : environ une semaine.",
                  en: "Responsive, search-optimised (SEO), contact form, animations. HTML/CSS/JS. Lead time: about one week." },
          price: { fr: "À partir de 300 €", en: "From €300" }, offer: "vitrine" },
        { icon: "layout-dashboard", title: { fr: "Application web / dashboard", en: "Web application / dashboard" },
          text: { fr: "Full-stack (React, Node.js, Python Flask), base de données, tableau de bord interactif.",
                  en: "Full-stack (React, Node.js, Python Flask), database, interactive dashboard." },
          price: { fr: "À partir de 800 €", en: "From €800" }, offer: "app" },
        { icon: "wrench", title: { fr: "Maintenance & optimisation", en: "Maintenance & optimisation" },
          text: { fr: "Refonte, mises à jour, performances, SEO, accessibilité. Site existant ou nouveau.",
                  en: "Redesign, updates, performance, SEO, accessibility. Existing or new websites." },
          price: { fr: "À partir de 150 €", en: "From €150" }, offer: "maintenance" }
      ] },
    { id: "data", icon: "chart-line", img: "data-server",
      title: { fr: "Data science & logiciel", en: "Data science & software" },
      intro: { fr: "Des données bien exploitées : rapports automatiques, modèles prédictifs et bases solides.",
               en: "Data put to work: automated reports, predictive models and solid databases." },
      items: [
        { icon: "brain-circuit", title: { fr: "Machine learning", en: "Machine learning" },
          text: { fr: "Modèles prédictifs, détection d’anomalies, classification. scikit-learn, TensorFlow. Applications industrielles.",
                  en: "Predictive models, anomaly detection, classification. scikit-learn, TensorFlow. Industrial applications." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "chart-line", title: { fr: "Analyse & visualisation", en: "Analysis & visualisation" },
          text: { fr: "Pandas, R, Power BI, Plotly. Rapports automatisés, tableaux de bord, données de capteurs industriels.",
                  en: "Pandas, R, Power BI, Plotly. Automated reports, dashboards, industrial sensor data." },
          price: { fr: "À partir de 200 €", en: "From €200" }, offer: "data" },
        { icon: "database", title: { fr: "Bases de données & SQL", en: "Databases & SQL" },
          text: { fr: "MariaDB, MongoDB, PostgreSQL. Conception, optimisation, intégration d’API, gestion documentaire.",
                  en: "MariaDB, MongoDB, PostgreSQL. Design, optimisation, API integration, document management." },
          price: { fr: "Sur devis", en: "On quote" } }
      ] },
    { id: "sante", icon: "heart-pulse", img: "med-tablet",
      title: { fr: "Technologies de la santé", en: "Health technology" },
      intro: { fr: "Des équipements de soins sûrs, suivis et conformes à la réglementation européenne.",
               en: "Safe, well-maintained care equipment that complies with European regulations." },
      items: [
        { icon: "stethoscope", title: { fr: "Maintenance de dispositifs médicaux", en: "Medical device maintenance" },
          text: { fr: "Maintenance préventive et corrective, tests de conformité, traçabilité documentaire (ISO 13485).",
                  en: "Preventive and corrective maintenance, compliance testing, documented traceability (ISO 13485)." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "clipboard-check", title: { fr: "Audit & mise en conformité", en: "Audit & compliance" },
          text: { fr: "MDR 2017/745, ISO 13485. Évaluation, mise en conformité, gestion des risques (ISO 14971).",
                  en: "MDR 2017/745, ISO 13485. Assessment, compliance work, risk management (ISO 14971)." },
          price: { fr: "Sur devis", en: "On quote" } },
        { icon: "smartphone", title: { fr: "E-health & dispositifs connectés", en: "E-health & connected devices" },
          text: { fr: "Conception d’aides à la personne, dispositifs paramédicaux connectés, interfaces patient.",
                  en: "Design of assistive devices, connected paramedical equipment, patient interfaces." },
          price: { fr: "Sur devis", en: "On quote" } }
      ] }
  ],

  /* ---------- TARIFS DE DÉPART (accueil, services) ---------- */
  offers: [
    { id: "vitrine", price: 300, icon: "globe", featured: true,
      name: { fr: "Site vitrine", en: "Showcase website" },
      features: { fr: ["Design responsive (mobile, tablette, ordinateur)", "Référencement (SEO) de base", "Formulaire de contact", "Animations soignées", "Livré en une semaine environ"],
                  en: ["Responsive design (mobile, tablet, desktop)", "Basic search optimisation (SEO)", "Contact form", "Polished animations", "Delivered in about one week"] } },
    { id: "app", price: 800, icon: "layout-dashboard",
      name: { fr: "Application web / dashboard", en: "Web app / dashboard" },
      features: { fr: ["Full-stack : React, Node.js ou Flask", "Base de données", "Tableau de bord interactif"],
                  en: ["Full-stack: React, Node.js or Flask", "Database", "Interactive dashboard"] } },
    { id: "data", price: 200, icon: "chart-line",
      name: { fr: "Analyse & visualisation de données", en: "Data analysis & visualisation" },
      features: { fr: ["Pandas, R, Power BI, Plotly", "Rapports automatisés", "Tableaux de bord"],
                  en: ["Pandas, R, Power BI, Plotly", "Automated reports", "Dashboards"] } },
    { id: "maintenance", price: 150, icon: "wrench",
      name: { fr: "Maintenance & optimisation web", en: "Website maintenance & optimisation" },
      features: { fr: ["Refonte et mises à jour", "Performances et SEO", "Accessibilité"],
                  en: ["Redesign and updates", "Performance and SEO", "Accessibility"] } }
  ],

  /* ---------- RÉALISATIONS ----------
     cat : auto | web | data | securite      link : adresse ou ""          */
  projects: [
    { id: "ligne-de-tri", cat: "auto", img: "auto-conveyor",
      title: { fr: "Ligne de tri automatisée", en: "Automated sorting line" },
      kicker: { fr: "Automatisme — PLC Siemens", en: "Automation — Siemens PLC" },
      text: { fr: "Programmation d’une ligne de tri industrielle sur TIA Portal : Ladder, FBD, gestion des entrées/sorties, simulation sur Factory IO.",
              en: "Programming an industrial sorting line in TIA Portal: Ladder, FBD, I/O handling, simulation in Factory IO." },
      tags: ["TIA Portal", "Factory IO", "Ladder"], link: "" },
    { id: "dashboard-iot", cat: "auto", img: "iot-chip",
      title: { fr: "Dashboard IoT industriel", en: "Industrial IoT dashboard" },
      kicker: { fr: "IoT — Node-RED et AWS", en: "IoT — Node-RED and AWS" },
      text: { fr: "Acquisition de données de capteurs via Node-RED, stockage cloud AWS, tableau de bord temps réel avec alertes automatiques.",
              en: "Sensor data acquisition with Node-RED, AWS cloud storage, real-time dashboard with automatic alerts." },
      tags: ["Node-RED", "AWS IoT", "MQTT"], link: "" },
    { id: "donnees-industrielles", cat: "data", img: "data-dashboard",
      title: { fr: "Analyse de données industrielles", en: "Industrial data analysis" },
      kicker: { fr: "Data science — R et Python", en: "Data science — R and Python" },
      text: { fr: "Traitement et visualisation de données de capteurs pour optimiser des processus de production. Rapport automatisé et alertes.",
              en: "Processing and visualising sensor data to optimise production processes. Automated reporting and alerts." },
      tags: ["R", "Python", "Matplotlib"], link: "" },
    { id: "detection-fraude", cat: "data", img: "fraud-card",
      title: { fr: "Détection de fraude bancaire", en: "Credit card fraud detection" },
      kicker: { fr: "Machine learning — Python", en: "Machine learning — Python" },
      text: { fr: "Modèle de machine learning qui repère les transactions frauduleuses : jeux de données déséquilibrés, évaluation ROC/AUC, optimisation des hyperparamètres.",
              en: "A machine learning model that flags fraudulent transactions: imbalanced datasets, ROC/AUC evaluation, hyperparameter tuning." },
      tags: ["Python", "scikit-learn", "Pandas"], link: "https://github.com/jinay26/Credit-Card-Fraud-Detection", linkLabel: "GitHub" },
    { id: "steganographie", cat: "securite", img: "security-lock",
      title: { fr: "Stéganographie d’images", en: "Image steganography" },
      kicker: { fr: "Sécurité — cryptographie", en: "Security — cryptography" },
      text: { fr: "Chiffrement AES combiné à la stéganographie LSB pour dissimuler des données sensibles dans des images JPEG/PNG. Projet de recherche en cybersécurité.",
              en: "AES encryption combined with LSB steganography to hide sensitive data inside JPEG/PNG images. A cybersecurity research project." },
      tags: ["Python", "AES", "PIL"], link: "https://github.com/jinay26/Image-Steganography", linkLabel: "GitHub" },
    { id: "site-colin-h-tech", cat: "web", img: "web-code",
      title: { fr: "Site COLIN H-TECH", en: "COLIN H-TECH website" },
      kicker: { fr: "Développement web — front-end", en: "Web development — front-end" },
      text: { fr: "Site professionnel multilingue en HTML/CSS/JS sans framework : responsive, formulaire EmailJS, RGPD et animations.",
              en: "Multilingual professional website in framework-free HTML/CSS/JS: responsive, EmailJS form, GDPR-ready, animated." },
      tags: ["HTML", "CSS", "JavaScript"], link: "https://pctadon.github.io/website/", linkLabel: { fr: "Voir le site", en: "Visit the site" } }
  ],

  /* ---------- FORMATIONS (page Formations + panier) ---------- */
  formations: [
    { id: "f-plc", price: 49, hours: 6, icon: "cpu", img: "auto-plc",
      title: { fr: "Introduction à l’automatisme PLC", en: "Introduction to PLC automation" },
      level: { fr: "Débutant → intermédiaire", en: "Beginner → intermediate" },
      text: { fr: "Programmation d’automates industriels en Ladder et FBD avec Siemens TIA Portal, exercices pratiques sur Factory IO.",
              en: "Industrial PLC programming in Ladder and FBD with Siemens TIA Portal, hands-on exercises in Factory IO." },
      points: { fr: ["Architecture d’un système automatisé", "Programmation Ladder et FBD", "Gestion des entrées/sorties", "Projet : ligne de tri automatisée"],
                en: ["Architecture of an automated system", "Ladder and FBD programming", "Handling inputs/outputs", "Project: automated sorting line"] } },
    { id: "f-python", price: 79, hours: 12, icon: "chart-line", img: "code-screen",
      title: { fr: "Python pour l’analyse de données", en: "Python for data analysis" },
      level: { fr: "Débutant → avancé", en: "Beginner → advanced" },
      text: { fr: "La data science appliquée à l’industrie : Pandas, NumPy, Matplotlib et machine learning avec scikit-learn.",
              en: "Data science applied to industry: Pandas, NumPy, Matplotlib and machine learning with scikit-learn." },
      points: { fr: ["Bases de Python et environnement", "Manipulation de données avec Pandas", "Visualisation Matplotlib / Seaborn", "Projet : données de capteurs industriels"],
                en: ["Python basics and setup", "Data wrangling with Pandas", "Visualisation with Matplotlib / Seaborn", "Project: industrial sensor data"] } },
    { id: "f-web", price: 39, hours: 8, icon: "code-xml", img: "code-colors",
      title: { fr: "Créer son site web professionnel", en: "Build your professional website" },
      level: { fr: "Tous niveaux", en: "All levels" },
      text: { fr: "De zéro à un site moderne et en ligne : HTML5, CSS3, JavaScript, design responsive.",
              en: "From zero to a modern, live website: HTML5, CSS3, JavaScript, responsive design." },
      points: { fr: ["Structure HTML sémantique", "CSS moderne (Flexbox, Grid, animations)", "Interactivité en JavaScript", "Mise en ligne gratuite sur GitHub Pages"],
                en: ["Semantic HTML structure", "Modern CSS (Flexbox, Grid, animations)", "Interactivity with JavaScript", "Free hosting on GitHub Pages"] } },
    { id: "f-medtech", price: 59, hours: 5, icon: "heart-pulse", img: "med-monitor",
      title: { fr: "Technologies médicales & conformité", en: "Medical technology & compliance" },
      level: { fr: "Intermédiaire", en: "Intermediate" },
      text: { fr: "La réglementation des dispositifs médicaux : ISO 13485, MDR 2017/745, maintenance et traçabilité.",
              en: "Medical device regulations: ISO 13485, MDR 2017/745, maintenance and traceability." },
      points: { fr: ["Réglementation des DM en Europe (MDR)", "Maintenance préventive et corrective", "Contrôle qualité et traçabilité", "Gestion documentaire ISO 13485"],
                en: ["Medical device regulation in Europe (MDR)", "Preventive and corrective maintenance", "Quality control and traceability", "ISO 13485 document management"] } },
    { id: "f-ml", price: 99, hours: 10, icon: "brain-circuit", img: "ai-chip",
      title: { fr: "Machine learning appliqué", en: "Applied machine learning" },
      level: { fr: "Intermédiaire", en: "Intermediate" },
      text: { fr: "Classification, régression et clustering, appliqués à la détection d’anomalies industrielles.",
              en: "Classification, regression and clustering, applied to industrial anomaly detection." },
      points: { fr: ["scikit-learn de A à Z", "Évaluation et optimisation de modèles", "Détection d’anomalies et clustering", "Projet : prédiction de pannes machines"],
                en: ["scikit-learn from A to Z", "Model evaluation and tuning", "Anomaly detection and clustering", "Project: predicting machine failures"] } },
    { id: "f-bundle", price: 249, hours: 0, icon: "award", img: "learn-team", bundle: true,
      title: { fr: "Pack Ingénieur numérique", en: "Digital engineer bundle" },
      level: { fr: "Pack complet — meilleure valeur", en: "Complete bundle — best value" },
      text: { fr: "Toutes les formations actuelles et futures : la montée en compétences la plus complète.",
              en: "Every current and future course: the most complete way to level up." },
      points: { fr: ["Les 5 formations actuelles", "Accès aux futures formations", "Support prioritaire par e-mail", "Attestation de suivi"],
                en: ["All 5 current courses", "Access to future courses", "Priority e-mail support", "Certificate of completion"] } }
  ],

  formationsFaq: [
    { q: { fr: "Comment accéder aux formations ?", en: "How do I access a course?" },
      a: { fr: "Après paiement, vous recevez par e-mail, sous 24 h, un lien d’accès à toutes les ressources téléchargeables.",
           en: "After payment, you receive an access link to all downloadable resources by e-mail within 24 hours." } },
    { q: { fr: "L’accès est-il vraiment à vie ?", en: "Is access really for life?" },
      a: { fr: "Oui : vous gardez l’accès aux ressources et aux mises à jour, sans frais supplémentaires.",
           en: "Yes: you keep access to the resources and updates at no extra cost." } },
    { q: { fr: "Y a-t-il un suivi personnalisé ?", en: "Is there personal support?" },
      a: { fr: "Un support par e-mail est inclus. Le pack offre un support prioritaire avec réponse sous 48 h.",
           en: "E-mail support is included. The bundle includes priority support with a reply within 48 hours." } },
    { q: { fr: "Recevrai-je une facture ?", en: "Will I get an invoice?" },
      a: { fr: "Oui, une facture est émise pour chaque achat ; elle peut servir pour vos déductions professionnelles.",
           en: "Yes, an invoice is issued for every purchase; you can use it for business expense claims." } }
  ],

  /* ---------- ANNONCES & ACTUALITÉS ----------
     date : "AAAA-MM"   cat : annonce | nouveaute | formation | entreprise
     pinned : true → affichée dans la barre d'annonce en haut des pages    */
  news: [
    { id: "cours-eloquence", date: "2026-12", cat: "nouveaute", img: "learn-team", link: "eloquence/",
      title: { fr: "Nouveau : le cours d’éloquence et d’expression, à lire ou à écouter", en: "New: the eloquence and self-expression course, to read or to listen to" },
      text: { fr: "Écouter pour comprendre, savoir quand parler et quand se taire, poser les bonnes questions, dire clairement ce qu’on pense, s’affirmer sans agresser, gérer un désaccord, puis convaincre sans manipuler, raconter, utiliser une citation philosophique, parler en public, gérer le trac et réussir un entretien : chaque chapitre montre la mauvaise réponse et la bonne, avec des dialogues à choix, des entraînements, des exercices et des quiz. Le cours se lit aussi à voix haute, et des outils permettent de compter ses tics de langage, de mesurer son rythme, de s’enregistrer, de préparer un exposé ou un pitch d’une minute. Gratuit, sur ordinateur et sur téléphone.",
              en: "Listening to understand, knowing when to speak and when to stay silent, asking good questions, saying clearly what you think, standing up for yourself without aggression, handling disagreement, then persuading without manipulating, storytelling, using a philosophical quote, public speaking, handling stage fright and succeeding in a job interview: each chapter shows the wrong answer and the right one, with interactive dialogues, practice tools, exercises and quizzes. The course can also be read aloud, and tools let you count your filler words, measure your pace, record yourself, and plan a talk or a one-minute pitch. Free, on computer and phone (in French)." },
      cta: { fr: "Ouvrir le cours", en: "Open the course" } },
    { id: "cours-electricite", date: "2026-12", cat: "nouveaute", img: "pcb-flat", link: "electricite-electronique/",
      title: { fr: "Nouveau : le cours d’électricité et d’électronique, avec simulateur de circuits", en: "New: the electricity and electronics course, with a circuit simulator" },
      text: { fr: "Loi d’Ohm, puissance, Kirchhoff, alternatif, triphasé, moteurs et sécurité électrique en Belgique, puis diodes, transistors, MOSFET, amplificateurs, filtres, capteurs et électronique médicale, et enfin contacteurs, démarrage des moteurs, électronique de puissance, logique, Karnaugh et microcontrôleurs. Chaque circuit est calculé en direct, avec exercices corrigés, quiz et un simulateur pour monter ses propres circuits. Gratuit, sur ordinateur et sur téléphone.",
              en: "Ohm’s law, power, Kirchhoff, AC, three-phase, motors and electrical safety in Belgium, then diodes, transistors, MOSFETs, amplifiers, filters, sensors and medical electronics, and finally contactors, motor starting, power electronics, logic, Karnaugh maps and microcontrollers. Every circuit is calculated live, with worked exercises, quizzes and a simulator to build your own circuits. Free, on computer and phone (in French)." },
      cta: { fr: "Ouvrir le cours", en: "Open the course" } },
    { id: "cours-pid", date: "2026-12", cat: "nouveaute", img: "auto-hmi", link: "regulation-pid/",
      title: { fr: "Nouveau : le cours de régulation PID, avec simulateur", en: "New: the PID control course, with a simulator" },
      text: { fr: "Tout ou rien, P, PI et PID expliqués pas à pas : on règle un four, une cuve et une couveuse dans un simulateur, chaque calcul est détaillé, avec exercices corrigés, quiz, exemples réels, métiers et diplômes. Une partie 2 (sens d’action, identification, Bode, cascade, capteurs et vannes, appareils médicaux) et un composeur pour simuler vos propres boucles complètent le cours.",
              en: "On-off, P, PI and PID explained step by step: tune an oven, a tank and an incubator in a simulator, with every calculation detailed, worked exercises, a quiz, real-life examples, jobs and degrees. A part 2 (control action, identification, Bode, cascade, sensors and valves, medical devices) and a composer to simulate your own loops complete the course." },
      cta: { fr: "Ouvrir le cours", en: "Open the course" } },
    { id: "diagramme-air-humide", date: "2026-12", cat: "nouveaute", img: "med-or", link: "diagramme/",
      title: { fr: "Le diagramme de l’air humide est en ligne", en: "The psychrometric chart is online" },
      text: { fr: "Diagrammes de Carrier et de Mollier, évolutions de l’air avec leurs puissances et dimensionnement de centrale de traitement d’air, avec chaque calcul expliqué pas à pas. Gratuit, sur ordinateur et sur téléphone.",
              en: "Carrier and Mollier charts, air processes with their power and air handling unit sizing, with every calculation explained step by step. Free, on computer and phone." },
      cta: { fr: "Ouvrir le diagramme", en: "Open the chart" } },
    { id: "cv-gratuit", date: "2026-11", cat: "nouveaute", pinned: true, img: "learn-laptop", link: "cv.html",
      title: { fr: "Nouveau : créez votre CV gratuitement", en: "New: build your CV for free" },
      text: { fr: "Un créateur de CV guidé par métier, avec des modèles professionnels, une lettre de motivation et le téléchargement en PDF. Gratuit, sans inscription, et vos données restent sur votre appareil.",
              en: "A CV builder guided by job field, with professional templates, a cover letter and PDF download. Free, no sign-up, and your data stays on your device." },
      cta: { fr: "Créer mon CV", en: "Build my CV" } },
    { id: "factures-qr", date: "2026-11", cat: "nouveaute", img: "data-laptop", link: "outils.html#factures",
      title: { fr: "Factures, devis et QR codes en quelques clics", en: "Invoices, quotes and QR codes in a few clicks" },
      text: { fr: "Pour les indépendants et les PME : factures et devis avec TVA belge, communication structurée et QR code de paiement, plus un générateur de QR codes (lien, contact, Wi-Fi, virement).",
              en: "For freelancers and small businesses: invoices and quotes with Belgian VAT, structured reference and payment QR code, plus a QR code generator (link, contact, Wi-Fi, transfer)." },
      cta: { fr: "Essayer gratuitement", en: "Try it for free" } },
    { id: "permis-2027", date: "2026-11", cat: "annonce", pinned: true, img: "drive-road", link: "permis/",
      title: { fr: "Le Permis Réussi : la version démo est en ligne", en: "Le Permis Réussi: the demo is live" },
      text: { fr: "Notre plateforme pour réussir la théorie du permis B en Belgique : cours illustrés, exercices corrigés, panneaux, examens blancs dans les conditions officielles et salon des élèves. Inscription gratuite pendant la démo ; lancement complet en 2027.",
              en: "Our platform for passing the Belgian category B driving theory test: illustrated lessons, corrected exercises, road signs, mock exams in official conditions and a learners’ lounge. Free sign-up during the demo; full launch in 2027." },
      cta: { fr: "Essayer la démo", en: "Try the demo" } },
    { id: "nouveau-site", date: "2026-11", cat: "nouveaute", img: "web-desk", link: "index.html",
      title: { fr: "Un nouveau site, plus complet", en: "A new, more complete website" },
      text: { fr: "Site entièrement repensé : français et anglais, assistant intégré, recherche, outils en ligne gratuits, formations en préparation et annonces régulières.",
              en: "A fully redesigned site: French and English, built-in assistant, search, free online tools, courses in preparation and regular announcements." },
      cta: { fr: "Faire le tour", en: "Take a look" } },
    { id: "outils-gratuits", date: "2026-11", cat: "nouveaute", img: "pcb-flat", link: "outils.html",
      title: { fr: "Des outils techniques gratuits en ligne", en: "Free technical tools online" },
      text: { fr: "Convertisseur d’unités industrielles, loi d’Ohm, code couleur des résistances et indices de protection IP : directement dans votre navigateur.",
              en: "Industrial unit converter, Ohm’s law, resistor colour code and IP ratings: right in your browser." },
      cta: { fr: "Essayer les outils", en: "Try the tools" } },
    { id: "site-v2", date: "2026-05", cat: "formation", img: "learn-team", link: "formations.html",
      title: { fr: "Formations en ligne disponibles", en: "Online courses available" },
      text: { fr: "Automatisme PLC, Python pour la data, création de site web, technologies médicales et machine learning, avec accès à vie.",
              en: "PLC automation, Python for data, website building, medical technology and machine learning, with lifetime access." },
      cta: { fr: "Voir les formations", en: "See the courses" } },
    { id: "nouveaux-projets", date: "2026-03", cat: "entreprise", img: "engineer", link: "contact.html",
      title: { fr: "Ouverts aux nouveaux projets", en: "Open to new projects" },
      text: { fr: "Missions en automatisme, web, data et technologies de la santé, en Belgique et à distance.",
              en: "Projects in automation, web, data and health technology, in Belgium and remotely." },
      cta: { fr: "Parler de votre projet", en: "Discuss your project" } }
  ],

  /* ---------- SERVICES CV (page CV + panier) ----------
     Prix proposés : à adapter librement (ou supprimer un bloc).            */
  extras: [
    { id: "cv-relecture", kind: "service", price: 19, icon: "pen-line",
      title: { fr: "Relecture de CV par un professionnel", en: "Professional CV review" },
      level: { fr: "en ligne, retour sous 48 h", en: "online, feedback within 48 h" },
      text: { fr: "Un regard extérieur sur votre CV avant de postuler.", en: "A fresh pair of eyes on your CV before you apply." },
      points: { fr: ["Corrections de fond et de forme", "Conseils adaptés au poste visé", "Retour écrit détaillé par e-mail"],
                en: ["Content and layout corrections", "Advice tailored to the target job", "Detailed written feedback by e-mail"] } },
    { id: "cv-accompagnement", kind: "service", price: 39, icon: "users", featured: true,
      title: { fr: "CV et lettre de motivation accompagnés", en: "Guided CV and cover letter" },
      level: { fr: "séance d’1 h en visio", en: "1-hour video session" },
      text: { fr: "On finalise ensemble votre CV et votre lettre pour une candidature précise.", en: "We finalise your CV and cover letter together for a specific application." },
      points: { fr: ["CV et lettre finalisés pendant la séance", "Mise en valeur de votre parcours", "Versions PDF prêtes à envoyer"],
                en: ["CV and letter finalised during the session", "Your background presented at its best", "PDF versions ready to send"] } }
  ],

  cvFaq: [
    { q: { fr: "Le créateur de CV est-il vraiment gratuit ?", en: "Is the CV builder really free?" },
      a: { fr: "Oui : la création, les modèles et le téléchargement en PDF sont gratuits, sans inscription.", en: "Yes: building, templates and PDF download are free, with no sign-up." } },
    { q: { fr: "Mes données sont-elles envoyées quelque part ?", en: "Is my data sent anywhere?" },
      a: { fr: "Non. Votre CV est enregistré uniquement dans votre navigateur, sur votre appareil. Vous pouvez aussi le sauvegarder dans un fichier pour le reprendre plus tard.", en: "No. Your CV is stored only in your browser, on your device. You can also save it to a file to continue later." } },
    { q: { fr: "Comment obtenir mon CV en PDF ?", en: "How do I get my CV as a PDF?" },
      a: { fr: "Cliquez sur « Télécharger en PDF », puis choisissez « Enregistrer au format PDF » comme destination dans la fenêtre qui s’ouvre.", en: "Click “Download as PDF”, then choose “Save as PDF” as the destination in the window that opens." } },
    { q: { fr: "Mon CV sera-t-il lu par les logiciels de recrutement ?", en: "Will recruitment software be able to read my CV?" },
      a: { fr: "Le PDF contient du vrai texte, lisible par ces logiciels. Pour les grandes entreprises, le modèle Minimal (une seule colonne) reste le plus sûr.", en: "The PDF contains real text that this software can read. For large companies, the Minimal template (single column) is the safest choice." } },
    { q: { fr: "Puis-je faire mon CV en néerlandais, en anglais ou en allemand ?", en: "Can I make my CV in Dutch, English or German?" },
      a: { fr: "Oui : choisissez la langue du CV et les titres des rubriques sont traduits automatiquement. Le contenu reste celui que vous écrivez.", en: "Yes: choose the CV language and the section headings are translated automatically. The content is whatever you write." } },
    { q: { fr: "Où trouver des offres d’emploi ?", en: "Where can I find job offers?" },
      a: { fr: "Consultez les services publics de l’emploi : le Forem en Wallonie, Actiris à Bruxelles et le VDAB en Flandre.", en: "Check the public employment services: Le Forem in Wallonia, Actiris in Brussels and VDAB in Flanders." } }
  ],

  /* ---------- AVIS CLIENTS ----------
     UNIQUEMENT de vrais avis, envoyés par tes clients avec le formulaire de la page avis.html.
     Chaque avis t'arrive par e-mail avec, à la fin, un bloc prêt à copier ici.
     Vérifie que c'est bien un client, colle le bloc entre les crochets ci-dessous, enregistre :
     l'avis s'affiche sur la page « Avis clients » (et sur l'accueil dès le premier avis).
     Exemple de format (les deux barres // au début empêchent l'affichage) :
     // { name: "Prénom N.", rating: 5, date: "2026-12", service: "web", lang: "fr", text: "Texte écrit par le client." },
  */
  reviews: [
  ],

  /* Prestations proposées dans le formulaire d'avis (id → libellé) */
  reviewServices: [
    { id: "web", fr: "Site web ou application", en: "Website or app" },
    { id: "auto", fr: "Automatisme / PLC", en: "Automation / PLC" },
    { id: "data", fr: "Data & intelligence artificielle", en: "Data & AI" },
    { id: "sante", fr: "Technologies de la santé", en: "Health technology" },
    { id: "formation", fr: "Formation ou cours", en: "Course or lessons" },
    { id: "cv", fr: "Relecture ou accompagnement CV", en: "CV review or coaching" },
    { id: "autre", fr: "Autre", en: "Other" }
  ],

  /* ---------- PROJET 2027 ---------- */
  permis: {
    features: [
      { icon: "book-open", title: { fr: "Cours illustrés", en: "Illustrated lessons" },
        text: { fr: "Le code de la route belge expliqué simplement, chapitre par chapitre.", en: "The Belgian highway code explained simply, chapter by chapter." } },
      { icon: "signpost", title: { fr: "Panneaux & signalisation", en: "Signs & road markings" },
        text: { fr: "Panneaux, marquages et feux, avec des repères pour bien les retenir.", en: "Signs, markings and lights, with memory aids that make them stick." } },
      { icon: "list-checks", title: { fr: "Exercices corrigés", en: "Corrected exercises" },
        text: { fr: "Des questions par thème, avec une explication pour chaque réponse.", en: "Questions by topic, with an explanation for every answer." } },
      { icon: "timer", title: { fr: "Examens blancs", en: "Mock exams" },
        text: { fr: "Des séries chronométrées dans les conditions de l’examen officiel.", en: "Timed series in official exam conditions." } },
      { icon: "eye", title: { fr: "Perception des risques", en: "Hazard perception" },
        text: { fr: "S’entraîner à repérer les dangers comme au volant.", en: "Practise spotting hazards as you would behind the wheel." } },
      { icon: "user", title: { fr: "Profil & progression", en: "Profile & progress" },
        text: { fr: "Un espace élève pour suivre vos scores et reprendre où vous en étiez.", en: "A student area to track your scores and pick up where you left off." } }
    ],
    roadmap: [
      { status: "done", title: { fr: "Contenus des cours", en: "Lesson content" }, text: { fr: "34 leçons illustrées, à jour du code belge", en: "34 illustrated lessons, up to date with the Belgian code" } },
      { status: "done", title: { fr: "Version démo en ligne", en: "Demo online" }, text: { fr: "Comptes élèves, exercices, examens blancs et salon", en: "Learner accounts, exercises, mock exams and lounge" } },
      { status: "now", title: { fr: "Banque de questions", en: "Question bank" }, text: { fr: "De nouvelles questions corrigées chaque semaine", en: "New corrected questions every week" } },
      { status: "launch", title: { fr: "Lancement public", en: "Public launch" }, text: { fr: "2027", en: "2027" } }
    ],
    quiz: [
      { q: { fr: "Sur autoroute, quelle est la vitesse maximale autorisée pour une voiture, sauf signalisation contraire ?",
             en: "On a motorway, what is the maximum speed for a car unless signs say otherwise?" },
        options: ["100 km/h", "120 km/h", "130 km/h"], answer: 1,
        explain: { fr: "En Belgique, la vitesse est limitée à 120 km/h sur autoroute (avec un minimum de 70 km/h).",
                   en: "In Belgium the motorway speed limit is 120 km/h (with a minimum of 70 km/h)." } },
      { q: { fr: "À un carrefour sans signalisation, à qui devez-vous céder le passage ?",
             en: "At a junction with no signs, who must you give way to?" },
        options: { fr: ["Au conducteur qui vient de droite", "Au conducteur qui vient de gauche", "Au véhicule le plus grand"],
                   en: ["The driver coming from the right", "The driver coming from the left", "The largest vehicle"] }, answer: 0,
        explain: { fr: "C’est la priorité de droite, règle de base du code de la route belge.",
                   en: "This is priority to the right, a core rule of the Belgian highway code." } },
      { q: { fr: "Le feu passe à l’orange fixe alors que vous approchez. Que faites-vous ?",
             en: "The light turns steady amber as you approach. What do you do?" },
        options: { fr: ["J’accélère pour passer", "Je m’arrête, sauf si je suis trop près pour m’arrêter en sécurité", "Je continue dans tous les cas"],
                   en: ["Speed up to get through", "Stop, unless I am too close to stop safely", "Carry on in every case"] }, answer: 1,
        explain: { fr: "L’orange fixe impose l’arrêt, sauf si le conducteur en est si près qu’il ne peut plus s’arrêter en sécurité.",
                   en: "Steady amber means stop, unless you are so close that you can no longer stop safely." } },
      { q: { fr: "Quel est le taux d’alcool maximal autorisé pour un conducteur (hors chauffeurs professionnels) ?",
             en: "What is the maximum blood alcohol level for a driver (excluding professional drivers)?" },
        options: ["0,2 g/l", "0,5 g/l", "0,8 g/l"], answer: 1,
        explain: { fr: "La limite est de 0,5 g d’alcool par litre de sang ; elle est plus basse pour les chauffeurs professionnels.",
                   en: "The limit is 0.5 g of alcohol per litre of blood; it is lower for professional drivers." } },
      { q: { fr: "Que signifie un panneau triangulaire à bord rouge, pointe vers le bas ?",
             en: "What does a triangular sign with a red border, pointing down, mean?" },
        options: { fr: ["Cédez le passage", "Arrêt obligatoire (stop)", "Sens interdit"],
                   en: ["Give way", "Mandatory stop", "No entry"] }, answer: 0,
        explain: { fr: "C’est le panneau B1 : vous devez céder le passage aux usagers de la voie que vous allez croiser ou emprunter.",
                   en: "This is sign B1: you must give way to road users on the road you are about to cross or join." } }
    ]
  },

  /* ---------- MÉTHODE (accueil, entreprise, services) ---------- */
  process: [
    { icon: "message-circle", title: { fr: "Écoute & analyse", en: "Listening & analysis" },
      text: { fr: "Nous clarifions vos besoins, vos contraintes et vos objectifs.", en: "We clarify your needs, constraints and goals." } },
    { icon: "file-text", title: { fr: "Proposition & devis", en: "Proposal & quote" },
      text: { fr: "Une solution claire, chiffrée et planifiée, sans surprise.", en: "A clear, costed and scheduled solution, with no surprises." } },
    { icon: "settings", title: { fr: "Conception & réalisation", en: "Design & build" },
      text: { fr: "Une réalisation par étapes, avec des points d’avancement réguliers.", en: "Step-by-step delivery with regular progress updates." } },
    { icon: "shield-check", title: { fr: "Tests & mise en service", en: "Testing & commissioning" },
      text: { fr: "Vérifications, essais et livraison dans votre environnement.", en: "Checks, trials and delivery in your environment." } },
    { icon: "graduation-cap", title: { fr: "Formation & suivi", en: "Training & follow-up" },
      text: { fr: "Prise en main, documentation et accompagnement après la livraison.", en: "Onboarding, documentation and support after delivery." } }
  ],

  values: [
    { icon: "ruler", title: { fr: "Rigueur industrielle", en: "Industrial rigour" },
      text: { fr: "Normes, documentation et essais : chaque livrable est vérifié.", en: "Standards, documentation and testing: every deliverable is checked." } },
    { icon: "lightbulb", title: { fr: "Innovation logicielle", en: "Software innovation" },
      text: { fr: "Des outils modernes — web, data, IA — au service du terrain.", en: "Modern tools — web, data, AI — that serve real-world operations." } },
    { icon: "shield-check", title: { fr: "Conformité intégrée", en: "Built-in compliance" },
      text: { fr: "IEC, ISO 13485, MDR, RGPD : la réglementation prise en compte dès la conception.", en: "IEC, ISO 13485, MDR, GDPR: regulations considered from the very first design." } },
    { icon: "handshake", title: { fr: "Proximité", en: "Close contact" },
      text: { fr: "Un interlocuteur unique, une réponse sous 24 h, en français ou en anglais.", en: "A single point of contact and a reply within 24 hours, in French or English." } }
  ],

  stats: [
    { value: 10, suffix: "+", label: { fr: "projets réalisés", en: "projects delivered" } },
    { value: 18, suffix: "+", label: { fr: "technologies maîtrisées", en: "technologies mastered" } },
    { value: 4, suffix: "", label: { fr: "pôles d’expertise", en: "areas of expertise" } },
    { value: 24, suffix: " h", label: { fr: "pour vous répondre", en: "to get back to you" } }
  ],

  /* ---------- FAQ GÉNÉRALE (accueil + assistant) ---------- */
  faq: [
    { q: { fr: "Quels types de projets réalisez-vous ?", en: "What kind of projects do you take on?" },
      a: { fr: "Automatisme industriel (PLC, SCADA, schémas électriques, IoT), sites et applications web, analyse de données et machine learning, et technologies de la santé (maintenance et conformité des dispositifs médicaux).",
           en: "Industrial automation (PLC, SCADA, electrical schematics, IoT), websites and web apps, data analysis and machine learning, and health technology (medical device maintenance and compliance)." } },
    { q: { fr: "Combien coûte un site vitrine ?", en: "How much does a showcase website cost?" },
      a: { fr: "À partir de 300 €, livré en une semaine environ. Le prix exact dépend du nombre de pages et des options : vous recevez un devis clair avant de commencer.",
           en: "From €300, delivered in about one week. The exact price depends on the number of pages and options: you get a clear quote before any work starts." } },
    { q: { fr: "Intervenez-vous sur site ?", en: "Do you work on site?" },
      a: { fr: "Oui, à Bruxelles et en Wallonie. Les projets web, data et la plupart des développements se font aussi entièrement à distance.",
           en: "Yes, in Brussels and Wallonia. Web and data projects, and most development work, can also be done fully remotely." } },
    { q: { fr: "Comment se déroule un projet ?", en: "How does a project run?" },
      a: { fr: "Cinq étapes : écoute et analyse, proposition et devis, conception et réalisation, tests et mise en service, puis formation et suivi.",
           en: "Five steps: listening and analysis, proposal and quote, design and build, testing and commissioning, then training and follow-up." } },
    { q: { fr: "Comment se passe le paiement ?", en: "How does payment work?" },
      a: { fr: "Après confirmation du devis ou de la commande, vous recevez une facture avec les modalités de paiement (virement ou paiement en ligne).",
           en: "Once the quote or order is confirmed, you receive an invoice with the payment details (bank transfer or online payment)." } },
    { q: { fr: "Quand sort Le Permis Réussi ?", en: "When does Le Permis Réussi launch?" },
      a: { fr: "Le lancement est prévu en 2027. Inscrivez-vous sur la page du projet pour être prévenu en premier.",
           en: "The launch is planned for 2027. Sign up on the project page to be the first to know." } }
  ],

  /* ---------- RESSOURCES (page Outils) ----------
     url vide → bouton « Demander » ; url remplie → bouton « Télécharger » */
  resources: [
    { icon: "file-text", title: { fr: "Guide de démarrage TIA Portal", en: "TIA Portal getting-started guide" }, meta: { fr: "PDF — 24 pages", en: "PDF — 24 pages" }, url: "" },
    { icon: "file-text", title: { fr: "Aide-mémoire Ladder / FBD", en: "Ladder / FBD cheat sheet" }, meta: { fr: "PDF — automates Siemens", en: "PDF — Siemens PLCs" }, url: "" },
    { icon: "file-text", title: { fr: "Guide Node-RED pour l’IoT", en: "Node-RED guide for IoT" }, meta: { fr: "PDF — 16 pages", en: "PDF — 16 pages" }, url: "" },
    { icon: "file-text", title: { fr: "Aide-mémoire Python data science", en: "Python data science cheat sheet" }, meta: { fr: "PDF — 8 pages", en: "PDF — 8 pages" }, url: "" },
    { icon: "clipboard-check", title: { fr: "Checklist maintenance des dispositifs médicaux", en: "Medical device maintenance checklist" }, meta: { fr: "PDF — ISO 13485", en: "PDF — ISO 13485" }, url: "" },
    { icon: "code-xml", title: { fr: "Modèle de site web professionnel", en: "Professional website template" }, meta: { fr: "ZIP — HTML/CSS/JS", en: "ZIP — HTML/CSS/JS" }, url: "" },
    { icon: "file-text", title: { fr: "Modèle de rapport technique", en: "Technical report template" }, meta: { fr: "DOCX", en: "DOCX" }, url: "" },
    { icon: "file-text", title: { fr: "Modèle de cahier des charges", en: "Specification template" }, meta: { fr: "DOCX — automatisme & web", en: "DOCX — automation & web" }, url: "" }
  ],

  /* ---------- TECHNOLOGIES (logo = fichier dans assets/logos, ou "" pour un nom seul) ---------- */
  tech: [
    ["Siemens TIA Portal", "siemens"], ["Factory IO", ""], ["AutoCAD Electrical", "autocad"], ["EPLAN", ""],
    ["SolidWorks", "dassaultsystemes"], ["Fusion 360", "autodesk"], ["LabVIEW", "labview"], ["Automation Studio", ""],
    ["LTspice", "ltspice"], ["Multisim", ""], ["KiCad", "kicad"], ["Node-RED", "nodered"], ["MQTT", "mqtt"],
    ["Arduino", "arduino"], ["Raspberry Pi", "raspberrypi"], ["Python", "python"], ["Java", "java"],
    ["JavaScript", "javascript"], ["HTML5", "html5"], ["CSS3", "css3"], ["React", "react"], ["Flask", "flask"],
    ["Pandas", "pandas"], ["NumPy", "numpy"], ["scikit-learn", "scikitlearn"], ["TensorFlow", "tensorflow"],
    ["R", "r"], ["Plotly", "plotly"], ["Jupyter", "jupyter"], ["MATLAB", "matlab"], ["Power BI", ""],
    ["MariaDB", "mariadb"], ["MongoDB", "mongodb"], ["Docker", "docker"], ["Git", "git"], ["GitHub", "github"],
    ["AWS", "amazonwebservices"], ["VS Code", "vscode"], ["SketchUp", "sketchup"], ["Microsoft Office", ""], ["Ollama", "ollama"]
  ],

  /* ---------- PHOTOS ----------
     Photos libres de droits (licence Unsplash : usage commercial autorisé).
     Le site affiche d'abord assets/img/<nom>.jpg ; si le fichier n'existe pas
     encore, il charge la photo depuis Unsplash. Double-clique sur
     « telecharger-images.bat » pour copier toutes les photos dans le dossier. */
  images: {
    "hero-robot": "photo-1655393001768-d946c97d6fd1",
    "auto-robot": "photo-1716191299980-a6e8827ba10b",
    "auto-hmi": "photo-1717386255773-a456c611dc4e",
    "auto-factory": "photo-1717386255773-1e3037c81788",
    "auto-plc": "photo-1780034766312-73825064806c",
    "auto-wiring": "photo-1635335874521-7987db781153",
    "auto-conveyor": "photo-1684695747561-9372850cf165",
    "iot-chip": "photo-1677092590812-78e7db4900d2",
    "pcb-flat": "photo-1555664424-778a1e5e1b48",
    "pcb-glow": "photo-1550751827-4bd374c3f58b",
    "pcb-blue": "photo-1592659762303-90081d34b277",
    "web-desk": "photo-1498050108023-c5249f4df085",
    "web-code": "photo-1484417894907-623942c8ee29",
    "code-colors": "photo-1607799279861-4dd421887fb3",
    "code-screen": "photo-1515879218367-8466d910aaa4",
    "data-dashboard": "photo-1551288049-bebda4e38f71",
    "data-laptop": "photo-1460925895917-afdab827c52f",
    "data-server": "photo-1564457461758-8ff96e439e83",
    "ai-chip": "photo-1697577418970-95d99b5a55cf",
    "abstract-wave": "photo-1757466762489-52fea38071ad",
    "security-lock": "photo-1614064641938-3bbee52942c7",
    "fraud-card": "photo-1609429019995-8c40f49535a5",
    "med-monitor": "photo-1512102438733-bfa4ed29aef7",
    "med-or": "photo-1516549655169-df83a0774514",
    "med-tablet": "photo-1758691462667-f2fb90a067ff",
    "engineer": "photo-1709803857195-dbd9eb6dc4bf",
    "engineer-tablet": "photo-1666886573256-ff093806ec6b",
    "learn-team": "photo-1531545514256-b1400bc00f31",
    "learn-laptop": "photo-1516321318423-f06f85e504b3",
    "drive-road": "photo-1787571354001-b2c975845e09",
    "drive-woman": "photo-1578041262130-633307b3bfd6",
    "road-sign": "photo-1593505681742-8cbb6f44de25",
    "brussels": "photo-1626013969117-8c13864fdb2d"
  }
};
