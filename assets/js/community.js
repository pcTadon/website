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
  /* Inscriptions séparées par site : ce site est « colin-htech ». Un compte créé sur
     Le Permis Réussi doit rejoindre l'espace membre avant de publier ici. */
  var SITE = "colin-htech", member = null, token = null, kickMsg = "", pingTimer = 0;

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
    if (/already registered|already been registered|User already exists/i.test(m)) return L("Un compte existe déjà avec cet e-mail, ici ou sur Le Permis Réussi : connectez-vous avec votre mot de passe.", "An account already exists with this e-mail, here or on Le Permis Réussi: sign in with your password.");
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
  function canPost() { return !!user && member === true; }
  function checkMember() {
    if (!user) { member = null; stopPresence(); return Promise.resolve(); }
    return sb.rpc("site_ping", { p_site: SITE, p_away: false }).then(function (r) {
      var st = r && !r.error ? r.data : "ok";
      if (st === "banned" || st === "gone") return kick(st);
      member = st !== "none"; kickMsg = "";
      if (member) startPresence(); else stopPresence();
    }, function () { member = true; });
  }
  function kick(kind) {
    member = null; stopPresence();
    kickMsg = kind === "banned" ? L("Votre accès à l’espace membre COLIN H-TECH a été bloqué. Si vous pensez que c’est une erreur, écrivez-nous.", "Your access to the COLIN H-TECH member area has been blocked. If you think this is a mistake, write to us.")
      : kind === "removed" ? L("Votre inscription à l’espace membre COLIN H-TECH a été supprimée. Vous pouvez vous réinscrire quand vous voulez.", "Your COLIN H-TECH member registration has been deleted. You can sign up again whenever you like.")
      : L("Votre compte a été supprimé. Vous pouvez en créer un nouveau quand vous voulez.", "Your account has been deleted. You can create a new one whenever you like.");
    C.toast(kickMsg);
    return sb.auth.signOut({ scope: "local" }).catch(function () {});
  }
  /* Présence : un signal par minute tant que la page est visible */
  function ping() {
    if (!user) return;
    sb.rpc("site_ping", { p_site: SITE, p_away: false }).then(function (r) {
      if (!r || r.error) return;
      if (r.data === "banned" || r.data === "gone") kick(r.data); else if (r.data === "none" && member) kick("removed");
    }, function () {});
  }
  function pingAway() {
    if (!user || !token || !window.fetch) return;
    try { fetch(SBC.url + "/rest/v1/rpc/site_ping", { method: "POST", keepalive: true, headers: { apikey: SBC.key, Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify({ p_site: SITE, p_away: true }) }).catch(function () {}); } catch (e) {}
  }
  function startPresence() { stopPresence(); pingTimer = setInterval(function () { if (!doc.hidden) ping(); }, 60000); }
  function stopPresence() { clearInterval(pingTimer); pingTimer = 0; }
  doc.addEventListener("visibilitychange", function () { if (!user || !pingTimer) return; if (doc.hidden) pingAway(); else ping(); });
  addEventListener("pagehide", function () { if (user && pingTimer) pingAway(); });
  sb.auth.onAuthStateChange(function (event, session) {
    if (event === "PASSWORD_RECOVERY") recovery = true;
    token = session ? session.access_token : null;
    var u = session ? session.user : null, changed = (u && u.id) !== (user && user.id);
    user = u;
    if (changed || event === "PASSWORD_RECOVERY" || !ready) {
      refreshProfile().then(checkMember).then(function () { ready = true; renderAll(); });
    }
  });
  sb.auth.getSession().then(function (r) {
    user = r.data && r.data.session ? r.data.session.user : null;
    token = r.data && r.data.session ? r.data.session.access_token : null;
    return refreshProfile().then(checkMember);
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
    if (user && member === false) { drawJoin(); return; }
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
      if (kickMsg) status($(login ? "#cm-login .form-status" : "#cm-signup .form-status"), false, kickMsg);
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
          sb.auth.signUp({ email: em, password: pw, options: { data: { display_name: nm, site: SITE }, emailRedirectTo: (CFG.siteUrl || location.href.replace(/[^\/]*$/, "")) + "compte.html" } }).then(function (r) {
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
    $("[data-logout]", accountEl).addEventListener("click", function () { sb.auth.signOut({ scope: "local" }).then(function () { C.toast(L("Vous êtes déconnecté.", "You are signed out.")); }); });
    sb.from("forum_topics").select("id, title, category, reply_count, last_activity, hidden").eq("user_id", user.id).order("last_activity", { ascending: false }).limit(20).then(function (r) {
      var box = $(".cm-mine", accountEl); if (!box) return;
      var list = r.data || [];
      box.innerHTML = list.length ? '<ul class="cm-list">' + list.map(function (t) {
        return '<li><a href="communaute.html#sujet-' + t.id + '">' + esc(t.title) + "</a><small>" + esc(catName(t.category)) + " · " + t.reply_count + " " + esc(t.reply_count > 1 ? L("réponses", "replies") : L("réponse", "reply")) + (t.hidden ? " · " + esc(L("masqué par la modération", "hidden by moderation")) : "") + "</small></li>";
      }).join("") + "</ul>" : '<p class="muted">' + esc(L("Vous n’avez pas encore publié de sujet.", "You have not posted a topic yet.")) + "</p>";
    });
  }

  /* Compte créé sur un autre site (Le Permis Réussi) : inscription séparée à l'espace membre */
  function drawJoin() {
    accountEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Rejoindre l’espace membre COLIN H-TECH", "Join the COLIN H-TECH member area")) + "</h2><p>" + esc(L("Vous êtes connecté avec ", "You are signed in with ")) + "<strong>" + esc(user.email || "") + "</strong>" +
      esc(L(", un compte créé sur Le Permis Réussi. L’inscription à l’espace membre COLIN H-TECH (forum, avis, compte) est séparée : rejoignez-le pour l’utiliser.", ", an account created on Le Permis Réussi. The COLIN H-TECH member area (forum, reviews, account) has its own registration: join it to use it.")) + "</p>" +
      '<form class="form" id="cm-join" novalidate><label class="check"><input type="checkbox" id="cm-jc" required><span>' + esc(L("J’accepte les règles de la communauté et la ", "I accept the community rules and the ")) + '<a href="confidentialite.html" target="_blank">' + esc(L("politique de confidentialité", "privacy policy")) + "</a>.</span></label>" +
      '<div class="btn-row"><button class="btn btn-primary" type="submit">' + ic("user") + esc(L("Rejoindre l’espace membre", "Join the member area")) + '</button><button type="button" class="btn btn-ghost" data-logout>' + esc(L("Se déconnecter", "Sign out")) + '</button></div><div class="form-status" role="status"></div></form></div>';
    $("#cm-join").addEventListener("submit", function (e) {
      e.preventDefault(); var st = $("#cm-join .form-status"), b = $('#cm-join [type="submit"]');
      if (!$("#cm-jc").checked) { status(st, false, L("Acceptez les règles pour continuer.", "Please accept the rules to continue.")); return; }
      busy(b, true);
      sb.rpc("site_join", { p_site: SITE }).then(function (r) {
        busy(b, false);
        if (r.error) { status(st, false, errMsg(r.error)); return; }
        if (r.data === "banned") { kick("banned"); return; }
        member = true; startPresence(); C.toast(L("Bienvenue dans l’espace membre !", "Welcome to the member area!")); renderAll();
      });
    });
    $("[data-logout]", accountEl).addEventListener("click", function () { sb.auth.signOut({ scope: "local" }).then(function () { C.toast(L("Vous êtes déconnecté.", "You are signed out.")); }); });
  }
  function joinLink() { return '<a class="btn btn-primary" href="compte.html">' + ic("user") + esc(L("Rejoindre l’espace membre", "Join the member area")) + "</a>"; }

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
    forumEl.innerHTML = '<div class="cm-head">' + catChips() + '<div class="cm-actions">' + (canPost() ? '<a class="btn btn-primary" href="#nouveau">' + ic("plus") + esc(L("Nouveau sujet", "New topic")) + "</a>" : user ? joinLink() : loginLink("communaute.html#nouveau")) + "</div></div>" +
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
          box.innerHTML = '<div class="cm-empty">' + ic("message-circle") + "<p>" + esc(listCat === "all" ? L("Aucune discussion pour le moment. Lancez la première !", "No discussions yet. Start the first one!") : L("Aucune discussion dans ce thème pour le moment.", "No discussions in this topic yet.")) + "</p>" + (canPost() ? '<a class="btn btn-primary" href="#nouveau">' + ic("plus") + esc(L("Nouveau sujet", "New topic")) + "</a>" : user ? joinLink() : loginLink("communaute.html#nouveau")) + "</div>";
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
    if (user && !canPost()) {
      forumEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Rejoignez l’espace membre pour publier", "Join the member area to post")) + "</h2><p>" + esc(L("Votre compte a été créé sur Le Permis Réussi : l’inscription à l’espace membre COLIN H-TECH est séparée et gratuite.", "Your account was created on Le Permis Réussi: the COLIN H-TECH member area has its own free registration.")) + "</p>" + joinLink() + "</div>";
      return;
    }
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
    if (canPost() && !mine) tools.push('<button type="button" class="cm-tool" data-report="' + kind + ":" + p.id + '">' + ic("triangle-alert") + esc(L("Signaler", "Report")) + "</button>");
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
          (t.hidden ? "" : canPost() ? '<form class="form cm-reply" id="cm-reply" novalidate><label for="cm-rb">' + esc(L("Votre réponse", "Your reply")) + '</label><textarea id="cm-rb" rows="4" maxlength="5000" required></textarea><button class="btn btn-primary" type="submit">' + ic("send") + esc(L("Répondre", "Reply")) + '</button><div class="form-status" role="status"></div></form>'
            : '<div class="cm-card cm-join"><p>' + esc(user ? L("Rejoignez l’espace membre COLIN H-TECH pour répondre à cette discussion.", "Join the COLIN H-TECH member area to reply to this discussion.") : L("Connectez-vous pour répondre à cette discussion.", "Sign in to reply to this discussion.")) + "</p>" + (user ? joinLink() : loginLink("communaute.html#sujet-" + t.id)) + "</div>") + "</div>";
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
  /* ---------- Membres de COLIN H-TECH : les inscriptions de ce site uniquement ----------
     Bloquer ou supprimer ici ne touche pas l'inscription au Permis Réussi (son gestionnaire est à part). */
  var MB = { rows: [], info: {}, log: [], filter: "tous", q: "", sel: {}, skew: 0, timer: 0, panel: null, loaded: false, copy: {} };
  var MB_F = [["tous", "Tous", "All"], ["enligne", "En ligne", "Online"], ["inactifs", "Inactifs + 30 j", "Inactive 30+ d"], ["bloques", "Bloqués", "Blocked"]];
  var MB_LOG = { bloquer: ["Accès bloqué", "Blocked"], debloquer: ["Accès rétabli", "Restored"], supprimer: ["Inscription supprimée", "Registration deleted"] };
  function mbIdle(x) { return Math.max(0, Math.floor((Date.now() + MB.skew - new Date(x.last_active).getTime()) / 86400000)); }
  function mbTouch(x) { return !!x && !x.is_admin && !(user && x.user_id === user.id); }
  function mbIsIdle(x) { return mbTouch(x) && mbIdle(x) >= 30; }
  function mbMatch(x, f) { return f === "enligne" ? x.online : f === "inactifs" ? mbIsIdle(x) : f === "bloques" ? x.banned : true; }
  function mbRow(id) { for (var i = 0; i < MB.rows.length; i++) if (MB.rows[i].user_id === id) return MB.rows[i]; return null; }
  function mbSelected() { return MB.rows.filter(function (x) { return MB.sel[x.user_id] && mbTouch(x); }); }
  function mbVisible() {
    var q = MB.q.toLowerCase();
    return MB.rows.filter(function (x) { return mbMatch(x, MB.filter) && (!q || (x.display_name + " " + x.email).toLowerCase().indexOf(q) >= 0); })
      .sort(function (a, b) { return (b.online - a.online) || (new Date(b.last_active) - new Date(a.last_active)); });
  }
  function mbInit() {
    var root = $('[data-mb="root"]', adminEl); if (!root) return;
    MB.panel = null;
    root.innerHTML = '<div class="mb-tiles" data-mb="tiles"></div>' +
      '<div class="mb-bar"><label class="mb-search"><span class="sr-only">' + esc(L("Rechercher un membre", "Search members")) + '</span><input type="search" data-mb="q" autocomplete="off" placeholder="' + esc(L("Rechercher : nom ou e-mail", "Search: name or e-mail")) + '" value="' + esc(MB.q) + '"></label>' +
      '<div class="mb-filters" data-mb="filters" role="group" aria-label="' + esc(L("Filtrer les membres", "Filter members")) + '"></div><span class="mb-sync" data-mb="sync" aria-live="polite"></span></div>' +
      '<div data-mb="panel"></div><div class="mb-list" data-mb="list"><p class="muted">' + esc(L("Chargement des membres…", "Loading members…")) + "</p></div>" +
      '<details class="mb-log"><summary>' + esc(L("Journal des actions", "Action log")) + '</summary><div data-mb="log"></div></details>';
    var qi = $('[data-mb="q"]', root), t = 0;
    qi.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { MB.q = qi.value.trim(); mbDraw(); }, 120); });
    root.addEventListener("click", mbClick);
    root.addEventListener("change", function (e) {
      var c = e.target.closest("[data-mb-pick]"); if (!c) return;
      var id = c.getAttribute("data-mb-pick"); if (c.checked) MB.sel[id] = 1; else delete MB.sel[id];
      mbDraw();
    });
    if (MB.loaded) mbDraw();
    mbLoad();
    clearInterval(MB.timer);
    MB.timer = setInterval(function () { if (!$('[data-mb="list"]', adminEl)) { clearInterval(MB.timer); return; } if (!doc.hidden && !MB.panel) mbLoad(); }, 30000);
  }
  function mbLoad() {
    return Promise.all([
      sb.rpc("site_admin_members", { p_site: SITE }),
      sb.rpc("site_admin_info", { p_site: SITE }),
      sb.from("site_admin_log").select("at, action, target_email, target_name, details").eq("site", SITE).order("at", { ascending: false }).limit(20)
    ]).then(function (r) {
      var list = $('[data-mb="list"]', adminEl); if (!list) return;
      if (r[0].error) { list.innerHTML = '<p class="form-status err">' + esc(errMsg(r[0].error)) + "</p>"; return; }
      MB.rows = r[0].data || []; MB.info = (!r[1].error && r[1].data) || {}; MB.log = (!r[2].error && r[2].data) || [];
      if (MB.info.now) MB.skew = new Date(MB.info.now).getTime() - Date.now();
      Object.keys(MB.sel).forEach(function (id) { if (!mbTouch(mbRow(id))) delete MB.sel[id]; });
      MB.loaded = true; mbDraw();
    }).catch(function () {});
  }
  function mbTile(n, label, cls) { return '<div class="mb-tile' + (cls ? " " + cls : "") + '"><b>' + n + "</b><span>" + esc(label) + "</span></div>"; }
  function mbDraw() {
    var root = $('[data-mb="root"]', adminEl); if (!root || !$('[data-mb="list"]', root)) return;
    var rows = MB.rows, cnt = {};
    MB_F.forEach(function (f) { cnt[f[0]] = rows.filter(function (x) { return mbMatch(x, f[0]); }).length; });
    $('[data-mb="tiles"]', root).innerHTML = mbTile(rows.length, L(rows.length > 1 ? "membres inscrits" : "membre inscrit", "members"), "") +
      mbTile(cnt.enligne, L("en ligne", "online"), cnt.enligne ? "is-live" : "") +
      mbTile(cnt.inactifs, L("inactifs depuis 30 jours", "inactive for 30 days"), cnt.inactifs ? "is-warn" : "") +
      mbTile(cnt.bloques, L(cnt.bloques > 1 ? "bloqués" : "bloqué", "blocked"), "");
    $('[data-mb="filters"]', root).innerHTML = MB_F.map(function (f) { return '<button type="button" data-mb-f="' + f[0] + '" aria-pressed="' + (MB.filter === f[0]) + '">' + esc(L(f[1], f[2])) + " <b>" + cnt[f[0]] + "</b></button>"; }).join("");
    var list = mbVisible();
    $('[data-mb="list"]', root).innerHTML = list.length ? list.map(mbRowHtml).join("") : '<p class="muted mb-empty">' + esc(MB.q ? L("Aucun membre ne correspond à cette recherche.", "No member matches this search.")
      : MB.filter === "inactifs" ? L("Aucun membre inactif depuis plus de 30 jours.", "No member inactive for more than 30 days.")
      : MB.filter === "enligne" ? L("Personne n’est en ligne en ce moment.", "Nobody is online right now.")
      : MB.filter === "bloques" ? L("Aucun membre bloqué.", "No blocked member.") : L("Aucun membre pour l’instant.", "No members yet.")) + "</p>";
    if (!MB.panel) mbPanel();
    var s = $('[data-mb="sync"]', root);
    if (s) s.textContent = L("À jour à ", "Updated at ") + new Date().toLocaleTimeString(C.lang === "en" ? "en-GB" : "fr-BE", { hour: "2-digit", minute: "2-digit" });
    mbLogDraw();
  }
  function mbRowHtml(x) {
    var touch = mbTouch(x), sel = !!MB.sel[x.user_id];
    var chips = (x.is_admin ? '<span class="cm-badge">' + esc(L("Gestionnaire", "Manager")) + "</span>" : "") +
      (x.banned ? '<span class="mb-chip is-bad">' + esc(L("Bloqué", "Blocked")) + "</span>" : "") +
      (mbIsIdle(x) && !x.banned ? '<span class="mb-chip is-warn">' + esc(L("Inactif " + mbIdle(x) + " j", "Inactive " + mbIdle(x) + " d")) + "</span>" : "") +
      (x.other_sites && x.other_sites.length ? '<span class="mb-chip" title="' + esc(L("Inscription séparée : ce qui est fait ici ne la touche pas.", "Separate registration: what you do here does not affect it.")) + '">' + esc(L("Aussi sur ", "Also on ") + x.other_sites.join(", ")) + "</span>" : "");
    var stats = [x.topics ? x.topics + " " + L(x.topics > 1 ? "sujets" : "sujet", x.topics > 1 ? "topics" : "topic") : "",
      x.posts ? x.posts + " " + L(x.posts > 1 ? "réponses" : "réponse", x.posts > 1 ? "replies" : "reply") : "",
      x.reviews ? x.reviews + " " + L("avis", x.reviews > 1 ? "reviews" : "review") : ""].filter(Boolean).join(" · ") || L("Aucune publication", "No posts yet");
    return '<div class="mb-row' + (x.online ? " is-online" : "") + (x.banned ? " is-banned" : "") + (sel ? " is-sel" : "") + '">' +
      '<label class="mb-pick">' + (touch ? '<input type="checkbox" data-mb-pick="' + esc(x.user_id) + '"' + (sel ? " checked" : "") + ' aria-label="' + esc(L("Sélectionner ", "Select ") + x.display_name) + '">' : "") + "</label>" +
      '<span class="cm-avatar mb-av" aria-hidden="true">' + initials(x.display_name) + "<i></i></span>" +
      '<div class="mb-who"><strong>' + esc(x.display_name) + "</strong>" + chips + '<span class="mb-addr">' + esc(x.email) + "</span></div>" +
      '<div class="mb-when">' + (x.online ? '<span class="mb-on">' + esc(L("En ligne", "Online")) + "</span>" : "<span>" + esc(L("Vu ", "Seen ") + when(x.last_seen || x.last_active)) + "</span>") + "<small>" + esc(L("inscrit ", "joined ") + when(x.joined_at)) + "</small></div>" +
      '<div class="mb-stats">' + esc(stats) + "</div>" +
      '<div class="mb-btns"><a class="cm-tool" href="mailto:' + esc(x.email) + '">' + ic("mail") + esc(L("E-mail", "E-mail")) + "</a>" +
      (touch ? '<button type="button" class="cm-tool" data-mb-ban="' + esc(x.user_id) + '">' + ic(x.banned ? "check" : "lock") + esc(x.banned ? L("Rétablir", "Restore") : L("Bloquer", "Block")) + "</button>" +
        '<button type="button" class="cm-tool danger" data-mb-del="' + esc(x.user_id) + '">' + ic("trash-2") + esc(L("Supprimer", "Delete")) + "</button>" : "") + "</div></div>";
  }
  function mbPanel() {
    var el = $('[data-mb="panel"]', adminEl); if (!el) return;
    var sel = mbSelected(), idle = MB.rows.filter(mbIsIdle);
    if (sel.length) {
      var banned = sel.filter(function (x) { return x.banned; }).length;
      el.innerHTML = '<div class="mb-bulk"><b>' + esc(sel.length + " " + L(sel.length > 1 ? "sélectionnés" : "sélectionné", "selected")) + "</b>" +
        '<a class="btn btn-secondary btn-sm" href="mailto:?bcc=' + esc(sel.map(function (x) { return x.email; }).join(",")) + '">' + ic("mail") + esc(L("Écrire", "Write")) + "</a>" +
        (banned < sel.length ? '<button type="button" class="btn btn-secondary btn-sm" data-mb-bulk="ban">' + ic("lock") + esc(L("Bloquer", "Block")) + "</button>" : "") +
        (banned ? '<button type="button" class="btn btn-secondary btn-sm" data-mb-bulk="unban">' + ic("check") + esc(L("Rétablir", "Restore")) + "</button>" : "") +
        '<button type="button" class="btn btn-primary btn-sm mb-danger" data-mb-bulk="del">' + ic("trash-2") + esc(L("Supprimer définitivement", "Delete permanently")) + "</button>" +
        '<button type="button" class="btn btn-ghost btn-sm" data-mb-bulk="clear">' + esc(L("Annuler la sélection", "Clear selection")) + "</button></div>";
    } else if (MB.filter === "inactifs" && idle.length) {
      el.innerHTML = '<div class="mb-callout"><p>' + esc(idle.length > 1 ? L(idle.length + " membres n’ont pas utilisé le site depuis plus de 30 jours. Vous pouvez supprimer leurs inscriptions : chacun est prévenu par e-mail et peut se réinscrire.", idle.length + " members have not used the site for more than 30 days.")
        : L("1 membre n’a pas utilisé le site depuis plus de 30 jours. Vous pouvez supprimer son inscription : il est prévenu par e-mail et peut se réinscrire.", "1 member has not used the site for more than 30 days.")) + '</p><button type="button" class="btn btn-secondary btn-sm" data-mb-bulk="pickidle">' + esc(L("Sélectionner", "Select")) + "</button></div>";
    } else el.innerHTML = "";
  }
  function mbClick(e) {
    var f = e.target.closest("[data-mb-f]"); if (f) { MB.filter = f.getAttribute("data-mb-f"); mbDraw(); return; }
    var bb = e.target.closest("[data-mb-bulk]");
    if (bb) {
      var act = bb.getAttribute("data-mb-bulk");
      if (act === "clear") { MB.sel = {}; mbDraw(); return; }
      if (act === "pickidle") { MB.rows.forEach(function (x) { if (mbIsIdle(x)) MB.sel[x.user_id] = 1; }); mbDraw(); return; }
      if (act === "del") { mbConfirm(mbSelected()); return; }
      var ban = act === "ban", todo = mbSelected().filter(function (x) { return !!x.banned !== ban; });
      if (!todo.length) return;
      if (bb.getAttribute("data-armed") !== "1") { bb.setAttribute("data-armed", "1"); bb.lastChild.textContent = L("Confirmer (" + todo.length + ")", "Confirm (" + todo.length + ")"); return; }
      mbBan(todo, ban); return;
    }
    var b1 = e.target.closest("[data-mb-ban]");
    if (b1) {
      var x = mbRow(b1.getAttribute("data-mb-ban")); if (!x) return;
      if (b1.getAttribute("data-armed") !== "1") {
        b1.setAttribute("data-armed", "1"); b1.lastChild.textContent = x.banned ? L("Confirmer le rétablissement", "Confirm") : L("Confirmer le blocage", "Confirm");
        setTimeout(function () { if (b1.isConnected && b1.getAttribute("data-armed") === "1") { b1.removeAttribute("data-armed"); b1.lastChild.textContent = x.banned ? L("Rétablir", "Restore") : L("Bloquer", "Block"); } }, 4000);
        return;
      }
      mbBan([x], !x.banned); return;
    }
    var d1 = e.target.closest("[data-mb-del]"); if (d1) { mbConfirm([mbRow(d1.getAttribute("data-mb-del"))]); return; }
    if (e.target.closest("[data-mb-go]")) { mbDelete(); return; }
    if (e.target.closest("[data-mb-cancel]")) { MB.panel = null; mbPanel(); return; }
    var cp = e.target.closest("[data-mb-copy]");
    if (cp) {
      var txt = MB.copy[cp.getAttribute("data-mb-copy")] || "", label = cp.textContent;
      var done = function (ok) { cp.textContent = ok ? L("Copié", "Copied") : L("Copie impossible", "Copy failed"); setTimeout(function () { cp.textContent = label; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); }); else done(false);
    }
  }
  function mbBan(list, ban) {
    var ok = 0;
    list.reduce(function (p, x) {
      return p.then(function () { return sb.rpc("site_admin_ban", { p_site: SITE, p_user: x.user_id, p_ban: ban }).then(function (r) { if (!r.error) { ok++; x.banned = ban; if (ban) x.online = false; } else C.toast(errMsg(r.error)); }); });
    }, Promise.resolve()).then(function () {
      if (ok) C.toast(ban ? L(ok > 1 ? ok + " accès bloqués : ces personnes ne peuvent plus utiliser l’espace membre." : "Accès bloqué : la personne ne peut plus utiliser l’espace membre. Son inscription au Permis Réussi n’est pas touchée.", ok + " blocked.")
        : L(ok > 1 ? ok + " accès rétablis." : "Accès rétabli.", ok + " restored."));
      MB.sel = {}; mbDraw(); mbLoad();
    });
  }
  function mbConfirm(list) {
    list = (list || []).filter(mbTouch); if (!list.length) return;
    MB.panel = list;
    var el = $('[data-mb="panel"]', adminEl); if (!el) return;
    el.innerHTML = '<div class="mb-confirm" role="group" aria-labelledby="mb-ct"><h3 id="mb-ct">' + esc(list.length > 1 ? L("Supprimer définitivement " + list.length + " inscriptions", "Permanently delete " + list.length + " registrations") : L("Supprimer définitivement l’inscription de ", "Permanently delete the registration of ") + list[0].display_name) + "</h3>" +
      '<ul class="mb-dl">' + list.map(function (x) { return "<li><strong>" + esc(x.display_name) + '</strong> <span class="muted">' + esc(x.email) + "</span>" + (mbIsIdle(x) ? ' <span class="mb-chip is-warn">' + esc(L("inactif " + mbIdle(x) + " j", "inactive " + mbIdle(x) + " d")) + "</span>" : "") + "</li>"; }).join("") + "</ul>" +
      "<p>" + esc(L("C’est irréversible. L’inscription à l’espace membre COLIN H-TECH est effacée, avec ses sujets, réponses et signalements sur le forum (ses avis restent publiés, sans lien avec le compte). Son inscription au Permis Réussi n’est pas touchée ; si la personne n’est inscrite sur aucun autre site, son compte est supprimé entièrement.",
        "This cannot be undone. The COLIN H-TECH member registration is erased, with its forum topics, replies and reports (reviews stay published, unlinked). The Le Permis Réussi registration is not affected; if the person has no other registration, the whole account is deleted.")) + "</p>" +
      '<label class="check"><input type="checkbox" data-mb-notify checked><span>' + esc(L("Prévenir par e-mail", "Notify by e-mail") + (MB.info.mail_auto ? L(" (envoi automatique)", " (sent automatically)") : L(" (le message sera prêt dans votre messagerie)", " (the message will be ready in your mail app)"))) + "</span></label>" +
      '<div class="field"><label for="mb-cf">' + esc(L("Pour confirmer, écrivez SUPPRIMER", "To confirm, type SUPPRIMER")) + '</label><input id="mb-cf" autocomplete="off" spellcheck="false"></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" data-mb-cancel>' + esc(L("Annuler", "Cancel")) + '</button><button type="button" class="btn btn-primary mb-danger" data-mb-go disabled>' + ic("trash-2") + esc(L("Supprimer définitivement", "Delete permanently")) + '</button></div><div class="form-status" role="status"></div></div>';
    var inp = $("#mb-cf"), go = $("[data-mb-go]", el);
    inp.addEventListener("input", function () { go.disabled = inp.value.trim().toUpperCase() !== "SUPPRIMER"; });
    try { el.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
    setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  function mbDelete() {
    var el = $('[data-mb="panel"]', adminEl), list = Array.isArray(MB.panel) ? MB.panel : [];
    if (!el || !list.length) return;
    var notify = !!($("[data-mb-notify]", el) || {}).checked, st = $(".form-status", el), go = $("[data-mb-go]", el), done = [], fail = [];
    go.disabled = true; $$("button", el).forEach(function (b) { b.disabled = true; });
    list.reduce(function (p, x, i) {
      return p.then(function () {
        status(st, true, L("Suppression ", "Deleting ") + (i + 1) + " / " + list.length + "…");
        return sb.rpc("site_admin_delete", { p_site: SITE, p_user: x.user_id, p_notify: notify }).then(function (r) { if (r.error) fail.push([x, r.error]); else { done.push(r.data || {}); delete MB.sel[x.user_id]; } }, function (err) { fail.push([x, err]); });
      });
    }, Promise.resolve()).then(function () {
      var failed = {}; fail.forEach(function (f) { failed[f[0].user_id] = 1; });
      var gone = {}; list.forEach(function (x) { if (!failed[x.user_id]) gone[x.user_id] = 1; });
      MB.rows = MB.rows.filter(function (x) { return !gone[x.user_id]; });
      MB.panel = "done";
      mbResult(done, fail, notify);
      mbDraw(); mbLoad();
    });
  }
  function mbResult(done, fail, notify) {
    var el = $('[data-mb="panel"]', adminEl); if (!el) return;
    var mailed = done.filter(function (m) { return m.mailed; }), todo = notify ? done.filter(function (m) { return !m.mailed; }) : [];
    var whole = done.filter(function (m) { return m.account_deleted; }).length;
    var h = '<div class="mb-confirm"><h3>' + esc(done.length ? L(done.length > 1 ? done.length + " inscriptions supprimées" : "1 inscription supprimée", done.length + " deleted") : L("Aucune inscription supprimée", "Nothing deleted")) + "</h3>";
    if (done.length) h += '<p class="muted">' + esc(whole === done.length ? L(done.length > 1 ? "Ces personnes n’étaient inscrites sur aucun autre site : leurs comptes sont supprimés entièrement." : "Cette personne n’était inscrite sur aucun autre site : son compte est supprimé entièrement.", "No other registration: the whole account is deleted.")
      : whole ? L(whole + " compte(s) supprimé(s) entièrement ; les autres restent inscrits au Permis Réussi.", whole + " whole account(s) deleted; the others stay registered on Le Permis Réussi.")
      : L(done.length > 1 ? "Ces personnes restent inscrites au Permis Réussi." : "Cette personne reste inscrite au Permis Réussi.", "They stay registered on Le Permis Réussi.")) + "</p>";
    if (fail.length) h += '<div class="form-status err">' + fail.map(function (f) { return esc(f[0].display_name + " : " + ((f[1] && f[1].message) || errMsg(f[1]))); }).join("<br>") + "</div>";
    if (mailed.length) h += '<p class="form-status ok">' + esc(L("E-mail envoyé automatiquement à " + mailed.length + (mailed.length > 1 ? " personnes." : " personne."), "E-mail sent automatically.")) + "</p>";
    if (todo.length) h += mbMailPrep(todo);
    else if (!notify && done.length) h += '<p class="muted">' + esc(L("Aucun e-mail n’a été envoyé.", "No e-mail was sent.")) + "</p>";
    h += '<div class="btn-row"><button type="button" class="btn btn-primary" data-mb-cancel>' + esc(L("Terminé", "Done")) + "</button></div></div>";
    el.innerHTML = h;
  }
  function mbMailText(list) {
    var idle = list.every(function (m) { return m.idle_days >= 30; });
    var hello = list.length === 1 ? "Bonjour " + list[0].name + "," : "Bonjour,";
    var why = idle ? "Votre compte COLIN H-TECH n’a pas été utilisé depuis plus d’un mois. Comme prévu dans nos conditions, il a été supprimé définitivement, avec vos publications sur le forum."
      : "Votre compte COLIN H-TECH a été supprimé définitivement par le gestionnaire du site, avec vos publications sur le forum.";
    var url = (CFG.siteUrl || location.href.replace(/[^\/]*$/, "")) + "compte.html";
    return { subject: "Votre compte COLIN H-TECH a été supprimé", body: hello + "\n\n" + why + "\n\nVous pouvez vous réinscrire gratuitement quand vous voulez, en repartant de zéro :\n" + url + "\n\nCordialement,\nLe gestionnaire du site – COLIN H-TECH" };
  }
  function mbMailPrep(list) {
    var t = mbMailText(list), enc = encodeURIComponent, links = [];
    var addr = function (m) { return String(m.email).replace(/[^\w.!#$%&'*+\/=?^`{|}~@-]/g, ""); };
    if (list.length === 1) links.push("mailto:" + addr(list[0]) + "?subject=" + enc(t.subject) + "&body=" + enc(t.body));
    else for (var i = 0; i < list.length; i += 25) links.push("mailto:?bcc=" + list.slice(i, i + 25).map(addr).join(",") + "&subject=" + enc(t.subject) + "&body=" + enc(t.body));
    MB.copy = { addr: list.map(function (m) { return m.email; }).join(", "), msg: "Objet : " + t.subject + "\n\n" + t.body };
    return '<div class="mb-mail"><p><strong>' + esc(L("Prévenir par e-mail.", "Notify by e-mail.")) + "</strong> " + esc(L("Le message est prêt : ouvrez-le dans votre messagerie et cliquez sur Envoyer.", "The message is ready: open it in your mail app and click Send.")) + (list.length > 1 ? " " + esc(L("Les adresses sont en copie cachée.", "Addresses are in BCC.")) : "") + '</p><div class="btn-row">' +
      links.map(function (h, k) { return '<a class="btn btn-primary btn-sm" href="' + esc(h) + '">' + ic("mail") + esc(L("Ouvrir le message", "Open the message")) + (links.length > 1 ? " " + (k + 1) + "/" + links.length : "") + "</a>"; }).join("") +
      '<button type="button" class="btn btn-secondary btn-sm" data-mb-copy="addr">' + esc(L(list.length > 1 ? "Copier les adresses" : "Copier l’adresse", "Copy address")) + '</button><button type="button" class="btn btn-secondary btn-sm" data-mb-copy="msg">' + esc(L("Copier le message", "Copy the message")) + "</button></div></div>";
  }
  function mbLogDraw() {
    var el = $('[data-mb="log"]', adminEl); if (!el) return;
    el.innerHTML = MB.log.length ? '<ul class="mb-loglist">' + MB.log.map(function (l) {
      var t = MB_LOG[l.action] || [l.action, l.action], d = l.details || {};
      return "<li><time>" + esc(when(l.at)) + "</time><span>" + esc(L(t[0], t[1])) + " : <strong>" + esc(l.target_name || "") + '</strong> <span class="muted">' + esc((l.target_email || "") + (l.action === "supprimer" && d.inactif_jours >= 30 ? L(" · inactif " + d.inactif_jours + " j", " · inactive " + d.inactif_jours + " d") : "") + (d.email_auto ? L(" · e-mail envoyé", " · e-mail sent") : "")) + "</span></span></li>";
    }).join("") + "</ul>" : '<p class="muted">' + esc(L("Aucune action pour l’instant.", "No actions yet.")) + "</p>";
  }

  function drawAdmin() {
    if (!user) { adminEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Espace administration", "Admin area")) + "</h2><p>" + esc(L("Connectez-vous avec le compte administrateur.", "Sign in with the administrator account.")) + "</p>" + loginLink("admin.html") + "</div>"; return; }
    if (!profile || !profile.is_admin) { adminEl.innerHTML = '<div class="cm-card cm-narrow"><h2>' + esc(L("Accès réservé", "Restricted access")) + "</h2><p>" + esc(L("Cet espace est réservé à l’équipe COLIN H-TECH.", "This area is reserved for the COLIN H-TECH team.")) + '</p><a class="btn btn-secondary" href="compte.html">' + esc(L("Mon compte", "My account")) + "</a></div>"; return; }
    adminEl.innerHTML = '<div class="cm-admin"><section class="cm-card mb-card"><h2>' + ic("users") + esc(L("Membres COLIN H-TECH", "COLIN H-TECH members")) + '</h2><p class="muted">' + esc(L("Les inscrits de ce site uniquement. Bloquer ou supprimer quelqu’un ici ne touche pas son inscription au Permis Réussi, qui a son propre ", "Members of this site only. Blocking or deleting someone here does not affect their Le Permis Réussi registration, which has its own ")) + '<a href="permis/#gestionnaire">' + esc(L("gestionnaire du site", "site manager")) + '</a>.</p><div data-mb="root"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("star") + esc(L("Avis à valider", "Reviews to approve")) + '</h2><div data-a="pending"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("triangle-alert") + esc(L("Signalements", "Reports")) + '</h2><div data-a="reports"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("eye") + esc(L("Contenus masqués", "Hidden content")) + '</h2><div data-a="hidden"><p class="muted">…</p></div></section>' +
      '<section class="cm-card"><h2>' + ic("check") + esc(L("Avis publiés", "Published reviews")) + '</h2><div data-a="approved"><p class="muted">…</p></div></section></div>';
    mbInit();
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
