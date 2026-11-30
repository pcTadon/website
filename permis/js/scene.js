/* Schémas de situations vus du dessus (dessins originaux, libres de droit).
   SCENE.render(config) renvoie un SVG. Voir la documentation en bas du fichier. */
(function () {
  var C = 200, HW = 44; // centre et demi-largeur de chaussée
  var ANG = { S: 0, E: -90, N: 180, W: 90 };
  var ROAD = '#596069', GRASS = '#cfe1bd', WALK = '#d9d6cf';

  function rot(x, y, a) {
    var r = a * Math.PI / 180, dx = x - C, dy = y - C;
    return [C + dx * Math.cos(r) - dy * Math.sin(r), C + dx * Math.sin(r) + dy * Math.cos(r)];
  }
  function f(n) { return Math.round(n * 10) / 10; }

  /* ---------- Véhicules (vue du dessus, orientés vers le haut) ---------- */
  function vehicleShape(kind, color) {
    var c = color || '#e23b3b';
    switch (kind) {
      case 'truck':
        return '<rect x="-14" y="-38" width="28" height="20" rx="4" fill="' + c + '"/><rect x="-11" y="-36" width="22" height="7" rx="2" fill="#bfe0ff"/><rect x="-15" y="-16" width="30" height="58" rx="2" fill="#ececec" stroke="#888"/>';
      case 'bus':
        return '<rect x="-14" y="-40" width="28" height="80" rx="5" fill="' + (color || '#f2b705') + '" stroke="#7a5c00"/><rect x="-11" y="-37" width="22" height="8" rx="2" fill="#bfe0ff"/><path d="M-10 -20h20M-10 0h20M-10 20h20" stroke="rgba(0,0,0,.18)" stroke-width="2"/>';
      case 'tram':
        return '<rect x="-15" y="-60" width="30" height="120" rx="12" fill="' + (color || '#f4f4f4') + '" stroke="#c0392b" stroke-width="3"/><rect x="-11" y="-55" width="22" height="9" rx="3" fill="#bfe0ff"/><path d="M-15 -10h30M-15 25h30" stroke="#c0392b" stroke-width="2"/>';
      case 'bike':
        return '<rect x="-2" y="-14" width="4" height="28" rx="2" fill="#222"/><path d="M-8 -9h16" stroke="#222" stroke-width="2.5"/><circle cx="0" cy="1" r="6.5" fill="' + (color || '#27ae60') + '"/><circle cx="0" cy="-2" r="4" fill="#f1c27d"/>';
      case 'moto':
        return '<rect x="-3.5" y="-17" width="7" height="34" rx="3" fill="#222"/><path d="M-9 -10h18" stroke="#222" stroke-width="3"/><circle cx="0" cy="0" r="7" fill="' + (color || '#8e44ad') + '"/><circle cx="0" cy="-2" r="4.5" fill="#333"/>';
      case 'ped':
        return '<ellipse cx="0" cy="0" rx="9" ry="6" fill="' + (color || '#e67e22') + '"/><circle cx="0" cy="0" r="4.5" fill="#6b4a2b"/>';
      case 'police':
        return vehicleShape('car', '#fff') + '<rect x="-10" y="-4" width="20" height="5" fill="#1f5aa6"/><rect x="-6" y="-12" width="5" height="4" fill="#2f80ff"/><rect x="1" y="-12" width="5" height="4" fill="#ff3b3b"/>';
      case 'ambulance':
        return '<rect x="-12" y="-24" width="24" height="48" rx="5" fill="#fff" stroke="#999"/><rect x="-9" y="-21" width="18" height="7" rx="2" fill="#bfe0ff"/><path d="M-6 6h12M0 0v12" stroke="#e23b3b" stroke-width="4"/><rect x="-6" y="-12" width="12" height="4" fill="#2f80ff"/>';
      case 'tractor':
        return '<rect x="-12" y="-6" width="24" height="26" rx="3" fill="' + (color || '#2e8b3d') + '"/><rect x="-9" y="-20" width="18" height="16" rx="2" fill="' + (color || '#2e8b3d') + '"/><rect x="-16" y="4" width="6" height="16" fill="#222"/><rect x="10" y="4" width="6" height="16" fill="#222"/>';
      default: // car
        return '<rect x="-11" y="-21" width="22" height="42" rx="6" fill="' + c + '"/><path d="M-9 -9q9-5 18 0l-2 6h-14z" fill="#bfe0ff"/><rect x="-8" y="-2" width="16" height="13" rx="3" fill="rgba(255,255,255,.28)"/><path d="M-8 15q8 3 16 0" stroke="#bfe0ff" stroke-width="3" fill="none"/><rect x="-12" y="-18" width="3" height="4" fill="#fff6a8"/><rect x="9" y="-18" width="3" height="4" fill="#fff6a8"/>';
    }
  }
  function blinker(side) { // clignotant allumé
    var x = side === 'left' ? -12 : 12;
    return '<circle cx="' + x + '" cy="-19" r="4" fill="#ffb000" stroke="#fff" stroke-width="1"/><circle cx="' + x + '" cy="19" r="4" fill="#ffb000" stroke="#fff" stroke-width="1"/>';
  }

  /* Position d'un véhicule qui aborde le carrefour par un bras donné. */
  function approachPos(arm, dist, lane) {
    var x = lane === 'out' ? 178 : 222, y = 302 + (dist || 0);
    var a = ANG[arm], p = rot(x, y, a);
    var heading = lane === 'out' ? a + 180 : a;
    return { x: p[0], y: p[1], r: heading };
  }

  /* Trajectoire (flèche) depuis le bras sud, puis tournée. */
  function movePath(move, arm, dist) {
    var y0 = 280 + (dist || 0);
    var d;
    if (move === 'left') d = 'M222 ' + y0 + ' L222 236 C222 200 206 178 150 178 L120 178';
    else if (move === 'right') d = 'M222 ' + y0 + ' L222 248 C222 236 230 222 252 222 L282 222';
    else if (move === 'uturn') d = 'M222 ' + y0 + ' L222 210 C222 180 178 180 178 210 L178 250';
    else d = 'M222 ' + y0 + ' L222 120';
    return '<path d="' + d + '" transform="rotate(' + ANG[arm] + ' 200 200)" fill="none" stroke="' + 'COLOR' + '" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#ARROWID)"/>';
  }

  function label(x, y, text, color) {
    var w = Math.max(18, text.length * 8 + 10);
    return '<g><rect x="' + f(x - w / 2) + '" y="' + f(y - 10) + '" width="' + w + '" height="20" rx="10" fill="' + (color || '#111') + '" stroke="#fff" stroke-width="2"/><text x="' + f(x) + '" y="' + f(y + 5) + '" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="#fff">' + text + '</text></g>';
  }

  function signAt(x, y, codes, size) {
    var sz = size || 48, h = '', yy = y - (codes.length * sz) / 2;
    h += '<rect x="' + f(x - 1.5) + '" y="' + f(y) + '" width="3" height="' + (sz * .6) + '" fill="#555"/>';
    codes.forEach(function (c) {
      var isM = /^M/.test(c), s = isM ? sz * .85 : sz;
      h += '<svg x="' + f(x - s / 2) + '" y="' + f(yy) + '" width="' + s + '" height="' + s + '" viewBox="0 0 100 100">' + window.SIGNS.svg(c, s).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</svg>';
      yy += isM ? s * .7 : s;
    });
    return h;
  }

  function lightAt(x, y, state) {
    var on = { rouge: '#ff2a2a', orange: '#ffa000', vert: '#1fd15a' };
    function c(k) { return state === k || (k === 'orange' && state === 'orangecl') ? on[k] : '#3a3a3a'; }
    var h = '<g><rect x="' + f(x - 8) + '" y="' + f(y - 22) + '" width="16" height="44" rx="4" fill="#161616" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="' + f(x) + '" cy="' + f(y - 13) + '" r="5" fill="' + c('rouge') + '"/>' +
      '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="5" fill="' + c('orange') + '"/>' +
      '<circle cx="' + f(x) + '" cy="' + f(y + 13) + '" r="5" fill="' + (state === 'flechedroite' || state === 'flechegauche' ? '#3a3a3a' : c('vert')) + '"/>';
    if (state === 'flechedroite') h += '<path d="M' + f(x - 4) + ' ' + f(y + 13) + 'h6v-3l4 3-4 3v-3" stroke="#1fd15a" stroke-width="2.2" fill="#1fd15a"/>';
    if (state === 'flechegauche') h += '<path d="M' + f(x + 4) + ' ' + f(y + 13) + 'h-6v-3l-4 3 4 3v-3" stroke="#1fd15a" stroke-width="2.2" fill="#1fd15a"/>';
    if (state === 'rouge+flechedroite') h += '<rect x="' + f(x + 9) + '" y="' + f(y + 5) + '" width="14" height="16" rx="3" fill="#161616" stroke="#fff"/><path d="M' + f(x + 11) + ' ' + f(y + 13) + 'h6v-3l4 3-4 3v-3z" fill="#1fd15a"/>';
    if (state === 'off') h = h.replace(/#ff2a2a|#ffa000|#1fd15a/g, '#3a3a3a');
    return h + '</g>';
  }

  /* ---------- Carrefour ---------- */
  function crossroads(cfg, uid) {
    var arms = cfg.arms || ['N', 'E', 'S', 'W'];
    var h = '';
    var bg = cfg.urban === false ? GRASS : '#e9e5dc';
    h += '<rect width="400" height="400" fill="' + bg + '"/>';
    if (cfg.urban !== false) { // trottoirs + façades
      h += '<g fill="#c9c2b4"><rect x="0" y="0" width="140" height="140"/><rect x="260" y="0" width="140" height="140"/><rect x="0" y="260" width="140" height="140"/><rect x="260" y="260" width="140" height="140"/></g>';
      h += '<g fill="' + WALK + '"><rect x="140" y="0" width="16" height="400"/><rect x="244" y="0" width="16" height="400"/><rect x="0" y="140" width="400" height="16"/><rect x="0" y="244" width="400" height="16"/></g>';
    }
    // chaussées
    h += '<rect x="156" y="156" width="88" height="88" fill="' + ROAD + '"/>';
    var road = { N: '<rect x="156" y="0" width="88" height="160" fill="' + ROAD + '"/>', S: '<rect x="156" y="240" width="88" height="160" fill="' + ROAD + '"/>', E: '<rect x="240" y="156" width="160" height="88" fill="' + ROAD + '"/>', W: '<rect x="0" y="156" width="160" height="88" fill="' + ROAD + '"/>' };
    arms.forEach(function (a) { h += road[a]; });
    if (cfg.dirt) { // chemin de terre
      cfg.dirt.forEach(function (a) { h += '<rect transform="rotate(' + ANG[a] + ' 200 200)" x="160" y="244" width="80" height="156" fill="#b08a5a"/><path transform="rotate(' + ANG[a] + ' 200 200)" d="M180 250v150M220 250v150" stroke="#8d6a3f" stroke-width="3" stroke-dasharray="6 8"/>'; });
    }
    // trottoirs coupés aux bras absents
    if (cfg.urban !== false) {
      ['N', 'E', 'S', 'W'].forEach(function (a) {
        if (arms.indexOf(a) < 0) h += '<g transform="rotate(' + ANG[a] + ' 200 200)"><rect x="140" y="244" width="120" height="16" fill="' + WALK + '"/><rect x="140" y="260" width="120" height="140" fill="#c9c2b4"/></g>';
      });
    }
    // lignes médianes
    arms.forEach(function (a) {
      var m = (cfg.center && cfg.center[a]) || 'dashed';
      if (cfg.dirt && cfg.dirt.indexOf(a) >= 0) return;
      var st = m === 'solid' ? '' : ' stroke-dasharray="14 12"';
      if (m !== 'none') h += '<path transform="rotate(' + ANG[a] + ' 200 200)" d="M200 ' + (cfg.zebra && cfg.zebra.indexOf(a) >= 0 ? 286 : 250) + ' V400" stroke="#fff" stroke-width="3"' + st + '/>';
    });
    // passages piétons
    (cfg.zebra || []).forEach(function (a) {
      var s = '';
      for (var x = 160; x < 240; x += 14) s += '<rect x="' + x + '" y="250" width="8" height="30" fill="#fff"/>';
      h += '<g transform="rotate(' + ANG[a] + ' 200 200)">' + s + '</g>';
    });
    // passage cycliste
    (cfg.cyclecross || []).forEach(function (a) {
      var s = '';
      for (var x = 158; x < 244; x += 12) s += '<rect x="' + x + '" y="246" width="7" height="7" fill="#fff"/><rect x="' + x + '" y="263" width="7" height="7" fill="#fff"/>';
      h += '<g transform="rotate(' + ANG[a] + ' 200 200)">' + s + '</g>';
    });
    // lignes d'arrêt / dents de requin
    Object.keys(cfg.marks || {}).forEach(function (a) {
      var m = cfg.marks[a], off = (cfg.zebra && cfg.zebra.indexOf(a) >= 0) ? 36 : 0, s = '';
      if (m === 'stop') s = '<rect x="200" y="' + (250 + off) + '" width="44" height="6" fill="#fff"/>';
      else if (m === 'teeth') { for (var x = 202; x < 244; x += 10) s += '<path d="M' + x + ' ' + (250 + off) + 'h8l-4 9z" fill="#fff"/>'; }
      else if (m === 'double') s = '<rect x="200" y="' + (250 + off) + '" width="44" height="5" fill="#fff"/><rect x="200" y="' + (272 + off) + '" width="44" height="5" fill="#fff"/><rect x="204" y="' + (258 + off) + '" width="36" height="12" fill="rgba(255,255,255,.12)"/>';
      h += '<g transform="rotate(' + ANG[a] + ' 200 200)">' + s + '</g>';
    });
    // rails de tram
    if (cfg.tram) {
      var t = cfg.tram === 'EW' ? 90 : 0;
      h += '<g transform="rotate(' + t + ' 200 200)" stroke="#a7adb5" stroke-width="2.5"><path d="M190 0V400M210 0V400"/></g>';
    }
    // flèches de présélection au sol
    (cfg.groundArrows || []).forEach(function (g) {
      var p = rot(g.lane === 'left' ? 200 + 11 : 222, 320, ANG[g.arm]);
      var shape = g.dir === 'left' ? 'M0 14V-2h-6l-6 0 0 0M0-2c0-8-4-10-10-10v-5l-8 8 8 8v-5c4 0 6 2 6 6' : g.dir === 'right' ? 'M0 14V-2c0-8 4-10 10-10v-5l8 8-8 8v-5c-4 0-6 2-6 6' : 'M-3 14V-6h-5l8-10 8 10h-5v20z';
      h += '<path transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + ANG[g.arm] + ')" d="' + shape + '" fill="#fff" stroke="#fff" stroke-width="2"/>';
    });
    return h;
  }

  /* ---------- Route droite (verticale) ---------- */
  function straight(cfg) {
    var lanes = cfg.lanes || 2, lw = cfg.laneWidth || 48, total = lanes * lw;
    var x0 = 200 - total / 2, h = '';
    h += '<rect width="400" height="400" fill="' + (cfg.urban ? '#e9e5dc' : GRASS) + '"/>';
    if (cfg.urban) h += '<rect x="' + (x0 - 70) + '" y="0" width="70" height="400" fill="' + WALK + '"/><rect x="' + (x0 + total) + '" y="0" width="70" height="400" fill="' + WALK + '"/><path d="M' + x0 + ' 0V400M' + (x0 + total) + ' 0V400" stroke="#aaa" stroke-width="3"/>';
    if (cfg.shoulder) h += '<rect x="' + (x0 + total) + '" y="0" width="' + cfg.shoulder + '" height="400" fill="' + (cfg.shoulderColor || '#7d8288') + '"/>';
    if (cfg.cyclepath) h += '<rect x="' + (x0 + total + 6) + '" y="0" width="26" height="400" fill="#b5523b"/>';
    h += '<rect x="' + x0 + '" y="0" width="' + total + '" height="400" fill="' + ROAD + '"/>';
    (cfg.lines || []).forEach(function (l) { // {at: index de séparation (1..lanes-1) ou 'edge', type}
      var x = typeof l.at === 'number' ? x0 + l.at * lw : (l.at === 'right' ? x0 + total - 6 : x0 + 6);
      var dash = l.type === 'dashed' ? ' stroke-dasharray="16 14"' : l.type === 'short' ? ' stroke-dasharray="6 6"' : '';
      var col = l.color || '#fff', w = l.width || 3, y1 = l.from || 0, y2 = l.to || 400;
      if (l.type === 'double') h += '<path d="M' + (x - 3) + ' ' + y1 + 'V' + y2 + 'M' + (x + 3) + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="2.5"/>';
      else if (l.type === 'mixed') h += '<path d="M' + (x - 3) + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="2.5"/><path d="M' + (x + 3) + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="14 12"/>';
      else if (l.type === 'mixedR') h += '<path d="M' + (x + 3) + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="2.5"/><path d="M' + (x - 3) + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="2.5" stroke-dasharray="14 12"/>';
      else h += '<path d="M' + x + ' ' + y1 + 'V' + y2 + '" stroke="' + col + '" stroke-width="' + w + '"' + dash + '/>';
    });
    (cfg.texts || []).forEach(function (t) {
      h += '<text x="' + t.x + '" y="' + t.y + '" text-anchor="middle" font-family="Arial" font-weight="700" font-size="' + (t.size || 16) + '" fill="' + (t.color || '#fff') + '"' + (t.rot ? ' transform="rotate(' + t.rot + ' ' + t.x + ' ' + t.y + ')"' : '') + '>' + t.t + '</text>';
    });
    (cfg.zebra || []).forEach(function (y) {
      for (var x = x0 + 4; x < x0 + total - 4; x += 14) h += '<rect x="' + x + '" y="' + y + '" width="8" height="34" fill="#fff"/>';
    });
    (cfg.hatch || []).forEach(function (z) { // zone hachurée {x,y,w,h}
      h += '<rect x="' + z.x + '" y="' + z.y + '" width="' + z.w + '" height="' + z.h + '" fill="url(#hatch)" stroke="#fff" stroke-width="2"/>';
    });
    (cfg.curb || []).forEach(function (c) { // bordure peinte {side:'right', color, dash, from,to}
      var x = c.side === 'left' ? x0 - 3 : x0 + total + 3;
      h += '<path d="M' + x + ' ' + (c.from || 0) + 'V' + (c.to || 400) + '" stroke="' + c.color + '" stroke-width="6"' + (c.dash ? ' stroke-dasharray="14 10"' : '') + '/>';
    });
    (cfg.arrows || []).forEach(function (a) { // flèches de sélection au sol
      var d = a.dir === 'left' ? 'M4 40V8c0-6-4-8-10-8h-6v-8l-14 13 14 13v-8h6c2 0 2 1 2 3v35z' : a.dir === 'right' ? 'M-4 40V8c0-6 4-8 10-8h6v-8l14 13-14 13v-8h-6c-2 0-2 1-2 3v35z' : 'M-4 40V-6h-8L0-24l12 18H4v46z';
      h += '<path transform="translate(' + a.x + ' ' + a.y + ') scale(1.3)" d="' + d + '" fill="#fff"/>';
    });
    if (cfg.cross) h += '<rect x="0" y="0" width="400" height="' + cfg.cross + '" fill="' + ROAD + '"/><path d="M0 ' + (cfg.cross / 2) + 'H400" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>';
    if (cfg.bump) h += '<rect x="' + x0 + '" y="' + cfg.bump + '" width="' + total + '" height="26" fill="#8f949b"/><g fill="#fff">' + (function () { var s = ''; for (var x = x0 + 6; x < x0 + total; x += 18) s += '<path d="M' + x + ' ' + (cfg.bump + 20) + 'l6-12 6 12z"/>'; return s; })() + '</g>';
    if (cfg.rails) h += '<path d="M0 ' + cfg.rails + 'H400M0 ' + (cfg.rails + 16) + 'H400" stroke="#777" stroke-width="4"/><path d="M0 ' + (cfg.rails + 8) + 'H400" stroke="#8a6d4a" stroke-width="10" stroke-dasharray="4 8" opacity=".6"/>';
    if (cfg.x0out) cfg.x0out.x0 = x0;
    return h;
  }

  /* ---------- Rond-point ---------- */
  function roundabout(cfg) {
    var h = '<rect width="400" height="400" fill="' + GRASS + '"/>';
    h += '<rect x="156" y="0" width="88" height="400" fill="' + ROAD + '"/><rect x="0" y="156" width="400" height="88" fill="' + ROAD + '"/>';
    h += '<circle cx="200" cy="200" r="100" fill="' + ROAD + '"/><circle cx="200" cy="200" r="48" fill="#9cc985" stroke="#fff" stroke-width="4"/>';
    ['N', 'E', 'S', 'W'].forEach(function (a) {
      h += '<g transform="rotate(' + ANG[a] + ' 200 200)"><path d="M200 300V400" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>';
      for (var x = 202; x < 244; x += 10) h += '<path d="M' + x + ' 300h8l-4 9z" fill="#fff"/>';
      h += '</g>';
    });
    return h;
  }

  var counter = 0;
  function render(cfg) {
    counter++;
    var uid = 'sc' + counter;
    var type = cfg.type || 'x';
    var body = '';
    if (type === 'road') body = straight(cfg);
    else if (type === 'round') body = roundabout(cfg);
    else body = crossroads(cfg, uid);

    var over = '';
    (cfg.vehicles || []).forEach(function (v) { if (v.arm && cfg.zebra && cfg.zebra.indexOf(v.arm) >= 0 && v.dist === undefined && v.lane !== 'out') v.dist = 34; });
    // trajectoires
    (cfg.vehicles || []).forEach(function (v) {
      if (v.move && v.arm) over += movePath(v.move, v.arm, v.dist).replace('COLOR', v.color || '#e23b3b').replace('ARROWID', uid + 'a' + (v.color || 'r').replace('#', ''));
      if (v.path) over += '<path d="' + v.path + '" fill="none" stroke="' + (v.color || '#e23b3b') + '" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" marker-end="url(#' + uid + 'a' + (v.color || 'r').replace('#', '') + ')"/>';
    });
    // feux
    Object.keys(cfg.lights || {}).forEach(function (a) {
      var p = rot(254, 268, ANG[a]);
      over += lightAt(p[0], p[1], cfg.lights[a]);
    });
    // panneaux
    (cfg.signs || []).forEach(function (s) {
      var x, y;
      if (s.arm) { var p = rot(s.side === 'left' ? 128 : 274, s.y || 318, ANG[s.arm]); x = p[0]; y = p[1]; }
      else { x = s.x; y = s.y; }
      over += signAt(x, y, s.codes || [s.code], s.size);
    });
    // véhicules
    var labels = '';
    (cfg.vehicles || []).forEach(function (v) {
      if (v.arm && cfg.zebra && cfg.zebra.indexOf(v.arm) >= 0 && v.dist === undefined && v.lane !== 'out') v.dist = 34;
      var p = v.arm ? approachPos(v.arm, v.dist, v.lane) : { x: v.x, y: v.y, r: v.r || 0 };
      var shape = vehicleShape(v.kind, v.color);
      if (v.blink) shape += blinker(v.blink);
      if (v.siren) shape += '<circle cx="0" cy="-6" r="13" fill="none" stroke="#2f80ff" stroke-width="2" stroke-dasharray="3 3"/>';
      over += '<g transform="translate(' + f(p.x) + ' ' + f(p.y) + ') rotate(' + f(p.r) + ')">' + shape + '</g>';
      if (v.label) {
        var off = (v.kind === 'tram' ? 70 : v.kind === 'bus' || v.kind === 'truck' ? 50 : 34) + (v.labelSide === 'side' ? Math.max(0, v.label.length - 2) * 4 : 0);
        var rr = p.r * Math.PI / 180, side = v.labelSide === 'side';
        var dx = side ? Math.cos(rr) * off : -Math.sin(rr) * (off + 4), dy = side ? Math.sin(rr) * off : Math.cos(rr) * (off + 4);
        labels += label(p.x + dx, p.y + dy, v.label, v.me ? '#1f5aa6' : '#111');
      }
    });
    (cfg.people || []).forEach(function (pp) {
      over += '<g transform="translate(' + pp.x + ' ' + pp.y + ') rotate(' + (pp.r || 0) + ')">' + vehicleShape('ped', pp.color) + '</g>';
      if (pp.label) labels += label(pp.x + 20, pp.y - 16, pp.label);
    });
    (cfg.notes || []).forEach(function (n) {
      labels += '<text x="' + n.x + '" y="' + n.y + '" text-anchor="' + (n.anchor || 'middle') + '" font-family="Arial" font-size="' + (n.size || 13) + '" font-weight="700" fill="' + (n.color || '#222') + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + n.t + '</text>';
    });

    var defs = '<defs><pattern id="hatch" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="' + ROAD + '"/><rect width="4" height="10" fill="#fff"/></pattern>';
    var colors = {};
    (cfg.vehicles || []).forEach(function (v) { colors[(v.color || 'r')] = 1; });
    Object.keys(colors).forEach(function (c) {
      var col = c === 'r' ? '#e23b3b' : c;
      defs += '<marker id="' + uid + 'a' + c.replace('#', '') + '" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="' + col + '"/></marker>';
    });
    defs += '</defs>';
    var vb = cfg.viewBox || '0 0 400 400';
    return '<svg class="scene" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (cfg.alt || 'Schéma de la situation') + '">' + defs + body + over + labels + '</svg>';
  }

  window.SCENE = { render: render, lightAt: lightAt };
})();
/* Configuration :
   type: 'x' (carrefour), 'road' (route droite), 'round' (rond-point)
   arms: ['N','E','S','W'] ; urban: true/false ; dirt: ['E'] chemin de terre
   marks: {S:'stop'|'teeth'|'double'} ; zebra: ['S'] ; tram: 'NS'|'EW'
   lights: {S:'rouge'|'orange'|'vert'|'off'|'orangecl'|'flechedroite'|'rouge+flechedroite'}
   signs: [{arm:'S', codes:['B1']}] ou [{x,y,codes}]
   vehicles: [{arm:'S', kind:'car', color, label:'Vous', me:true, move:'left'|'right'|'straight', blink:'left'}]
             ou {x,y,r,kind,color,label,path}
*/
