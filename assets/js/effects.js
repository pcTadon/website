/* =====================================================================
   COLIN H-TECH — effets visuels
   Bulles animées en fond, compteurs, inclinaison 3D des cartes.
   Tout s'arrête quand l'élément n'est pas visible, et rien ne bouge
   si le visiteur a demandé « réduire les animations » sur son appareil.
   ===================================================================== */
(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }

  /* ---------- Bulles ---------- */
  var PALETTES = {
    light: [[10, 126, 140], [63, 224, 184], [47, 107, 255], [232, 134, 58]],
    dark: [[255, 255, 255], [63, 224, 184], [120, 170, 255], [232, 134, 58]]
  };
  function bubbles(host) {
    var mode = host.getAttribute("data-bubbles") || "light";
    var pal = PALETTES[mode] || PALETTES.light;
    var cv = doc.createElement("canvas");
    cv.className = "fx-bubbles"; cv.setAttribute("aria-hidden", "true");
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext("2d"), W = 0, H = 0, list = [], raf = 0, visible = false, last = 0;
    var density = parseFloat(host.getAttribute("data-bubbles-density") || "1");
    function make(randomY) {
      var c = pal[Math.floor(Math.random() * pal.length)];
      var r = 6 + Math.pow(Math.random(), 2.2) * 46;
      return { x: Math.random() * W, y: randomY ? Math.random() * H : H + r + Math.random() * 60, r: r,
        vy: 8 + Math.random() * 22 + (50 - r) * 0.25, ph: Math.random() * 6.28, sw: 0.4 + Math.random() * 1.2,
        a: (mode === "dark" ? 0.10 : 0.12) + Math.random() * 0.14, c: c };
    }
    function size() {
      var rect = host.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, rect.width); H = Math.max(1, rect.height);
      cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
      var n = Math.round(Math.min(46, Math.max(10, W * H / 26000)) * density);
      list = []; for (var i = 0; i < n; i++) list.push(make(true));
    }
    function drawOne(b) {
      var g = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, b.x, b.y, b.r);
      var c = b.c.join(",");
      g.addColorStop(0, "rgba(255,255,255," + (b.a * 1.6) + ")");
      g.addColorStop(0.45, "rgba(" + c + "," + b.a + ")");
      g.addColorStop(1, "rgba(" + c + "," + (b.a * 0.25) + ")");
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.5, b.a * 2.2) + ")"; ctx.stroke();
    }
    function frame(ts) {
      raf = 0; if (!visible || doc.hidden) return;
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < list.length; i++) {
        var b = list[i];
        b.y -= b.vy * dt; b.ph += dt * b.sw; b.x += Math.sin(b.ph) * 0.35;
        if (b.y < -b.r - 10) list[i] = b = make(false);
        drawOne(b);
      }
      raf = requestAnimationFrame(frame);
    }
    function still() { ctx.clearRect(0, 0, W, H); list.forEach(drawOne); }
    size();
    if (reduce) { still(); addEventListener("resize", function () { size(); still(); }); return; }
    var ro = "ResizeObserver" in window ? new ResizeObserver(function () { size(); }) : null;
    if (ro) ro.observe(host); else addEventListener("resize", size);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } }, { rootMargin: "80px" }).observe(host);
    } else { visible = true; raf = requestAnimationFrame(frame); }
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden && visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
  }

  /* ---------- Compteurs (chiffres clés) ---------- */
  function counters() {
    var els = $$("[data-count]").filter(function (el) { if (el.__cnt) return false; el.__cnt = 1; return true; });
    if (!els.length || reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var el = en.target, end = parseFloat(el.getAttribute("data-count")), suf = el.getAttribute("data-suffix") || "", t0 = 0;
        function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1200), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); }
        el.textContent = "0" + suf; requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Inclinaison 3D des cartes ---------- */
  function tilt() {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    doc.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".tilt");
      if (!card) return;
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-3px)";
      card.style.setProperty("--gx", ((x + 0.5) * 100).toFixed(1) + "%");
      card.style.setProperty("--gy", ((y + 0.5) * 100).toFixed(1) + "%");
    });
    doc.addEventListener("pointerout", function (e) {
      var card = e.target.closest && e.target.closest(".tilt");
      if (card && !card.contains(e.relatedTarget)) { card.style.transform = ""; }
    });
  }

  function init() {
    $$("[data-bubbles]").forEach(bubbles);
    counters(); tilt();
    if (window.CHT && window.CHT.on) window.CHT.on("rendered", counters);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
