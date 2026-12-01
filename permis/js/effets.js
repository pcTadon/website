/* Le Permis Réussi – effets visuels (même esprit que le site principal).
   Traînées de phares dans le bandeau d'accueil, compteurs, apparition au
   défilement, inclinaison 3D et confettis quand un examen est réussi.
   Tout s'arrête hors écran, et rien ne bouge si l'appareil demande de
   réduire les animations. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var IO = 'IntersectionObserver' in window;

  /* ---------- Traînées de lumière : la route la nuit ---------- */
  function trails(host) {
    if (reduce || host.__fx) return; host.__fx = true;
    var cv = document.createElement('canvas'); cv.className = 'fx-trails'; cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext('2d'), W = 0, H = 0, list = [], raf = 0, visible = true, last = 0;
    function make(init) {
      var red = Math.random() < 0.55;
      return {
        x: init ? Math.random() * W : (red ? -260 : W + 260),
        y: H - 9 - Math.random() * 30, // une « route » de nuit sous le contenu, au-dessus des marques jaunes
        len: 90 + Math.random() * 260,
        v: (red ? 1 : -1) * (70 + Math.random() * 170),
        w: 0.8 + Math.random() * 2.4,
        a: 0.18 + Math.random() * 0.42,
        red: red
      };
    }
    function size() {
      var r = host.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
      var n = Math.round(Math.min(22, Math.max(8, W / 70)));
      list = []; for (var i = 0; i < n; i++) list.push(make(true));
    }
    function frame(t) {
      raf = 0; if (!visible || !host.isConnected) return;
      var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (var i = 0; i < list.length; i++) {
        var p = list[i]; p.x += p.v * dt;
        var tail = p.x - (p.v > 0 ? p.len : -p.len);
        var g = ctx.createLinearGradient(p.x, p.y, tail, p.y), c = p.red ? '255,72,58' : '255,238,196';
        g.addColorStop(0, 'rgba(' + c + ',' + p.a + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
        ctx.strokeStyle = g; ctx.lineWidth = p.w;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tail, p.y); ctx.stroke();
        if ((p.v > 0 && tail > W + 10) || (p.v < 0 && tail < -10)) list[i] = make(false);
      }
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    }
    size();
    window.addEventListener('resize', function () { if (host.isConnected) size(); });
    if (IO) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } }).observe(host);
    raf = requestAnimationFrame(frame);
  }

  /* ---------- Compteurs ---------- */
  function counter(el) {
    if (el.__fx) return; el.__fx = true;
    var target = parseFloat(el.getAttribute('data-count')), suffix = el.getAttribute('data-suffix') || '';
    if (reduce || !IO || isNaN(target)) { el.textContent = target + suffix; return; }
    el.textContent = '0' + suffix;
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return; io.disconnect();
      var t0 = 0, dur = 1100;
      (function step(t) {
        if (!t0) t0 = t; var k = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
        el.textContent = v + suffix; if (k < 1) requestAnimationFrame(step);
      })(performance.now());
    }, { threshold: 0.6 });
    io.observe(el);
  }

  /* ---------- Apparition au défilement ---------- */
  var revIO = null;
  function reveal(el) {
    if (el.__fx || reduce || !IO) return; el.__fx = true;
    if (!revIO) revIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); revIO.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return; // déjà visible : pas d'effet
    el.classList.add('fx-reveal'); revIO.observe(el);
  }

  /* ---------- Inclinaison 3D ---------- */
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  function tilt(el) {
    if (el.__fx || reduce || !fine) return; el.__fx = true;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(900px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg)';
    });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  }

  /* ---------- Confettis aux couleurs des panneaux ---------- */
  function confetti(opt) {
    if (reduce) return;
    opt = opt || {};
    var cv = document.createElement('canvas'); cv.className = 'fx-confetti'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), d = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    var colors = ['#c8102e', '#1d4f9c', '#f2b705', '#ffffff', '#13784a'];
    var ox = W / 2, oy = H * 0.3, n = opt.small ? 70 : 170, ps = [];
    if (opt.from && opt.from.getBoundingClientRect) { var r = opt.from.getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + 10; }
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1, sp = (opt.small ? 260 : 420) + Math.random() * 380;
      ps.push({ x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 12, c: colors[i % colors.length], tri: Math.random() < 0.3 });
    }
    var t0 = 0, last = 0, life = 2600;
    function frame(t) {
      if (!t0) t0 = last = t; var dt = Math.min(0.04, (t - last) / 1000); last = t;
      var k = (t - t0) / life; ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.vy += 900 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - k * k); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.c === '#ffffff') { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; }
        if (p.tri) { ctx.beginPath(); ctx.moveTo(0, -p.s * 0.6); ctx.lineTo(p.s * 0.55, p.s * 0.45); ctx.lineTo(-p.s * 0.55, p.s * 0.45); ctx.closePath(); ctx.fill(); }
        else { ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
        ctx.restore();
      });
      if (k < 1) requestAnimationFrame(frame); else cv.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Application automatique aux nouveaux contenus ---------- */
  function scan(root) {
    root = root || document;
    $$('.hero.band', root).forEach(trails);
    $$('.tile-big', root).forEach(function (el) { var v = el.textContent.trim(); if (/^\d+$/.test(v) && !el.hasAttribute('data-count')) el.setAttribute('data-count', v); });
    $$('[data-count]', root).forEach(counter);
    $$('[data-tilt]', root).forEach(tilt);
    $$('.fx-auto > *', root).forEach(reveal);
  }
  var view = document.getElementById('view');
  if (view && 'MutationObserver' in window) {
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { scan(view); }, 30); }).observe(view, { childList: true });
  }
  /* À l'impression, tout est visible */
  window.addEventListener('beforeprint', function () { $$('.fx-reveal').forEach(function (el) { el.classList.add('is-in'); }); });
  window.FX = { scan: scan, confetti: confetti };
  scan();
})();
