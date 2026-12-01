/* =====================================================================
   COLIN H-TECH — espace membre, forum communautaire et administration
   Base de données : Supabase (réglages dans assets/js/config.js → supabase)
   Sécurité : toutes les règles d'accès sont appliquées par la base
   (Row Level Security). Ce fichier ne contient que la clé publique.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CHT, CFG = window.SITE_CONFIG || {}, SBC = CFG.supabase || {}, doc = document;
  if (!C) return;
  var esc = C.esc, ic = C.icon;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function L(fr, en) { return C.lang === "en" ? en : fr; }
  var accountEl = $("#account-app"), forumEl = $("#forum-app"), adminEl = $("#admin-app");
  if (!accountEl && !forumEl && !adminEl) return;

  function offline(el) {
    if (el) el.innerHTML = '<div class="cm-empty">' + ic("info") + "<p>" + esc(L("L’espace membre n’est pas encore activé. Revenez bientôt !", "The member area is not active yet. Come back soon!")) + "</p></div>";
  }
  if (!window.supabase || !SBC.url || !SBC.key) { [accountEl, forumEl, adminEl].forEach(offline); return; }

  var sb = window.supabase.createClient(SBC.url, SBC.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  C.sb = sb;
  var user = null, profile = null, ready = false, recovery = false;

  var CATS = [
    { id: "permis", icon: "car", fr: "Permis de conduire", en: "Driving licence" },
    { id: "cv", icon: "file-text", fr: "CV & emploi", en: "CV & jobs" },
    { id: "auto", icon: "factory", fr: "Automatisme", en: "Automation" },
    { id: "web", icon: "code-xml", fr: "Web & data", en: "Web & data" },
    { id: "sante", icon: "heart-pulse", fr: "Santé & technologies médicales", en: "Health & medical technology" },
    { id: "general", icon: "message-circle", fr: "Discussions générales", en: "General discussion" }
  ];
  function cat(id) { return CATS.filter(function (c) { return c.id === id; })[0] || CATS[CATS.length - 1]; }
  function catName(id) { var c = cat(id); return L(c.fr, c.en); }

  /* ---------- Utilitaires ---------- */
  function when(iso) {
    var d = new Date(iso), s = (Date.now() - d.getTime()) / 1000;
    if (s < 60) return L("à l’instant", "just now");
    if (s < 3600) { var m = Math.floor(s / 60); return L("il y a " + m + " min", m + " min ago"); }
    if (s < 86400) { var h = Math.floor(s / 3600); return L("il y a " + h + " h", h + " h ago"); }
    if (s < 86400 * 7) { var j = Math.floor(s / 86400); return L("il y a " + j + " j", j + " d ago"); }
    try { return new Intl.DateTimeFormat(C.lang === "en" ? "en-GB" : "fr-BE", { day: "numeric", month: "short", year: "numeric" }).format(d); } catch (e) { return iso.slice(0, 10); }
  }
  function text(t) { return esc(t).replace(/\n/g, "<br>"); }
  function initials(n) { return esc(String(n || "?").trim().split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase()); }
  function errMsg(e) {
    var m = (e && (e.message || e.error_description)) || "";
    if (/Invalid login credentials/i.test(m)) return L("E-mail ou mot de passe incorrect.", "Incorrect e-mail or password.");
    if (/Email not confirmed/i.test(m)) return L("Confirmez d’abord votre adresse e-mail grâce au lien reçu.", "Please confirm your e-mail address with the link you received first.");
    if (/already registered|already been registered/i.test(m)) return L("Un compte existe déjà avec cet e-mail : connectez-vous.", "An account already exists with this e-mail: please sign in.");
    if (/Password should be|at least/i.test(m)) return L("Le mot de passe doit contenir au moins 8 caractères.", "The password must be at least 8 characters long.");
    if (/rate limit|too many/i.test(m)) return L("Trop de tentatives : réessayez dans quelques minutes.", "Too many attempts: please try again in a few minutes.");
    if (/Failed to fetch|NetworkError|network/i.test(m)) return L("Connexion impossible : vérifiez votre accès à Internet.", "Cannot connect: please check your internet connection.");
    if (/row-level security|permission denied/i.test(m)) return L("Action non autorisée.", "Action not allowed.");
    return L("Une erreur est survenue. Réessayez dans un instant.", "Something went wrong. Please try again in a moment.");
  }
  function status(el, ok, msg) { if (!el) return; el.className = "form-status " + (ok ? "ok" : "err"); el.textContent = msg; }
  function busy(btn, on) { if (!btn) return; if (on) { btn.disabled = true; btn.setAttribute("data-label", btn.innerHTML); btn.innerHTML = esc(L("Patientez…", "Please wait…")); } else { btn.disabled = false; if (btn.getAttribute("data-label")) btn.innerHTML = btn.getAttribute("data-label"); } }
  var names = {};
  function loadNames(ids) {
    ids = ids.filter(function (id, i) { return id && ids.indexOf(id) === i && !names[id]; });
    if (!ids.length) return Promise.resolve();
    return sb.from("profiles").select("id, display_name, is_admin").in("id", ids).then(function (r) {
      (r.data || []).forEach(function (p) { names[p.id] = p; });
    });
  }
  function author(id) {
    var p = names[id];
    return '<span class="cm-author"><span class="cm-avatar" aria-hidden="true">' + initials(p ? p.display_name : "?") + "</span><strong>" + esc(p ? p.display_name : L("Membre", "Member")) + "</strong>" +
      (p && p.is_admin ? '<span class="cm-badge">' + esc(L("Équipe COLIN H-TECH", "COLIN H-TECH team")) + "</span>" : "") + "</span>";
  }
  function loginLink(next) {
    return '<a class="btn btn-primary" href="compte.html?suite=' + encodeURIComponent(next || location.pathname.split("/").pop() + location.hash) + '">' + ic("user") + esc(L("Se connecter ou créer un compte", "Sign in or create an account")) + "</a>";
  }

  /* ---------- Session ---------- */
  function refreshProfile() {
    if (!user) { profile = null; return Promise.resolve(); }
    return sb.from("profiles").select("id, display_name, is_admin").eq("id", user.id).maybeSingle().then(function (r) {
      profile = r.data || { id: user.id, display_name: (user.user_metadata || {}).display_name || (user.email || "").split("@")[0], is_admin: false };
      names[profile.id] = profile;
    });
  }
  function markHeader() {
    $$('a[href="compte.html"].icon-btn').forEach(function (a) {
      a.classList.toggle("is-in", !!user);
      a.setAttribute("aria-label", user ? L("Mon compte (connecté)", "My account (signed in)") : L("Mon compte", "My account"));
    });
  }
  function renderAll() { markHeader(); if (accountEl) drawAccount(); if (forumEl) route(); if (adminEl) drawAdmin(); }
  sb.auth.onAuthStateChange(function (event, session) {
    if (event === "PASSWORD_RECOVERY") recovery = true;
    var u = session ? session.user : null, changed = (u && u.id) !== (user && user.id);
    user = u;
    if (changed || event === "PASSWORD_RECOVERY" || !ready) {
      refreshProfile().then(function () { ready = true; renderAll(); });
    }
  });
  sb.auth.getSession().then(function (r) {
    user = r.data && r.data.session ? r.data.session.user : null;
    return refreshProfile();
  }).then(function () { ready = true; renderAll(); }).catch(function () { ready = true; renderAll(); });
  C.on("lang", function () { if (ready) renderAll(); });

  /* =================================================================
     1. MON COMPTE
     ================================================================= */
  var accTab = "login";
  function drawAccount() {
    var next = new URLSearchParams(location.search).get("suite");
    if (recovery && user) {
      accountEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Choisissez un nouveau mot de passe", "Choose a new password")) + '</h2><form class="form" id="cm-newpass" novalidate>' +
        '<div class="field"><label for="cm-np">' + esc(L("Nouveau mot de passe (8 caractères minimum)", "New password (at least 8 characters)")) + '</label><input id="cm-np" type="password" minlength="8" autocomplete="new-password" required></div>' +
        '<button class="btn btn-primary" type="submit">' + esc(L("Enregistrer", "Save")) + '</button><div class="form-status" role="status"></div></form></div>';
      $("#cm-newpass").addEventListener("submit", function (e) {
        e.preventDefault(); var pw = $("#cm-np").value, st = $("#cm-newpass .form-status"), b = $("#cm-newpass button");
        if (pw.length < 8) { status(st, false, L("Le mot de passe doit contenir au moins 8 caractères.", "The password must be at least 8 characters long.")); return; }
        busy(b, true);
        sb.auth.updateUser({ password: pw }).then(function (r) { busy(b, false); if (r.error) { status(st, false, errMsg(r.error)); return; } recovery = false; C.toast(L("Mot de passe modifié.", "Password changed.")); drawAccount(); });
      });
      return;
    }
    if (!user) {
      var login = accTab === "login";
      accountEl.innerHTML = '<div class="cm-card cm-narrow"><div class="cm-tabs" role="tablist">' +
        '<button type="button" role="tab" data-acc-tab="login" aria-selected="' + login + '">' + esc(L("Se connecter", "Sign in")) + "</button>" +
        '<button type="button" role="tab" data-acc-tab="signup" aria-selected="' + !login + '">' + esc(L("Créer un compte", "Create an account")) + "</button></div>" +
        (login ?
          '<form class="form" id="cm-login" novalidate><div class="field"><label for="cm-le">' + esc(L("E-mail", "E-mail")) + '</label><input id="cm-le" type="email" autocomplete="email" required></div>' +
          '<div class="field"><label for="cm-lp">' + esc(L("Mot de passe", "Password")) + '</label><input id="cm-lp" type="password" autocomplete="current-password" required></div>' +
          '<button class="btn btn-primary btn-block" type="submit">' + ic("user") + esc(L("Se connecter", "Sign in")) + "</button>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-forgot>' + esc(L("Mot de passe oublié ?", "Forgot your password?")) + '</button><div class="form-status" role="status"></div></form>'
          :
          '<form class="form" id="cm-signup" novalidate><div class="field"><label for="cm-sn">' + esc(L("Pseudo (affiché sur le forum)", "Username (shown on the forum)")) + '</label><input id="cm-sn" maxlength="40" autocomplete="nickname" required></div>' +
          '<div class="field"><label for="cm-se">' + esc(L("E-mail", "E-mail")) + '</label><input id="cm-se" type="email" autocomplete="email" required><small class="muted">' + esc(L("Jamais affiché publiquement.", "Never shown publicly.")) + "</small></div>" +
          '<div class="field"><label for="cm-sp">' + esc(L("Mot de passe (8 caractères minimum)", "Password (at least 8 characters)")) + '</label><input id="cm-sp" type="password" minlength="8" autocomplete="new-password" required></div>' +
          '<label class="check"><input type="checkbox" id="cm-sc" required><span>' + esc(L("J’accepte les règles de la communauté et la ", "I accept the community rules and the ")) + '<a href="confidentialite.html" target="_blank">' + esc(L("politique de confidentialité", "privacy policy")) + "</a>.</span></label>" +
          '<button class="btn btn-primary btn-block" type="submit">' + esc(L("Créer mon compte", "Create my account")) + '</button><div class="form-status" role="status"></div></form>') +
        "</div>";
      $$("[data-acc-tab]", accountEl).forEach(function (b) { b.addEventListener("click", function () { accTab = b.getAttribute("data-acc-tab"); drawAccount(); }); });
      if (login) {
        $("#cm-login").addEventListener("submit", function (e) {
          e.preventDefault(); var st = $("#cm-login .form-status"), b = $('#cm-login [type="submit"]');
          var em = $("#cm-le").value.trim(), pw = $("#cm-lp").value;
          if (!em || !pw) { status(st, false, L("Indiquez votre e-mail et votre mot de passe.", "Enter your e-mail and password.")); return; }
          busy(b, true);
          sb.auth.signInWithPassword({ email: em, password: pw }).then(function (r) {
            busy(b, false);
            if (r.error) { status(st, false, errMsg(r.error)); return; }
            C.toast(L("Vous êtes connecté.", "You are signed in."));
            if (next && /^[\w\-]+\.html(#[\w\-]*)?$/.test(next)) location.href = next;
          });
        });
        $("[data-forgot]", accountEl).addEventListener("click", function () {
          var st = $("#cm-login .form-status"), em = $("#cm-le").value.trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { status(st, false, L("Indiquez d’abord votre e-mail ci-dessus.", "Enter your e-mail above first.")); $("#cm-le").focus(); return; }
          sb.auth.resetPasswordForEmail(em, { redirectTo: (CFG.siteUrl || location.href.replace(/[^\/]*$/, "")) + "compte.html" }).then(function (r) {
            if (r.error) status(st, false, errMsg(r.error)); else status(st, true, L("Si un compte existe, un e-mail de réinitialisation vient d’être envoyé.", "If an account exists, a reset e-mail has just been sent."));
          });
        });
      } else {
        $("#cm-signup").addEventListener("submit", function (e) {
          e.preventDefault(); var st = $("#cm-signup .form-status"), b = $('#cm-signup [type="submit"]');
          var nm = $("#cm-sn").value.trim(), em = $("#cm-se").value.trim(), pw = $("#cm-sp").value;
          if (nm.length < 2) { status(st, false, L("Choisissez un pseudo d’au moins 2 caractères.", "Choose a username of at least 2 characters.")); return; }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { status(st, false, L("Adresse e-mail invalide.", "Invalid e-mail address.")); return; }
          if (pw.length < 8) { status(st, false, L("Le mot de passe doit contenir au moins 8 caractères.", "The password must be at least 8 characters long.")); return; }
          if (!$("#cm-sc").checked) { status(st, false, L("Acceptez les règles pour continuer.", "Please accept the rules to continue.")); return; }
          busy(b, true);
          sb.auth.signUp({ email: em, password: pw, options: { data: { display_name: nm }, emailRedirectTo: (CFG.siteUrl || location.href.replace(/[^\/]*$/, "")) + "compte.html" } }).then(function (r) {
            busy(b, false);
            if (r.error) { status(st, false, errMsg(r.error)); return; }
            if (r.data && r.data.session) { C.toast(L("Bienvenue ! Votre compte est créé.", "Welcome! Your account has been created.")); return; }
            accountEl.innerHTML = '<div class="cm-card cm-narrow"><span class="card-icon">' + ic("mail") + "</span><h2>" + esc(L("Vérifiez votre boîte mail", "Check your inbox")) + "</h2><p>" + esc(L("Un e-mail de confirmation vient d’être envoyé à ", "A confirmation e-mail has just been sent to ")) + "<strong>" + esc(em) + "</strong>. " + esc(L("Cliquez sur le lien qu’il contient pour activer votre compte.", "Click the link inside to activate your account.")) + "</p></div>";
          });
        });
      }
      return;
    }
    // Connecté
    accountEl.innerHTML = '<div class="cm-account"><div class="cm-card"><div class="cm-hello">' + '<span class="cm-avatar cm-avatar-lg" aria-hidden="true">' + initials(profile.display_name) + "</span><div><h2>" + esc(L("Bonjour, ", "Hello, ")) + esc(profile.display_name) + "</h2><p class=\"muted\">" + esc(user.email || "") + "</p></div></div>" +
      '<form class="form" id="cm-profile" novalidate><div class="field"><label for="cm-pn">' + esc(L("Pseudo affiché sur le forum", "Username shown on the forum")) + '</label><input id="cm-pn" maxlength="40" value="' + esc(profile.display_name) + '" required></div>' +
      '<div class="btn-row"><button class="btn btn-secondary" type="submit">' + esc(L("Enregistrer", "Save")) + '</button><button type="button" class="btn btn-ghost" data-logout>' + esc(L("Se déconnecter", "Sign out")) + '</button></div><div class="form-status" role="status"></div></form>' +
      (profile.is_admin ? '<a class="btn btn-primary" href="admin.html" style="margin-top:16px">' + ic("shield-check") + esc(L("Espace administration", "Admin area")) + "</a>" : "") +
      '<p class="muted cm-small">' + esc(L("Pour supprimer votre compte et vos données, écrivez-nous : nous nous en occupons sous 30 jours.", "To delete your account and data, write to us: we handle it within 30 days.")) + ' <a href="contact.html">' + esc(L("Nous écrire", "Write to us")) + "</a></p></div>" +
      '<div class="cm-card"><h2>' + esc(L("Mes sujets", "My topics")) + '</h2><div class="cm-mine"><p class="muted">' + esc(L("Chargement…", "Loading…")) + "</p></div>" +
      '<div class="btn-row" style="margin-top:14px"><a class="btn btn-primary" href="communaute.html#nouveau">' + ic("plus") + esc(L("Nouveau sujet", "New topic")) + '</a><a class="btn btn-secondary" href="avis.html#laisser-un-avis">' + ic("star") + esc(L("Laisser un avis", "Leave a review")) + "</a></div></div></div>";
    $("#cm-profile").addEventListener("submit", function (e) {
      e.preventDefault(); var st = $("#cm-profile .form-status"), v = $("#cm-pn").value.trim();
      if (v.length < 2) { status(st, false, L("Au moins 2 caractères.", "At least 2 characters.")); return; }
      sb.from("profiles").update({ display_name: v }).eq("id", user.id).then(function (r) {
        if (r.error) { status(st, false, errMsg(r.error)); return; }
        profile.display_name = v; names[user.id] = profile; status(st, true, L("Pseudo enregistré.", "Username saved."));
        $(".cm-hello h2", accountEl).textContent = L("Bonjour, ", "Hello, ") + v;
      });
    });
    $("[data-logout]", accountEl).addEventListener("click", function () { sb.auth.signOut().then(function () { C.toast(L("Vous êtes déconnecté.", "You are signed out.")); }); });
    sb.from("forum_topics").select("id, title, category, reply_count, last_activity, hidden").eq("user_id", user.id).order("last_activity", { ascending: false }).limit(20).then(function (r) {
      var box = $(".cm-mine", accountEl); if (!box) return;
      var list = r.data || [];
      box.innerHTML = list.length ? '<ul class="cm-list">' + list.map(function (t) {
        return '<li><a href="communaute.html#sujet-' + t.id + '">' + esc(t.title) + "</a><small>" + esc(catName(t.category)) + " · " + t.reply_count + " " + esc(t.reply_count > 1 ? L("réponses", "replies") : L("réponse", "reply")) + (t.hidden ? " · " + esc(L("masqué par la modération", "hidden by moderation")) : "") + "</small></li>";
      }).join("") + "</ul>" : '<p class="muted">' + esc(L("Vous n’avez pas encore publié de sujet.", "You have not posted a topic yet.")) + "</p>";
    });
  }

  /* =================================================================
     2. FORUM
     ================================================================= */
  var channel = null, listCat = "all", listLimit = 30, gen = 0;
  function unsubscribe() { if (channel) { sb.removeChannel(channel); channel = null; } }
  function route() {
    gen++;
    var h = location.hash || "";
    var m = /^#sujet-(\d+)$/.exec(h);
    if (m) return drawTopic(+m[1]);
    if (h === "#nouveau") return drawNew();
    var c = /^#c-([a-z]+)$/.exec(h); listCat = c && CATS.some(function (x) { return x.id === c[1]; }) ? c[1] : "all";
    drawList();
  }
  if (forumEl) addEventListener("hashchange", function () { if (ready) { route(); forumEl.scrollIntoView({ behavior: "smooth", block: "start" }); } });

  function catChips() {
    return '<div class="cm-cats" role="navigation" aria-label="' + esc(L("Thèmes", "Topics")) + '"><a href="#forum" class="cm-cat" aria-current="' + (listCat === "all") + '">' + esc(L("Tous les thèmes", "All topics")) + "</a>" +
      CATS.map(function (c) { return '<a href="#c-' + c.id + '" class="cm-cat" aria-current="' + (listCat === c.id) + '">' + ic(c.icon) + esc(L(c.fr, c.en)) + "</a>"; }).join("") + "</div>";
  }
  function drawList() {
    unsubscribe(); var my = gen;
    forumEl.innerHTML = '<div class="cm-head">' + catChips() + '<div class="cm-actions">' + (user ? '<a class="btn btn-primary" href="#nouveau">' + ic("plus") + esc(L("Nouveau sujet", "New topic")) + "</a>" : loginLink("communaute.html#nouveau")) + "</div></div>" +
      '<div class="cm-topics" aria-live="polite"><p class="muted">' + esc(L("Chargement des discussions…", "Loading discussions…")) + "</p></div>";
    var q = sb.from("forum_topics").select("id, title, category, user_id, reply_count, last_activity, created_at, hidden").order("last_activity", { ascending: false }).limit(listLimit);
    if (listCat !== "all") q = q.eq("category", listCat);
    q.then(function (r) {
      var box = $(".cm-topics", forumEl); if (!box || my !== gen) return;
      if (r.error) { box.innerHTML = '<div class="cm-empty">' + ic("triangle-alert") + "<p>" + esc(errMsg(r.error)) + "</p></div>"; return; }
      var list = r.data || [];
      return loadNames(list.map(function (t) { return t.user_id; })).then(function () {
        if (my !== gen) return;
        if (!list.length) {
          box.innerHTML = '<div class="cm-empty">' + ic("message-circle") + "<p>" + esc(listCat === "all" ? L("Aucune discussion pour le moment. Lancez la première !", "No discussions yet. Start the first one!") : L("Aucune discussion dans ce thème pour le moment.", "No discussions in this topic yet.")) + "</p>" + (user ? '<a class="btn btn-primary" href="#nouveau">' + ic("plus") + esc(L("Nouveau sujet", "New topic")) + "</a>" : loginLink("communaute.html#nouveau")) + "</div>";
          return;
        }
        box.innerHTML = '<ul class="cm-topic-list">' + list.map(function (t) {
          var c = cat(t.category);
          return '<li class="cm-topic' + (t.hidden ? " is-hidden" : "") + '"><span class="cm-topic-icon" aria-hidden="true">' + ic(c.icon) + '</span><div class="cm-topic-main"><a href="#sujet-' + t.id + '" class="cm-topic-title">' + esc(t.title) + "</a>" +
            '<span class="cm-meta">' + esc(L(c.fr, c.en)) + " · " + esc((names[t.user_id] || {}).display_name || L("Membre", "Member")) + " · " + esc(when(t.last_activity)) + (t.hidden ? " · " + esc(L("masqué", "hidden")) : "") + '</span></div><span class="cm-count" title="' + esc(L("Réponses", "Replies")) + '">' + ic("message-circle") + t.reply_count + "</span></li>";
        }).join("") + "</ul>" + (list.length >= listLimit ? '<button type="button" class="btn btn-secondary" data-more style="margin-top:14px">' + esc(L("Voir plus de discussions", "See more discussions")) + "</button>" : "");
        var more = $("[data-more]", box); if (more) more.addEventListener("click", function () { listLimit += 30; drawList(); });
      });
    });
    unsubscribe();
    channel = sb.channel("topics-list-" + my).on("postgres_changes", { event: "*", schema: "public", table: "forum_topics" }, debounce(function () { if (!/^#sujet-|^#nouveau/.test(location.hash)) drawList(); }, 800)).subscribe();
  }
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }

  function drawNew() {
    unsubscribe();
    if (!user) {
      forumEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Connectez-vous pour publier", "Sign in to post")) + "</h2><p>" + esc(L("Un compte gratuit suffit pour poser une question ou répondre.", "A free account is all you need to ask or answer a question.")) + "</p>" + loginLink("communaute.html#nouveau") + "</div>";
      return;
    }
    forumEl.innerHTML = '<div class="cm-card cm-narrow"><a href="#forum" class="link-back">' + ic("chevron-right") + esc(L("Retour aux discussions", "Back to discussions")) + "</a><h2>" + esc(L("Nouveau sujet", "New topic")) + '</h2><form class="form" id="cm-new" novalidate>' +
      '<div class="field"><label for="cm-nc">' + esc(L("Thème", "Topic")) + '</label><select id="cm-nc" required>' + CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === (listCat !== "all" ? listCat : "general") ? " selected" : "") + ">" + esc(L(c.fr, c.en)) + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="cm-nt">' + esc(L("Titre de votre question", "Title of your question")) + '</label><input id="cm-nt" maxlength="120" required placeholder="' + esc(L("Ex. Comment réussir la perception des risques ?", "E.g. How do I pass the hazard perception test?")) + '"></div>' +
      '<div class="field"><label for="cm-nb">' + esc(L("Votre message", "Your message")) + '</label><textarea id="cm-nb" rows="7" maxlength="5000" required></textarea><small class="muted">' + esc(L("Pas de données personnelles (téléphone, adresse) dans les messages publics.", "No personal data (phone, address) in public messages.")) + "</small></div>" +
      '<button class="btn btn-primary" type="submit">' + ic("send") + esc(L("Publier", "Post")) + '</button><div class="form-status" role="status"></div></form></div>';
    $("#cm-new").addEventListener("submit", function (e) {
      e.preventDefault(); var st = $("#cm-new .form-status"), b = $('#cm-new [type="submit"]');
      var title = $("#cm-nt").value.trim(), body = $("#cm-nb").value.trim(), category = $("#cm-nc").value;
      if (title.length < 5) { status(st, false, L("Le titre doit contenir au moins 5 caractères.", "The title must be at least 5 characters long.")); return; }
      if (body.length < 10) { status(st, false, L("Votre message doit contenir au moins 10 caractères.", "Your message must be at least 10 characters long.")); return; }
      busy(b, true);
      sb.from("forum_topics").insert({ category: category, title: title, body: body }).select("id").single().then(function (r) {
        busy(b, false);
        if (r.error) { status(st, false, errMsg(r.error)); return; }
        C.toast(L("Sujet publié.", "Topic posted.")); location.hash = "#sujet-" + r.data.id;
      });
    });
  }

  function postHtml(p, isTopic) {
    var mine = user && p.user_id === user.id, admin = profile && profile.is_admin, kind = isTopic ? "topic" : "post";
    var tools = [];
    if (user && !mine) tools.push('<button type="button" class="cm-tool" data-report="' + kind + ":" + p.id + '">' + ic("triangle-alert") + esc(L("Signaler", "Report")) + "</button>");
    if (admin) tools.push('<button type="button" class="cm-tool" data-mod="' + kind + ":" + p.id + ":" + (p.hidden ? "show" : "hide") + '">' + ic("eye") + esc(p.hidden ? L("Rétablir", "Restore") : L("Masquer", "Hide")) + "</button>");
    if (mine || admin) tools.push('<button type="button" class="cm-tool danger" data-del="' + kind + ":" + p.id + '">' + ic("trash-2") + esc(L("Supprimer", "Delete")) + "</button>");
    return '<article class="cm-post' + (isTopic ? " is-topic" : "") + (p.hidden ? " is-hidden" : "") + '" id="m-' + kind + "-" + p.id + '"><header>' + author(p.user_id) + '<time datetime="' + esc(p.created_at) + '">' + esc(when(p.created_at)) + "</time></header>" +
      (p.hidden ? '<p class="cm-hidden-note">' + esc(L("Message masqué par la modération (visible seulement par vous et l’équipe).", "Message hidden by moderation (visible only to you and the team).")) + "</p>" : "") +
      '<div class="cm-body">' + text(p.body) + "</div>" + (tools.length ? '<footer class="cm-tools">' + tools.join("") + "</footer>" : "") + "</article>";
  }
  function drawTopic(id) {
    unsubscribe(); var my = gen;
    forumEl.innerHTML = '<p class="muted">' + esc(L("Chargement…", "Loading…")) + "</p>";
    Promise.all([
      sb.from("forum_topics").select("id, title, body, category, user_id, created_at, hidden, reply_count").eq("id", id).maybeSingle(),
      sb.from("forum_posts").select("id, body, user_id, created_at, hidden").eq("topic_id", id).order("created_at", { ascending: true }).limit(500)
    ]).then(function (res) {
      if (my !== gen) return;
      var t = res[0].data, posts = res[1].data || [];
      if (!t) { forumEl.innerHTML = '<div class="cm-empty">' + ic("info") + "<p>" + esc(L("Cette discussion n’existe pas ou a été retirée.", "This discussion does not exist or has been removed.")) + '</p><a class="btn btn-secondary" href="#forum">' + esc(L("Retour aux discussions", "Back to discussions")) + "</a></div>"; return; }
      return loadNames([t.user_id].concat(posts.map(function (p) { return p.user_id; }))).then(function () {
        if (my !== gen) return;
        var c = cat(t.category);
        forumEl.innerHTML = '<div class="cm-thread"><a href="#c-' + c.id + '" class="link-back">' + ic("chevron-right") + esc(L("Retour : ", "Back: ") + L(c.fr, c.en)) + "</a>" +
          '<h2 class="cm-thread-title">' + esc(t.title) + "</h2>" + postHtml(t, true) +
          '<h3 class="cm-replies-title">' + esc(L("Réponses", "Replies")) + ' <span class="cm-count-n">' + posts.length + "</span></h3>" +
          '<div class="cm-posts">' + (posts.length ? posts.map(function (p) { return postHtml(p, false); }).join("") : '<p class="muted cm-none">' + esc(L("Pas encore de réponse : soyez le premier à aider !", "No replies yet: be the first to help!")) + "</p>") + "</div>" +
          (t.hidden ? "" : user ? '<form class="form cm-reply" id="cm-reply" novalidate><label for="cm-rb">' + esc(L("Votre réponse", "Your reply")) + '</label><textarea id="cm-rb" rows="4" maxlength="5000" required></textarea><button class="btn btn-primary" type="submit">' + ic("send") + esc(L("Répondre", "Reply")) + '</button><div class="form-status" role="status"></div></form>'
            : '<div class="cm-card cm-join"><p>' + esc(L("Connectez-vous pour répondre à cette discussion.", "Sign in to reply to this discussion.")) + "</p>" + loginLink("communaute.html#sujet-" + t.id) + "</div>") + "</div>";
        document.title = t.title + " — " + L("Communauté", "Community") + " — COLIN H-TECH";
        var form = $("#cm-reply");
        if (form) form.addEventListener("submit", function (e) {
          e.preventDefault(); var st = $(".form-status", form), b = $('[type="submit"]', form), v = $("#cm-rb").value.trim();
          if (v.length < 2) { status(st, false, L("Votre réponse est vide.", "Your reply is empty.")); return; }
          busy(b, true);
          sb.from("forum_posts").insert({ topic_id: t.id, body: v }).select("id, body, user_id, created_at, hidden").single().then(function (r) {
            busy(b, false);
            if (r.error) { status(st, false, errMsg(r.error)); return; }
            $("#cm-rb").value = ""; status(st, true, L("Réponse publiée.", "Reply posted.")); appendPost(r.data);
          });
        });
        unsubscribe();
        channel = sb.channel("topic-" + t.id + "-" + my).on("postgres_changes", { event: "INSERT", schema: "public", table: "forum_posts", filter: "topic_id=eq." + t.id }, function (payload) {
          var p = payload.new; if (!p || $("#m-post-" + p.id)) return;
          loadNames([p.user_id]).then(function () { appendPost(p); });
        }).subscribe();
      });
    });
  }
  function appendPost(p) {
    var box = $(".cm-posts", forumEl); if (!box || $("#m-post-" + p.id)) return;
    var none = $(".cm-none", box); if (none) none.remove();
    box.insertAdjacentHTML("beforeend", postHtml(p, false));
    var n = $(".cm-count-n", forumEl); if (n) n.textContent = $$(".cm-post", box).length;
  }

  /* ---------- Actions : signaler, supprimer, masquer ---------- */
  doc.addEventListener("click", function (e) {
    var b = e.target.closest("[data-report],[data-del],[data-mod]"); if (!b || !(forumEl || adminEl)) return;
    if (b.hasAttribute("data-report")) {
      var rp = b.getAttribute("data-report").split(":");
      var reason = window.prompt(L("Pourquoi signalez-vous ce message ? (facultatif)", "Why are you reporting this message? (optional)"), "");
      if (reason === null) return;
      var row = { reason: String(reason).slice(0, 300) }; row[rp[0] === "topic" ? "topic_id" : "post_id"] = +rp[1];
      sb.from("forum_reports").insert(row).then(function (r) { C.toast(r.error ? errMsg(r.error) : L("Merci, l’équipe va vérifier ce message.", "Thank you, the team will review this message.")); });
    } else if (b.hasAttribute("data-del")) {
      var dp = b.getAttribute("data-del").split(":");
      if (b.getAttribute("data-armed") !== "1") { b.setAttribute("data-armed", "1"); b.lastChild.textContent = L("Confirmer la suppression", "Confirm deletion"); setTimeout(function () { b.removeAttribute("data-armed"); b.lastChild.textContent = L("Supprimer", "Delete"); }, 4000); return; }
      sb.from(dp[0] === "topic" ? "forum_topics" : "forum_posts").delete().eq("id", +dp[1]).then(function (r) {
        if (r.error) { C.toast(errMsg(r.error)); return; }
        C.toast(L("Supprimé.", "Deleted."));
        if (dp[0] === "topic" && forumEl) location.hash = "#forum"; else { var el = $("#m-" + dp[0] + "-" + dp[1]); if (el) el.remove(); if (adminEl) drawAdmin(); }
      });
    } else if (b.hasAttribute("data-mod")) {
      var mp = b.getAttribute("data-mod").split(":");
      sb.rpc("moderate", { kind: mp[0], item_id: +mp[1], action: mp[2] }).then(function (r) {
        if (r.error) { C.toast(errMsg(r.error)); return; }
        C.toast(L("Modération enregistrée.", "Moderation saved."));
        if (adminEl) drawAdmin(); else route();
      });
    }
  });

  /* =================================================================
     3. ADMINISTRATION (avis à valider, signalements, contenus masqués)
     ================================================================= */
  var SVC = { web: ["Site web ou application", "Website or app"], auto: ["Automatisme / PLC", "Automation / PLC"], data: ["Data & IA", "Data & AI"], sante: ["Technologies de la santé", "Health technology"], formation: ["Formation ou cours", "Course or lessons"], cv: ["CV", "CV"], autre: ["Autre", "Other"] };
  function stars(n) { var s = ""; for (var i = 1; i <= 5; i++) s += '<span class="' + (i <= n ? "on" : "") + '">★</span>'; return '<span class="stars" aria-label="' + n + ' / 5">' + s + "</span>"; }
  function drawAdmin() {
    if (!user) { adminEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Espace administration", "Admin area")) + "</h2><p>" + esc(L("Connectez-vous avec le compte administrateur.", "Sign in with the administrator account.")) + "</p>" + loginLink("admin.html") + "</div>"; return; }
    if (!profile || !profile.is_admin) { adminEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Accès réservé", "Restricted access")) + "</h2><p>" + esc(L("Cet espace est réservé à l’équipe COLIN H-TECH.", "This area is reserved for the COLIN H-TECH team.")) + '</p><a class="btn btn-secondary" href="compte.html">' + esc(L("Mon compte", "My account")) + "</a></div>"; return; }
    adminEl.innerHTML = '<div class="cm-admin"><section class="cm-card"><h2>' + ic("users") + esc(L("Comptes et élèves", "Accounts and students")) + "</h2><p>" + esc(L("Tous les comptes (site et Permis Réussi), qui est en ligne, les fiches des élèves, le blocage et la suppression définitive des comptes inactifs : tout se gère dans le gestionnaire du site.", "All accounts (website and Le Permis Réussi), who is online, student records, blocking and permanent deletion of inactive accounts: everything is managed in the site manager.")) + '</p><a class="btn btn-primary" href="permis/#gestionnaire">' + ic("users") + esc(L("Ouvrir le gestionnaire du site", "Open the site manager")) + "</a></section>" +
      '<section class="cm-card"><h2>' + ic("star") + esc(L("Avis à valider", "Reviews to approve")) + '</h2><div data-a="pending"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("triangle-alert") + esc(L("Signalements", "Reports")) + '</h2><div data-a="reports"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("eye") + esc(L("Contenus masqués", "Hidden content")) + '</h2><div data-a="hidden"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("check") + esc(L("Avis publiés", "Published reviews")) + '</h2><div data-a="approved"><p class="muted">…</p></div></section></div>';
    function box(k) { return $('[data-a="' + k + '"]', adminEl); }
    function none(k, fr, en) { box(k).innerHTML = '<p class="muted">' + esc(L(fr, en)) + "</p>"; }
    function reviewRow(r, pending) {
      var s = SVC[r.service] || SVC.autre;
      return '<div class="cm-arow"><div><div class="cm-arow-top">' + stars(r.rating) + "<strong>" + esc(r.name) + "</strong><small>" + esc(L(s[0], s[1])) + " · " + esc(when(r.created_at)) + '</small></div><p class="cm-body">' + text(r.body) + "</p></div><div class=\"cm-arow-act\">" +
        (pending ? '<button type="button" class="btn btn-primary btn-sm" data-mod="review:' + r.id + ':approved">' + esc(L("Publier", "Publish")) + '</button><button type="button" class="btn btn-secondary btn-sm" data-mod="review:' + r.id + ':rejected">' + esc(L("Refuser", "Reject")) + "</button>"
          : '<button type="button" class="btn btn-secondary btn-sm" data-mod="review:' + r.id + ':pending">' + esc(L("Retirer du site", "Unpublish")) + "</button>") +
        '<button type="button" class="cm-tool danger" data-delreview="' + r.id + '">' + ic("trash-2") + esc(L("Supprimer", "Delete")) + "</button></div></div>";
    }
    sb.from("reviews").select("*").eq("status", "pending").order("created_at", { ascending: false }).then(function (r) {
      if (r.error) return none("pending", errMsg(r.error), errMsg(r.error));
      if (!r.data.length) return none("pending", "Aucun avis en attente.", "No reviews waiting.");
      box("pending").innerHTML = r.data.map(function (x) { return reviewRow(x, true); }).join("");
    });
    sb.from("reviews").select("*").eq("status", "approved").order("created_at", { ascending: false }).limit(50).then(function (r) {
      if (r.error || !r.data.length) return none("approved", "Aucun avis publié pour le moment.", "No published reviews yet.");
      box("approved").innerHTML = r.data.map(function (x) { return reviewRow(x, false); }).join("");
    });
    sb.from("forum_reports").select("id, created_at, reason, topic_id, post_id, user_id").order("created_at", { ascending: false }).limit(100).then(function (r) {
      if (r.error) return none("reports", errMsg(r.error), errMsg(r.error));
      if (!r.data.length) return none("reports", "Aucun signalement.", "No reports.");
      var postIds = r.data.filter(function (x) { return x.post_id; }).map(function (x) { return x.post_id; });
      var topicIds = r.data.filter(function (x) { return x.topic_id; }).map(function (x) { return x.topic_id; });
      Promise.all([
        postIds.length ? sb.from("forum_posts").select("id, topic_id, body, user_id, hidden").in("id", postIds) : Promise.resolve({ data: [] }),
        topicIds.length ? sb.from("forum_topics").select("id, title, body, user_id, hidden").in("id", topicIds) : Promise.resolve({ data: [] })
      ]).then(function (res) {
        var P = {}, T = {}; (res[0].data || []).forEach(function (p) { P[p.id] = p; }); (res[1].data || []).forEach(function (t) { T[t.id] = t; });
        var uids = r.data.map(function (x) { return x.user_id; }).concat((res[0].data || []).map(function (p) { return p.user_id; }), (res[1].data || []).map(function (t) { return t.user_id; }));
        loadNames(uids).then(function () {
          box("reports").innerHTML = r.data.map(function (x) {
            var item = x.post_id ? P[x.post_id] : T[x.topic_id], kind = x.post_id ? "post" : "topic", id = x.post_id || x.topic_id;
            var link = x.post_id ? (item ? "communaute.html#sujet-" + item.topic_id : "#") : "communaute.html#sujet-" + x.topic_id;
            return '<div class="cm-arow"><div><div class="cm-arow-top"><strong>' + esc(kind === "post" ? L("Réponse", "Reply") : L("Sujet", "Topic")) + "</strong><small>" + esc(L("signalé par ", "reported by ")) + esc((names[x.user_id] || {}).display_name || "?") + " · " + esc(when(x.created_at)) + "</small></div>" +
              (x.reason ? '<p class="muted">« ' + esc(x.reason) + " »</p>" : "") + (item ? '<p class="cm-body">' + text(String((item.title ? item.title + "\n" : "") + item.body).slice(0, 600)) + "</p>" : '<p class="muted">' + esc(L("Contenu déjà supprimé.", "Content already deleted.")) + "</p>") + "</div>" +
              '<div class="cm-arow-act"><a class="btn btn-secondary btn-sm" href="' + link + '" target="_blank" rel="noopener">' + esc(L("Voir", "View")) + "</a>" + (item ? '<button type="button" class="btn btn-primary btn-sm" data-mod="' + kind + ":" + id + ":hide" + '">' + esc(L("Masquer", "Hide")) + "</button>" : "") +
              '<button type="button" class="cm-tool" data-delreport="' + x.id + '">' + ic("check") + esc(L("Classer", "Dismiss")) + "</button></div></div>";
          }).join("");
        });
      });
    });
    Promise.all([
      sb.from("forum_topics").select("id, title, body, user_id, created_at, hidden").eq("hidden", true).limit(50),
      sb.from("forum_posts").select("id, topic_id, body, user_id, created_at, hidden").eq("hidden", true).limit(50)
    ]).then(function (res) {
      var items = (res[0].data || []).map(function (t) { t.kind = "topic"; return t; }).concat((res[1].data || []).map(function (p) { p.kind = "post"; return p; }));
      if (!items.length) return none("hidden", "Aucun contenu masqué.", "No hidden content.");
      box("hidden").innerHTML = items.map(function (x) {
        return '<div class="cm-arow"><div><div class="cm-arow-top"><strong>' + esc(x.kind === "topic" ? x.title : L("Réponse", "Reply")) + "</strong><small>" + esc(when(x.created_at)) + '</small></div><p class="cm-body">' + text(String(x.body).slice(0, 400)) + '</p></div><div class="cm-arow-act"><button type="button" class="btn btn-secondary btn-sm" data-mod="' + x.kind + ":" + x.id + ':show">' + esc(L("Rétablir", "Restore")) + "</button></div></div>";
      }).join("");
    });
  }
  if (adminEl) adminEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-delreview],[data-delreport]"); if (!b) return;
    if (b.hasAttribute("data-delreview")) {
      if (b.getAttribute("data-armed") !== "1") { b.setAttribute("data-armed", "1"); b.lastChild.textContent = L("Confirmer", "Confirm"); return; }
      sb.from("reviews").delete().eq("id", +b.getAttribute("data-delreview")).then(function (r) { C.toast(r.error ? errMsg(r.error) : L("Avis supprimé.", "Review deleted.")); drawAdmin(); });
    } else {
      sb.from("forum_reports").delete().eq("id", +b.getAttribute("data-delreport")).then(function (r) { C.toast(r.error ? errMsg(r.error) : L("Signalement classé.", "Report dismissed.")); drawAdmin(); });
    }
  });
})();
