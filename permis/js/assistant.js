/* Le Permis Réussi – assistant : répond aux questions à partir des cours
   (recherche dans les leçons) et d'une petite base de réponses fréquentes. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' '); }
  var STOP = ' a au aux avec ce ces cet cette c d de des du elle en est et etc il ils je j l la le les leur lui ma mais me mes moi mon ne ni nos notre nous on ou par pas pour qu que qui quoi quel quelle quels quelles sa se ses si son sur ta te tes toi ton tu un une vos votre vous y comment combien pourquoi quand faut faire fait peut peux puis dois doit est-ce ca cela c est il y a t on dans entre plus moins tres bien bon bonne quoi '.split(' ');
  var STOPS = {}; STOP.forEach(function (w) { if (w) STOPS[w] = 1; });
  function stem(w) { if (w.length > 4) w = w.replace(/(ements|ement|ations|ation|ements|ments|ment|euses|euse|eux|ees|ee|es|s|x)$/, ''); return w; }
  function terms(s) { return norm(s).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1 && !STOPS[w]; }).map(stem); }

  /* ---------- Réponses fréquentes ---------- */
  var FAQ = [
    { k: /(deroul|comment se passe|combien de questions|examen theorique|passer (la|l) theorie|nombre de questions|temps par question|15 secondes|41)/, a: 'L’examen théorique compte <b>50 questions</b> à choix multiple, avec <b>15 secondes maximum</b> par question. Il faut <b>41/50</b> : une erreur retire 1 point, une faute grave 5 points. Entraîne-toi dans les mêmes conditions avec l’<a href="#examen">examen blanc</a>.' },
    { k: /(faute grave|fautes graves|moins 5|-5)/, a: 'Une <b>faute grave</b> retire <b>5 points</b> à l’examen (au lieu de 1). Ce sont les infractions du 3<sup>e</sup> ou 4<sup>e</sup> degré et les excès de vitesse : brûler un feu rouge, ne pas céder le passage, dépasser là où c’est interdit… Deux fautes graves suffisent presque à échouer. Entraîne-toi avec la série <a href="#exercice-graves">Fautes graves</a>.' },
    { k: /(age|quel age|17 ans|18 ans|a partir de quand)/, a: 'Tu peux passer la théorie dès <b>17 ans</b>, et l’examen pratique dès <b>18 ans</b>. Tout est expliqué dans <a href="#demarches">Démarches</a>.' },
    { k: /(prix|cout|combien coute|tarif|euros?)/, a: 'En Wallonie, l’examen théorique coûte <b>16 €</b> par passage (tarif indiqué par la Wallonie). Les autres tarifs sont dans <a href="#demarches">Démarches</a> ; vérifie toujours sur le site officiel de ta région.' },
    { k: /(filiere|auto ecole|auto-ecole|guide|permis provisoire|provisoire)/, a: 'Après la théorie, tu choisis la <b>filière auto-école</b> (au moins 20 h de cours) ou la <b>filière libre</b> avec un ou deux guides qui ont le permis depuis au moins 8 ans. Les règles du permis provisoire sont dans <a href="#demarches">Démarches</a>.' },
    { k: /(perception des risques|perception du risque)/, a: 'L’examen évalue aussi ton aptitude à <b>prévenir le danger</b> : vigilance, conduite défensive, temps de réaction. Un test de perception des risques fait partie du parcours avant l’examen pratique. Voir <a href="#demarches">Démarches</a>.' },
    { k: /(echec|rate|recaler|deux echecs|repasser)/, a: 'Si tu échoues, tu peux repasser l’examen. Après <b>deux échecs</b>, des cours en auto-école sont obligatoires avant de le repasser (règle wallonne). Fais des examens blancs jusqu’à réussir 41/50 plusieurs fois d’affilée.' },
    { k: /(valid|combien de temps (est|reste) valable|validite)/, a: 'La réussite de l’examen théorique reste valable <b>3 ans</b>.' },
    { k: /(mot de passe|connexion|connecter|compte|inscri)/, a: 'Pour ton compte : <a href="#compte">Mon compte</a> (pseudo, date d’examen, mot de passe). Mot de passe oublié ? Déconnecte-toi puis utilise « Mot de passe oublié » sur la page de connexion.' },
    { k: /(progression|resultat|score|statistique|suivi)/, a: 'Ta progression et tous tes scores sont dans <a href="#resultats">Mes résultats</a>, et un résumé sur ton <a href="#tableau-de-bord">tableau de bord</a>.' },
    { k: /(bonjour|salut|hello|coucou|bonsoir)/, a: 'Bonjour ! Pose-moi une question sur le code de la route ou sur l’examen, par exemple : « priorité de droite », « taux d’alcool », « vitesse sur autoroute ».' },
    { k: /(merci|super|genial|top)/, a: 'Avec plaisir ! Bonne révision.' }
  ];

  /* ---------- Recherche dans les cours ---------- */
  var IDX = null;
  function strip(html) {
    return String(html || '').replace(/\{\{[^}]*\}\}/g, ' ')
      .replace(/<\/(p|li|h3|h4|tr|div|td|th|figcaption)>/g, '¶').replace(/<br\s*\/?>/g, '¶')
      .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
      .replace(/\s*¶\s*/g, '¶').replace(/([.!?:;])¶/g, '$1 ').replace(/¶+/g, '. ')
      .replace(/\s+([,.;:!?])/g, function (m, c) { return /[;:!?]/.test(c) ? ' ' + c : c; })
      .replace(/:\s*\./g, ':').replace(/\s+/g, ' ').trim();
  }
  function buildIndex() {
    var C = window.COURSE || []; if (!C.length) return null;
    return C.map(function (l) {
      var text = strip(l.html);
      var sentences = text.replace(/([.!?:])\s+/g, '$1\n').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 25 && s.length < 360; });
      return { l: l, title: terms(l.title), sum: terms(l.summary), body: terms(text).join(' '), sentences: sentences };
    });
  }
  function search(q) {
    if (!IDX) IDX = buildIndex(); if (!IDX) return null;
    var t = terms(q); if (!t.length) return null;
    var best = null;
    IDX.forEach(function (x) {
      var s = 0;
      t.forEach(function (w) {
        if (x.title.indexOf(w) >= 0) s += 6;
        if (x.sum.indexOf(w) >= 0) s += 3;
        var re = new RegExp('(^| )' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), m = x.body.match(re);
        if (m) s += Math.min(6, m.length);
      });
      if (!best || s > best.s) best = { s: s, x: x };
    });
    if (!best || best.s < 4) return null;
    var picks = best.x.sentences.map(function (sn) {
      var n = terms(sn), sc = 0; t.forEach(function (w) { if (n.indexOf(w) >= 0) sc++; }); return { sn: sn, sc: sc };
    }).filter(function (p) { return p.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 2).map(function (p) { return p.sn; });
    return { l: best.x.l, picks: picks };
  }
  function answer(q) {
    var n = norm(q);
    var signedIn = window.PERMIS && PERMIS.signedIn();
    for (var i = 0; i < FAQ.length; i++) if (FAQ[i].k.test(n)) return FAQ[i].a;
    if (!signedIn) return 'Pour chercher dans les cours, <a href="#connexion">connecte-toi</a> ou <a href="#inscription">crée un compte gratuit</a>. Je peux déjà te répondre sur l’examen : « Comment se passe l’examen ? », « C’est quoi une faute grave ? ».';
    var r = search(q);
    if (r) {
      var l = r.l;
      return (r.picks.length ? '<p>' + r.picks.map(esc).join(' ') + '</p>' : '') + '<p>C’est expliqué dans la leçon <b>' + esc(l.title) + '</b>.</p><p class="asst-links"><a href="#lecon-' + l.id + '">Lire la leçon</a><a href="#exercice-' + l.id + '">S’entraîner</a></p>';
    }
    return 'Je n’ai pas trouvé la réponse dans les cours. Reformule avec des mots-clés (par exemple « stationnement trottoir », « dépasser tram »), ou pose ta question dans le <a href="#salon">salon des élèves</a> : le formateur y répond.';
  }

  /* ---------- Interface ---------- */
  var SUGG = ['Comment se passe l’examen ?', 'C’est quoi une faute grave ?', 'Priorité de droite', 'Taux d’alcool autorisé', 'Vitesse sur autoroute'];
  var root = document.createElement('div');
  root.className = 'asst';
  root.innerHTML = '<button class="asst-btn" type="button" aria-expanded="false" aria-controls="asst-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Une question ?</span></button>' +
    '<section class="asst-panel" id="asst-panel" role="dialog" aria-label="Assistant" hidden><header><b>Assistant</b><span>Réponses tirées des cours</span><button type="button" class="asst-x" aria-label="Fermer">×</button></header><div class="asst-log" aria-live="polite"></div><div class="asst-sugg"></div><form class="asst-form"><label class="sr" for="asst-in">Ta question</label><input id="asst-in" maxlength="200" autocomplete="off" placeholder="Pose ta question…"><button type="submit" aria-label="Envoyer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button></form></section>';
  document.body.appendChild(root);
  var btn = $('.asst-btn', root), panel = $('.asst-panel', root), log = $('.asst-log', root), input = $('#asst-in', root), sugg = $('.asst-sugg', root);
  function add(who, html) { var d = document.createElement('div'); d.className = 'asst-msg ' + who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function open(v) {
    panel.hidden = !v; btn.setAttribute('aria-expanded', v ? 'true' : 'false'); root.classList.toggle('open', v);
    if (v && !log.childElementCount) add('bot', 'Bonjour ! Je réponds à tes questions sur le code de la route et sur l’examen, à partir des cours du site.');
    if (v) setTimeout(function () { input.focus(); }, 50);
  }
  function ask(q) {
    q = String(q || '').trim(); if (!q) return;
    add('me', esc(q)); input.value = '';
    var go = function () { add('bot', answer(q)); };
    if (window.PERMIS && PERMIS.signedIn() && !(window.COURSE || []).length) PERMIS.loadContent().then(function () { IDX = null; go(); }); else go();
  }
  sugg.innerHTML = SUGG.map(function (s) { return '<button type="button">' + esc(s) + '</button>'; }).join('');
  sugg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(b.textContent); });
  btn.onclick = function () { open(panel.hidden); };
  $('.asst-x', root).onclick = function () { open(false); btn.focus(); };
  $('.asst-form', root).onsubmit = function (e) { e.preventDefault(); ask(input.value); };
  log.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"]') && window.innerWidth < 700) open(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
})();
