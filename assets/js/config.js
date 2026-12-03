/* =====================================================================
   COLIN H-TECH — RÉGLAGES DU SITE
   ---------------------------------------------------------------------
   C'est LE fichier à modifier en premier : coordonnées, formulaires,
   paiements, assistant IA et carte. Toutes les pages l'utilisent.
   Après une modification : enregistrer, puis recharger la page (F5).
   Voir LISEZ-MOI.md pour le détail de chaque réglage.
   ===================================================================== */
window.SITE_CONFIG = {
  brand: "COLIN H-TECH",
  shop: false,   // true : réaffiche tarifs, formations payantes, panier et accompagnement CV payant (mettre aussi SHOP = True dans src/build.py)
  siteUrl: "https://pctadon.github.io/website/",   // adresse finale du site (partage, référencement)

  /* Coordonnées affichées partout (en-tête, pied de page, contact, assistant) */
  contact: {
    email: "tadonpc@gmail.com",
    phone: "+32 467 66 18 40",
    whatsapp: "32467661840",                        // format international, sans « + » ni espaces
    area: { fr: "Belgique — Bruxelles, Wallonie et à distance", en: "Belgium — Brussels, Wallonia and remote" },
    hours: { fr: "Lundi au vendredi, 9 h – 18 h", en: "Monday to Friday, 9 am – 6 pm" },
    response: { fr: "Réponse sous 24 h", en: "Reply within 24 hours" }
  },

  /* Réseaux sociaux : laisser "" pour masquer une icône */
  social: {
    linkedin: "https://linkedin.com/in/colin-donfack-tadonkemwa-5a59b62b9/",
    youtube: "https://www.youtube.com/@colin_donfack",
    github: "https://github.com/jinay26",
    tiktok: ""
  },

  /* Formulaires (contact, commandes, liste d'attente, annonces) via EmailJS.
     Ce sont les identifiants de ton ancien site. Si l'envoi échoue,
     le visiteur peut toujours envoyer par e-mail ou par WhatsApp. */
  emailjs: {
    publicKey: "85yaN9txRzjbB4xAX",
    serviceId: "service_b6m8vth",
    templateId: "template_2ujfnxo"
  },

  /* Paiement en ligne (facultatif). Tant que tout est vide, la commande est
     envoyée par e-mail/WhatsApp et le paiement se fait sur facture.
     - paypalMe   : ex. "https://paypal.me/tonnom"
     - payconiq   : lien Payconiq / Bancontact de ton compte pro
     - stripeLinks: un « Payment Link » Stripe par formation (id → lien),
                    ex. { "f-plc": "https://buy.stripe.com/xxxx" }        */
  payments: {
    currency: "EUR",
    paypalMe: "",
    payconiq: "",
    stripeLinks: {},
    note: {
      fr: "Après confirmation, vous recevez la facture et les modalités de paiement (virement ou paiement en ligne).",
      en: "Once confirmed, you receive the invoice and payment details (bank transfer or online payment)."
    }
  },

  /* Assistant du site
     provider : "local"  → répond avec la base de connaissances intégrée (gratuit, toujours disponible)
                "ollama" → utilise ton modèle Ollama (voir LISEZ-MOI.md, § Assistant & Ollama)
                "api"    → envoie les questions à un serveur (ex. fonction Netlify fournie)
     En cas d'erreur, l'assistant repasse automatiquement en mode local. */
  ai: {
    provider: "local",
    ollama: { url: "http://localhost:11434", model: "llama3.2" },
    api: { endpoint: "/.netlify/functions/assistant" }
  },

  /* Base de données Supabase : comptes, forum « Communauté », avis clients.
     url et key (clé « publishable ») sont publiques par conception : la
     sécurité est assurée par les règles de la base (RLS).
     Ne mets JAMAIS ici la clé secrète (sb_secret_…). */
  supabase: {
    url: "https://iszlakruuysuczajqhir.supabase.co",
    key: "sb_publishable_JSIoi_vCkiQ76fbji1T-yw_qHqsVjNy"
  },

  /* Carte (page Contact) — Google Maps.
     center / zoom : zone affichée. embed : pour afficher ta propre carte
     (Google Maps → Partager → Intégrer une carte → copier le lien « src »). */
  map: {
    center: [50.62, 4.35],
    zoom: 8,
    embed: ""
  },

  /* Mentions légales : à compléter (obligatoire pour une activité en Belgique) */
  legal: {
    owner: "Colin Donfack Tadonkemwa",
    address: "",      // adresse du siège (rue, numéro, code postal, ville)
    bce: "",          // numéro d'entreprise BCE, ex. "BE 0123.456.789"
    vat: "",          // statut TVA, ex. "Assujetti TVA" ou "Franchise de taxe (art. 56bis CTVA)"
    host: ""          // hébergeur, ex. "Netlify, Inc. — San Francisco, USA"
  }
};
