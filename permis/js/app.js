/* Le Permis Réussi – plateforme élève : comptes, cours, entraînement, panneaux,
   examens blancs, résultats, salon et gestionnaire du site. Données : Supabase. */
(function () {
  'use strict';
  var CFG = window.PERMIS_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var view = $('#view');
  var PARTS = { Intro: 'Pour commencer', A: 'La voie publique', B: 'Les usagers de la route', C: 'La voiture', D: 'La vitesse', E: 'Croisement et dépassement', F: 'La priorité', G: 'Où circuler', H: 'Arrêt et stationnement', I: 'Divers', S: 'Les panneaux' };
  var PART_SIGN = { Intro: 'F5', A: 'F19', B: 'F49', C: 'C23', D: 'C43:50', E: 'C35', F: 'B9', G: 'D1a', H: 'E1', I: 'A51', S: 'A51' };
  var PASS = 41, NQ = 50, MAXPEN = NQ - PASS, QTIME = 15;
  var REGIONS = { wallonie: 'Wallonie', bruxelles: 'Bruxelles', flandre: 'Flandre' };

  /* =====================================================================
     Outils
     ===================================================================== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function seeded(seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function seededShuffle(a, seed) { var r = seeded(seed); a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pct(n, t) { return t ? Math.round(n / t * 100) : 0; }
  function plural(n, one, many) { return n + ' ' + (n > 1 ? many : one); }
  function fmtDate(d, withTime) {
    d = d instanceof Date ? d : new Date(d);
    if (isNaN(d)) return '';
    var s = d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'short', year: 'numeric' });
    return withTime ? s + ' à ' + d.toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' }) : s;
  }
  function ago(d) {
    var s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return 'à l’instant';
    if (s < 3600) return 'il y a ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'il y a ' + Math.floor(s / 3600) + ' h';
    if (s < 7 * 86400) return 'il y a ' + plural(Math.floor(s / 86400), 'jour', 'jours');
    return fmtDate(d);
  }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function daysUntil(iso) { if (!iso) return null; var t = new Date(iso + 'T12:00:00'), n = new Date(); n.setHours(12, 0, 0, 0); return Math.round((t - n) / 86400000); }
  function sign(code, size) { return window.SIGNS ? SIGNS.render(code, size || 84) : ''; }
  function toast(msg, kind) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.className = 'toast' + (kind ? ' ' + kind : ''); t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, kind === 'err' ? 6000 : 3800);
  }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function initials(name) { return String(name || '?').trim().split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('') || '?'; }

  var ICO = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.2-.9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M17 9.5l5 5M22 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  /* =====================================================================
     Lecture audio des questions (voix française du navigateur), au choix
     ===================================================================== */
  var TTS = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null, VOICE = null;
  /* Voix la plus naturelle disponible : voix « Natural » d'Edge (dont Charline et Gérard, belges),
     voix Google, voix « Premium / Enhanced » d'Apple, puis les autres voix françaises */
  function vScore(v) {
    var n = v.name || '', sc = /fr[-_]BE/i.test(v.lang) ? 3 : (/fr[-_]FR/i.test(v.lang) ? 2 : 1);
    if (/natural|neural/i.test(n)) sc += 20; else if (/online/i.test(n)) sc += 15;
    if (/premium|enhanced|amélior|siri/i.test(n)) sc += 12;
    if (/google/i.test(n)) sc += 10;
    if (v.localService === false) sc += 2;
    if (/hortense|julie|paul|espeak|compact/i.test(n)) sc -= 6;
    return sc;
  }
  function frVoices() { if (!TTS) return []; return (TTS.getVoices() || []).filter(function (v) { return /^fr/i.test(v.lang); }).sort(function (x, y) { return vScore(y) - vScore(x); }); }
  function niceVoice(v) {
    var n = v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*(French|Français).*$/i, '').replace(/\s*Online\s*\(Natural\)/i, ' (naturelle)').replace(/\s*\(Natural\)/i, ' (naturelle)');
    return n + (/BE/i.test(v.lang) ? ' – Belgique' : (/CA/i.test(v.lang) ? ' – Canada' : (/CH/i.test(v.lang) ? ' – Suisse' : '')));
  }
  function voiceOptions() { return frVoices().map(function (v) { return '<option value="' + esc(v.name) + '"' + (VOICE && v.name === VOICE.name ? ' selected' : '') + '>' + esc(niceVoice(v)) + '</option>'; }).join(''); }
  function voiceSel() { return frVoices().length > 1 ? '<label class="voice-sel"><span class="sr">Voix de lecture</span><select id="voice-sel" title="Voix de lecture">' + voiceOptions() + '</select></label>' : ''; }
  function pickVoice() {
    if (!TTS) return; var list = frVoices(), want = store('permis-voix');
    VOICE = (want && list.filter(function (v) { return v.name === want; })[0]) || list[0] || null;
    var sel = document.getElementById('voice-sel'); if (sel) sel.innerHTML = voiceOptions();
  }
  if (TTS) { pickVoice(); if (TTS.addEventListener) TTS.addEventListener('voiceschanged', pickVoice); else TTS.onvoiceschanged = pickVoice; }
  function naturalVoice() { return !!(VOICE && vScore(VOICE) >= 10); }
  function audioOn() { if (!TTS) return false; var v = store('permis-audio'); return v === null ? true : !!v; }
  function sayClean(t) {
    return String(t).replace(/[«»]/g, '').replace(/(\d)\s?km\/h/g, '$1 kilomètres heure').replace(/(\d)\s?mg\/l/g, '$1 milligramme par litre').replace(/(\d)\s?g\/l/g, '$1 gramme par litre')
      .replace(/tr\/min/g, 'tours par minute').replace(/(\d+)\/(\d+)/g, '$1 sur $2').replace(/(\d)\s?h\b/g, '$1 heures').replace(/(\d)\s?cm\b/g, '$1 centimètres').replace(/(\d)\s?mm\b/g, '$1 millimètres')
      .replace(/(\d)\s?m\b/g, '$1 mètres').replace(/(\d)\s?t\b/g, '$1 tonnes').replace(/(\d)\s?kg\b/g, '$1 kilos').replace(/\b1er\b/g, 'premier').replace(/\b(\d+)e\b/g, '$1ème').replace(/\bMMA\b/g, 'M M A').replace(/\s+/g, ' ').trim();
  }
  /* La question puis chaque réponse, en phrases courtes (certaines voix coupent les longs textes) */
  function sayParts(q, n) {
    var parts = [sayClean((n ? 'Question ' + n + '. ' : '') + q.q + (q.a && q.a.length ? ' ?' : '.'))];
    (q.a || []).forEach(function (x, i) { parts.push(sayClean('Réponse ' + 'ABC'[i] + ' : ' + x + '.')); });
    return parts;
  }
  /* iPhone, iPad : la première lecture doit partir d'un geste ; on « débloque » la voix au premier toucher */
  if (TTS) {
    var unlockTTS = function () {
      document.removeEventListener('pointerdown', unlockTTS, true); document.removeEventListener('keydown', unlockTTS, true);
      try { if (!TTS.speaking) { var u0 = new SpeechSynthesisUtterance(' '); u0.volume = 0; TTS.speak(u0); } } catch (e) {}
    };
    document.addEventListener('pointerdown', unlockTTS, true); document.addEventListener('keydown', unlockTTS, true);
  }
  var UTT = [], speakSeq = 0;
  function speakingUI(on) { $$('#listen, #audio-tg').forEach(function (b) { b.classList.toggle('is-speaking', !!on); }); var l = $('#listen span'); if (l) l.textContent = on ? 'Lecture…' : 'Écouter'; }
  function audioHint() {
    var foot = $('.qfoot'); if (!foot || $('.audio-hint')) return;
    var p = document.createElement('p'); p.className = 'audio-hint'; p.setAttribute('role', 'status');
    p.textContent = 'Pas de son ? Monte le volume de ton appareil (et coupe le mode silencieux), puis touche « Écouter ».';
    foot.parentNode.insertBefore(p, foot);
  }
  function hush() { speakSeq++; if (TTS) TTS.cancel(); speakingUI(false); }
  function speak(q, n, done, onState) {
    var seq = ++speakSeq, fired = false, started = false, chk = 0, safety = 0;
    function fin(ok) {
      if (fired) return; fired = true; clearTimeout(chk); clearTimeout(safety);
      if (seq === speakSeq) speakingUI(false);
      if (!ok && seq === speakSeq) audioHint();
      if (onState) onState(ok ? (started ? 'ok' : 'silent') : 'fail');
      if (done) done();
    }
    if (!TTS) return fin(false);
    if (!VOICE) pickVoice();
    var parts = sayParts(q, n);
    function go() {
      if (seq !== speakSeq) return fin(true);
      try { TTS.resume(); } catch (e) {}
      UTT = parts.map(function (txt, i) {
        var u = new SpeechSynthesisUtterance(txt);
        u.lang = VOICE ? VOICE.lang : 'fr-FR'; if (VOICE) u.voice = VOICE; u.rate = 1;
        u.onstart = function () { if (!started) { started = true; if (seq === speakSeq) speakingUI(true); if (onState) onState('start'); } };
        u.onerror = function (e) { var er = e && e.error; fin(er === 'interrupted' || er === 'canceled' ? true : started); };
        if (i === parts.length - 1) u.onend = function () { fin(true); };
        return u;
      });
      UTT.forEach(function (u) { TTS.speak(u); });
      chk = setTimeout(function () { if (!started) fin(false); }, 2500);
      safety = setTimeout(function () { fin(true); }, 45000);
    }
    if (TTS.speaking || TTS.pending) { TTS.cancel(); setTimeout(go, 90); } else go();
  }
  function audioBtn() { var on = audioOn(); return TTS ? '<button class="audio-tg' + (on ? ' on' : '') + '" id="audio-tg" type="button" aria-pressed="' + on + '" title="Lecture audio des questions">' + (on ? ICO.sound : ICO.mute) + '<span>' + (on ? 'Audio activé' : 'Audio coupé') + '</span></button>' : ''; }
  function wireAudio(q, n) {
    var tg = $('#audio-tg'), ls = $('#listen');
    if (tg) tg.onclick = function () { var on = !audioOn(); store('permis-audio', on); tg.outerHTML = audioBtn(); wireAudio(q, n); if (on) speak(q, n); else hush(); };
    if (ls) ls.onclick = function () { speak(q, n); };
    var vs = $('#voice-sel'); if (vs) vs.onchange = function () { store('permis-voix', vs.value); pickVoice(); if (audioOn()) speak(q, n); };
  }

  /* =====================================================================
     Contenus : cours, banque de questions, panneaux
     ===================================================================== */
  var C = [], BANK = [], BYID = {}, PARTOF = {}, SIGNQ = [];
  function lesson(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }
  function partOfQ(q) { return q.ch === 'panneaux' ? 'S' : PARTOF[q.ch]; }
  function buildBank() {
    C = window.COURSE || [];
    PARTOF = {}; C.forEach(function (l) { PARTOF[l.id] = l.part; });
    BANK = [];
    C.forEach(function (l) { (l.quiz || []).forEach(function (q, i) { if (!q.skip) BANK.push(Object.assign({ id: l.id + '-' + i, ch: l.id, src: 'own' }, q)); }); });
    var PLUS = window.QPLUS || {};
    Object.keys(PLUS).forEach(function (ch) { if (!PARTOF[ch]) return; PLUS[ch].forEach(function (q, i) { BANK.push(Object.assign({ id: ch + '-p' + i, ch: ch, src: 'own' }, q)); }); });
    var CAT = SIGNS.catalogue, CATS = { A: 1, B: 1, C: 1, D: 1, E: 1, F: 1 }, NOQ = /^(F23|E11|C47)/;
    SIGNQ = [];
    Object.keys(CAT).forEach(function (k) {
      var s = CAT[k]; if (!CATS[s.cat] || NOQ.test(k) || s.pngOnly) return;
      var same = Object.keys(CAT).filter(function (o) { return o !== k && CAT[o].cat === s.cat && CAT[o].name !== s.name && !CAT[o].pngOnly && !NOQ.test(o); });
      var opts = seededShuffle([s.name].concat(seededShuffle(same, 'o' + k).slice(0, 2).map(function (o) { return CAT[o].name; })), 'a' + k);
      SIGNQ.push({ id: 'sign-' + k, ch: 'panneaux', src: 'sign', q: 'Que signifie ce panneau ?', a: opts, c: opts.indexOf(s.name), img: { signs: [k] }, e: s.name + (s.desc ? '. ' + s.desc : '.'), g: false });
    });
    BANK = BANK.concat(SIGNQ);
    BYID = {}; BANK.forEach(function (q) { BYID[q.id] = q; });
  }
  function questionsOf(ch) { return BANK.filter(function (q) { return q.ch === ch; }); }

  /* Base légale : liens vers le texte officiel consolidé (codedelaroute.be) */
  var CODE_URL = 'https://www.codedelaroute.be/fr/reglementation/1975120109~hra8v386pu', LOI_URL = 'https://www.codedelaroute.be/fr/reglementation/1968031601~invynqx4tj';
  var ART_IDS = {"1":"rgppxd5uxd","2":"ugbqbbunmj","3":"tpocbemlln","4":"dnpkhepoab","5":"lcpx84u5ey","6":"c5dt5pkwaz","7":"yumrhkxhul","8":"9sx4xikbzk","9":"um51jthakn","10":"lj6uebxxi7","11":"pcwb5s3qpd","12":"o8jnpzpdda","13":"4ptofkeiqv","14":"3mttvee6hj","15":"mg2amk0cfl","16":"cmkztstawj","17":"6hxotehopv","18":"erbbk3jvfn","19":"96so4qt3uv","20":"yhowmipagr","21":"koe1mmxrxy","22":"th29jmkqia","23":"zo9seludgm","24":"czsvsx9u53","25":"rezwohdwyq","26":"z69awai72y","27":"gngyktn35i","28":"ymtvv8axvw","29":"atzzhdsixs","30":"8ysqrps1xx","31":"qzsamlyxwc","32":"53kvf1piws","33":"obmk16qstw","34":"xj2itjih34","35":"cvd1rs4jws","36":"eky0pngruh","37":"mcm74cm6ef","38":"hraq64qavl","39":"hujdsldnvn","40":"camovihlqs","41":"txq8hgdoav","42":"yxyiui6ybu","43":"pgpoqeioed","44":"kmoyshplpb","45":"jgbxcbf03n","46":"r8axpqw8zp","47":"abu6gufshs","48":"7dinmdxcwg","49":"k7mo3kpio8","50":"ha2ik7vsgd","51":"eie5yu93vl","52":"zdy5m6w6af","53":"obtsuzmbao","55":"fyzfygp2y7","59":"meiuhapbyb","61":"mg2xcgfomk","62":"p9cuz77gbo","63":"lw8ttdtedl","64":"pjeuapwtrv","65":"d8quazowfa","66":"pkpwiowbbk","67":"lqk1sji5wn","68":"twlfl0bocy","69":"bqkj7289ow","70":"eilcifaa1y","71":"q9a8xnjft5","72":"uubflmlajy","73":"ggo4hbemcf","74":"bogok2zg5p","75":"wfdunvea3o","76":"9abqsaiamn","77":"ccbtfct3ms","78":"g0av2wjbk1","79":"qrrpwmcb3m","80":"3elotbehid","81":"jmplderqfs","7bis":"n2db0xnvqr","7ter":"8go3h9duzn","12bis":"u9awbgqjkf","22bis":"wvtzxgfrw0","22ter":"ydjkotxwcj","22quater":"ehc0piwand","22quinquies":"mayc5kyvob","22sexies":"ofiq7svk08","22septies":"8o5h8vaoeo","22octies":"xba1p4hmjx","22novies":"hah4d5gjlc","22decies":"m95ijbz7c5","22undecies":"ks2op4dncm","27bis":"rojsviduq2","27ter":"ql8lahbxqd","27quater":"g8aykzmlzy","30bis":"iruq8skkjr","32bis":"9jvgikai9p","34bis":"t7fkzvhxcw","39bis":"nkvw7bn1rs","40bis":"qfvzkldx1e","40ter":"4itjx2cb4l","43bis":"avydbrpnhy","43ter":"papeerxoaw","45bis":"bsflrkzkv2","47bis":"xjcgui8bti","48bis":"zmdrgtsa6f"};
  function artLink(n, label) { var id = ART_IDS[String(n).replace(/\..*$/, '')]; return '<a href="' + CODE_URL + (id ? '#' + id : '') + '" target="_blank" rel="noopener">' + (label || 'art. ' + n) + '</a>'; }
  function baseHTML(list) {
    var code = [], loi = [], other = [];
    list.forEach(function (x) {
      var m = String(x).match(/^(art|loi):(.+)$/);
      if (!m) other.push(x);
      else if (m[1] === 'art') code.push(artLink(m[2], m[2]));
      else loi.push('<a href="' + LOI_URL + '" target="_blank" rel="noopener">' + m[2] + '</a>');
    });
    var out = [];
    if (code.length) out.push('Code de la route, art. ' + code.join(', '));
    if (loi.length) out.push('loi du 16 mars 1968, art. ' + loi.join(', '));
    return '<section class="base" aria-label="Base légale"><b>Base légale</b>' + out.concat(other).join(' · ') + '.</section>';
  }
  /* Tableaux : chaque cellule reçoit le nom de sa colonne (affichage en fiches sur téléphone) */
  function stackTables(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.content table.tbl'), function (t) {
      var rows = t.rows; if (!rows.length || !rows[0].querySelector('th')) return;
      var labels = [];
      Array.prototype.forEach.call(rows[0].cells, function (c) { for (var k = 0; k < (c.colSpan || 1); k++) labels.push(c.textContent.replace(/\s+/g, ' ').trim()); });
      if (labels.length < 3) return;
      t.classList.add('stack');
      for (var r = 1; r < rows.length; r++) {
        var col = 0;
        Array.prototype.forEach.call(rows[r].cells, function (c) {
          var span = c.colSpan || 1;
          if (col > 0) c.setAttribute('data-label', span >= labels.length - 1 ? '' : labels.slice(col, col + span).join(' · '));
          col += span;
        });
      }
    });
  }
  function expand(html) {
    return html
      .replace(/\{\{photo:([\w-]+)(?:\|([^}]*))?\}\}/g, function (m, k, cap) { return window.PHOTOS ? PHOTOS.figure(k, cap || '') : ''; })
      .replace(/\{\{(?:scene|agent):[^}]*\}\}/g, '')
      .replace(/\{\{signcap:([^|}]+)\|([^}]+)\}\}/g, function (m, code, cap) { return '<figure>' + sign(code) + '<figcaption>' + cap + '</figcaption></figure>'; })
      .replace(/\{\{sign:([^}]+)\}\}/g, function (m, code) { return sign(code, 64); })
      .replace(/\{\{signsm:([^}]+)\}\}/g, function (m, code) { return sign(code, 30); })
      .replace(/\{\{art:([^|}]+)(?:\|([^}]*))?\}\}/g, function (m, n, lab) { return artLink(n, lab); })
      .replace(/<table class="tbl([^"]*)">/g, '<div class="tbl-wrap"><table class="tbl$1">').replace(/<\/table>/g, '</table></div>');
  }
  function renderImg(img) {
    if (!img || typeof img === 'string') return '';
    if (img.photo) return window.PHOTOS ? PHOTOS.question(img.photo) : '';
    if (img.signs) return SIGNS.stack(img.signs, 150);
    return '';
  }
  function qHTML(q, opt) {
    opt = opt || {};
    var im = renderImg(q.img);
    var grave = opt.showGrave && q.g ? '<span class="chip grave">Faute grave</span>' : '';
    var h = '<div class="qcard">';
    if (opt.head || grave) h += '<div class="qhead"><span>' + (opt.head || '') + '</span><span class="qtools">' + grave + '</span></div>';
    h += '<div class="qbody' + (im ? '' : ' noimg') + '">';
    var lst = opt.listen && TTS ? '<button class="listen" type="button" id="listen" aria-label="Écouter la question">' + ICO.sound + '<span>Écouter</span></button>' : '';
    if (im) h += '<div class="qimg' + (q.img && q.img.photo ? ' is-photo' : '') + '">' + im + lst + '</div>';
    else if (lst) h += lst;
    h += '<div class="qside"><p class="qtext">' + esc(q.q) + '</p><div class="answers">';
    q.a.forEach(function (a, i) { h += '<button class="ans" type="button" data-i="' + i + '" id="ans-' + i + '"><span class="k">' + 'ABC'[i] + '</span><span class="t">' + esc(a) + '</span></button>'; });
    h += '</div><div class="explain-slot" aria-live="polite"></div></div></div>';
    h += '<div class="qfoot">' + (opt.foot || '') + '</div></div>';
    return h;
  }
  function fit() {
    if (!document.body.classList.contains('focus')) return; // seulement pendant un exercice ou un examen
    var card = document.querySelector('#view .qcard'); if (!card) return;
    var qb = card.querySelector('.qbody'), media = qb && qb.querySelector('.qimg .qphoto, .qimg .sign-stack');
    if (!media) return;
    var vh = window.innerHeight;
    qb.style.setProperty('--imgmax', Math.max(140, Math.round(vh * .62)) + 'px');
    for (var i = 0; i < 5; i++) {
      var foot = card.querySelector('.qfoot'), over = foot.getBoundingClientRect().bottom + 10 - vh;
      if (over <= 0) break;
      var mh = media.getBoundingClientRect().height, nh = Math.max(120, Math.round(mh - over));
      if (nh >= mh - 1) break;
      qb.style.setProperty('--imgmax', nh + 'px');
    }
  }
  var fitT; window.addEventListener('resize', function () { clearTimeout(fitT); fitT = setTimeout(fit, 80); });
  function reviewItem(q, given, ok) {
    if (!q) return '';
    return '<details><summary><span class="mark ' + (ok ? 'ok' : 'ko') + '">' + (ok ? '✓' : '✗') + '</span><span>' + esc(q.q) + (q.g ? ' <span class="chip grave">Faute grave</span>' : '') + '</span></summary>' +
      '<div class="rv-body">' + (q.img ? '<div class="qimg' + (q.img.photo ? ' is-photo' : '') + '">' + renderImg(q.img) + '</div>' : '') +
      '<div><p>Ta réponse : <b>' + (given === null || given === undefined ? 'aucune (temps écoulé)' : 'ABC'[given] + ') ' + esc(q.a[given])) + '</b><br>Bonne réponse : <b>' + 'ABC'[q.c] + ') ' + esc(q.a[q.c]) + '</b></p><div class="explain">' + esc(q.e) + '</div></div></div></details>';
  }
  function partHead(p, extra) { return '<div class="part-head"><span class="part-ico">' + sign(PART_SIGN[p], 44) + '</span><h2>' + (p === 'Intro' ? '<small>Introduction</small>' : (p === 'S' ? '<small>Signalisation</small>' : '<small>Partie ' + p + '</small>')) + PARTS[p] + '</h2>' + (extra || '') + '</div>'; }
  function pageHead(title, sub, icon) { return '<header class="page-head"><span class="ph-ico">' + sign(icon, 56) + '</span><div><h1>' + title + '</h1><p>' + sub + '</p></div></header>'; }
  function partsList() { var p = []; C.forEach(function (l) { if (p.indexOf(l.part) < 0) p.push(l.part); }); return p; }
  function thumb(l) { return '<span class="thumb"><span class="thumb-sign">' + sign(PART_SIGN[l.part], 64) + '</span><span class="tag">' + (l.part === 'Intro' ? 'Intro' : l.part + l.num) + '</span></span>'; }

  function heroArt() {
    if (!window.PHOTOS) return '';
    return '<div class="hero-visual" data-tilt>' + PHOTOS.img('hero', '(max-width: 860px) 100vw, 560px', 'hero-img', true) +
      '<span class="hero-chip c1">' + sign('C43:120', 76) + '</span><span class="hero-chip c2">' + sign('F5', 58) + '</span>' +
      '<small class="hero-credit">' + PHOTOS.credit('hero') + '</small></div>';
  }

  /* =====================================================================
     Données de l'élève (Supabase)
     ===================================================================== */
  var sb = null;
  try {
    if (window.supabase && CFG.supabase && CFG.supabase.url) {
      sb = window.supabase.createClient(CFG.supabase.url, CFG.supabase.key, { auth: { storageKey: 'permis-reussi-auth', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' } });
    }
  } catch (e) { sb = null; }
  var S = { ready: false, user: null, profile: null, student: null, lessons: {}, results: [], recovery: false, after: null, loadedFor: null, contentLoaded: false };
  window.PERMIS_STATE = S;

  var SITE = 'permis'; // inscriptions séparées par site (table site_members)
  function errText(e) {
    var m = (e && (e.message || e.error_description || e.msg)) || String(e || '');
    if (/banned/i.test(m)) return 'Ce compte a été bloqué par le gestionnaire du site. Si tu penses que c’est une erreur, écris-lui via la page contact.';
    if (/Invalid login credentials/i.test(m)) return 'E-mail ou mot de passe incorrect.';
    if (/already registered|already been registered|User already exists/i.test(m)) return 'Un compte existe déjà avec cette adresse, ici ou sur un autre site COLIN H-TECH. Connecte-toi avec ton mot de passe : si tu n’es pas encore inscrit au Permis Réussi, il te sera proposé de t’inscrire.';
    if (/Email not confirmed/i.test(m)) return 'Confirme d’abord ton adresse e-mail grâce au lien reçu.';
    if (/Password should be at least|weak password|Password is known/i.test(m)) return 'Choisis un mot de passe plus solide (au moins 8 caractères, avec des lettres et des chiffres).';
    if (/rate limit|only request this after|too many/i.test(m)) return 'Trop de tentatives. Patiente une minute avant de réessayer.';
    if (/valid email|invalid format|Unable to validate email/i.test(m)) return 'Cette adresse e-mail n’est pas valide.';
    if (/Trop de/i.test(m)) return m.replace(/^.*?(Trop de)/, '$1');
    if (/Failed to fetch|NetworkError|network/i.test(m)) return 'Connexion impossible. Vérifie ta connexion Internet puis réessaie.';
    if (/same password|different from the old/i.test(m)) return 'Le nouveau mot de passe doit être différent de l’ancien.';
    return 'Une erreur est survenue. Réessaie dans un instant.';
  }

  function queueKey() { return S.user ? 'permis-reussi-attente-' + S.user.id : null; }
  function enqueue(table, row) { var k = queueKey(); if (!k) return; var q = store(k) || []; q.push({ t: table, r: row }); store(k, q.slice(-60)); }
  function flushQueue() {
    var k = queueKey(); if (!k || !sb) return Promise.resolve();
    var q = store(k) || []; if (!q.length) return Promise.resolve();
    store(k, null);
    return Promise.all(q.map(function (it) {
      return sb.from(it.t).insert(it.r).then(function (r) { if (r.error && !/duplicate|23505/i.test(r.error.message + r.error.code)) enqueue(it.t, it.r); });
    }));
  }

  function loadUserData() {
    var uid = S.user.id;
    S.loadedFor = uid;
    if (!sb) return Promise.resolve();
    return sb.rpc('site_ping', { p_site: SITE, p_away: false }).then(function (r) {
      var st = r && !r.error ? r.data : 'ok';
      if (st === 'banned' || st === 'gone') { S.member = false; kicked(st); return; }
      S.member = st !== 'none';
      if (S.member) return loadMemberData(uid);
      // Compte d'un autre site COLIN H-TECH : la page d'inscription au Permis Réussi s'affichera
      S.student = null; S.lessons = {}; S.results = [];
      return sb.from('profiles').select('id, display_name, is_admin').eq('id', uid).maybeSingle().then(function (x) {
        var meta = S.user.user_metadata || {};
        S.profile = x.data || { id: uid, display_name: meta.display_name || (S.user.email || '').split('@')[0], is_admin: false };
      });
    }, function () { S.member = true; return loadMemberData(uid); });
  }
  function loadMemberData(uid) {
    return flushQueue().then(function () {
      return Promise.all([
        sb.from('profiles').select('id, display_name, is_admin').eq('id', uid).maybeSingle(),
        sb.from('permis_students').select('user_id, created_at, goal_date, region, gender, phone, job').eq('user_id', uid).maybeSingle(),
        sb.from('permis_lessons_done').select('lesson_id, done_at').eq('user_id', uid),
        sb.from('permis_results').select('id, created_at, kind, theme, score, total, errors, grave, passed, duration_s, answers').eq('user_id', uid).order('created_at', { ascending: false }).limit(300)
      ]);
    }).then(function (r) {
      var meta = (S.user.user_metadata || {});
      S.profile = r[0].data || { id: uid, display_name: meta.display_name || (S.user.email || '').split('@')[0], is_admin: false };
      S.lessons = {}; (r[2].data || []).forEach(function (x) { S.lessons[x.lesson_id] = x.done_at; });
      S.results = (r[3].data || []);
      S.student = r[1].data;
      if (!S.student) {
        var pending = store('permis-reussi-inscription') || {};
        var row = { region: REGIONS[pending.region] ? pending.region : 'wallonie', goal_date: pending.goal_date || null,
          gender: GENDERS[pending.gender || meta.gender] ? (pending.gender || meta.gender) : null, phone: pending.phone || meta.phone || null, job: pending.job || meta.job || null };
        return sb.from('permis_students').insert(row).select('user_id, created_at, goal_date, region, gender, phone, job').maybeSingle().then(function (x) {
          S.student = x.data || Object.assign({ user_id: uid }, row);
          store('permis-reussi-inscription', null);
        });
      }
    }).catch(function () {
      S.profile = S.profile || { id: uid, display_name: (S.user.email || '').split('@')[0], is_admin: false };
      S.student = S.student || { region: 'wallonie', goal_date: null };
      toast('Tes données n’ont pas pu être chargées. Vérifie ta connexion.', 'err');
    });
  }
  function markLesson(id) {
    if (!S.user || S.lessons[id]) return;
    S.lessons[id] = new Date().toISOString();
    if (!sb) return;
    sb.from('permis_lessons_done').insert({ lesson_id: id }).then(function (r) {
      if (r.error && !/duplicate|23505/i.test((r.error.message || '') + (r.error.code || ''))) enqueue('permis_lessons_done', { lesson_id: id });
    });
  }
  function unmarkLesson(id) {
    if (!S.user || !S.lessons[id]) return;
    delete S.lessons[id];
    if (sb) sb.from('permis_lessons_done').delete().eq('user_id', S.user.id).eq('lesson_id', id).then(function () { });
  }
  function saveResult(row) {
    var local = Object.assign({ id: 'local-' + Date.now(), created_at: new Date().toISOString() }, row);
    S.results.unshift(local);
    if (!sb || !S.user) return;
    sb.from('permis_results').insert(row).select('id, created_at').maybeSingle().then(function (r) {
      if (r.error) { enqueue('permis_results', row); toast('Résultat gardé sur cet appareil : il sera enregistré à ta prochaine visite.', 'warn'); return; }
      if (r.data) { local.id = r.data.id; local.created_at = r.data.created_at; }
    });
  }

  /* ---------- Présence : le gestionnaire du site voit qui est en ligne ----------
     Un signal par minute tant que la page est visible ; « absent » quand
     l'onglet est caché ou fermé. Si le compte a été bloqué ou supprimé,
     l'élève est déconnecté tout de suite. */
  var pingTimer = 0;
  function ping() {
    if (!sb || !S.user) return;
    sb.rpc('site_ping', { p_site: SITE, p_away: false }).then(function (r) {
      if (!r || r.error) return;
      if (r.data === 'banned' || r.data === 'gone') kicked(r.data); else if (r.data === 'none') kicked('removed');
    }, function () { });
  }
  function pingAway() {
    if (!S.user || !S.token || !CFG.supabase || !window.fetch) return;
    try {
      fetch(CFG.supabase.url + '/rest/v1/rpc/site_ping', { method: 'POST', keepalive: true, headers: { apikey: CFG.supabase.key, Authorization: 'Bearer ' + S.token, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_site: SITE, p_away: true }) }).catch(function () { });
    } catch (e) { }
  }
  function startPresence() { clearInterval(pingTimer); pingTimer = 0; if (!S.user || !sb || S.member === false) return; ping(); pingTimer = setInterval(function () { if (!document.hidden) ping(); }, 60000); }
  function stopPresence() { clearInterval(pingTimer); pingTimer = 0; }
  document.addEventListener('visibilitychange', function () { if (!S.user || !pingTimer) return; if (document.hidden) pingAway(); else ping(); });
  window.addEventListener('pagehide', function () { if (S.user && pingTimer) pingAway(); });
  function kicked(kind) {
    stopPresence();
    S.kick = kind === 'banned' ? 'Ton accès au Permis Réussi a été bloqué par le gestionnaire du site. Si tu penses que c’est une erreur, écris-lui via la page contact.'
      : kind === 'removed' ? 'Ton inscription au Permis Réussi a été supprimée. Tu peux te réinscrire quand tu veux, en repartant de zéro.'
      : 'Ton compte a été supprimé. Tu peux en recréer un quand tu veux, en repartant de zéro.';
    sb.auth.signOut({ scope: 'local' });
  }

  /* ---------- Statistiques ---------- */
  function stats() {
    var answered = 0, correct = 0, byPart = {}, last = {}, exams = [], series = 0;
    S.results.slice().reverse().forEach(function (r) {
      if (r.kind === 'examen') exams.push(r); else series++;
      (r.answers || []).forEach(function (a) {
        var q = BYID[a[0]]; answered++; if (a[2]) correct++;
        last[a[0]] = !!a[2];
        var p = q ? partOfQ(q) : null; if (!p) return;
        var b = byPart[p] || (byPart[p] = { n: 0, ok: 0 }); b.n++; if (a[2]) b.ok++;
      });
    });
    var errors = Object.keys(last).filter(function (id) { return last[id] === false && BYID[id]; });
    var passed = exams.filter(function (e) { return e.passed; }).length;
    var best = exams.reduce(function (m, e) { return Math.max(m, e.score); }, -1);
    var done = C.filter(function (l) { return S.lessons[l.id]; }).length;
    return { answered: answered, correct: correct, rate: pct(correct, answered), byPart: byPart, errors: errors, exams: exams, passed: passed, best: best, series: series, done: done };
  }

  /* =====================================================================
     En-tête, navigation et compte
     ===================================================================== */
  var NAV_IN = [['tableau-de-bord', 'Tableau de bord'], ['cours', 'Cours'], ['entrainement', 'Entraînement'], ['panneaux', 'Panneaux'], ['examen', 'Examen blanc', 'exam'], ['salon', 'Salon']];
  var NAV_OUT = [['accueil', 'Accueil'], ['demarches', 'Démarches'], ['connexion', 'Se connecter']];
  var menuBtn = $('#menu-btn'), nav = $('#nav'), acct = $('#acct');
  function renderHeader() {
    var inn = !!S.user;
    document.body.classList.toggle('is-member', inn);
    document.body.classList.toggle('is-guest', !inn);
    nav.innerHTML = (inn ? NAV_IN : NAV_OUT).map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '"' + (n[2] ? ' class="' + n[2] + '"' : '') + '>' + n[1] + '</a>'; }).join('') +
      (inn ? '<span class="nav-sep" aria-hidden="true"></span><a href="#resultats" data-nav="resultats" class="nav-mobile">Mes résultats</a><a href="#compte" data-nav="compte" class="nav-mobile">Mon compte</a>' + (S.profile && S.profile.is_admin ? '<a href="#gestionnaire" data-nav="gestionnaire" class="nav-mobile">Gestionnaire du site</a>' : '') + '<button type="button" class="nav-mobile nav-out" data-logout>Se déconnecter</button>' : '<a href="#inscription" data-nav="inscription" class="nav-mobile">Créer un compte</a>');
    if (inn) {
      var name = (S.profile && S.profile.display_name) || 'Mon compte';
      acct.innerHTML = '<details class="acct-menu"><summary aria-label="Mon compte"><span class="avatar" aria-hidden="true">' + esc(initials(name)) + '</span><span class="acct-name">' + esc(name) + '</span></summary><div class="acct-pop" role="menu">' +
        '<p class="acct-who"><b>' + esc(name) + '</b><span>' + esc(S.user.email || '') + '</span></p>' +
        '<a role="menuitem" href="#resultats">Mes résultats</a><a role="menuitem" href="#compte">Mon compte</a>' +
        (S.profile && S.profile.is_admin ? '<a role="menuitem" href="#gestionnaire">Gestionnaire du site</a>' : '') +
        '<button role="menuitem" type="button" data-logout>' + ICO.out + 'Se déconnecter</button></div></details>';
    } else {
      acct.innerHTML = '<a class="btn btn-yellow btn-sm" href="#inscription">Créer un compte</a>';
    }
    $$('[data-logout]').forEach(function (b) { b.onclick = logout; });
  }
  function setNav(name) { $$('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === name); }); }
  menuBtn.onclick = function () { var open = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a,button')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('click', function (e) { var d = $('.acct-menu[open]'); if (d && (!d.contains(e.target) || e.target.closest('a,button[data-logout]'))) d.removeAttribute('open'); });
  function logout() {
    if (!sb) return;
    sb.auth.signOut({ scope: 'local' }).then(function () { toast('Tu es déconnecté. À bientôt !'); });
  }

  /* =====================================================================
     Pages publiques
     ===================================================================== */
  function landing() {
    var cnt = CFG.counts || {}, nL = cnt.lessons || 34, nQ = cnt.questions ? Math.floor(cnt.questions / 50) * 50 : 300;
    var h = '<section class="hero band landing"><div class="hero-in"><div class="hero-text">';
    h += '<p class="eyebrow">Théorie du permis B · Belgique · ' + esc(CFG.edition || '') + '</p>';
    h += '<h1>Réussis ta théorie <span>du premier coup</span></h1>';
    h += '<p class="lead">Des cours clairs et illustrés, des centaines de questions corrigées et des examens blancs notés comme au centre d’examen : 50 questions, 15 secondes par question, 41/50 pour réussir.</p>';
    h += '<div class="actions"><a class="btn btn-yellow btn-lg" href="#inscription">Créer mon compte gratuit</a><a class="btn btn-ghost-light" href="#connexion">J’ai déjà un compte</a></div>';
    h += '<ul class="pills"><li><b data-count="' + nL + '">' + nL + '</b> leçons</li><li><b data-count="' + nQ + '" data-suffix="+">' + nQ + '+</b> questions</li><li><b>15 s</b> par question</li></ul>';
    h += '</div><div class="hero-pic">' + heroArt() + '</div></div></section>';
    h += '<section class="land-sec"><h2>Tout ce qu’il faut pour la théorie</h2><div class="feat-grid fx-auto">';
    [['F49', 'Cours par chapitres', 'La voie publique, la priorité, la vitesse, le stationnement… expliqués simplement, avec de vraies photos et les panneaux officiels.'],
     ['D1a', 'Entraînement corrigé', 'Chaque réponse est expliquée tout de suite. Tes erreurs sont gardées pour les revoir.'],
     ['B5', 'Examens blancs officiels', '50 questions, 15 secondes, −1 par erreur, −5 par faute grave : exactement comme le jour J.'],
     ['A51', 'Tous les panneaux belges', 'Classés par famille, avec leur signification et un entraînement dédié.'],
     ['F5', 'Ton suivi personnel', 'Progression, scores, points faibles et compte à rebours jusqu’à ton examen.'],
     ['F19', 'Le salon des élèves', 'Pose tes questions aux autres élèves et au formateur, et utilise l’assistant à tout moment.']].forEach(function (f) {
      h += '<article class="feat" data-tilt><span class="feat-ico">' + sign(f[0], 52) + '</span><h3>' + f[1] + '</h3><p>' + f[2] + '</p></article>';
    });
    h += '</div></section>';
    h += '<section class="land-sec steps-sec"><h2>Comment ça marche</h2><ol class="how fx-auto">' +
      '<li><b>Crée ton compte</b><span>Gratuit, en une minute, avec ton adresse e-mail.</span></li>' +
      '<li><b>Suis les cours et entraîne-toi</b><span>Leçon après leçon, ta progression est enregistrée.</span></li>' +
      '<li><b>Passe des examens blancs</b><span>Quand tu réussis plusieurs fois 41/50, tu es prêt pour le centre d’examen.</span></li></ol></section>';
    h += '<section class="land-sec"><div class="sample"><div class="sample-text"><h2>Essaie une question</h2><p class="muted">Une question d’entraînement, comme dans les exercices.</p></div><div id="sample-q"></div></div></section>';
    h += '<section class="land-sec facts-sec"><h2>L’examen théorique en bref</h2><div class="rules fx-auto">' +
      '<div><b data-count="50">50</b><span>questions à choix multiple</span></div><div><b>15 s</b><span>maximum par question</span></div><div><b>41/50</b><span>pour réussir</span></div><div><b>−5</b><span>par faute grave</span></div></div>' +
      '<p class="muted small">Dès 17 ans, dans un centre d’examen agréé. Détails et filières dans <a href="#demarches">Démarches</a>.</p></section>';
    h += '<section class="land-cta"><h2>Prêt à commencer ?</h2><p>L’inscription est gratuite pendant la phase de démonstration.</p><a class="btn btn-yellow btn-lg" href="#inscription">Créer mon compte gratuit</a></section>';
    view.innerHTML = h;
    sampleQuestion();
  }
  function sampleQuestion() {
    var box = $('#sample-q'); if (!box) return;
    var q = { q: 'Je roule hors agglomération sur une route à deux bandes dans mon sens. La circulation est fluide et personne ne me suit. Je reste sur la bande de gauche', a: ['Oui', 'Seulement si je roule vite', 'Non, je reviens sur la bande de droite'], c: 2, img: { photo: 'autorouteBandes' }, e: 'Hors agglomération, tu circules sur la bande de droite. La bande de gauche sert à dépasser.' };
    box.innerHTML = qHTML(q, { foot: '<a class="btn btn-primary" href="#inscription" id="sample-next" hidden>Continuer avec un compte gratuit</a>' });
    $$('.ans', box).forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-i'), ok = i === q.c;
        $$('.ans', box).forEach(function (x) { var k = +x.getAttribute('data-i'); x.disabled = true; if (k === q.c) x.classList.add('good'); else if (k === i) x.classList.add('bad'); });
        $('.explain-slot', box).innerHTML = '<div class="explain"><b class="' + (ok ? 'ok' : 'ko') + '">' + (ok ? 'Bonne réponse.' : 'Mauvaise réponse.') + '</b> ' + esc(q.e) + '</div>';
        $('#sample-next').hidden = false;
      };
    });
  }

  function authShell(title, sub, body, aside) {
    return '<div class="auth"><div class="auth-card"><a class="auth-logo" href="#accueil" aria-hidden="true" tabindex="-1">' + sign('B9', 54) + '</a><h1>' + title + '</h1>' + (sub ? '<p class="muted">' + sub + '</p>' : '') + body + '</div>' + (aside ? '<aside class="auth-aside">' + aside + '</aside>' : '') + '</div>';
  }
  function pwField(id, label, auto, hint) {
    return '<label class="fld" for="' + id + '"><span>' + label + '</span><span class="pw"><input id="' + id + '" name="' + id + '" type="password" autocomplete="' + auto + '" minlength="8" maxlength="72" required><button type="button" class="pw-eye" aria-label="Afficher le mot de passe" data-eye="' + id + '">' + ICO.eye + '</button></span>' + (hint ? '<small class="hint">' + hint + '</small>' : '') + '</label>';
  }
  function bindEyes() {
    $$('[data-eye]').forEach(function (b) {
      b.onclick = function () { var i = document.getElementById(b.getAttribute('data-eye')); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = show ? ICO.eyeOff : ICO.eye; b.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); };
    });
  }
  function formMsg(form, msg, kind) { var m = $('.form-msg', form); if (m) { m.textContent = msg || ''; m.className = 'form-msg' + (kind ? ' ' + kind : ''); } }
  function busy(form, on, label) { var b = $('button[type=submit]', form); if (!b) return; if (on) { b.dataset.l = b.textContent; b.textContent = label || 'Un instant…'; b.disabled = true; } else { b.textContent = b.dataset.l || b.textContent; b.disabled = false; } }
  var ASIDE = '<h2>Avec ton compte</h2><ul class="ticks"><li>' + ICO.check + 'Les ' + ((CFG.counts || {}).lessons || 34) + ' leçons du programme</li><li>' + ICO.check + 'Plus de ' + (CFG.counts && CFG.counts.questions ? Math.floor(CFG.counts.questions / 50) * 50 : 300) + ' questions corrigées</li><li>' + ICO.check + 'Des examens blancs illimités</li><li>' + ICO.check + 'Ton suivi et tes erreurs à revoir</li><li>' + ICO.check + 'Le salon des élèves et l’assistant</li></ul>';

  /* ---------- Fiche élève : genre, téléphone, métier (facultatif) ---------- */
  var GENDERS = { femme: 'Femme', homme: 'Homme', autre: 'Autre' };
  function ficheFields(px, stu) {
    stu = stu || {};
    return '<fieldset class="fld fld-radios"><legend>Genre</legend><div class="radios">' + Object.keys(GENDERS).map(function (k) {
        return '<label class="radio" for="' + px + '-g-' + k + '"><input type="radio" name="' + px + '-gender" id="' + px + '-g-' + k + '" value="' + k + '"' + (stu.gender === k ? ' checked' : '') + '> ' + GENDERS[k] + '</label>';
      }).join('') + '</div></fieldset>' +
      '<div class="fld-row"><label class="fld" for="' + px + '-tel"><span>Numéro de téléphone</span><input id="' + px + '-tel" type="tel" autocomplete="tel" inputmode="tel" maxlength="22" placeholder="0470 12 34 56" value="' + esc(stu.phone || '') + '"></label>' +
      '<label class="fld" for="' + px + '-job"><span>Métier <em>(facultatif)</em></span><input id="' + px + '-job" autocomplete="organization-title" maxlength="80" placeholder="Étudiant, infirmière…" value="' + esc(stu.job || '') + '"></label></div>';
  }
  function readFiche(px, f) {
    var g = $('input[name="' + px + '-gender"]:checked'), tel = $('#' + px + '-tel').value.trim().replace(/\s+/g, ' '), job = $('#' + px + '-job').value.trim().replace(/\s+/g, ' ');
    if (!g) { formMsg(f, 'Choisis ton genre : femme, homme ou autre.', 'err'); return null; }
    var digits = tel.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15 || !/^\+?[0-9][0-9 .\/()-]{6,22}$/.test(tel)) { formMsg(f, 'Entre un numéro de téléphone valide, par exemple 0470 12 34 56.', 'err'); return null; }
    return { gender: g.value, phone: tel, job: job ? job.slice(0, 80) : null };
  }
  function needsFiche() { return !!(S.user && S.student && !(S.profile && S.profile.is_admin) && (!S.student.gender || !S.student.phone)); }
  function saveFiche(fi) {
    var upd = Object.assign({ updated_at: new Date().toISOString() }, fi);
    var q = S.student && S.student.user_id ? sb.from('permis_students').update(upd).eq('user_id', S.user.id) : sb.from('permis_students').insert(Object.assign({ region: (S.student && S.student.region) || 'wallonie' }, fi));
    return q.then(function (r) { if (r.error) return r.error; S.student = Object.assign(S.student || {}, fi, S.student && S.student.user_id ? {} : { user_id: S.user.id }); return null; }, function (e) { return e; });
  }
  function completeProfile(target) {
    var body = '<form class="form" id="f-fiche" novalidate><p>Pour qu’on puisse te suivre et te contacter, complète ta fiche. Seuls toi et le gestionnaire du site voyez ces informations.</p>' + ficheFields('cp', S.student) +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-yellow btn-block" type="submit">Enregistrer et continuer</button></form>';
    view.innerHTML = authShell('Complète ta fiche', 'Une seule fois, en quelques secondes.', body, ASIDE);
    var f = $('#f-fiche');
    f.onsubmit = function (e) {
      e.preventDefault();
      var fi = readFiche('cp', f); if (!fi) return;
      busy(f, true, 'Enregistrement…');
      saveFiche(fi).then(function (err) { busy(f, false); if (err) return formMsg(f, errText(err), 'err'); toast('Fiche enregistrée. Merci !'); go(target || 'tableau-de-bord'); });
    };
  }
  /* Inscription au Permis Réussi avec un compte créé sur un autre site COLIN H-TECH */
  function joinView(target) {
    var minD = todayISO();
    var body = '<form class="form" id="f-join" novalidate>' +
      '<p>Tu es connecté avec <b>' + esc(S.user.email || '') + '</b>, un compte créé sur un autre site COLIN H-TECH. Ton inscription au Permis Réussi est séparée : complète-la pour commencer.</p>' +
      ficheFields('jn', {}) +
      '<div class="fld-row"><label class="fld" for="jn-region"><span>Région de l’examen</span><select id="jn-region"><option value="wallonie">Wallonie</option><option value="bruxelles">Bruxelles</option><option value="flandre">Flandre</option></select></label>' +
      '<label class="fld" for="jn-date"><span>Date d’examen visée <em>(facultatif)</em></span><input id="jn-date" type="date" min="' + minD + '"></label></div>' +
      '<label class="check" for="jn-ok"><input id="jn-ok" type="checkbox" required> <span>J’accepte les <a href="#conditions" target="_blank">conditions d’utilisation</a> et la <a href="#confidentialite" target="_blank">politique de confidentialité</a>.</span></label>' +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-yellow btn-block" type="submit">M’inscrire au Permis Réussi</button>' +
      '<p class="alt">Ce n’est pas ton compte ? <a href="#accueil" id="jn-out">Se déconnecter</a></p></form>';
    view.innerHTML = authShell('Inscription au Permis Réussi', 'Gratuit pendant la phase de démonstration.', body, ASIDE);
    var f = $('#f-join');
    $('#jn-out').onclick = function (e) { e.preventDefault(); sb.auth.signOut({ scope: 'local' }); };
    f.onsubmit = function (e) {
      e.preventDefault();
      var fi = readFiche('jn', f); if (!fi) return;
      var region = $('#jn-region').value, date = $('#jn-date').value;
      if (date && date < minD) return formMsg(f, 'La date d’examen doit être dans le futur.', 'err');
      if (!$('#jn-ok').checked) return formMsg(f, 'Accepte les conditions pour t’inscrire.', 'err');
      busy(f, true, 'Inscription…');
      store('permis-reussi-inscription', { region: region, goal_date: date || null, gender: fi.gender, phone: fi.phone, job: fi.job });
      sb.rpc('site_join', { p_site: SITE }).then(function (r) {
        if (r.error) { busy(f, false); return formMsg(f, errText(r.error), 'err'); }
        if (r.data === 'banned') { busy(f, false); kicked('banned'); return; }
        loadUserData().then(function () {
          busy(f, false);
          if (!S.member) return formMsg(f, 'L’inscription n’a pas pu être enregistrée. Réessaie dans un instant.', 'err');
          renderHeader(); startPresence(); toast('Bienvenue sur Le Permis Réussi !');
          go(target && !GUEST_ONLY[target] && !PUBLIC[target] ? target : 'tableau-de-bord');
        });
      }, function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
  }
  function signupView() {
    var minD = todayISO();
    var body = '<form class="form" id="f-signup" novalidate>' +
      '<label class="fld" for="su-name"><span>Pseudo</span><input id="su-name" name="name" autocomplete="nickname" minlength="2" maxlength="40" required placeholder="Visible dans le salon"></label>' +
      '<label class="fld" for="su-mail"><span>Adresse e-mail</span><input id="su-mail" name="email" type="email" autocomplete="email" required></label>' +
      pwField('su-pw', 'Mot de passe', 'new-password', 'Au moins 8 caractères.') +
      ficheFields('su') +
      '<div class="fld-row"><label class="fld" for="su-region"><span>Région de l’examen</span><select id="su-region" name="region"><option value="wallonie">Wallonie</option><option value="bruxelles">Bruxelles</option><option value="flandre">Flandre</option></select></label>' +
      '<label class="fld" for="su-date"><span>Date d’examen visée <em>(facultatif)</em></span><input id="su-date" name="date" type="date" min="' + minD + '"></label></div>' +
      '<label class="check" for="su-ok"><input id="su-ok" type="checkbox" required> <span>J’accepte les <a href="#conditions" target="_blank">conditions d’utilisation</a> et la <a href="#confidentialite" target="_blank">politique de confidentialité</a>.</span></label>' +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-yellow btn-block" type="submit">Créer mon compte</button>' +
      '<p class="alt">Déjà inscrit ? <a href="#connexion">Se connecter</a></p></form>';
    view.innerHTML = authShell('Créer mon compte', 'Gratuit pendant la phase de démonstration.', body, ASIDE);
    bindEyes();
    var f = $('#f-signup');
    f.onsubmit = function (e) {
      e.preventDefault();
      var name = $('#su-name').value.trim(), mail = $('#su-mail').value.trim(), pw = $('#su-pw').value, region = $('#su-region').value, date = $('#su-date').value;
      if (name.length < 2) return formMsg(f, 'Choisis un pseudo d’au moins 2 caractères.', 'err');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return formMsg(f, 'Entre une adresse e-mail valide.', 'err');
      if (pw.length < 8) return formMsg(f, 'Le mot de passe doit faire au moins 8 caractères.', 'err');
      var fi = readFiche('su', f); if (!fi) return;
      if (date && date < minD) return formMsg(f, 'La date d’examen doit être dans le futur.', 'err');
      if (!$('#su-ok').checked) return formMsg(f, 'Accepte les conditions pour créer ton compte.', 'err');
      if (!sb) return formMsg(f, 'Le service est momentanément indisponible.', 'err');
      formMsg(f, ''); busy(f, true, 'Création du compte…');
      store('permis-reussi-inscription', { region: region, goal_date: date || null, gender: fi.gender, phone: fi.phone, job: fi.job });
      S.after = 'tableau-de-bord';
      sb.auth.signUp({ email: mail, password: pw, options: { data: { display_name: name, gender: fi.gender, phone: fi.phone, job: fi.job || '', site: SITE }, emailRedirectTo: CFG.siteUrl } }).then(function (r) {
        busy(f, false);
        if (r.error) return formMsg(f, errText(r.error), 'err');
        if (r.data && r.data.user && r.data.user.identities && r.data.user.identities.length === 0) return formMsg(f, errText({ message: 'already registered' }), 'err');
        if (!r.data.session) {
          view.innerHTML = authShell('Vérifie ta boîte mail', '', '<p>Un e-mail de confirmation vient d’être envoyé à <b>' + esc(mail) + '</b>. Clique sur le lien qu’il contient pour activer ton compte, puis reviens te connecter.</p><p class="muted small">Rien reçu après quelques minutes ? Regarde dans les spams.</p><a class="btn btn-primary" href="#connexion">Se connecter</a>');
        }
      }).catch(function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
  }
  function loginView() {
    var body = '<form class="form" id="f-login" novalidate>' +
      '<label class="fld" for="li-mail"><span>Adresse e-mail</span><input id="li-mail" name="email" type="email" autocomplete="email" required></label>' +
      pwField('li-pw', 'Mot de passe', 'current-password') +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-primary btn-block" type="submit">Se connecter</button>' +
      '<p class="alt"><a href="#mot-de-passe-oublie">Mot de passe oublié ?</a></p><p class="alt">Pas encore de compte ? <a href="#inscription">Créer un compte gratuit</a></p></form>';
    view.innerHTML = authShell('Se connecter', S.after && S.after !== 'tableau-de-bord' ? 'Connecte-toi pour accéder à cette page.' : 'Content de te revoir !', body, ASIDE);
    bindEyes();
    var f = $('#f-login');
    if (S.kick) { formMsg(f, S.kick, 'err'); S.kick = null; }
    f.onsubmit = function (e) {
      e.preventDefault();
      var mail = $('#li-mail').value.trim(), pw = $('#li-pw').value;
      if (!mail || !pw) return formMsg(f, 'Entre ton adresse e-mail et ton mot de passe.', 'err');
      if (!sb) return formMsg(f, 'Le service est momentanément indisponible.', 'err');
      formMsg(f, ''); busy(f, true, 'Connexion…');
      sb.auth.signInWithPassword({ email: mail, password: pw }).then(function (r) {
        busy(f, false);
        if (r.error) formMsg(f, errText(r.error), 'err');
      }).catch(function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
  }
  function forgotView() {
    var body = '<form class="form" id="f-forgot" novalidate><label class="fld" for="fo-mail"><span>Adresse e-mail du compte</span><input id="fo-mail" type="email" autocomplete="email" required></label>' +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-primary btn-block" type="submit">Recevoir le lien</button><p class="alt"><a href="#connexion">Retour à la connexion</a></p></form>';
    view.innerHTML = authShell('Mot de passe oublié', 'Tu vas recevoir un lien pour choisir un nouveau mot de passe.', body);
    var f = $('#f-forgot');
    f.onsubmit = function (e) {
      e.preventDefault();
      var mail = $('#fo-mail').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return formMsg(f, 'Entre une adresse e-mail valide.', 'err');
      if (!sb) return formMsg(f, 'Le service est momentanément indisponible.', 'err');
      busy(f, true, 'Envoi…');
      sb.auth.resetPasswordForEmail(mail, { redirectTo: CFG.siteUrl }).then(function (r) {
        busy(f, false);
        if (r.error) return formMsg(f, errText(r.error), 'err');
        f.innerHTML = '<p class="ok-box">' + ICO.check + '<span>Si un compte existe pour <b>' + esc(mail) + '</b>, un e-mail vient d’être envoyé. Ouvre le lien qu’il contient (pense à regarder dans les spams).</span></p><p class="alt"><a href="#connexion">Retour à la connexion</a></p>';
      }).catch(function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
  }
  function newPasswordView() {
    if (!S.user) { view.innerHTML = authShell('Lien expiré', 'Ce lien n’est plus valable. Demande un nouveau lien.', '<a class="btn btn-primary" href="#mot-de-passe-oublie">Demander un nouveau lien</a>'); return; }
    var body = '<form class="form" id="f-newpw" novalidate>' + pwField('np-1', 'Nouveau mot de passe', 'new-password', 'Au moins 8 caractères.') + pwField('np-2', 'Confirme le mot de passe', 'new-password') +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-primary btn-block" type="submit">Enregistrer</button></form>';
    view.innerHTML = authShell('Nouveau mot de passe', 'Choisis ton nouveau mot de passe.', body);
    bindEyes();
    var f = $('#f-newpw');
    f.onsubmit = function (e) {
      e.preventDefault();
      var a = $('#np-1').value, b = $('#np-2').value;
      if (a.length < 8) return formMsg(f, 'Au moins 8 caractères.', 'err');
      if (a !== b) return formMsg(f, 'Les deux mots de passe ne sont pas identiques.', 'err');
      busy(f, true, 'Enregistrement…');
      sb.auth.updateUser({ password: a }).then(function (r) {
        busy(f, false);
        if (r.error) return formMsg(f, errText(r.error), 'err');
        S.recovery = false; toast('Mot de passe modifié.'); go('tableau-de-bord');
      }).catch(function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
  }

  /* =====================================================================
     Tableau de bord
     ===================================================================== */
  function ring(p, label) {
    var r = 34, c = 2 * Math.PI * r, off = c * (1 - p / 100);
    return '<svg class="ring" viewBox="0 0 84 84" role="img" aria-label="' + esc(label) + '"><circle cx="42" cy="42" r="' + r + '" class="ring-bg"/><circle cx="42" cy="42" r="' + r + '" class="ring-fg" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/><text x="42" y="48" text-anchor="middle">' + p + '%</text></svg>';
  }
  function sparkline(exams) {
    var ex = exams.slice(-12); if (!ex.length) return '';
    var w = 520, h = 150, pad = 26, n = ex.length;
    var x = function (i) { return n === 1 ? w / 2 : pad + i * (w - 2 * pad) / (n - 1); };
    var y = function (s) { s = Math.max(20, Math.min(50, s)); return h - pad - (s - 20) / 30 * (h - 2 * pad); };
    var pts = ex.map(function (e, i) { return x(i).toFixed(1) + ',' + y(e.score).toFixed(1); }).join(' ');
    var s = '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Évolution de tes scores aux examens blancs">';
    s += '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + y(41) + '" y2="' + y(41) + '" class="spark-pass"/><text x="' + (w - pad) + '" y="' + (y(41) - 6) + '" text-anchor="end" class="spark-lbl">41/50</text>';
    if (n > 1) s += '<polyline points="' + pts + '" class="spark-line"/>';
    ex.forEach(function (e, i) { s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(e.score).toFixed(1) + '" r="5" class="' + (e.passed ? 'pt-ok' : 'pt-ko') + '"><title>' + fmtDate(e.created_at) + ' : ' + e.score + '/50</title></circle>'; });
    return s + '</svg>';
  }
  function dashboard() {
    var st = stats(), name = (S.profile && S.profile.display_name) || '', stu = S.student || {};
    var next = C.filter(function (l) { return !S.lessons[l.id]; })[0], left = C.length - st.done;
    var days = daysUntil(stu.goal_date);
    var h = '<section class="dash-hello"><div><p class="eyebrow">Tableau de bord</p><h1>Bonjour ' + esc(name) + '</h1><p class="muted">' + (REGIONS[stu.region] ? 'Examen en ' + REGIONS[stu.region] : '') + (stu.goal_date ? ' · prévu le ' + fmtDate(stu.goal_date) : '') + '</p></div>' +
      '<div class="dash-cta"><a class="btn btn-red" href="#examen">Examen blanc</a><a class="btn btn-ghost" href="#exercice-melange">20 questions au hasard</a></div></section>';
    h += '<div class="tiles">';
    h += '<div class="tile">' + ring(pct(st.done, C.length), 'Leçons terminées') + '<div><b>' + st.done + '<small>/' + C.length + '</small></b><span>leçons terminées</span></div></div>';
    h += '<div class="tile"><span class="tile-big">' + st.answered + '</span><div><b>' + (st.answered ? st.rate + ' %' : '–') + '</b><span>questions répondues · bonnes réponses</span></div></div>';
    h += '<div class="tile"><span class="tile-big">' + st.exams.length + '</span><div><b>' + st.passed + ' réussi' + (st.passed > 1 ? 's' : '') + '</b><span>examens blancs passés</span></div></div>';
    h += '<div class="tile"><span class="tile-big">' + (st.best >= 0 ? st.best : '–') + '</span><div><b>' + (st.best >= 0 ? '/50' : 'Pas encore') + '</b><span>meilleur score</span></div></div>';
    h += '</div>';
    if (Date.now() < Date.UTC(2027, 5, 1)) {
      var after = stu.goal_date && stu.goal_date >= '2027-06-01';
      h += '<section class="code-note"><p>' + (after ? 'Ton examen est prévu après le <b>1<sup>er</sup> juin 2027</b>, quand le nouveau Code de la voie publique sera en vigueur. À l’examen, ce sont les règles en vigueur ce jour-là qui comptent : les cours seront mis à jour avant cette date.' : 'Le nouveau Code de la voie publique entre en vigueur le <b>1<sup>er</sup> juin 2027</b>. Jusqu’au 31 mai 2027, l’examen suit le code actuel : c’est celui de ces cours.') + '</p><a href="#nouveautes">Ce qui va changer</a></section>';
    }
    if (next) {
      h += '<section class="panel next-card"><p class="eyebrow">' + (st.done ? 'Ta prochaine leçon' : 'Par où commencer') + '</p><div class="next-in">' + thumb(next) + '<div><h2>' + esc(next.title) + '</h2><p class="muted">' + esc(next.summary) + '</p><a class="btn btn-primary" href="#lecon-' + next.id + '">' + (st.done ? 'Reprendre' : 'Commencer la première leçon') + '</a></div></div></section>';
    } else {
      h += '<section class="panel next-card"><p class="eyebrow">Cours terminés</p><h2>Bravo, tu as terminé toutes les leçons !</h2><p class="muted">Enchaîne les examens blancs : vise plusieurs réussites d’affilée avant le jour J.</p><a class="btn btn-red" href="#examen">Passer un examen blanc</a></section>';
    }
    h += '<div class="dash-grid"><div class="dash-col">';
    h += '<section class="panel plan"><p class="eyebrow">Ton objectif</p>';
    if (days === null) h += '<h2>Fixe ta date d’examen</h2><p class="muted">Avec une date, on te propose un rythme de travail.</p><a class="btn btn-ghost" href="#compte">Choisir une date</a>';
    else if (days < 0) h += '<h2>Ta date d’examen est passée</h2><p class="muted">Tu as réussi ? Félicitations ! Sinon, choisis une nouvelle date.</p><a class="btn btn-ghost" href="#compte">Changer la date</a>';
    else {
      var perDay = left > 0 ? Math.max(1, Math.ceil(left / Math.max(1, days - 3))) : 0;
      h += '<h2>' + (days === 0 ? 'C’est aujourd’hui !' : 'Examen dans ' + plural(days, 'jour', 'jours')) + '</h2>';
      h += '<p class="muted">' + (left > 0 ? 'Rythme conseillé : <b>' + plural(perDay, 'leçon', 'leçons') + ' par jour</b>, puis des examens blancs les 3 derniers jours.' : 'Toutes les leçons sont faites : un examen blanc par jour jusqu’au jour J.') + '</p>';
      h += '<div class="meter"><i style="width:' + pct(st.done, C.length) + '%"></i></div>';
    }
    h += '</section>';
    h += '<section class="panel"><div class="panel-head"><h2>Tes points forts et faibles</h2></div>' + mastery(st) + '</section>';
    h += '</div><div class="dash-col">';
    h += '<section class="panel"><div class="panel-head"><h2>Tes examens blancs</h2><a href="#resultats">Tout voir</a></div>' + (st.exams.length ? sparkline(st.exams) : '<p class="muted">Aucun examen blanc pour l’instant. Passe le premier quand tu as fait quelques leçons : il te montrera où tu en es.</p><a class="btn btn-red" href="#examen">Passer un examen blanc</a>') + '</section>';
    h += '<section class="panel err-card"><h2>Erreurs à revoir</h2>' + (st.errors.length ? '<p><b class="big-n">' + st.errors.length + '</b> question' + (st.errors.length > 1 ? 's' : '') + ' que tu as ratée' + (st.errors.length > 1 ? 's' : '') + ' la dernière fois.</p><a class="btn btn-primary" href="#exercice-erreurs">Revoir mes erreurs</a>' : '<p class="muted">Rien à revoir pour l’instant. Les questions ratées apparaîtront ici.</p>') + '</section>';
    h += '<section class="panel salon-card"><h2>Le salon des élèves</h2><p class="muted">Une question sur une règle ? Pose-la aux autres élèves et au formateur.</p><a class="btn btn-ghost" href="#salon">Ouvrir le salon</a></section>';
    h += '</div></div>';
    view.innerHTML = h;
  }
  function mastery(st) {
    var parts = Object.keys(PARTS).filter(function (p) { return st.byPart[p] && st.byPart[p].n >= 1; });
    if (!parts.length) return '<p class="muted">Réponds à quelques questions : tes résultats par thème s’afficheront ici.</p>';
    var weakest = null;
    var h = '<ul class="mastery">';
    parts.forEach(function (p) {
      var b = st.byPart[p], r = pct(b.ok, b.n);
      if (b.n >= 5 && (!weakest || r < weakest.r)) weakest = { p: p, r: r };
      h += '<li><span class="m-name">' + PARTS[p] + '</span><span class="m-bar"><i class="' + (r >= 82 ? 'good' : r >= 60 ? 'mid' : 'low') + '" style="width:' + r + '%"></i></span><span class="m-val">' + r + ' %</span></li>';
    });
    h += '</ul>';
    if (weakest && weakest.r < 82) {
      var target = weakest.p === 'S' ? 'panneaux' : (C.filter(function (l) { return l.part === weakest.p; })[0] || {}).id;
      if (target) h += '<p class="muted small">À travailler en priorité : <b>' + PARTS[weakest.p] + '</b>. <a href="#' + (weakest.p === 'S' ? 'exercice-panneaux' : 'entrainement') + '">S’entraîner</a></p>';
    }
    return h;
  }

  /* =====================================================================
     Cours
     ===================================================================== */
  function coursList() {
    var read = C.filter(function (l) { return S.lessons[l.id]; }).length;
    var h = pageHead('Les cours', read + ' leçon(s) terminée(s) sur ' + C.length + '. Suis-les dans l’ordre : chaque leçon se termine par des exercices.', 'F49');
    partsList().forEach(function (p) {
      var ls = C.filter(function (l) { return l.part === p; }), done = ls.filter(function (l) { return S.lessons[l.id]; }).length;
      h += '<section class="part">' + partHead(p, '<span class="part-count">' + done + '/' + ls.length + '</span>') + '<div class="lcards">';
      ls.forEach(function (l) {
        h += '<a class="lcard' + (S.lessons[l.id] ? ' done' : '') + '" href="#lecon-' + l.id + '">' + thumb(l) + '<span class="lc-body"><b>' + esc(l.title) + '</b><span>' + esc(l.summary) + '</span><span class="lc-foot">' + (S.lessons[l.id] ? '<span class="chip ok">✓ Terminée</span>' : '<span class="chip">À lire</span>') + '<span class="chip">' + questionsOf(l.id).length + ' questions</span></span></span></a>';
      });
      h += '</div></section>';
    });
    view.innerHTML = h;
  }
  /* Mots utiles pour rapprocher une question d'un passage du cours */
  var STOPW = {};
  ('les des une un le la de du et ou en au aux ce cet cette ces qui que quoi dont il elle ils elles tu te ton ta tes je me ma mon mes se sa son ses sur sous dans par pour avec sans ne pas plus moins est sont etre avoir peut peux doit dois faut si on lui leur leurs nous vous votre vos tout tous toute toutes quand comme mais donc car deja aussi tres bien quel quelle quels quelles oui non avant apres entre celui celle ceux cela ici fait faire').split(' ').forEach(function (w) { STOPW[w] = 1; });
  function terms(t) {
    var o = {};
    String(t || '').replace(/<[^>]+>|\{\{[^}]*\}\}/g, ' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).forEach(function (w) { if (w.length > 2 && !STOPW[w]) o[w.replace(/(es|s|x)$/, '')] = 1; });
    return o;
  }
  function overlap(x, y) { var n = 0; for (var k in x) if (y[k]) n++; return n; }
  function readMin(html) { var w = String(html).replace(/<[^>]+>|\{\{[^}]*\}\}/g, ' ').split(/\s+/).filter(Boolean).length; return Math.max(2, Math.round(w / 170)); }
  var UPDATED = 'décembre 2026';
  function checkHTML(q, label) {
    var im = q.img ? renderImg(q.img) : '';
    var h = '<div class="qcheck" data-q="' + esc(q.id) + '"><p class="check-tag">' + (label || 'Vérifie que tu as compris') + '</p><div class="check-body' + (im ? '' : ' noimg') + '">';
    if (im) h += '<div class="check-img' + (q.img.photo ? ' is-photo' : '') + '">' + im + '</div>';
    h += '<div class="check-main"><p class="check-q">' + esc(q.q) + '</p><div class="check-ans">' + q.a.map(function (x, i) { return '<button type="button" data-i="' + i + '"><span class="k">' + 'ABC'[i] + '</span><span>' + esc(x) + '</span></button>'; }).join('') + '</div><div class="check-ex" aria-live="polite"></div></div></div></div>';
    return h;
  }
  function wireChecks(root, id, nq) {
    $$('.qcheck', root).forEach(function (box) {
      var q = BYID[box.getAttribute('data-q')]; if (!q) return;
      $$('.check-ans button', box).forEach(function (b) {
        b.onclick = function () {
          if (box.classList.contains('answered')) return;
          var gi = +b.getAttribute('data-i'), ok = gi === q.c;
          box.classList.add('answered', ok ? 'is-ok' : 'is-ko');
          $$('.check-ans button', box).forEach(function (x) { var k = +x.getAttribute('data-i'); x.disabled = true; if (k === q.c) x.classList.add('good'); else if (k === gi) x.classList.add('bad'); });
          $('.check-ex', box).innerHTML = '<b>' + (ok ? 'Exact.' : 'Pas tout à fait.') + '</b> ' + esc(q.e);
          var mt = box.closest('.mini-test'); if (!mt) return;
          var all = $$('.qcheck', mt), left = all.filter(function (x) { return !x.classList.contains('answered'); }).length;
          if (left) return;
          var good = all.filter(function (x) { return x.classList.contains('is-ok'); }).length, sc = $('.mt-score', mt);
          sc.hidden = false;
          sc.innerHTML = '<p><b class="mt-num">' + good + '/' + all.length + '</b> ' + (good === all.length ? 'Parfait : tu as compris l’essentiel de cette leçon.' : 'Relis les passages concernés, puis entraîne-toi sur toute la leçon.') + '</p><a class="btn btn-primary" href="#exercice-' + id + '">Faire les ' + nq + ' exercices de la leçon</a>';
          if (good === all.length && window.FX) FX.confetti({ small: true, from: sc });
        };
      });
    });
  }
  function lessonPage(id) {
    var l = lesson(id); if (!l) return notFound();
    var i = C.indexOf(l), prev = C[i - 1], next = C[i + 1], qs = questionsOf(id), nq = qs.length, done = !!S.lessons[id];
    var side = '<aside class="toc"><p class="toc-t">' + PARTS[l.part] + '</p><ol>' + C.filter(function (x) { return x.part === l.part; }).map(function (x) { return '<li><a href="#lecon-' + x.id + '" class="' + (x.id === id ? 'on' : '') + (S.lessons[x.id] ? ' done' : '') + '">' + esc(x.title) + '</a></li>'; }).join('') + '</ol><a class="btn btn-red toc-btn" href="#exercice-' + id + '">Exercices (' + nq + ')</a></aside>';
    /* L'essentiel : l'encadré « À retenir » est remonté en tête de leçon, en points */
    var html = l.html, ess = '';
    html = html.replace(/<div class="retenir"><h4>À retenir<\/h4>([\s\S]*?)<\/div>/, function (m, body) { ess = body; return ''; });
    var items = ess ? ess.replace(/\.\s+(?=[A-ZÀ-ÖØ-Þ0-9«])/g, '.¶').split('¶').map(function (x) { return x.trim(); }).filter(Boolean) : [];
    /* Une question de vérification après les passages importants */
    var parts = expand(html).split(/(?=<h3>)/);
    var pool = qs.filter(function (q) { return q.src !== 'sign'; }).map(function (q) { return { q: q, t: terms(q.q + ' ' + q.a[q.c] + ' ' + q.e) }; });
    var used = {}, checks = 0, maxChecks = Math.min(4, Math.max(1, Math.ceil(parts.length / 2)));
    var body = parts.map(function (sec, k) {
      if (checks >= maxChecks || sec.replace(/<[^>]+>/g, '').length < 260) return sec;
      var st = terms(sec), best = null;
      pool.forEach(function (p) { if (used[p.q.id]) return; var sc = overlap(st, p.t); if (!best || sc > best.sc) best = { p: p, sc: sc }; });
      if (!best || best.sc < 3) return sec;
      used[best.p.q.id] = 1; checks++;
      return sec + checkHTML(best.p.q);
    }).join('');
    var rest = seededShuffle(pool.filter(function (p) { return !used[p.q.id]; }).map(function (p) { return p.q; }), 'mt-' + id).slice(0, 3);
    /* Les panneaux cités dans la leçon */
    var codes = [], m, re = /\{\{(?:sign|signcap):([^|}]+)/g;
    while ((m = re.exec(l.html))) if (codes.indexOf(m[1]) < 0 && SIGNS.has(m[1])) codes.push(m[1]);
    var h = '<div class="lesson-layout">' + side + '<article class="read lesson">';
    h += '<p class="crumb"><a href="#cours">Cours</a> › ' + PARTS[l.part] + '</p>';
    h += '<header class="lesson-head"><span class="big">' + (l.part === 'Intro' ? sign(PART_SIGN.Intro, 56) : l.part + l.num) + '</span><div><h1>' + esc(l.title) + '</h1><p>' + esc(l.summary) + '</p></div></header>';
    h += '<ul class="lesson-meta"><li>' + (l.part === 'Intro' ? 'Introduction' : 'Partie ' + l.part + ' · leçon ' + l.num) + '</li><li>' + ICO.clock + readMin(l.html) + ' min de lecture</li><li>' + nq + ' questions</li><li>Mis à jour en ' + UPDATED + '</li></ul>';
    if (items.length) h += '<section class="essentiel" aria-labelledby="ess-t"><h2 id="ess-t">L’essentiel</h2><ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></section>';
    h += '<div class="content">' + body + '</div>';
    if (l.base && l.base.length) h += baseHTML(l.base);
    if (rest.length) h += '<section class="mini-test"><h2>Teste-toi sur cette leçon</h2><p class="muted">' + rest.length + ' questions, avec la correction tout de suite.</p>' + rest.map(function (q, n) { return checkHTML(q, 'Question ' + (n + 1) + ' sur ' + rest.length); }).join('') + '<div class="mt-score" hidden></div></section>';
    if (codes.length >= 3) h += '<section class="recap"><h2>Les panneaux de cette leçon</h2><ul class="recap-grid">' + codes.map(function (c) { var inf = SIGNS.info(c); return '<li>' + sign(c, 56) + '<span><b>' + esc(inf.label) + '</b> ' + esc(inf.name) + '</span></li>'; }).join('') + '</ul></section>';
    h += '<div class="done-box"><label class="check big-check" for="l-done"><input type="checkbox" id="l-done"' + (done ? ' checked' : '') + '> <span>J’ai terminé cette leçon</span></label></div>';
    h += '<div class="cta-box"><div><h3>Entraîne-toi sur toute la leçon</h3><p>' + nq + ' questions avec correction</p></div><a class="btn btn-yellow" href="#exercice-' + id + '">Faire les exercices</a></div>';
    h += '<p class="sources">Sources : <a href="' + CODE_URL + '" target="_blank" rel="noopener">Code de la route belge</a> (arrêté royal du 1<sup>er</sup> décembre 1975, texte consolidé à jour au 30 octobre 2026), loi du 16 mars 1968, SPF Mobilité et Transports, Wallonie.be. Le nouveau Code de la voie publique s’appliquera à partir du 1<sup>er</sup> juin 2027 : ce cours sera mis à jour avant cette date. Images : <a href="#credits">crédits</a>.</p>';
    h += '<nav class="lesson-nav">' + (prev ? '<a class="nav-card" href="#lecon-' + prev.id + '"><small>← Précédente</small>' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="nav-card next" href="#lecon-' + next.id + '"><small>Suivante →</small>' + esc(next.title) + '</a>' : '<a class="nav-card next" href="#examen"><small>Terminé →</small>Passer l’examen blanc</a>') + '</nav></article></div>';
    view.innerHTML = h;
    stackTables(view);
    wireChecks(view, id, nq);
    $('#l-done').onchange = function () { if (this.checked) { markLesson(id); toast('Leçon terminée. Bien joué !'); } else unmarkLesson(id); };
  }

  /* =====================================================================
     Entraînement
     ===================================================================== */
  var timerId = null, keyHandler = null;
  function trainList() {
    var st = stats();
    var h = pageHead('Entraînement', 'Choisis un thème. Chaque réponse est corrigée tout de suite, avec une explication.', 'D1a');
    h += '<div class="quick"><a class="quick-item q1" href="#exercice-melange"><b>20 questions au hasard</b><span>Tous les thèmes</span></a><a class="quick-item q2" href="#exercice-erreurs"><b>Mes erreurs</b><span>' + plural(st.errors.length, 'question', 'questions') + ' à revoir</span></a><a class="quick-item q3" href="#exercice-graves"><b>Fautes graves</b><span>30 questions</span></a><a class="quick-item q4" href="#exercice-panneaux"><b>Panneaux</b><span>' + SIGNQ.length + ' panneaux</span></a></div>';
    var bestOf = {};
    S.results.forEach(function (r) { if (r.kind === 'theme' && r.theme) { var b = bestOf[r.theme]; if (!b || r.score > b.score) bestOf[r.theme] = r; } });
    partsList().forEach(function (p) {
      h += '<section class="part">' + partHead(p) + '<div class="ex-list">';
      C.filter(function (l) { return l.part === p; }).forEach(function (l) {
        var n = questionsOf(l.id).length, best = bestOf[l.id], r = best ? pct(best.score, best.total) : 0;
        h += '<a class="ex-item" href="#exercice-' + l.id + '">' + thumb(l) + '<span class="ex-body"><b>' + esc(l.title) + '</b><span class="row"><span>' + n + ' questions</span>' + (best ? '<span class="chip ' + (r >= 82 ? 'ok' : '') + '">' + best.score + '/' + best.total + '</span>' : '') + '</span><span class="meter"><i style="width:' + r + '%"></i></span></span></a>';
      });
      h += '</div></section>';
    });
    view.innerHTML = h;
  }
  function practice(id) {
    var list, title, back = '#entrainement', kind = 'serie', theme = id;
    if (id === 'melange') { list = shuffle(BANK).slice(0, 20); title = '20 questions au hasard'; }
    else if (id === 'panneaux') { list = shuffle(SIGNQ).slice(0, 30); title = 'Les panneaux'; }
    else if (id === 'graves') { list = shuffle(BANK.filter(function (q) { return q.g; })).slice(0, 30); title = 'Les fautes graves'; }
    else if (id === 'erreurs') {
      list = shuffle(stats().errors.map(function (x) { return BYID[x]; })).slice(0, 30); title = 'Mes erreurs'; kind = 'erreurs';
      if (!list.length) { view.innerHTML = '<div class="read">' + pageHead('Mes erreurs', 'Aucune erreur à revoir pour l’instant.', 'D1a') + '<p>Les questions que tu rates pendant les exercices et les examens blancs apparaîtront ici. Tu pourras les refaire jusqu’à les réussir.</p><a class="btn btn-primary" href="#exercice-melange">20 questions au hasard</a></div>'; return; }
    } else { var l = lesson(id); if (!l) return notFound(); list = questionsOf(id); title = l.title; back = '#lecon-' + id; kind = 'theme'; }
    if (!list.length) return notFound();
    var idx = 0, score = 0, wrong = [], answers = [], t0 = Date.now();
    document.body.classList.add('focus');
    function show() {
      var q = list[idx], answered = false;
      view.innerHTML = '<div class="runner"><div class="run-head"><a class="back" href="' + back + '">← Retour</a><h1>' + esc(title) + '</h1><span class="count">' + (idx + 1) + ' / ' + list.length + '</span>' + audioBtn() + voiceSel() + '</div><div class="bar"><i style="width:' + pct(idx, list.length) + '%"></i></div>' +
        qHTML(q, { showGrave: true, listen: true, foot: '<span class="muted hint">Touches A, B, C</span><button class="btn btn-primary" id="next" type="button" hidden>' + (idx + 1 < list.length ? 'Question suivante' : 'Voir le résultat') + '</button>' }) + '</div>';
      window.scrollTo(0, 0); fit();
      wireAudio(q, idx + 1); if (audioOn()) speak(q, idx + 1);
      function pick(i) {
        if (answered) return; answered = true; hush();
        var ok = i === q.c; if (ok) score++; else wrong.push({ q: q, i: i });
        answers.push([q.id, i, ok ? 1 : 0]);
        $$('.ans').forEach(function (b) { var k = +b.getAttribute('data-i'); b.disabled = true; if (k === q.c) b.classList.add('good'); else if (k === i) b.classList.add('bad'); });
        $('.explain-slot').innerHTML = '<div class="explain"><b class="' + (ok ? 'ok' : 'ko') + '">' + (ok ? 'Bonne réponse.' : 'Mauvaise réponse.' + (q.g ? ' C’est une faute grave (−5 points à l’examen).' : '')) + '</b> ' + esc(q.e) + '</div>';
        var nb = $('#next'); nb.hidden = false; fit(); nb.focus({ preventScroll: true }); if (nb.getBoundingClientRect().bottom > window.innerHeight) nb.scrollIntoView({ block: 'end', behavior: 'smooth' });
      }
      $$('.ans').forEach(function (b) { b.onclick = function () { pick(+b.getAttribute('data-i')); }; });
      $('#next').onclick = function () { idx++; if (idx < list.length) show(); else end(); };
      keyHandler = function (e) {
        var k = e.key.toUpperCase();
        if (!answered && k.length === 1 && 'ABC'.indexOf(k) >= 0 && 'ABC'.indexOf(k) < q.a.length) pick('ABC'.indexOf(k));
        else if (answered && e.key === 'Enter' && document.activeElement && document.activeElement.id !== 'next') { e.preventDefault(); $('#next').click(); }
      };
    }
    function end() {
      keyHandler = null; document.body.classList.remove('focus');
      saveResult({ kind: kind, theme: String(theme).slice(0, 60), score: score, total: list.length, errors: list.length - score, grave: wrong.filter(function (w) { return w.q.g; }).length, passed: pct(score, list.length) >= 82, duration_s: Math.min(36000, Math.round((Date.now() - t0) / 1000)), answers: answers });
      if (kind === 'theme' && lesson(id)) markLesson(id);
      var p = pct(score, list.length), good = p >= 82;
      var h = '<p class="crumb"><a href="' + back + '">← Retour</a></p><div class="result ' + (good ? 'pass' : 'fail') + '"><div class="big">' + score + '<small>/' + list.length + '</small></div><div><p class="verdict">' + (good ? 'Bien joué !' : 'Encore un peu d’entraînement') + '</p><p class="muted">' + p + ' % de bonnes réponses. À l’examen, il faut 82 % (41/50).</p><div class="actions"><button class="btn btn-primary" id="again" type="button">Recommencer</button>' + (lesson(id) ? '<a class="btn btn-ghost" href="#lecon-' + id + '">Relire la leçon</a>' : '<a class="btn btn-ghost" href="#entrainement">Autres thèmes</a>') + '</div></div></div>';
      if (wrong.length) { h += '<h2>Tes erreurs</h2><div class="review">'; wrong.forEach(function (w) { h += reviewItem(w.q, w.i, false); }); h += '</div>'; }
      view.innerHTML = h; $('#again').onclick = function () { practice(id); }; window.scrollTo(0, 0);
    }
    show();
  }

  /* =====================================================================
     Panneaux
     ===================================================================== */
  var FAM = { A: 'Danger', B: 'Priorité', C: 'Interdiction', D: 'Obligation', E: 'Arrêt et stationnement', F: 'Indication', M: 'Panneaux additionnels', L: 'Feux et signaux', X: 'Divers' };
  function signsPage() {
    var CAT = SIGNS.catalogue, fams = [];
    Object.keys(CAT).forEach(function (k) { var c = CAT[k].cat; if (!CAT[k].pngOnly && FAM[c] && fams.indexOf(c) < 0) fams.push(c); });
    var order = 'ABCDEFMLX'; fams.sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
    var cur = 'A', term = ''; try { cur = sessionStorage.getItem('permis-fam') || 'A'; } catch (e) { } if (fams.indexOf(cur) < 0) cur = fams[0];
    function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function draw() {
      var keys = Object.keys(CAT).filter(function (k) { var s = CAT[k]; if (s.pngOnly || !FAM[s.cat]) return false; if (term) return norm(s.name + ' ' + k + ' ' + (s.desc || '')).indexOf(norm(term)) >= 0; return s.cat === cur; });
      var h = '<div class="tabs" role="tablist">' + fams.map(function (f) { return '<button type="button" role="tab" data-c="' + f + '" aria-selected="' + (!term && f === cur) + '" class="' + (!term && f === cur ? 'on' : '') + '"><b>' + f + '</b> ' + FAM[f] + '</button>'; }).join('') + '</div>';
      h += '<div class="catalog">' + keys.map(function (k) { var s = CAT[k]; return '<figure>' + SIGNS.render(k, 96) + '<figcaption>' + esc(s.name) + '</figcaption><code>' + esc(s.label) + '</code>' + (s.desc ? '<p class="desc">' + esc(s.desc) + '</p>' : '') + '</figure>'; }).join('') + '</div>';
      if (!keys.length) h += '<p class="muted">Aucun panneau ne correspond à « ' + esc(term) + ' ».</p>';
      $('#sg-list').innerHTML = h;
      $$('#sg-list .tabs button').forEach(function (b) { b.onclick = function () { cur = b.getAttribute('data-c'); term = ''; $('#sg-q').value = ''; try { sessionStorage.setItem('permis-fam', cur); } catch (e) { } draw(); }; });
    }
    var n = Object.keys(CAT).filter(function (k) { return !CAT[k].pngOnly; }).length;
    view.innerHTML = pageHead('Les panneaux', n + ' panneaux belges classés par famille : modèles officiels du Code de la route, avec leur code.', 'A51') +
      '<div class="sg-tools"><label class="search" for="sg-q"><span class="sr">Chercher un panneau</span><input id="sg-q" type="search" placeholder="Chercher : stationnement, C43, priorité…" autocomplete="off"></label><a class="btn btn-red" href="#exercice-panneaux">S’entraîner sur les panneaux</a></div><div id="sg-list"></div>';
    $('#sg-q').oninput = function () { term = this.value.trim(); draw(); };
    draw();
  }

  /* =====================================================================
     Examen blanc
     ===================================================================== */
  var WEIGHTS = { Intro: 2, A: 6, B: 3, C: 5, D: 5, E: 5, F: 9, G: 3, H: 5, I: 4, S: 3 };
  function buildExam() {
    var pools = {};
    BANK.forEach(function (q) { var p = partOfQ(q); if (p) (pools[p] = pools[p] || []).push(q); });
    var picked = [];
    Object.keys(WEIGHTS).forEach(function (p) { picked = picked.concat(shuffle(pools[p] || []).slice(0, WEIGHTS[p])); });
    var rest = shuffle(BANK);
    for (var i = 0; picked.length < NQ && i < rest.length; i++) if (picked.indexOf(rest[i]) < 0) picked.push(rest[i]);
    return shuffle(picked).slice(0, NQ);
  }
  function examIntro() {
    var timed = store('permis-reussi-chrono'); if (timed === null) timed = true;
    var early = !!store('permis-reussi-arret');
    var st = stats();
    var h = '<div class="read exam-intro">' + pageHead('Examen blanc', '50 questions tirées au hasard dans tout le programme, dans les conditions du centre d’examen.', 'B5');
    h += '<div class="rules"><div><b>50</b><span>questions</span></div><div><b>' + QTIME + ' s</b><span>par question</span></div><div><b>41/50</b><span>pour réussir</span></div><div><b>−5</b><span>par faute grave, −1 par erreur</span></div></div>';
    h += '<div class="info">Une seule réponse par question, sans retour en arrière. Choisis ta réponse puis valide (touches A, B, C puis Entrée). Si le temps est écoulé, la réponse choisie est validée ; sans réponse, la question compte comme une erreur. Les fautes graves ne sont pas signalées pendant l’examen.</div>';
    h += '<label class="toggle" for="timed"><input type="checkbox" id="timed"' + (timed ? ' checked' : '') + '> Chronomètre de ' + QTIME + ' secondes par question (comme à l’examen)</label>';
    h += '<label class="toggle" for="early"><input type="checkbox" id="early"' + (early ? ' checked' : '') + '> Arrêter dès que 41/50 n’est plus possible</label>';
    h += TTS ? '<label class="toggle" for="audio"><input type="checkbox" id="audio"' + (audioOn() ? ' checked' : '') + '> Lecture audio des questions et des réponses (avec la lecture, le chronomètre démarre quand la question a été lue)</label><p class="audio-test">' + voiceSel() + '<button class="btn btn-ghost" id="test-audio" type="button">' + ICO.sound + ' Tester la voix</button> <span id="test-audio-msg" role="status"></span></p>' + (naturalVoice() ? '' : '<p class="muted small">Pour une voix plus naturelle, ouvre le site avec Microsoft Edge (voix « naturelles », dont des voix belges) ou Google Chrome.</p>') : '<p class="muted small">La lecture audio n’est pas disponible dans ce navigateur.</p>';
    h += '<div class="actions"><button class="btn btn-red btn-lg" id="start" type="button">Commencer l’examen</button></div>';
    if (st.exams.length) {
      h += '<h2>Tes derniers examens</h2><div class="tbl-wrap"><table class="tbl"><tr><th>Date</th><th>Score</th><th>Fautes graves</th><th>Résultat</th></tr>';
      st.exams.slice(-8).reverse().forEach(function (e) { h += '<tr><td>' + fmtDate(e.created_at, true) + '</td><td>' + e.score + '/50</td><td>' + e.grave + '</td><td>' + (e.passed ? '<span class="chip ok">Réussi</span>' : '<span class="chip grave">Échoué</span>') + '</td></tr>'; });
      h += '</table></div>';
    }
    view.innerHTML = h + '</div>';
    $('#timed').onchange = function () { store('permis-reussi-chrono', this.checked); };
    $('#early').onchange = function () { store('permis-reussi-arret', this.checked); };
    $('#start').onclick = function () { if ($('#audio')) store('permis-audio', $('#audio').checked); runExam($('#timed').checked, $('#early').checked); };
    if ($('#voice-sel')) $('#voice-sel').onchange = function () { store('permis-voix', this.value); pickVoice(); $('#test-audio').click(); };
    if ($('#test-audio')) $('#test-audio').onclick = function () {
      var m = $('#test-audio-msg'); m.textContent = 'Lecture en cours…';
      speak({ q: 'Bonjour. Voici la voix qui lira les questions pendant tes exercices et tes examens blancs', a: [] }, 0, null, function (st) {
        if (st === 'start') m.textContent = 'Une voix lit en ce moment. Si tu n’entends rien, monte le volume de ton appareil.';
        else if (st === 'fail') m.textContent = 'Le son ne démarre pas dans ce navigateur. Essaie avec Chrome, Edge ou Safari à jour.';
        else if (st === 'ok') m.textContent = 'Test terminé : la voix a bien lu la phrase.';
      });
    };
  }
  function runExam(timed, early) {
    var list = buildExam(), answers = [], idx = 0, pen = 0, graves = 0, lostAt = 0, t0 = Date.now();
    document.body.classList.add('focus', 'in-exam');
    function show() {
      clearInterval(timerId);
      var q = list[idx], sel = null, left = QTIME;
      view.innerHTML = '<div class="exam"><div class="ehead"><span class="num">Question <b>' + (idx + 1) + '</b>/' + NQ + '</span>' + audioBtn() + voiceSel() + (timed ? '<div class="timer" id="timer" role="progressbar" aria-label="Temps restant" aria-valuemin="0" aria-valuemax="' + QTIME + '" aria-valuenow="' + QTIME + '"><i style="width:100%"></i></div><span class="tleft" id="tleft">' + QTIME + ' s</span>' : '<div class="timer static"><i style="width:' + pct(idx, NQ) + '%"></i></div>') + '<button class="btn btn-quit" id="quit" type="button">Arrêter</button></div>' +
        qHTML(q, { listen: true, foot: '<span class="muted hint">Touches A, B, C · Entrée pour valider</span><button class="btn btn-primary" id="validate" type="button" disabled>Valider</button>' }) + '</div>';
      window.scrollTo(0, 0); fit();
      function choose(i) { sel = i; $$('.ans').forEach(function (b) { b.classList.toggle('sel', +b.getAttribute('data-i') === i); }); $('#validate').disabled = false; }
      function validate() {
        clearInterval(timerId); hush(); shown = false;
        var ok = sel === q.c;
        answers.push([q.id, sel, ok ? 1 : 0]);
        if (!ok) { if (q.g) { graves++; pen += 5; } else pen += 1; }
        if (pen > MAXPEN && !lostAt) lostAt = idx + 1;
        idx++;
        if (early && pen > MAXPEN) return finish(true);
        if (idx < NQ) show(); else finish(false);
      }
      $$('.ans').forEach(function (b) { b.onclick = function () { choose(+b.getAttribute('data-i')); }; });
      $('#validate').onclick = validate;
      $('#quit').onclick = function () {
        if (!$('#quit').dataset.sure) { $('#quit').dataset.sure = '1'; $('#quit').textContent = 'Arrêter ? Cliquer encore'; setTimeout(function () { var b = $('#quit'); if (b) { b.textContent = 'Arrêter'; delete b.dataset.sure; } }, 3000); return; }
        clearInterval(timerId); hush(); keyHandler = null; document.body.classList.remove('focus', 'in-exam'); examIntro();
      };
      keyHandler = function (e) {
        var k = e.key.toUpperCase();
        if (k.length === 1 && 'ABC'.indexOf(k) >= 0 && 'ABC'.indexOf(k) < q.a.length) choose('ABC'.indexOf(k));
        else if (e.key === 'Enter' && sel !== null) { e.preventDefault(); validate(); }
      };
      var shown = true, myIdx = idx;
      function startTimer() {
        if (!timed || !shown || myIdx !== idx || !$('#timer')) return;
        $('#tleft').textContent = left + ' s';
        clearInterval(timerId);
        timerId = setInterval(function () {
          left--; var t = $('#timer'); if (!t) { clearInterval(timerId); return; }
          t.firstChild.style.width = (left / QTIME * 100) + '%'; t.setAttribute('aria-valuenow', left); t.classList.toggle('low', left <= 5); $('#tleft').textContent = left + ' s';
          if (left <= 0) validate();
        }, 1000);
      }
      wireAudio(q, idx + 1);
      if (audioOn()) { if (timed) $('#tleft').textContent = 'lecture'; speak(q, idx + 1, startTimer); }
      else startTimer();
    }
    function finish(stopped) {
      keyHandler = null; clearInterval(timerId); hush(); document.body.classList.remove('focus', 'in-exam');
      var score = Math.max(0, NQ - pen), pass = !stopped && score >= PASS, errs = answers.filter(function (a) { return !a[2]; }).length;
      saveResult({ kind: 'examen', theme: stopped ? 'arrete' : (timed ? 'chrono' : 'libre'), score: stopped ? Math.max(0, NQ - pen) : score, total: NQ, errors: errs, grave: graves, passed: pass, duration_s: Math.min(36000, Math.round((Date.now() - t0) / 1000)), answers: answers });
      var why = stopped ? 'Examen arrêté à la question ' + idx + ' : 41/50 n’était plus possible.' : (pass ? 'Tu as obtenu au moins 41/50.' : 'Il fallait au moins 41/50.' + (lostAt ? ' La réussite n’était plus possible dès la question ' + lostAt + '.' : ''));
      var h = '<div class="result ' + (pass ? 'pass' : 'fail') + '"><div class="big">' + (stopped ? '<span class="stop">STOP</span>' : score + '<small>/50</small>') + '</div><div><p class="verdict">' + (pass ? 'Réussi !' : 'Échoué') + '</p><p class="muted">' + why + ' ' + plural(errs, 'erreur', 'erreurs') + ' dont ' + plural(graves, 'faute grave', 'fautes graves') + '.</p><div class="actions"><button class="btn btn-red" id="again" type="button">Nouvel examen</button>' + (errs ? '<a class="btn btn-primary" href="#exercice-erreurs">Revoir mes erreurs</a>' : '') + '<a class="btn btn-ghost" href="#tableau-de-bord">Tableau de bord</a></div></div></div>';
      h += '<h2>Correction</h2><p class="muted">Touche une question pour voir la bonne réponse et l’explication.</p><div class="review">';
      answers.forEach(function (a) { h += reviewItem(BYID[a[0]], a[1], !!a[2]); });
      view.innerHTML = h + '</div>';
      $('#again').onclick = function () { runExam(timed, early); }; window.scrollTo(0, 0);
      if (pass && window.FX) setTimeout(function () { FX.confetti(); }, 250);
    }
    show();
  }

  /* =====================================================================
     Mes résultats
     ===================================================================== */
  var KIND = { examen: 'Examen blanc', serie: 'Série', theme: 'Exercices de leçon', erreurs: 'Révision des erreurs' };
  function resultsPage() {
    var st = stats();
    var h = pageHead('Mes résultats', 'Ton historique complet : examens blancs, exercices et révisions.', 'F5');
    h += '<div class="tiles"><div class="tile"><span class="tile-big">' + st.exams.length + '</span><div><b>' + st.passed + ' réussi' + (st.passed > 1 ? 's' : '') + '</b><span>examens blancs</span></div></div><div class="tile"><span class="tile-big">' + (st.best >= 0 ? st.best : '–') + '</span><div><b>' + (st.best >= 0 ? '/50' : '') + '</b><span>meilleur score</span></div></div><div class="tile"><span class="tile-big">' + st.answered + '</span><div><b>' + (st.answered ? st.rate + ' %' : '–') + '</b><span>questions · bonnes réponses</span></div></div><div class="tile"><span class="tile-big">' + st.errors.length + '</span><div><b>à revoir</b><span>erreurs en attente</span></div></div></div>';
    h += '<div class="dash-grid"><div class="dash-col"><section class="panel"><div class="panel-head"><h2>Examens blancs</h2></div>' + (st.exams.length ? sparkline(st.exams) : '<p class="muted">Aucun examen blanc pour l’instant.</p>') + '</section></div><div class="dash-col"><section class="panel"><div class="panel-head"><h2>Par thème</h2></div>' + mastery(st) + '</section></div></div>';
    h += '<h2>Historique</h2>';
    if (!S.results.length) h += '<p class="muted">Ton historique s’affichera ici dès ta première série d’exercices.</p>';
    else {
      h += '<div class="tbl-wrap"><table class="tbl hist"><tr><th>Date</th><th>Activité</th><th>Score</th><th>Fautes graves</th><th>Durée</th><th></th></tr>';
      S.results.slice(0, 60).forEach(function (r) {
        var what = KIND[r.kind] || r.kind; if (r.kind === 'theme' && lesson(r.theme)) what += ' · ' + esc(lesson(r.theme).title); else if (r.kind === 'serie') what += ' · ' + ({ melange: 'au hasard', graves: 'fautes graves', panneaux: 'panneaux' }[r.theme] || '');
        var dur = r.duration_s ? (r.duration_s >= 60 ? Math.round(r.duration_s / 60) + ' min' : r.duration_s + ' s') : '';
        h += '<tr><td>' + fmtDate(r.created_at, true) + '</td><td>' + what + '</td><td><b>' + r.score + '</b>/' + r.total + '</td><td>' + (r.grave || 0) + '</td><td>' + dur + '</td><td>' + (r.kind === 'examen' ? (r.passed ? '<span class="chip ok">Réussi</span>' : '<span class="chip grave">Échoué</span>') : (r.passed ? '<span class="chip ok">≥ 82 %</span>' : '')) + '</td></tr>';
      });
      h += '</table></div>';
    }
    h += '<div class="actions">' + (st.errors.length ? '<a class="btn btn-primary" href="#exercice-erreurs">Revoir mes erreurs (' + st.errors.length + ')</a>' : '') + '<a class="btn btn-red" href="#examen">Passer un examen blanc</a></div>';
    view.innerHTML = h;
  }

  /* =====================================================================
     Salon des élèves (temps réel)
     ===================================================================== */
  var chatChan = null, people = {};
  function closeChat() { if (chatChan && sb) { try { sb.removeChannel(chatChan); } catch (e) { } } chatChan = null; }
  function salon() {
    var h = pageHead('Le salon des élèves', 'Pose tes questions sur le code de la route, partage tes conseils. Le formateur passe régulièrement.', 'F19');
    h += '<div class="chat-wrap"><div class="chat panel"><div class="chat-list" id="chat-list" aria-live="polite"><p class="muted">Chargement des messages…</p></div>' +
      '<form class="chat-form" id="chat-form"><label for="chat-in" class="sr">Ton message</label><textarea id="chat-in" rows="2" maxlength="1000" placeholder="Écris ton message… (Entrée pour envoyer)" required></textarea><button class="btn btn-primary" type="submit" aria-label="Envoyer">' + ICO.send + '<span>Envoyer</span></button></form>' +
      '<p class="chat-count muted small"><span id="chat-n">0</span>/1000</p></div>' +
      '<aside class="chat-rules panel"><h2>Les règles du salon</h2><ul><li>Reste respectueux et bienveillant.</li><li>Pas de publicité ni de données personnelles (téléphone, adresse).</li><li>Les conseils des élèves ne remplacent pas le code de la route : en cas de doute, vérifie dans les cours.</li><li>Le formateur peut masquer un message qui ne respecte pas ces règles.</li></ul><p class="muted small">Une question rapide ? L’assistant (en bas à droite) te répond tout de suite.</p></aside></div>';
    view.innerHTML = h;
    var list = $('#chat-list'), input = $('#chat-in'), form = $('#chat-form');
    var msgs = [];
    function person(id) { return people[id] || { display_name: 'Élève', is_admin: false }; }
    function draw() {
      if (!msgs.length) { list.innerHTML = '<div class="chat-empty">' + sign('F19', 56) + '<p><b>Aucun message pour l’instant.</b><br>Lance la discussion : pose ta première question !</p></div>'; return; }
      var me = S.user.id, admin = S.profile && S.profile.is_admin;
      list.innerHTML = msgs.map(function (m) {
        var p = person(m.user_id), mine = m.user_id === me;
        return '<article class="msg' + (mine ? ' mine' : '') + (m.hidden ? ' is-hidden' : '') + '" data-id="' + m.id + '"><span class="avatar" aria-hidden="true">' + esc(initials(p.display_name)) + '</span><div class="msg-body"><p class="msg-meta"><b>' + esc(p.display_name) + '</b>' + (p.is_admin ? '<span class="chip ok">Formateur</span>' : '') + '<time datetime="' + esc(m.created_at) + '">' + ago(m.created_at) + '</time>' + (m.hidden ? '<span class="chip grave">Masqué</span>' : '') + '</p><p class="msg-text">' + esc(m.body).replace(/\n/g, '<br>') + '</p></div>' +
          ((mine || admin) ? '<div class="msg-tools">' + (admin && !mine ? '<button type="button" class="icon-btn" data-hide="' + m.id + '" title="' + (m.hidden ? 'Afficher' : 'Masquer') + '" aria-label="' + (m.hidden ? 'Afficher le message' : 'Masquer le message') + '">' + (m.hidden ? ICO.eye : ICO.eyeOff) + '</button>' : '') + '<button type="button" class="icon-btn" data-del="' + m.id + '" title="Supprimer" aria-label="Supprimer le message">' + ICO.trash + '</button></div>' : '') + '</article>';
      }).join('');
      list.scrollTop = list.scrollHeight;
      $$('[data-del]', list).forEach(function (b) {
        b.onclick = function () {
          if (!b.dataset.sure) { b.dataset.sure = '1'; b.classList.add('warn'); b.title = 'Cliquer encore pour supprimer'; setTimeout(function () { delete b.dataset.sure; b.classList.remove('warn'); }, 3000); return; }
          var id = +b.getAttribute('data-del');
          sb.from('permis_chat').delete().eq('id', id).then(function (r) { if (r.error) return toast(errText(r.error), 'err'); msgs = msgs.filter(function (m) { return m.id !== id; }); draw(); });
        };
      });
      $$('[data-hide]', list).forEach(function (b) {
        b.onclick = function () {
          var id = +b.getAttribute('data-hide'), m = msgs.filter(function (x) { return x.id === id; })[0]; if (!m) return;
          sb.rpc('moderate', { kind: 'chat', item_id: id, action: m.hidden ? 'show' : 'hide' }).then(function (r) { if (r.error) return toast(errText(r.error), 'err'); m.hidden = !m.hidden; draw(); });
        };
      });
    }
    function needPeople(ids) {
      ids = ids.filter(function (id, i) { return id && !people[id] && ids.indexOf(id) === i; });
      if (!ids.length) return Promise.resolve();
      return sb.from('profiles').select('id, display_name, is_admin').in('id', ids).then(function (r) { (r.data || []).forEach(function (p) { people[p.id] = p; }); });
    }
    if (!sb) { list.innerHTML = '<p class="muted">Le salon est momentanément indisponible.</p>'; return; }
    people[S.user.id] = { display_name: S.profile.display_name, is_admin: !!S.profile.is_admin };
    sb.from('permis_chat').select('id, created_at, user_id, body, hidden').order('created_at', { ascending: false }).limit(80).then(function (r) {
      if (r.error) { list.innerHTML = '<p class="muted">Impossible de charger les messages. Réessaie dans un instant.</p>'; return; }
      msgs = (r.data || []).reverse();
      return needPeople(msgs.map(function (m) { return m.user_id; })).then(draw);
    });
    closeChat();
    chatChan = sb.channel('permis-salon-' + Date.now()).on('postgres_changes', { event: '*', schema: 'public', table: 'permis_chat' }, function (p) {
      if (p.eventType === 'INSERT') {
        if (msgs.some(function (m) { return m.id === p.new.id; })) return;
        msgs.push(p.new); needPeople([p.new.user_id]).then(draw);
      } else if (p.eventType === 'DELETE') {
        msgs = msgs.filter(function (m) { return m.id !== (p.old && p.old.id); }); draw();
      } else if (p.eventType === 'UPDATE') {
        msgs = msgs.map(function (m) { return m.id === p.new.id ? Object.assign(m, p.new) : m; }); draw();
      }
    }).subscribe();
    input.oninput = function () { $('#chat-n').textContent = input.value.length; };
    input.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.onsubmit(e); } };
    form.onsubmit = function (e) {
      e.preventDefault();
      var body = input.value.trim(); if (!body) return;
      var btn = $('button[type=submit]', form); btn.disabled = true;
      sb.from('permis_chat').insert({ body: body }).select('id, created_at, user_id, body, hidden').maybeSingle().then(function (r) {
        btn.disabled = false;
        if (r.error) return toast(errText(r.error), 'err');
        input.value = ''; $('#chat-n').textContent = '0';
        if (r.data && !msgs.some(function (m) { return m.id === r.data.id; })) { msgs.push(r.data); draw(); }
        input.focus();
      });
    };
  }

  /* =====================================================================
     Mon compte
     ===================================================================== */
  function accountPage() {
    var p = S.profile || {}, stu = S.student || {};
    var h = pageHead('Mon compte', esc(S.user.email || ''), 'F5');
    h += '<div class="acc-grid">';
    h += '<section class="panel"><h2>Mon profil</h2><form class="form" id="f-prof"><label class="fld" for="ac-name"><span>Pseudo (visible dans le salon)</span><input id="ac-name" minlength="2" maxlength="40" required value="' + esc(p.display_name || '') + '"></label>' +
      '<div class="fld-row"><label class="fld" for="ac-region"><span>Région de l’examen</span><select id="ac-region">' + Object.keys(REGIONS).map(function (k) { return '<option value="' + k + '"' + (stu.region === k ? ' selected' : '') + '>' + REGIONS[k] + '</option>'; }).join('') + '</select></label>' +
      '<label class="fld" for="ac-date"><span>Date d’examen visée</span><input id="ac-date" type="date" value="' + esc(stu.goal_date || '') + '"></label></div>' +
      ficheFields('ac', stu) +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-primary" type="submit">Enregistrer</button></form></section>';
    h += '<section class="panel"><h2>Mot de passe</h2><form class="form" id="f-pw">' + pwField('ac-pw', 'Nouveau mot de passe', 'new-password', 'Au moins 8 caractères.') + '<p class="form-msg" aria-live="polite"></p><button class="btn btn-ghost" type="submit">Changer le mot de passe</button></form></section>';
    h += '<section class="panel"><h2>Mes données</h2><p class="muted">Tu peux effacer ta progression (leçons terminées et résultats). Ton compte reste actif.</p><button class="btn btn-ghost danger" id="wipe" type="button">Effacer ma progression</button>' +
      '<p class="muted small">Pour supprimer complètement ton compte, écris-nous via la <a href="' + esc(CFG.contact || '#') + '" target="_blank" rel="noopener">page contact</a> : il est supprimé sous 30 jours.</p></section>';
    h += '<section class="panel"><h2>Session</h2><p class="muted">Connecté avec ' + esc(S.user.email || '') + '.</p><button class="btn btn-ghost" type="button" data-logout>' + ICO.out + ' Se déconnecter</button></section>';
    h += '</div>';
    view.innerHTML = h;
    bindEyes();
    $$('[data-logout]', view).forEach(function (b) { b.onclick = logout; });
    var fp = $('#f-prof');
    fp.onsubmit = function (e) {
      e.preventDefault();
      var name = $('#ac-name').value.trim(), region = $('#ac-region').value, date = $('#ac-date').value || null;
      if (name.length < 2) return formMsg(fp, 'Au moins 2 caractères pour le pseudo.', 'err');
      var fi = readFiche('ac', fp); if (!fi) return;
      busy(fp, true, 'Enregistrement…');
      Promise.all([
        sb.from('profiles').update({ display_name: name }).eq('id', S.user.id),
        sb.from('permis_students').update(Object.assign({ region: region, goal_date: date, updated_at: new Date().toISOString() }, fi)).eq('user_id', S.user.id)
      ]).then(function (r) {
        busy(fp, false);
        var err = r[0].error || r[1].error; if (err) return formMsg(fp, errText(err), 'err');
        S.profile.display_name = name; S.student = Object.assign(S.student || {}, { region: region, goal_date: date }, fi);
        renderHeader(); setNav('compte'); formMsg(fp, 'Enregistré.', 'ok');
      }).catch(function (err) { busy(fp, false); formMsg(fp, errText(err), 'err'); });
    };
    var fw = $('#f-pw');
    fw.onsubmit = function (e) {
      e.preventDefault();
      var pw = $('#ac-pw').value; if (pw.length < 8) return formMsg(fw, 'Au moins 8 caractères.', 'err');
      busy(fw, true, 'Enregistrement…');
      sb.auth.updateUser({ password: pw }).then(function (r) { busy(fw, false); if (r.error) return formMsg(fw, errText(r.error), 'err'); $('#ac-pw').value = ''; formMsg(fw, 'Mot de passe modifié.', 'ok'); });
    };
    $('#wipe').onclick = function () {
      var b = this;
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Confirmer : tout effacer'; setTimeout(function () { delete b.dataset.sure; b.textContent = 'Effacer ma progression'; }, 4000); return; }
      b.disabled = true;
      Promise.all([sb.from('permis_results').delete().eq('user_id', S.user.id), sb.from('permis_lessons_done').delete().eq('user_id', S.user.id)]).then(function (r) {
        b.disabled = false; var err = r[0].error || r[1].error; if (err) return toast(errText(err), 'err');
        S.results = []; S.lessons = {}; b.textContent = 'Effacer ma progression'; delete b.dataset.sure; toast('Progression effacée.');
      });
    };
  }

  /* =====================================================================
     Gestionnaire du site (administrateur) : tous les comptes, présence en
     direct, fiches, blocage, suppression définitive avec e-mail, journal.
     Les actions passent par des fonctions Supabase réservées au gestionnaire.
     ===================================================================== */
  var ADM = { filter: 'tous', q: '', sel: {}, rows: [], info: {}, log: [], timer: 0, skew: 0, loaded: false };
  var DAY = 86400000, IDLE_DAYS = 30;
  var FILTERS = [['tous', 'Tous'], ['enligne', 'En ligne'], ['actifs', 'Actifs (7 j)'], ['inactifs', 'Inactifs + 30 j'], ['bloques', 'Bloqués'], ['fiche', 'Fiche incomplète']];
  var EMPTY = { tous: 'Aucun inscrit pour l’instant. Partage le lien du site : ' + esc(CFG.siteUrl || ''), enligne: 'Personne n’est en ligne en ce moment.', actifs: 'Personne n’a utilisé le site ces 7 derniers jours.', inactifs: 'Aucun compte inactif depuis plus de 30 jours.', bloques: 'Aucun compte bloqué.', fiche: 'Toutes les fiches sont complètes.' };
  var LOG_LBL = { bloquer: 'Accès bloqué', debloquer: 'Accès rétabli', supprimer: 'Inscription supprimée', modifier: 'Fiche modifiée' };
  function admNow() { return Date.now() + ADM.skew; }
  function idleDays(x) { return Math.max(0, Math.floor((admNow() - new Date(x.last_active).getTime()) / DAY)); }
  function isIdle(x) { return !x.is_admin && idleDays(x) >= IDLE_DAYS; }
  function canTouch(x) { return x && !x.is_admin && x.user_id !== S.user.id; }
  function admRowOf(id) { for (var i = 0; i < ADM.rows.length; i++) if (ADM.rows[i].user_id === id) return ADM.rows[i]; return null; }
  function seenText(x) {
    if (x.online) return '<span class="presence on">En ligne</span>';
    var a = ago(x.last_seen || x.last_active);
    return '<span class="presence">Vu ' + (/^(il y a|à l)/.test(a) ? a : 'le ' + a) + '</span>';
  }
  function waNumber(p) {
    var d = String(p || '').replace(/[^\d+]/g, '');
    if (d.charAt(0) === '+') d = d.slice(1); else if (d.slice(0, 2) === '00') d = d.slice(2); else if (d.charAt(0) === '0') d = '32' + d.slice(1);
    return /^\d{9,15}$/.test(d) ? d : '';
  }
  function telHref(p) { return 'tel:' + String(p || '').replace(/[^\d+]/g, ''); }
  function admMatch(x, f) {
    if (f === 'enligne') return x.online;
    if (f === 'actifs') return idleDays(x) < 7;
    if (f === 'inactifs') return isIdle(x);
    if (f === 'bloques') return x.banned;
    if (f === 'fiche') return !x.is_admin && (!x.gender || !x.phone);
    return true;
  }
  function admVisible() {
    var q = ADM.q.toLowerCase(), qd = q.replace(/\D/g, '');
    return ADM.rows.filter(function (x) {
      if (!admMatch(x, ADM.filter)) return false;
      if (!q) return true;
      return (x.display_name + ' ' + x.email + ' ' + (x.job || '')).toLowerCase().indexOf(q) >= 0 || (qd.length >= 3 && String(x.phone || '').replace(/\D/g, '').indexOf(qd) >= 0);
    }).sort(function (a, b) { return (b.online - a.online) || (new Date(b.last_active) - new Date(a.last_active)); });
  }
  function admTile(n, title, sub, cls) { return '<div class="tile' + (cls ? ' ' + cls : '') + '"><span class="tile-big">' + n + '</span><div><b>' + title + '</b><span>' + sub + '</span></div></div>'; }

  function gestionnaire() {
    if (!S.profile || !S.profile.is_admin) return notFound();
    view.innerHTML = pageHead('Gestionnaire du site', 'Les inscrits du Permis Réussi, qui est en ligne, et toutes les actions sur leurs inscriptions.', 'F5') +
      '<div class="tiles adm-tiles" id="adm-tiles"></div>' +
      '<div class="adm-bar"><label class="search adm-search"><span class="sr-only">Rechercher un compte</span><input id="adm-q" type="search" autocomplete="off" placeholder="Rechercher : nom, e-mail, téléphone, métier" value="' + esc(ADM.q) + '"></label>' +
      '<div class="adm-tools"><span class="muted small" id="adm-sync" aria-live="polite"></span><button type="button" class="btn btn-ghost btn-sm" id="adm-refresh">Actualiser</button><button type="button" class="btn btn-ghost btn-sm" id="adm-csv">Exporter (CSV)</button></div></div>' +
      '<div class="adm-filters" id="adm-filters" role="group" aria-label="Filtrer les comptes"></div>' +
      '<div class="adm-bulk" id="adm-bulk" hidden></div>' +
      '<div class="adm-list" id="adm-list"><p class="muted">Chargement des comptes…</p></div>' +
      '<div class="acc-grid adm-foot"><section class="panel" id="adm-mailbox"></section><section class="panel"><h2>Journal des actions</h2><div id="adm-log"><p class="muted small">Chargement…</p></div></section></div>' +
      '<p class="muted small adm-more">Chaque site a ses propres inscrits : bloquer ou supprimer quelqu’un ici ne touche pas son inscription sur COLIN H-TECH. Les membres de COLIN H-TECH, les avis et le forum se gèrent dans <a href="' + esc((CFG.mainSite || '../') + 'admin.html') + '">l’administration COLIN H-TECH</a>. Les messages du salon se modèrent directement dans <a href="#salon">le salon</a>.</p>' +
      '<dialog class="adm-dlg" id="adm-dlg" aria-labelledby="adm-dlg-title"></dialog>';
    var qi = $('#adm-q'), tq = 0;
    qi.oninput = function () { clearTimeout(tq); tq = setTimeout(function () { ADM.q = qi.value.trim(); admDraw(); }, 120); };
    $('#adm-refresh').onclick = function () { admLoad(true); };
    $('#adm-csv').onclick = admCsv;
    $('#adm-filters').onclick = function (e) { var b = e.target.closest('[data-f]'); if (!b) return; ADM.filter = b.getAttribute('data-f'); admDraw(); };
    $('#adm-list').onclick = admListClick;
    $('#adm-list').onchange = function (e) {
      var c = e.target.closest('[data-pick]');
      if (c) { var id = c.getAttribute('data-pick'); if (c.checked) ADM.sel[id] = 1; else delete ADM.sel[id]; c.closest('.adm-row').classList.toggle('is-sel', c.checked); admBulk(); admAllBox(); return; }
      if (e.target.id === 'adm-all') { var on = e.target.checked; admVisible().forEach(function (x) { if (!canTouch(x)) return; if (on) ADM.sel[x.user_id] = 1; else delete ADM.sel[x.user_id]; }); admDraw(); }
    };
    $('#adm-bulk').onclick = admBulkClick;
    var dlg = $('#adm-dlg');
    dlg.addEventListener('click', function (e) { if (e.target === dlg && !ADM.busy) admClose(); });
    dlg.addEventListener('cancel', function (e) { if (ADM.busy) e.preventDefault(); });
    dlg.addEventListener('close', function () { dlg.innerHTML = ''; });
    if (ADM.loaded) { admDraw(); admMailbox(); admLog(); }
    admLoad();
    clearInterval(ADM.timer);
    ADM.timer = setInterval(function () { if (!document.hidden && $('#adm-list') && !(dlg && dlg.open)) admLoad(); }, 30000);
  }
  function admLoad(manual) {
    if (!sb) return Promise.resolve();
    var sync = $('#adm-sync'); if (manual && sync) sync.textContent = 'Actualisation…';
    return Promise.all([
      sb.rpc('permis_admin_students'),
      sb.rpc('site_admin_info', { p_site: SITE }),
      sb.from('site_admin_log').select('at, action, target_email, target_name, details').eq('site', SITE).order('at', { ascending: false }).limit(25)
    ]).then(function (r) {
      if (!$('#adm-list')) return;
      if (r[0].error) {
        $('#adm-list').innerHTML = '<p class="form-msg err">La liste des comptes n’a pas pu être chargée (' + esc(r[0].error.message || 'erreur') + '). Vérifie que le script <b>permis-admin.sql</b> a été lancé dans Supabase.</p>';
        if (sync) sync.textContent = '';
        return;
      }
      ADM.rows = r[0].data || [];
      ADM.info = (!r[1].error && r[1].data) || {};
      if (ADM.info.now) ADM.skew = new Date(ADM.info.now).getTime() - Date.now();
      ADM.log = (!r[2].error && r[2].data) || [];
      var ids = {}; ADM.rows.forEach(function (x) { ids[x.user_id] = 1; });
      Object.keys(ADM.sel).forEach(function (id) { var x = admRowOf(id); if (!ids[id] || !canTouch(x)) delete ADM.sel[id]; });
      ADM.loaded = true;
      admDraw(); admMailbox(); admLog();
    }).catch(function (e) {
      var s = $('#adm-sync'); if (s) s.textContent = 'Actualisation impossible : ' + errText(e);
      var l = $('#adm-list'); if (l && !ADM.rows.length) l.innerHTML = '<p class="form-msg err">' + esc(errText(e)) + '</p>';
    });
  }
  function admDraw() {
    if (!$('#adm-list')) return;
    var rows = ADM.rows, cnt = {}, ex = 0, pass = 0;
    FILTERS.forEach(function (f) { cnt[f[0]] = rows.filter(function (x) { return admMatch(x, f[0]); }).length; });
    rows.forEach(function (x) { ex += x.exams; pass += x.exams_passed; });
    $('#adm-tiles').innerHTML = admTile(rows.length, rows.length > 1 ? 'inscrits' : 'inscrit', 'au Permis Réussi') +
      admTile(cnt.enligne, 'en ligne', 'en ce moment', cnt.enligne ? 'is-live' : '') +
      admTile(cnt.inactifs, cnt.inactifs > 1 ? 'inactifs' : 'inactif', 'depuis plus de 30 jours', cnt.inactifs ? 'is-warn' : '') +
      admTile(ex, ex > 1 ? 'examens blancs' : 'examen blanc', ex ? pct(pass, ex) + ' % réussis' : 'aucun pour l’instant');
    $('#adm-filters').innerHTML = FILTERS.map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (ADM.filter === f[0]) + '">' + f[1] + ' <b>' + cnt[f[0]] + '</b></button>'; }).join('');
    var list = admVisible(), h = '';
    if (ADM.filter === 'inactifs' && cnt.inactifs && !Object.keys(ADM.sel).length) {
      h += '<div class="adm-callout"><p><b>' + plural(cnt.inactifs, 'compte n’a', 'comptes n’ont') + ' pas été utilisé' + (cnt.inactifs > 1 ? 's' : '') + ' depuis plus de 30 jours.</b> Tu peux ' + (cnt.inactifs > 1 ? 'les' : 'le') + ' supprimer définitivement ; chaque personne est prévenue par e-mail et peut recréer un compte à zéro.</p><button type="button" class="btn btn-ghost btn-sm" data-pickall>Sélectionner ' + (cnt.inactifs > 1 ? 'ces comptes' : 'ce compte') + '</button></div>';
    }
    if (!list.length) h += '<p class="adm-empty muted">' + (ADM.q ? 'Aucun compte ne correspond à « ' + esc(ADM.q) + ' ».' : EMPTY[ADM.filter]) + '</p>';
    else {
      h += '<div class="adm-head"><label class="adm-pick"><input type="checkbox" id="adm-all" aria-label="Tout sélectionner"></label><span class="adm-h-all" aria-hidden="true">Tout sélectionner</span><span>Élève</span><span>Contact et fiche</span><span>Progression</span><span>Activité</span><span></span></div>';
      h += list.map(admRow).join('');
    }
    $('#adm-list').innerHTML = h;
    admAllBox(); admBulk();
    var s = $('#adm-sync'); if (s) s.textContent = 'À jour à ' + new Date().toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  function admAllBox() {
    var box = $('#adm-all'); if (!box) return;
    var ids = admVisible().filter(canTouch), n = ids.filter(function (x) { return ADM.sel[x.user_id]; }).length;
    box.disabled = !ids.length; box.checked = !!ids.length && n === ids.length; box.indeterminate = n > 0 && n < ids.length;
  }
  function admRow(x) {
    var touch = canTouch(x), sel = !!ADM.sel[x.user_id], idle = idleDays(x);
    var chips = (x.is_admin ? '<span class="chip ok">Gestionnaire</span>' : '') + (x.banned ? '<span class="chip grave">Bloqué</span>' : '') +
      (!x.is_admin && !x.has_fiche ? '<span class="chip" title="La fiche élève n’a pas encore été créée : elle le sera à sa prochaine connexion.">Sans fiche</span>' : '') +
      (x.other_sites && x.other_sites.length ? '<span class="chip" title="Inscription séparée : ce qui est fait ici ne la touche pas.">Aussi sur ' + esc(x.other_sites.join(', ')) + '</span>' : '') +
      (!x.is_admin && x.has_fiche && (!x.gender || !x.phone) ? '<span class="chip" title="Genre ou téléphone manquant : la fiche lui sera demandée à sa prochaine visite.">Fiche incomplète</span>' : '') +
      (isIdle(x) && !x.banned ? '<span class="chip warn">Inactif ' + idle + ' j</span>' : '');
    var fiche = [x.gender ? (GENDERS[x.gender] || x.gender) : '', x.job || ''].filter(Boolean).join(' · ');
    return '<div class="adm-row' + (x.online ? ' is-online' : '') + (x.banned ? ' is-banned' : '') + (sel ? ' is-sel' : '') + '" data-id="' + esc(x.user_id) + '">' +
      '<label class="adm-pick">' + (touch ? '<input type="checkbox" data-pick="' + esc(x.user_id) + '"' + (sel ? ' checked' : '') + ' aria-label="Sélectionner ' + esc(x.display_name) + '">' : '') + '</label>' +
      '<span class="avatar adm-av" aria-hidden="true">' + esc(initials(x.display_name)) + '<i></i></span>' +
      '<div class="adm-who"><button type="button" class="adm-name" data-open="' + esc(x.user_id) + '">' + esc(x.display_name) + '</button>' + chips + '<span class="adm-mail">' + esc(x.email) + '</span></div>' +
      '<div class="adm-fiche">' + (x.phone ? '<a href="' + esc(telHref(x.phone)) + '">' + esc(x.phone) + '</a>' : '<span class="muted">Pas de numéro</span>') + '<span>' + (fiche ? esc(fiche) : '<span class="muted">Genre non indiqué</span>') + '</span></div>' +
      '<div class="adm-prog"><span><b>' + x.lessons + '</b>/' + C.length + ' leçons</span><span>' + plural(x.exams, 'examen', 'examens') + (x.best != null ? ' · meilleur <b>' + x.best + '</b>/50' : '') + '</span></div>' +
      '<div class="adm-when">' + seenText(x) + '<span class="muted small">inscrit le ' + fmtDate(x.signed_up) + '</span></div>' +
      '<button type="button" class="btn btn-ghost btn-sm adm-open" data-open="' + esc(x.user_id) + '">Gérer</button></div>';
  }
  function admListClick(e) {
    var o = e.target.closest('[data-open]'); if (o) { admOpen(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-pickall]')) { ADM.rows.forEach(function (x) { if (isIdle(x) && canTouch(x)) ADM.sel[x.user_id] = 1; }); admDraw(); }
  }
  function admSelected() { return ADM.rows.filter(function (x) { return ADM.sel[x.user_id] && canTouch(x); }); }
  function admBulk() {
    var bar = $('#adm-bulk'); if (!bar) return;
    var list = admSelected(); bar.hidden = !list.length; if (!list.length) { bar.innerHTML = ''; return; }
    var banned = list.filter(function (x) { return x.banned; }).length;
    bar.innerHTML = '<b>' + plural(list.length, 'compte sélectionné', 'comptes sélectionnés') + '</b>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-bulk="mail">' + ICO.send + 'Écrire un e-mail</button>' +
      (banned < list.length ? '<button type="button" class="btn btn-ghost btn-sm" data-bulk="ban">Bloquer</button>' : '') +
      (banned ? '<button type="button" class="btn btn-ghost btn-sm" data-bulk="unban">Débloquer</button>' : '') +
      '<button type="button" class="btn btn-red btn-sm" data-bulk="del">' + ICO.trash + 'Supprimer définitivement</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-bulk="clear">Annuler la sélection</button>';
  }
  function admBulkClick(e) {
    var b = e.target.closest('[data-bulk]'); if (!b) return;
    var act = b.getAttribute('data-bulk'), list = admSelected();
    if (act === 'clear') { ADM.sel = {}; admDraw(); return; }
    if (act === 'mail') {
      var addrs = list.map(function (x) { return String(x.email).replace(/[^\w.!#$%&'*+\/=?^`{|}~@-]/g, ''); });
      if (addrs.length <= 40) { location.href = 'mailto:?bcc=' + addrs.join(','); return; }
      copyText(addrs.join(', ')).then(function (ok) { toast(ok ? plural(addrs.length, 'adresse copiée', 'adresses copiées') + ' : colle-les en copie cachée dans ta messagerie.' : 'Copie impossible : utilise l’export CSV.', ok ? '' : 'err'); });
      return;
    }
    if (act === 'del') { admConfirmDelete(list); return; }
    var ban = act === 'ban', todo = list.filter(function (x) { return !!x.banned !== ban; });
    if (!todo.length) return;
    if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = (ban ? 'Confirmer le blocage (' : 'Confirmer le déblocage (') + todo.length + ')'; setTimeout(function () { if (b.isConnected) { delete b.dataset.sure; b.textContent = ban ? 'Bloquer' : 'Débloquer'; } }, 5000); return; }
    b.disabled = true;
    admSeq(todo, function (x) { return sb.rpc('site_admin_ban', { p_site: SITE, p_user: x.user_id, p_ban: ban }); }).then(function (res) {
      res.ok.forEach(function (x) { x.banned = ban; if (ban) x.online = false; });
      toast(res.ok.length ? plural(res.ok.length, ban ? 'accès bloqué' : 'accès rétabli', ban ? 'accès bloqués' : 'accès rétablis') + '.' : 'Aucune inscription modifiée.', res.fail.length ? 'warn' : '');
      ADM.sel = {}; admDraw(); admLoad();
    });
  }
  /* Exécute une action compte par compte (jamais en parallèle) */
  function admSeq(list, fn, onStep) {
    var ok = [], fail = [], data = [];
    return list.reduce(function (p, x, i) {
      return p.then(function () {
        if (onStep) onStep(i, list.length);
        return Promise.resolve(fn(x)).then(function (r) { if (r && r.error) fail.push([x, r.error]); else { ok.push(x); data.push(r ? r.data : null); } }, function (err) { fail.push([x, err]); });
      });
    }, Promise.resolve()).then(function () { return { ok: ok, fail: fail, data: data }; });
  }

  /* ---------- Fiche détaillée d'un compte ---------- */
  function admShow(html) {
    var d = $('#adm-dlg'); if (!d) return null;
    d.innerHTML = '<button type="button" class="adm-x" data-close aria-label="Fermer">×</button>' + html;
    $$('[data-close]', d).forEach(function (b) { b.onclick = admClose; });
    if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    return d;
  }
  function admClose() { var d = $('#adm-dlg'); if (!d) return; if (d.close) d.close(); else d.removeAttribute('open'); d.innerHTML = ''; }
  function admOpen(id, note) {
    var x = admRowOf(id); if (!x) return;
    var touch = canTouch(x), wa = waNumber(x.phone);
    var h = '<header class="adm-dlg-head"><span class="avatar adm-av' + (x.online ? ' on' : '') + '" aria-hidden="true">' + esc(initials(x.display_name)) + '<i></i></span><div><h2 id="adm-dlg-title">' + esc(x.display_name) + '</h2><p>' + seenText(x) + (x.banned ? ' <span class="chip grave">Bloqué</span>' : '') + (x.is_admin ? ' <span class="chip ok">Gestionnaire</span>' : '') + '</p></div></header>';
    h += '<div class="adm-contact"><a class="btn btn-ghost btn-sm" href="mailto:' + esc(x.email) + '">Écrire un e-mail</a>' +
      (x.phone ? '<a class="btn btn-ghost btn-sm" href="' + esc(telHref(x.phone)) + '">Appeler</a>' : '') +
      (wa ? '<a class="btn btn-ghost btn-sm" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</div>';
    h += '<dl class="adm-facts">' +
      '<div><dt>E-mail</dt><dd>' + esc(x.email) + (x.confirmed ? '' : ' <span class="chip">non confirmé</span>') + '</dd></div>' +
      '<div><dt>Téléphone</dt><dd>' + (x.phone ? esc(x.phone) : '<span class="muted">non indiqué</span>') + '</dd></div>' +
      '<div><dt>Genre</dt><dd>' + (x.gender ? esc(GENDERS[x.gender] || x.gender) : '<span class="muted">non indiqué</span>') + '</dd></div>' +
      '<div><dt>Métier</dt><dd>' + (x.job ? esc(x.job) : '<span class="muted">non indiqué</span>') + '</dd></div>' +
      '<div><dt>Région</dt><dd>' + (REGIONS[x.region] || '<span class="muted">–</span>') + (x.goal_date ? ' · examen visé le ' + fmtDate(x.goal_date) : '') + '</dd></div>' +
      '<div><dt>Inscrit au Permis Réussi le</dt><dd>' + fmtDate(x.signed_up, true) + '</dd></div>' +
      '<div><dt>Autres sites</dt><dd>' + (x.other_sites && x.other_sites.length ? esc(x.other_sites.join(', ')) + ' <span class="muted">(inscription séparée)</span>' : '<span class="muted">aucun</span>') + '</dd></div>' +
      '<div><dt>Dernière connexion (tous sites)</dt><dd>' + (x.last_sign_in ? fmtDate(x.last_sign_in, true) : '–') + '</dd></div>' +
      '<div><dt>Dernière activité</dt><dd>' + fmtDate(x.last_active, true) + (idleDays(x) >= 1 ? ' (' + plural(idleDays(x), 'jour', 'jours') + ')' : '') + '</dd></div>' +
      '<div><dt>Progression</dt><dd>' + x.lessons + '/' + C.length + ' leçons · ' + plural(x.series, 'série', 'séries') + ' · ' + plural(x.exams, 'examen blanc', 'examens blancs') + (x.exams ? ' (' + x.exams_passed + ' réussi' + (x.exams_passed > 1 ? 's' : '') + ', meilleur ' + x.best + '/50)' : '') + '</dd></div>' +
      '<div><dt>Salon</dt><dd>' + plural(x.messages, 'message', 'messages') + '</dd></div></dl>';
    h += '<details class="adm-sub" id="adm-hist-d"><summary>Derniers résultats</summary><div id="adm-hist"><p class="muted small">Chargement…</p></div></details>';
    h += '<details class="adm-sub"><summary>Modifier la fiche</summary><form class="form" id="adm-edit" novalidate>' +
      '<label class="fld" for="ae-name"><span>Pseudo <em>(le même sur tous les sites)</em></span><input id="ae-name" minlength="2" maxlength="40" value="' + esc(x.display_name) + '"></label>' +
      ficheFields('ae', x) +
      '<div class="fld-row"><label class="fld" for="ae-region"><span>Région de l’examen</span><select id="ae-region">' + Object.keys(REGIONS).map(function (k) { return '<option value="' + k + '"' + ((x.region || 'wallonie') === k ? ' selected' : '') + '>' + REGIONS[k] + '</option>'; }).join('') + '</select></label>' +
      '<label class="fld" for="ae-date"><span>Date d’examen visée</span><input id="ae-date" type="date" value="' + esc(x.goal_date || '') + '"></label></div>' +
      '<p class="form-msg" aria-live="polite"></p><button class="btn btn-primary btn-sm" type="submit">Enregistrer la fiche</button></form></details>';
    if (touch) {
      h += '<div class="adm-actions"><button type="button" class="btn btn-ghost btn-sm" data-act="reset">Envoyer un lien pour changer le mot de passe</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="' + (x.banned ? 'unban' : 'ban') + '">' + (x.banned ? 'Rétablir l’accès' : 'Bloquer l’accès au Permis Réussi') + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm danger" data-act="del">' + ICO.trash + 'Supprimer définitivement</button></div>';
    } else {
      h += '<p class="muted small">' + (x.user_id === S.user.id ? 'C’est ton compte : il ne peut pas être bloqué ni supprimé d’ici.' : 'Compte gestionnaire : il ne peut pas être bloqué ni supprimé d’ici.') + '</p>';
    }
    h += '<p class="form-msg' + (note ? ' ok' : '') + '" id="adm-dlg-msg" aria-live="polite">' + esc(note || '') + '</p>';
    var d = admShow(h); if (!d) return;
    $('#adm-hist-d').addEventListener('toggle', function once() { if (!this.open) return; this.removeEventListener('toggle', once); admHistory(x.user_id); });
    var f = $('#adm-edit');
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var name = $('#ae-name').value.trim(), g = $('input[name="ae-gender"]:checked', f), tel = $('#ae-tel').value.trim().replace(/\s+/g, ' '), job = $('#ae-job').value.trim().replace(/\s+/g, ' ');
      if (name.length < 2) return formMsg(f, 'Le pseudo doit faire au moins 2 caractères.', 'err');
      var digits = tel.replace(/\D/g, '');
      if (tel && (digits.length < 8 || digits.length > 15 || !/^\+?[0-9][0-9 .\/()-]{6,22}$/.test(tel))) return formMsg(f, 'Numéro de téléphone non valide.', 'err');
      busy(f, true, 'Enregistrement…');
      var fi = { p_user: x.user_id, p_name: name, p_gender: g ? g.value : null, p_phone: tel || null, p_job: job ? job.slice(0, 80) : null, p_region: $('#ae-region').value, p_goal: $('#ae-date').value || null };
      sb.rpc('permis_admin_update', fi).then(function (r) {
        busy(f, false);
        if (r.error) return formMsg(f, r.error.message || errText(r.error), 'err');
        Object.assign(x, { display_name: name, gender: fi.p_gender, phone: fi.p_phone, job: fi.p_job, region: fi.p_region, goal_date: fi.p_goal, has_fiche: true });
        if (x.user_id === S.user.id) { S.profile.display_name = name; S.student = Object.assign(S.student || {}, { gender: fi.p_gender, phone: fi.p_phone, job: fi.p_job, region: fi.p_region, goal_date: fi.p_goal }); renderHeader(); setNav('gestionnaire'); }
        admDraw(); admOpen(x.user_id, 'Fiche enregistrée.'); admLoad();
      }, function (err) { busy(f, false); formMsg(f, errText(err), 'err'); });
    };
    $$('[data-act]', d).forEach(function (b) {
      b.onclick = function () {
        var act = b.getAttribute('data-act'), msg = $('#adm-dlg-msg');
        if (act === 'del') { admConfirmDelete([x]); return; }
        if (act === 'reset') {
          b.disabled = true;
          sb.auth.resetPasswordForEmail(x.email, { redirectTo: CFG.siteUrl }).then(function (r) {
            b.disabled = false;
            if (r.error) { msg.className = 'form-msg err'; msg.textContent = errText(r.error); return; }
            msg.className = 'form-msg ok'; msg.textContent = 'Lien envoyé à ' + x.email + '. Le mot de passe est le même sur tous les sites où la personne est inscrite.';
          });
          return;
        }
        var ban = act === 'ban';
        if (ban && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Confirmer : bloquer ' + x.display_name; setTimeout(function () { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Bloquer l’accès au Permis Réussi'; } }, 5000); return; }
        b.disabled = true;
        sb.rpc('site_admin_ban', { p_site: SITE, p_user: x.user_id, p_ban: ban }).then(function (r) {
          b.disabled = false;
          if (r.error) { msg.className = 'form-msg err'; msg.textContent = r.error.message || errText(r.error); return; }
          x.banned = ban; if (ban) x.online = false;
          admDraw(); admOpen(x.user_id, ban ? 'Accès bloqué : la personne est déconnectée du Permis Réussi et ne peut plus y entrer. Son inscription sur les autres sites n’est pas touchée.' : 'Accès rétabli : la personne peut de nouveau utiliser Le Permis Réussi.'); admLoad();
        });
      };
    });
  }
  function admHistory(id) {
    var box = $('#adm-hist'); if (!box) return;
    sb.from('permis_results').select('created_at, kind, theme, score, total, grave, passed').eq('user_id', id).order('created_at', { ascending: false }).limit(20).then(function (r) {
      if (!$('#adm-hist')) return;
      if (r.error) { box.innerHTML = '<p class="form-msg err">' + esc(errText(r.error)) + '</p>'; return; }
      var rows = r.data || [];
      if (!rows.length) { box.innerHTML = '<p class="muted small">Aucun exercice ni examen blanc pour l’instant.</p>'; return; }
      box.innerHTML = '<div class="tbl-wrap"><table class="tbl"><tr><th>Date</th><th>Activité</th><th>Score</th><th></th></tr>' + rows.map(function (x) {
        var what = KIND[x.kind] || x.kind; if (x.kind === 'theme' && lesson(x.theme)) what += ' · ' + esc(lesson(x.theme).title);
        return '<tr><td>' + fmtDate(x.created_at, true) + '</td><td>' + what + '</td><td><b>' + x.score + '</b>/' + x.total + (x.grave ? ' · ' + plural(x.grave, 'faute grave', 'fautes graves') : '') + '</td><td>' + (x.kind === 'examen' ? (x.passed ? '<span class="chip ok">Réussi</span>' : '<span class="chip grave">Échoué</span>') : '') + '</td></tr>';
      }).join('') + '</table></div>';
    });
  }

  /* ---------- Suppression définitive (un ou plusieurs comptes) ---------- */
  function admConfirmDelete(list) {
    list = list.filter(canTouch); if (!list.length) return;
    var many = list.length > 1, auto = !!ADM.info.mail_auto;
    var h = '<h2 id="adm-dlg-title">' + (many ? 'Supprimer définitivement ' + list.length + ' inscriptions' : 'Supprimer définitivement l’inscription de ' + esc(list[0].display_name)) + '</h2>' +
      '<ul class="adm-dl">' + list.map(function (x) { return '<li><b>' + esc(x.display_name) + '</b> <span class="muted">' + esc(x.email) + '</span>' + (isIdle(x) ? ' <span class="chip warn">inactif ' + idleDays(x) + ' j</span>' : '') + '</li>'; }).join('') + '</ul>' +
      '<div class="attention"><p><b>C’est irréversible.</b> Tout ce qui concerne Le Permis Réussi est effacé : inscription, fiche, progression, résultats et messages du salon. Son inscription sur COLIN H-TECH n’est pas touchée ; si elle n’est inscrite sur aucun autre site, son compte est supprimé entièrement. Pour revenir, la personne devra se réinscrire en partant de zéro.</p></div>' +
      '<label class="check" for="adm-notify"><input id="adm-notify" type="checkbox" checked> <span>Prévenir par e-mail ' + (auto ? '<em class="muted">(envoi automatique)</em>' : '<em class="muted">(le message sera prêt dans ta messagerie)</em>') + '</span></label>' +
      '<label class="fld" for="adm-confirm"><span>Pour confirmer, écris <b>SUPPRIMER</b></span><input id="adm-confirm" autocomplete="off" spellcheck="false"></label>' +
      '<div class="adm-dlg-actions"><button type="button" class="btn btn-ghost" data-close>Annuler</button><button type="button" class="btn btn-red" id="adm-go" disabled>' + ICO.trash + 'Supprimer définitivement</button></div>' +
      '<p class="form-msg" id="adm-dlg-msg" aria-live="polite"></p>';
    var d = admShow(h); if (!d) return;
    var inp = $('#adm-confirm'), go = $('#adm-go'), msg = $('#adm-dlg-msg');
    inp.oninput = function () { go.disabled = inp.value.trim().toUpperCase() !== 'SUPPRIMER'; };
    setTimeout(function () { try { inp.focus(); } catch (e) { } }, 50);
    go.onclick = function () {
      var notify = $('#adm-notify').checked;
      go.disabled = true; inp.disabled = true; $$('[data-close]', d).forEach(function (b) { b.disabled = true; });
      ADM.busy = true;
      admSeq(list, function (x) { return sb.rpc('site_admin_delete', { p_site: SITE, p_user: x.user_id, p_notify: notify }); }, function (i, n) { msg.className = 'form-msg'; msg.textContent = 'Suppression ' + (i + 1) + ' sur ' + n + '…'; }).then(function (res) {
        ADM.busy = false;
        var gone = {}; res.ok.forEach(function (x) { gone[x.user_id] = 1; delete ADM.sel[x.user_id]; });
        ADM.rows = ADM.rows.filter(function (x) { return !gone[x.user_id]; });
        admDraw();
        admDeleted(res.data.filter(Boolean), res.fail, notify);
        admLoad();
      });
    };
  }
  function admDeleted(done, fail, notify) {
    var mailed = done.filter(function (m) { return m.mailed; }), todo = notify ? done.filter(function (m) { return !m.mailed; }) : [];
    var whole = done.filter(function (m) { return m.account_deleted; }).length;
    var h = '<h2 id="adm-dlg-title">' + (done.length ? plural(done.length, 'inscription supprimée', 'inscriptions supprimées') : 'Aucune inscription supprimée') + '</h2>';
    if (done.length) h += '<p class="muted">' + (whole === done.length ? (done.length > 1 ? 'Ces personnes n’étaient inscrites sur aucun autre site : leurs comptes sont supprimés entièrement.' : 'Cette personne n’était inscrite sur aucun autre site : son compte est supprimé entièrement.')
      : whole ? plural(whole, 'compte supprimé entièrement', 'comptes supprimés entièrement') + ' ; les autres restent inscrits sur leurs autres sites.' : (done.length > 1 ? 'Ces personnes restent inscrites sur leurs autres sites.' : 'Cette personne reste inscrite sur ses autres sites.')) + '</p>';
    if (fail.length) h += '<div class="form-msg err">' + fail.map(function (f) { return esc(f[0].display_name) + ' : ' + esc((f[1] && f[1].message) || errText(f[1])); }).join('<br>') + '</div>';
    if (mailed.length) h += '<p class="form-msg ok">E-mail envoyé automatiquement à ' + plural(mailed.length, 'personne', 'personnes') + '.</p>';
    if (todo.length) h += admMailPrep(todo);
    else if (!notify && done.length) h += '<p class="muted">Aucun e-mail n’a été envoyé.</p>';
    h += '<div class="adm-dlg-actions"><button type="button" class="btn btn-primary" data-close>Terminé</button></div>';
    var d = admShow(h); if (!d) return;
    $$('[data-copy]', d).forEach(function (b) {
      b.onclick = function () {
        var txt = b.getAttribute('data-copy') === 'addr' ? todo.map(function (m) { return m.email; }).join(', ') : (function (t) { return t.subject + '\n\n' + t.body; })(mailText(todo));
        copyText(txt).then(function (ok) { var o = b.textContent; b.textContent = ok ? 'Copié' : 'Copie impossible'; setTimeout(function () { b.textContent = o; }, 1800); });
      };
    });
  }
  function mailText(list) {
    var allIdle = list.every(function (m) { return m.idle_days >= IDLE_DAYS; });
    var hello = list.length === 1 ? 'Bonjour ' + list[0].name + ',' : 'Bonjour,';
    var why = allIdle ? 'Ton compte Le Permis Réussi n’a pas été utilisé depuis plus d’un mois. Comme prévu dans nos conditions d’utilisation, il a été supprimé définitivement, avec ta progression et tes résultats.'
      : 'Ton compte Le Permis Réussi a été supprimé définitivement par le gestionnaire du site, avec ta progression et tes résultats.';
    return { subject: 'Ton compte Le Permis Réussi a été supprimé', body: hello + '\n\n' + why + '\n\nTu peux te réinscrire gratuitement quand tu veux, en repartant de zéro :\n' + (CFG.siteUrl || '') + '#inscription\n\nBonne route,\nLe gestionnaire du site – Le Permis Réussi' };
  }
  function admMailPrep(list) {
    var t = mailText(list), enc = encodeURIComponent, addr = function (m) { return String(m.email).replace(/[^\w.!#$%&'*+\/=?^`{|}~@-]/g, ''); }, links = [];
    if (list.length === 1) links.push('mailto:' + addr(list[0]) + '?subject=' + enc(t.subject) + '&body=' + enc(t.body));
    else for (var i = 0; i < list.length; i += 25) links.push('mailto:?bcc=' + list.slice(i, i + 25).map(addr).join(',') + '&subject=' + enc(t.subject) + '&body=' + enc(t.body));
    return '<section class="adm-mailprep"><h3>Prévenir ' + (list.length > 1 ? 'les ' + list.length + ' personnes' : esc(list[0].name)) + ' par e-mail</h3>' +
      '<p>Le message est prêt. Ouvre-le dans ta messagerie et clique sur <b>Envoyer</b>.' + (list.length > 1 ? ' Les adresses sont en copie cachée : personne ne voit celle des autres.' : '') + '</p>' +
      '<div class="adm-mail-btns">' + links.map(function (href, k) { return '<a class="btn btn-primary btn-sm" href="' + esc(href) + '">' + ICO.send + 'Ouvrir le message' + (links.length > 1 ? ' ' + (k + 1) + '/' + links.length : '') + '</a>'; }).join('') +
      '<button type="button" class="btn btn-ghost btn-sm" data-copy="addr">Copier ' + (list.length > 1 ? 'les adresses' : 'l’adresse') + '</button><button type="button" class="btn btn-ghost btn-sm" data-copy="msg">Copier le message</button></div>' +
      '<details class="adm-sub"><summary>Voir le message</summary><pre class="adm-msg">' + esc('Objet : ' + t.subject + '\n\n' + t.body) + '</pre></details></section>';
  }
  function copyText(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).then(function () { return true; }, function () { return legacyCopy(txt); });
    return Promise.resolve(legacyCopy(txt));
  }
  function legacyCopy(txt) {
    var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    (document.querySelector('dialog[open]') || document.body).appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) { } ta.remove(); return ok;
  }

  /* ---------- E-mails, journal, export ---------- */
  function admMailbox() {
    var el = $('#adm-mailbox'); if (!el) return;
    el.innerHTML = '<h2>E-mails de suppression</h2>' + (ADM.info.mail_auto
      ? '<p><span class="chip ok">Envoi automatique activé</span></p><p class="muted small">Chaque compte supprimé reçoit un e-mail personnalisé qui l’invite à recréer un compte s’il le souhaite.</p>'
      : '<p><span class="chip">Envoi depuis ta messagerie</span></p><p class="muted small">Après une suppression, le message est prêt et s’ouvre dans ta messagerie : il te reste à cliquer sur Envoyer.</p>' +
        '<details class="adm-sub"><summary>Activer l’envoi automatique</summary><ol class="adm-steps"><li>Dans <b>Brevo</b> : SMTP &amp; API, onglet <b>Clés API</b>, puis <b>Générer une nouvelle clé API</b>. Copie la clé.</li><li>Dans <b>Supabase</b> : Integrations, <b>Vault</b>, <b>Add new secret</b>. Nom : <code>brevo_api_key</code>. Valeur : ta clé.</li><li>Dans <b>Supabase</b> : Database, <b>Extensions</b>, active <b>pg_net</b>.</li></ol><p class="muted small">La clé reste dans le coffre-fort de Supabase : elle n’apparaît jamais sur le site. Recharge ensuite cette page : l’envoi automatique s’affiche comme activé.</p></details>');
  }
  function admLog() {
    var el = $('#adm-log'); if (!el) return;
    if (!ADM.log.length) { el.innerHTML = '<p class="muted small">Aucune action pour l’instant. Les blocages, suppressions et modifications de fiche apparaîtront ici.</p>'; return; }
    el.innerHTML = '<ul class="adm-log">' + ADM.log.map(function (l) {
      var dt = l.details || {}, extra = l.action === 'supprimer' ? (dt.inactif_jours >= IDLE_DAYS ? ' · inactif ' + dt.inactif_jours + ' j' : '') + (dt.email_auto ? ' · e-mail envoyé' : '') : '';
      return '<li><time datetime="' + esc(l.at) + '">' + fmtDate(l.at, true) + '</time><span>' + (LOG_LBL[l.action] || esc(l.action)) + ' : <b>' + esc(l.target_name || '') + '</b> <span class="muted">' + esc(l.target_email || '') + extra + '</span></span></li>';
    }).join('') + '</ul>';
  }
  function admCsv() {
    var rows = admVisible();
    if (!rows.length) { toast('Aucun compte à exporter avec ce filtre.', 'warn'); return; }
    var cell = function (v) { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return /[";\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var lines = [['Pseudo', 'E-mail', 'Genre', 'Téléphone', 'Métier', 'Région', 'Examen visé', 'Inscrit le', 'Dernière activité', 'En ligne', 'Bloqué', 'Leçons', 'Examens blancs', 'Réussis', 'Meilleur score'].map(cell).join(';')];
    rows.forEach(function (x) {
      lines.push([cell(x.display_name), cell(x.email), cell(GENDERS[x.gender] || ''), x.phone ? '"=""' + String(x.phone).replace(/[^\d +.\/()-]/g, '') + '"""' : '', cell(x.job || ''), cell(REGIONS[x.region] || ''), cell(x.goal_date || ''),
        cell(fmtDate(x.signed_up)), cell(fmtDate(x.last_active, true)), x.online ? 'oui' : 'non', x.banned ? 'oui' : 'non', x.lessons, x.exams, x.exams_passed, x.best == null ? '' : x.best].join(';'));
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = 'comptes-permis-reussi-' + todayISO() + '.csv';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  /* =====================================================================
     Informations : démarches, nouveautés, pages légales
     ===================================================================== */
  function demarches() {
    var h = '<article class="read">' + pageHead('Les démarches', 'Comment se passe le permis B, de la théorie à l’examen pratique.', 'F5');
    h += '<h2>1. L’examen théorique</h2><ul><li>À partir de <b>17 ans</b>, dans un centre d’examen agréé de ta région.</li><li><b>50 questions</b> à choix multiple sur ordinateur, avec <b>15 secondes maximum</b> par question (environ 30 minutes au total).</li><li>Il faut <b>41/50</b> pour réussir : une erreur retire 1 point, une <b>faute grave retire 5 points</b>. Les fautes graves correspondent aux infractions du 3<sup>e</sup> ou du 4<sup>e</sup> degré et aux excès de vitesse.</li><li>L’examen porte sur le code de la route et sur ton aptitude à <b>prévenir le danger</b> : vigilance, conduite défensive, temps de réaction, effets de l’alcool, des drogues, des médicaments et de la fatigue.</li><li>En Wallonie, il coûte <b>16 €</b> à chaque passage. Après <b>deux échecs</b>, des cours en auto-école sont obligatoires avant de le repasser.</li><li>La réussite reste valable <b>3 ans</b>.</li></ul>';
    h += '<h2>2. Apprendre à conduire</h2><p>Une fois la théorie réussie, tu choisis ta filière :</p><ul><li><b>Auto-école</b> : au moins 20 heures de cours, puis un permis provisoire valable 18 mois.</li><li><b>Filière libre</b> : tu apprends avec un ou deux guides qui ont le permis depuis au moins 8 ans, après une séance d’information de 3 heures. Le permis provisoire est valable 36 mois.</li></ul><p>Avec un permis provisoire : plaque « L », deuxième rétroviseur intérieur, pas de conduite la nuit de 22 h à 6 h les vendredis, samedis, dimanches, veilles de jours fériés et jours fériés, pas de remorque ni de conduite à l’étranger.</p>';
    h += '<h2>3. L’examen pratique</h2><ul><li>À partir de <b>18 ans</b>, après au moins 3 mois et 1 500 km de conduite avec le permis provisoire (filière libre et auto-école).</li><li>Il comprend un test de perception des risques (s’il n’est pas déjà fait), des vérifications du véhicule, des manœuvres et un parcours sur route.</li></ul>';
    h += '<div class="info">Les règles et les tarifs changent régulièrement et diffèrent selon la région : vérifie toujours sur le site officiel avant de t’inscrire. Depuis le 1<sup>er</sup> janvier 2026, la théorie et la pratique se passent dans la même région.</div>';
    h += '<p class="muted small">Sources consultées le 30 novembre 2026 : <a href="https://www.wallonie.be/fr/demarches/passer-le-permis-de-conduire-theorique-categorie-b" target="_blank" rel="noopener">Wallonie.be</a>, <a href="https://www.touring.be/fr/node/2602" target="_blank" rel="noopener">Touring</a>, <a href="https://www.test-achats.be/mobilite/autos/dossier/passer-permis-de-conduire-wallonie" target="_blank" rel="noopener">Test-Achats</a>.</p>';
    h += S.user ? '<div class="actions"><a class="btn btn-red" href="#examen">Passer un examen blanc</a></div>' : '<div class="actions"><a class="btn btn-yellow" href="#inscription">Créer mon compte gratuit</a></div>';
    view.innerHTML = h + '</article>';
  }
  function nouveautes() {
    var h = '<article class="read">' + pageHead('Nouveautés du code', 'Contenu vérifié en décembre 2026 avec le Code de la route belge (texte consolidé au 30 octobre 2026).', 'A51');
    h += '<h2>Ce qui a changé récemment</h2><ul>';
    ['Contrôle d’alcool : plus de délai d’attente de 15 minutes avant de souffler.', 'Dès 0,22 mg/l d’air expiré : interdiction de conduire de 12 heures, et retrait immédiat du permis possible.', 'Dépasser un cycliste : au moins 1 m en agglomération, 1,5 m hors agglomération.', 'Bruxelles : 30 km/h par défaut en agglomération (depuis 2021).', 'Couloir de secours obligatoire quand une file se forme (article 9.8).', 'Théorie et pratique dans la même région (depuis le 1er janvier 2026).'].forEach(function (t) { h += '<li>' + t + '</li>'; });
    h += '</ul><h2>Ce qui changera le 1<sup>er</sup> juin 2027</h2><p>Le nouveau Code de la voie publique (fédéral, avec les codes de Bruxelles, de Flandre et de Wallonie) entrera en vigueur le 1<sup>er</sup> juin 2027, avec plus de 45 panneaux et symboles nouveaux ou modernisés. Jusqu’au 31 mai 2027, ce sont les règles actuelles qui s’appliquent, à l’examen aussi : ce sont celles de ce site.</p><p>Les cours et les questions seront mis à jour avant le 1<sup>er</sup> juin 2027, à partir des textes officiels.</p>';
    h += '<h2>Mises à jour du site</h2><ul><li><b>Décembre 2026</b> : les 34 leçons ont été relues article par article avec le texte officiel. Erreurs corrigées (par exemple les limitations de vitesse à Bruxelles et sur les routes à chaussée centrale, les panneaux A27 et A29, le retrait immédiat du permis), questions ajoutées, et une base légale sous chaque leçon.</li></ul>';
    h += '<p class="muted small">Sources : <a href="' + CODE_URL + '" target="_blank" rel="noopener">Code de la route</a> et <a href="' + LOI_URL + '" target="_blank" rel="noopener">loi relative à la police de la circulation routière</a> (codedelaroute.be), <a href="https://be.brussels/fr/transport-mobilite/securite-routiere/code-de-la-route" target="_blank" rel="noopener">be.brussels</a>, Wallonie.be. Panneaux : modèles officiels. Photos : Wikimedia Commons, voir <a href="#credits">Crédits</a>.</p></article>';
    view.innerHTML = h;
  }
  function legal(which) {
    var main = esc(CFG.mainSite || '#'), contact = esc(CFG.contact || '#');
    var pages = {
      mentions: ['Mentions légales', '<h2>Éditeur</h2><p>Le Permis Réussi est un service de <a href="' + main + '">COLIN H-TECH</a> (Belgique). Contact : <a href="' + contact + '">formulaire de contact</a>.</p><h2>Hébergement</h2><p>Site : GitHub Pages (GitHub, Inc.). Comptes et données des élèves : Supabase, serveurs situés dans l’Union européenne (Irlande). E-mails du service : Brevo.</p><h2>Contenus</h2><p>Les cours et les questions sont la propriété de COLIN H-TECH ; toute reproduction sans autorisation est interdite. Les panneaux reproduisent les modèles officiels du Code de la route (fichiers du domaine public, Wikimedia Commons). Les photos proviennent de Wikimedia Commons, sous licences libres : auteurs et licences sur la page <a href="#credits">Crédits</a>. Les questions sont des questions d’entraînement originales : elles ne reproduisent pas les questions officielles de l’examen.</p>'],
      confidentialite: ['Confidentialité', '<p>Nous collectons uniquement ce qui est nécessaire au fonctionnement de ton espace élève et à ton suivi par le gestionnaire du site.</p><h2>Données enregistrées</h2><ul><li><b>Compte</b> : adresse e-mail, mot de passe (chiffré, jamais visible), pseudo.</li><li><b>Fiche élève</b> : genre, numéro de téléphone, métier (facultatif), région et date d’examen visée (facultative).</li><li><b>Activité</b> : date de ta dernière visite et présence en ligne (page ouverte ou non).</li><li><b>Progression</b> : leçons terminées, résultats des exercices et des examens blancs.</li><li><b>Salon</b> : tes messages, visibles par les élèves connectés et le gestionnaire du site.</li></ul><h2>À quoi elles servent</h2><p>Ta fiche et ton activité permettent au gestionnaire du site (COLIN H-TECH) de suivre ta préparation et de te contacter au sujet de ta formation (par e-mail, téléphone ou WhatsApp). Elles ne servent à rien d’autre.</p><h2>Une inscription par site</h2><p>Ton inscription au Permis Réussi est séparée de celle des autres sites COLIN H-TECH : elle peut être bloquée ou supprimée sans toucher aux autres, et inversement. Si tu utilises la même adresse e-mail sur plusieurs de ces sites, ton mot de passe et ton pseudo y sont les mêmes.</p><h2>Qui y a accès</h2><p>Toi seul vois ta fiche, ta progression et tes résultats, ainsi que le gestionnaire du site. Les autres élèves ne voient que ton pseudo et tes messages dans le salon. Tes données ne sont ni vendues ni utilisées pour de la publicité.</p><h2>Conservation et droits</h2><p>Tes données sont conservées tant que ton compte existe. Un compte inutilisé pendant plus d’un mois peut être supprimé définitivement, avec toutes ses données ; tu en es prévenu par e-mail et tu peux recréer un compte à tout moment. Tu peux corriger ta fiche et effacer ta progression depuis « Mon compte », et demander la suppression de ton compte via la <a href="' + contact + '">page contact</a> (sous 30 jours). Conformément au RGPD, tu peux aussi demander l’accès à tes données ou leur rectification.</p><h2>Stockage local</h2><p>Le site garde sur ton appareil ta session de connexion et quelques préférences (chronomètre, voix, famille de panneaux). Aucun cookie publicitaire.</p>'],
      conditions: ['Conditions d’utilisation', '<h2>Le service</h2><p>Le Permis Réussi est une plateforme d’entraînement à l’examen théorique du permis B en Belgique, en version de démonstration jusqu’à son ouverture complète en 2027. L’accès est gratuit pendant cette phase ; les fonctions peuvent évoluer.</p><h2>Ton compte</h2><p>Ton compte est personnel. Garde ton mot de passe secret. Le gestionnaire du site peut bloquer ou supprimer ton inscription en cas d’abus ; tes inscriptions sur les autres sites COLIN H-TECH ne sont pas concernées.</p><h2>Comptes inactifs</h2><p>Un compte qui n’est pas utilisé pendant plus d’un mois peut être supprimé définitivement, avec sa progression et ses résultats. Tu en es prévenu par e-mail, et tu peux recréer un compte gratuitement à tout moment, en repartant de zéro.</p><h2>Le salon</h2><p>Reste respectueux, pas de publicité ni de données personnelles. Le formateur peut masquer ou supprimer un message.</p><h2>Limites</h2><p>Les contenus sont rédigés avec soin d’après le code de la route belge, mais seuls les textes officiels font foi. Le site ne remplace pas une auto-école ni l’examen officiel.</p>']
    };
    var pg = pages[which];
    view.innerHTML = '<article class="read">' + pageHead(pg[0], 'Le Permis Réussi · ' + esc(CFG.edition || ''), 'F5') + pg[1] + '<p class="muted small">Dernière mise à jour : 1er décembre 2026.</p></article>';
  }
  function creditsPage() {
    var h = '<article class="read">' + pageHead('Crédits photos et panneaux', 'D’où viennent les images du site.', 'F87');
    h += '<h2>Les panneaux</h2><p>Les panneaux affichés sont les modèles officiels du Code de la route belge. Les fichiers viennent de <a href="https://commons.wikimedia.org/wiki/Category:Diagrams_of_road_signs_of_Belgium" target="_blank" rel="noopener">Wikimedia Commons</a> et sont dans le <b>domaine public</b>. Chaque image du catalogue renvoie à son fichier d’origine.</p>';
    h += '<h2>Les photos</h2><p>Toutes les photos sont de vraies photos, publiées sur Wikimedia Commons par leurs auteurs sous licence libre. Elles sont affichées sans modification, avec le nom de l’auteur et la licence.</p><ul class="credits">';
    var P = window.PHOTOS ? PHOTOS.list : {};
    Object.keys(P).forEach(function (k) { h += '<li>' + PHOTOS.img(k, '120px', 'credit-thumb') + '<span><b>' + esc(P[k][5]) + '</b><br>' + PHOTOS.credit(k) + '</span></li>'; });
    h += '</ul><p class="muted small">Un auteur souhaite une correction ou le retrait d’une photo ? Écris-nous via le <a href="' + esc(CFG.contact || '#') + '">formulaire de contact</a>.</p></article>';
    view.innerHTML = h;
  }
  function notFound() { view.innerHTML = '<div class="read"><h1>Page introuvable</h1><p><a href="#' + (S.user ? 'tableau-de-bord' : 'accueil') + '">Retour à l’accueil</a></p></div>'; }

  /* =====================================================================
     Chargement des contenus (après connexion) et routeur
     ===================================================================== */
  var CONTENT = ['js/content1.js', 'js/content2.js', 'js/content3.js', 'js/content4.js', 'js/questions-plus.js'];
  var contentP = null;
  function loadContent() {
    if (contentP) return contentP;
    var v = (document.querySelector('script[src*="app.js"]') || {}).src || '';
    var q = (v.split('?')[1] || '');
    contentP = CONTENT.reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (res) { var s = document.createElement('script'); s.src = src + (q ? '?' + q : ''); s.onload = res; s.onerror = res; document.body.appendChild(s); });
      });
    }, Promise.resolve()).then(function () { buildBank(); S.contentLoaded = true; });
    return contentP;
  }
  var PUBLIC = { accueil: 1, connexion: 1, inscription: 1, 'mot-de-passe-oublie': 1, 'nouveau-mot-de-passe': 1, demarches: 1, nouveautes: 1, mentions: 1, confidentialite: 1, conditions: 1, credits: 1 };
  var GUEST_ONLY = { accueil: 1, connexion: 1, inscription: 1, 'mot-de-passe-oublie': 1 };
  function go(name) { if (location.hash === '#' + name) route(); else location.hash = '#' + name; }
  function cleanup() { clearInterval(timerId); clearInterval(ADM.timer); ADM.timer = 0; var dl = $('#adm-dlg'); if (dl && dl.open && dl.close) dl.close(); hush(); keyHandler = null; closeChat(); document.body.classList.remove('focus', 'in-exam'); }
  document.addEventListener('keydown', function (e) { if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '')) keyHandler(e); });
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    if (/access_token=|error_description=|type=recovery|refresh_token=/.test(h)) return;
    if (!S.ready) return;
    cleanup();
    var name = h || (S.user ? 'tableau-de-bord' : 'accueil');
    if (name === 'formateur') { location.replace('#gestionnaire'); return; } // ancien lien
    var base = name.split('-')[0] === 'lecon' || name.indexOf('exercice-') === 0 ? name.replace(/-.*/, '') : name;
    if (S.recovery && name !== 'nouveau-mot-de-passe') { go('nouveau-mot-de-passe'); return; }
    if (!S.user && !PUBLIC[name]) { S.after = name; go('connexion'); return; }
    if (S.user && GUEST_ONLY[name]) { var to = S.after && !GUEST_ONLY[S.after] ? S.after : 'tableau-de-bord'; S.after = null; go(to); return; }
    if (S.user && S.member === false && !PUBLIC[name]) { cleanup(); setNav(''); joinView(name); window.scrollTo(0, 0); return; }
    if (needsFiche() && !PUBLIC[name] && name !== 'compte') { cleanup(); setNav(''); completeProfile(name); window.scrollTo(0, 0); return; }
    document.body.classList.toggle('page-landing', name === 'accueil');
    setNav(name.indexOf('lecon-') === 0 ? 'cours' : (name.indexOf('exercice-') === 0 ? 'entrainement' : name));
    if (S.user && !S.contentLoaded) { view.innerHTML = '<p class="loading">Chargement des cours…</p>'; loadContent().then(route); return; }
    if (name === 'accueil') landing();
    else if (name === 'connexion') loginView();
    else if (name === 'inscription') signupView();
    else if (name === 'mot-de-passe-oublie') forgotView();
    else if (name === 'nouveau-mot-de-passe') newPasswordView();
    else if (name === 'demarches') demarches();
    else if (name === 'nouveautes' || name === 'mises-a-jour') nouveautes();
    else if (name === 'mentions' || name === 'confidentialite' || name === 'conditions') legal(name);
    else if (name === 'credits') creditsPage();
    else if (name === 'tableau-de-bord') dashboard();
    else if (name === 'cours') coursList();
    else if (base === 'lecon') lessonPage(name.slice(6));
    else if (name === 'entrainement' || name === 'exercices') trainList();
    else if (base === 'exercice') practice(name.slice(9));
    else if (name === 'panneaux') signsPage();
    else if (name === 'examen') examIntro();
    else if (name === 'resultats') resultsPage();
    else if (name === 'salon') salon();
    else if (name === 'compte') accountPage();
    else if (name === 'gestionnaire') gestionnaire();
    else notFound();
    window.scrollTo(0, 0);
    try { view.focus({ preventScroll: true }); } catch (e) { }
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.getAttribute('href') === '#view') { e.preventDefault(); view.focus(); return; }
    if (a.getAttribute('href') === (location.hash || '#')) { e.preventDefault(); route(); }
  });

  function setUser(session) {
    var u = session && session.user ? session.user : null;
    var changed = (u && u.id) !== (S.user && S.user.id);
    S.user = u;
    if (!u) { S.profile = null; S.student = null; S.lessons = {}; S.results = []; S.loadedFor = null; }
    return changed;
  }
  function start() {
    if (!sb) { S.ready = true; renderHeader(); route(); return; }
    sb.auth.onAuthStateChange(function (event, session) {
      S.token = session && session.access_token ? session.access_token : null;
      setTimeout(function () {
        if (event === 'PASSWORD_RECOVERY') { S.recovery = true; setUser(session); var after = function () { S.ready = true; renderHeader(); if (location.hash !== '#nouveau-mot-de-passe') location.hash = '#nouveau-mot-de-passe'; else route(); }; if (S.user && S.loadedFor !== S.user.id) loadUserData().then(after); else after(); return; }
        if (event === 'SIGNED_OUT') { stopPresence(); setUser(null); S.recovery = false; renderHeader(); S.ready = true; go(S.kick ? 'connexion' : 'accueil'); return; }
        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
          var changed = setUser(session);
          if (S.user && (changed || S.loadedFor !== S.user.id)) {
            loadUserData().then(function () { if (!S.user || S.kick) return; S.ready = true; renderHeader(); startPresence(); if (event === 'SIGNED_IN' && GUEST_ONLY[(location.hash || '').replace(/^#/, '') || 'accueil'] ) { var to = S.after && !GUEST_ONLY[S.after] ? S.after : 'tableau-de-bord'; S.after = null; go(to); } else route(); });
          } else if (!S.ready || event === 'INITIAL_SESSION') { S.ready = true; renderHeader(); if (S.user && !pingTimer) startPresence(); route(); }
          return;
        }
        if (event === 'USER_UPDATED' && session) { S.user = session.user; }
      }, 0);
    });
  }
  window.PERMIS = { state: S, go: go, lesson: lesson, bank: function () { return BANK; }, signedIn: function () { return !!S.user; }, loadContent: loadContent, esc: esc };
  start();
})();
