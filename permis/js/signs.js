/* Bibliothèque de panneaux routiers belges dessinés en SVG.
   Tous les dessins sont originaux (libres de droit) et reproduisent
   les formes et couleurs réglementaires des signaux belges. */
(function () {
  var RED = '#d0021b', BLUE = '#1f5aa6', YEL = '#f6c400', BLK = '#111', WHT = '#fff', GRN = '#127a3d', ORA = '#f39c12';

  /* ---------- Pictogrammes (repère 100 x 100, couleur courante) ---------- */
  var P = {};
  P.ped = '<circle cx="52" cy="16" r="8"/><path d="M47 26h10l5 24h-6l-3-12-3 15 8 28-8 2-7-24-4 24-8-1 8-31 2-15-8 13-5-3z"/>';
  P.pedR = '<g transform="translate(100 0) scale(-1 1)">' + P.ped + '</g>';
  P.child = '<g transform="translate(10 18) scale(.62)">' + P.ped + '</g><g transform="translate(44 6) scale(.8)">' + P.ped + '</g>';
  P.bike = '<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="64" r="15"/><circle cx="76" cy="64" r="15"/><path d="M24 64l16-26h28M40 38l12 26 16-26M76 64L64 30h-8M52 64H24M40 38l-4-8h-8"/></g>';
  P.moto = '<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><circle cx="22" cy="66" r="14"/><circle cx="78" cy="66" r="14"/></g><path d="M22 66l18-20h26l12 20h-8l-8-12H44l-14 12z"/><path d="M60 40h14l6 8h-8z"/><circle cx="52" cy="30" r="7"/>';
  P.car = '<path d="M8 64l8-18q4-7 12-7h40q8 0 13 7l7 9q6 2 6 8v9H8z"/><path fill="#fff" d="M28 45h16v11H22zM50 45h16l9 11H50z"/><circle cx="27" cy="73" r="9"/><circle cx="74" cy="73" r="9"/><circle fill="#fff" cx="27" cy="73" r="3.5"/><circle fill="#fff" cx="74" cy="73" r="3.5"/>';
  P.carFront = '<path d="M22 46l8-18q2-5 8-5h24q6 0 8 5l8 18q6 2 6 8v20H16V54q0-6 6-8z"/><path fill="#fff" d="M33 30h34l6 15H27z"/><circle fill="#fff" cx="27" cy="58" r="5"/><circle fill="#fff" cx="73" cy="58" r="5"/><rect x="18" y="74" width="12" height="10" rx="2"/><rect x="70" y="74" width="12" height="10" rx="2"/>';
  P.truck = '<path d="M4 26h58v42H4z"/><path d="M64 38h18l12 16v14H64z"/><path fill="#fff" d="M68 42h12l8 11H68z"/><circle cx="20" cy="74" r="9"/><circle cx="78" cy="74" r="9"/><circle fill="#fff" cx="20" cy="74" r="3.5"/><circle fill="#fff" cx="78" cy="74" r="3.5"/>';
  P.bus = '<rect x="6" y="28" width="88" height="42" rx="6"/><path fill="#fff" d="M12 34h14v14H12zM30 34h14v14H30zM48 34h14v14H48zM66 34h14v14H66zM84 34h6v20h-6z"/><circle cx="24" cy="74" r="8"/><circle cx="76" cy="74" r="8"/>';
  P.tram = '<path d="M50 6v10M38 6h24" stroke="currentColor" stroke-width="4" fill="none"/><rect x="24" y="16" width="52" height="68" rx="10"/><path fill="#fff" d="M30 24h40v26H30z"/><circle fill="#fff" cx="34" cy="68" r="5"/><circle fill="#fff" cx="66" cy="68" r="5"/><path d="M20 92h60" stroke="currentColor" stroke-width="5"/>';
  P.train = '<path d="M8 40h40V24h14v16h10l20 14v16H8z"/><rect x="14" y="16" width="10" height="20"/><circle cx="24" cy="76" r="9"/><circle cx="50" cy="76" r="9"/><circle cx="76" cy="76" r="9"/>';
  P.cow = '<path d="M14 36h54q8 0 10-6l4-6 8 4-2 10q-2 10-12 12v28h-8V58H32v22h-8V58q-12-2-12-14z"/><path d="M8 40q-6 6-4 16" stroke="currentColor" stroke-width="4" fill="none"/>';
  P.deer = '<path d="M60 18l6-12 4 2-4 10 10-8 3 3-12 11 2 10q12 0 14 8l-6 8-6-6v10l8 30h-8l-8-26-20 2-8 24h-8l6-30q-10-8-6-20l10-6 10 2 6-10z"/>';
  P.plane = '<path d="M50 6q6 0 6 10v22l34 18v8L56 54v20l10 8v6l-16-5-16 5v-6l10-8V54L10 64v-8l34-18V16q0-10 6-10z"/>';
  P.wind = '<path d="M14 90V14" stroke="currentColor" stroke-width="5"/><path d="M16 16l66 8v22l-66 10z"/><path fill="#fff" d="M38 19v35l12-2V20zM62 22v28l10-2V24z"/>';
  P.rocks = '<path d="M10 90L90 20v70z" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="34" cy="40" r="7"/><circle cx="46" cy="58" r="6"/><circle cx="26" cy="64" r="5"/><path d="M60 64l10-6 8 8-4 12-12 2z"/>';
  P.slip = '<path d="M28 34l6-12q2-4 8-4h18q6 0 8 4l6 12q4 2 4 6v12H24V40q0-4 4-6z"/><circle cx="32" cy="54" r="5"/><circle cx="68" cy="54" r="5"/><path d="M30 66q-10 8 0 16t0 16M70 66q10 8 0 16t0 16" fill="none" stroke="currentColor" stroke-width="5"/>';
  P.gravel = P.car.replace('<path d="M8', '<g transform="translate(14 0) scale(.72)"><path d="M8').replace(/(r="3.5"\/>)$/, '$1</g>') + '<circle cx="10" cy="88" r="4"/><circle cx="24" cy="92" r="3"/><circle cx="36" cy="86" r="4"/><circle cx="18" cy="80" r="3"/>';
  P.bump = '<path d="M6 80h18q26-40 52 0h18" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>';
  P.hump2 = '<path d="M6 76q18-22 30 0t30 0 28 0" fill="none" stroke="currentColor" stroke-width="8"/>';
  P.works = '<circle cx="46" cy="20" r="8"/><path d="M40 30l14 2 6 22-6 2-4-12-2 14 12 26-7 3-12-24-6 24-8-1 6-30 2-12-10 8-4-4z"/><path d="M60 40l22 30" stroke="currentColor" stroke-width="4"/><path d="M76 64l12 4-4 12z"/><path d="M10 92q14-16 28 0z"/>';
  P.lights = '<rect x="34" y="6" width="32" height="88" rx="8"/><circle cx="50" cy="24" r="10" fill="' + RED + '"/><circle cx="50" cy="50" r="10" fill="' + ORA + '"/><circle cx="50" cy="76" r="10" fill="' + GRN + '"/>';
  P.twoway = '<path d="M34 92V30H22l14-24 14 24H38v62zM66 8v62h12L64 94 50 70h12V8z"/>';
  P.bridge = '<path d="M6 70h30l20-34 4 2-18 32h52v10H6z"/><path d="M6 86q8 6 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="currentColor" stroke-width="4"/>';
  P.quay = '<path d="M50 6v52" stroke="currentColor" stroke-width="10"/><path d="M14 58h72v10H14z"/><path d="M8 80q10 8 21 0t21 0 21 0 21 0" fill="none" stroke="currentColor" stroke-width="5"/>';
  P.fence = '<path d="M6 30h88v16H6zM6 58h88v16H6z"/><path fill="#fff" d="M14 30h10l-10 16zM34 30h10L34 46zM54 30h10L54 46zM74 30h10L74 46zM14 58h10L14 74zM34 58h10L34 74zM54 58h10L54 74zM74 58h10L74 74z"/><path d="M14 74v20M86 74v20" stroke="currentColor" stroke-width="6"/>';
  P.excl = '<rect x="43" y="12" width="14" height="52" rx="5"/><circle cx="50" cy="80" r="8"/>';
  P.curveL = '<path d="M60 94V54q0-14-12-22L30 20" fill="none" stroke="currentColor" stroke-width="12"/><path d="M14 10l30 2-14 22z"/>';
  P.curveR = '<g transform="translate(100 0) scale(-1 1)">' + P.curveL + '</g>';
  P.curveLR = '<path d="M46 94V76q0-10 14-18 10-6 4-16-4-8-16-14" fill="none" stroke="currentColor" stroke-width="11"/><path d="M30 18l28-6-8 26z"/>';
  P.curveRL = '<g transform="translate(100 0) scale(-1 1)">' + P.curveLR + '</g>';
  P.down = '<path d="M6 30l88 50H6z"/><text x="56" y="66" font-size="22" font-weight="700" fill="#fff" font-family="Arial">10%</text>';
  P.up = '<path d="M94 30L6 80h88z"/><text x="30" y="72" font-size="22" font-weight="700" fill="#fff" font-family="Arial">10%</text>';
  P.narrow = '<path d="M28 94V60l10-20V6M72 94V60L62 40V6" fill="none" stroke="currentColor" stroke-width="9"/>';
  P.narrowL = '<path d="M28 94V60l14-20V6M70 94V6" fill="none" stroke="currentColor" stroke-width="9"/>';
  P.narrowR = '<g transform="translate(100 0) scale(-1 1)">' + P.narrowL + '</g>';
  P.cross = '<path d="M42 6h16v36h36v16H58v36H42V58H6V42h36z"/>';
  P.prioCross = '<path d="M40 4h20v92H40z"/><path d="M8 44h84v12H8z"/>';
  P.xmark = '<path d="M20 12l30 26 30-26 8 9-28 29 28 29-8 9-30-26-30 26-8-9 28-29-28-29z"/>';
  P.arrowUp = '<path d="M38 94V40H20L50 6l30 34H62v54z"/>';
  P.arrowR = '<path d="M6 38h54V20l34 30-34 30V62H6z"/>';
  P.arrowL = '<g transform="translate(100 0) scale(-1 1)">' + P.arrowR + '</g>';
  P.arrowTurnR = '<path d="M30 94V48q0-12 12-12h18V18l32 30-32 30V60H54v34z"/>';
  P.arrowTurnL = '<g transform="translate(100 0) scale(-1 1)">' + P.arrowTurnR + '</g>';
  P.arrowDiagR = '<path d="M20 86l42-42-12-12h40v40L78 60 36 102z"/>';
  P.uturn = '<path d="M66 94V38q0-20-20-20t-20 20v24" fill="none" stroke="currentColor" stroke-width="12"/><path d="M10 56h32L26 84z"/>';
  P.ring = '<g fill="currentColor"><path d="M50 10a40 40 0 0 1 36 22l9-5-2 22-19-9 8-4A30 30 0 0 0 50 20z"/><path transform="rotate(120 50 50)" d="M50 10a40 40 0 0 1 36 22l9-5-2 22-19-9 8-4A30 30 0 0 0 50 20z"/><path transform="rotate(240 50 50)" d="M50 10a40 40 0 0 1 36 22l9-5-2 22-19-9 8-4A30 30 0 0 0 50 20z"/></g>';
  P.horse = '<path d="M20 44q4-14 20-14h22l8-10 4 2-2 8 14 6q4 2 2 6l-4 2-10-4v10l-6 4v30h-7V66H38l-6 20h-7l4-22q-10-6-9-20z"/><path d="M20 44q-10 6-12 20" stroke="currentColor" stroke-width="4" fill="none"/>';
  P.cyclomoteur = '<g fill="none" stroke="currentColor" stroke-width="5"><circle cx="22" cy="68" r="12"/><circle cx="78" cy="68" r="12"/></g><path d="M22 68l20-18h22l14 18h-6l-10-12H46l-18 12z"/><text x="30" y="34" font-family="Arial" font-weight="700" font-size="22">B</text>';

  function g(pict, color, tf) {
    return '<g fill="' + (color || BLK) + '" color="' + (color || BLK) + '"' + (tf ? ' transform="' + tf + '"' : '') + '>' + pict + '</g>';
  }
  function txt(x, y, s, size, color, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="' + (weight || 700) + '" font-size="' + size + '" fill="' + (color || BLK) + '">' + s + '</text>';
  }

  /* ---------- Formes de base ---------- */
  function triangle(inner, inverted) {
    var outer = inverted ? 'M8 10h84L50 92z' : 'M50 6l44 82H6z';
    var inn = inverted ? 'M22 18h56L50 72z' : 'M50 24l30 56H20z';
    var tf = inverted ? '' : 'translate(29 38) scale(.42)';
    return '<path d="' + outer + '" fill="' + RED + '" stroke="' + RED + '" stroke-width="5" stroke-linejoin="round"/><path d="' + inn + '" fill="' + WHT + '" stroke-linejoin="round" stroke="' + WHT + '" stroke-width="2"/>' + (inner ? g(inner, BLK, tf) : '');
  }
  function circleRed(inner, bg) {
    return '<circle cx="50" cy="50" r="46" fill="' + RED + '"/><circle cx="50" cy="50" r="35" fill="' + (bg || WHT) + '"/>' + (inner || '');
  }
  function circleBlue(inner) {
    return '<circle cx="50" cy="50" r="46" fill="' + BLUE + '" stroke="#fff" stroke-width="2"/>' + (inner || '');
  }
  function square(inner, bg) {
    return '<rect x="5" y="5" width="90" height="90" rx="8" fill="' + (bg || BLUE) + '" stroke="#fff" stroke-width="3"/>' + (inner || '');
  }
  function bar(color) { return '<path d="M22 78L78 22" stroke="' + (color || RED) + '" stroke-width="9"/>'; }
  function endBars() { // barres noires obliques de fin
    return '<g stroke="#333" stroke-width="2.4"><path d="M24 84L84 24M20 78L78 20M28 88L88 28M17 72L72 17M33 91L91 33"/></g>';
  }
  function inCircle(p, s) { return g(p, BLK, 'translate(' + (50 - 50 * s) + ' ' + (50 - 50 * s) + ') scale(' + s + ')'); }
  function inCircleW(p, s) { return g(p, WHT, 'translate(' + (50 - 50 * s) + ' ' + (50 - 50 * s) + ') scale(' + s + ')'); }

  /* ---------- Catalogue ---------- */
  var S = {};
  function def(code, name, cat, draw, desc, vb) { S[code] = { code: code, name: name, cat: cat, draw: draw, desc: desc || '', vb: vb || '0 0 100 100' }; }

  // A. Danger
  def('A1a', 'Virage dangereux à gauche', 'A', function () { return triangle(P.curveL); });
  def('A1b', 'Virage dangereux à droite', 'A', function () { return triangle(P.curveR); });
  def('A1c', 'Succession de virages, le premier à gauche', 'A', function () { return triangle(P.curveLR); });
  def('A1d', 'Succession de virages, le premier à droite', 'A', function () { return triangle(P.curveRL); });
  def('A3', 'Descente dangereuse', 'A', function () { return triangle(P.down); });
  def('A5', 'Montée à forte inclinaison', 'A', function () { return triangle(P.up); });
  def('A7a', 'Chaussée rétrécie', 'A', function () { return triangle(P.narrow); });
  def('A7b', 'Chaussée rétrécie par la gauche', 'A', function () { return triangle(P.narrowL); });
  def('A7c', 'Chaussée rétrécie par la droite', 'A', function () { return triangle(P.narrowR); });
  def('A9', 'Pont mobile', 'A', function () { return triangle(P.bridge); });
  def('A11', 'Débouché sur un quai ou une berge', 'A', function () { return triangle(P.quay); });
  def('A13', 'Dos d\'âne ou chaussée déformée', 'A', function () { return triangle(P.hump2); });
  def('A14', 'Dispositif(s) surélevé(s) (ralentisseur)', 'A', function () { return triangle(P.bump); });
  def('A15', 'Chaussée glissante', 'A', function () { return triangle(P.slip); });
  def('A17', 'Projection de gravillons', 'A', function () { return triangle(P.gravel); });
  def('A19', 'Chute de pierres', 'A', function () { return triangle(P.rocks); });
  def('A21', 'Passage pour piétons', 'A', function () { return triangle(P.ped); });
  def('A23', 'Endroit fréquenté par des enfants', 'A', function () { return triangle(P.child); });
  def('A25', 'Débouché de cyclistes et cyclomotoristes', 'A', function () { return triangle(P.bike); });
  def('A27', 'Passage d\'animaux domestiques', 'A', function () { return triangle(P.cow); });
  def('A29', 'Passage de gibier', 'A', function () { return triangle(P.deer); });
  def('A31', 'Travaux', 'A', function () { return triangle(P.works); });
  def('A33', 'Signaux lumineux de circulation', 'A', function () { return triangle(P.lights); });
  def('A35', 'Avions volant à basse altitude', 'A', function () { return triangle(P.plane); });
  def('A37', 'Vent latéral', 'A', function () { return triangle(P.wind); });
  def('A39', 'Circulation dans les deux sens', 'A', function () { return triangle(P.twoway); });
  def('A41', 'Passage à niveau avec barrières', 'A', function () { return triangle(P.fence); });
  def('A43', 'Passage à niveau sans barrières', 'A', function () { return triangle(P.train); });
  def('A45', 'Croix de Saint-André : passage à niveau à une voie', 'A', function () {
    return '<g transform="rotate(35 50 50)"><rect x="6" y="40" width="88" height="20" fill="#fff" stroke="' + RED + '" stroke-width="3"/><path fill="' + RED + '" d="M14 40h12v20H14zM38 40h12v20H38zM62 40h12v20H62z"/></g><g transform="rotate(-35 50 50)"><rect x="6" y="40" width="88" height="20" fill="#fff" stroke="' + RED + '" stroke-width="3"/><path fill="' + RED + '" d="M14 40h12v20H14zM38 40h12v20H38zM62 40h12v20H62z"/></g>';
  }, 'Placée juste avant le passage à niveau sans barrières, à proximité immédiate.');
  def('A47', 'Croix de Saint-André : passage à niveau à plusieurs voies', 'A', function () {
    return S.A45.draw() + '<g transform="translate(0 78)"><rect x="18" y="0" width="64" height="16" fill="#fff" stroke="' + RED + '" stroke-width="3"/><path fill="' + RED + '" d="M24 0h10v16H24zM44 0h10v16H44zM64 0h10v16H64z"/></g>';
  }, '', '0 0 100 100');
  def('A49', 'Traversée de voies de tram', 'A', function () { return triangle(P.tram); });
  def('A51', 'Danger non défini (autre danger)', 'A', function () { return triangle(P.excl); });
  def('A53', 'Annonce d\'un embouteillage / file', 'A', function () { return triangle('<g transform="translate(18 0) scale(.66)">' + P.carFront + '</g><g transform="translate(6 40) scale(.6)">' + P.carFront + '</g><g transform="translate(44 40) scale(.6)">' + P.carFront + '</g>'); });

  // B. Priorité
  def('B1', 'Céder le passage', 'B', function () { return triangle('', true); }, 'Céder le passage aux conducteurs venant de droite et de gauche. On ne doit pas forcément s\'arrêter.');
  def('B5', 'Arrêt obligatoire (STOP)', 'B', function () {
    return '<path d="M30 4h40l26 26v40L70 96H30L4 70V30z" fill="' + RED + '" stroke="#fff" stroke-width="3"/>' + txt(50, 60, 'STOP', 28, WHT);
  }, 'Arrêt obligatoire à la ligne d\'arrêt (ou au bord de la chaussée), puis céder le passage.');
  def('B7', 'Annonce du signal STOP', 'B', function () {
    return triangle('', true) + txt(50, 46, 'STOP', 15, BLK);
  }, 'Le panneau additionnel indique la distance jusqu\'au STOP (par ex. 150 m).');
  def('B9', 'Voie prioritaire', 'B', function () {
    return '<path d="M50 3l47 47-47 47L3 50z" fill="#fff" stroke="#444" stroke-width="2"/><path d="M50 16l34 34-34 34-34-34z" fill="' + YEL + '"/>';
  }, 'Vous avez priorité à tous les carrefours, jusqu\'au signal B11.');
  def('B11', 'Fin de voie prioritaire', 'B', function () {
    return S.B9.draw() + '<path d="M22 78L78 22" stroke="#222" stroke-width="7"/>';
  });
  def('B15', 'Priorité au prochain carrefour', 'B', function () { return triangle(P.prioCross); }, 'Vous avez la priorité au prochain carrefour seulement.');
  def('B17', 'Carrefour où la priorité de droite s\'applique', 'B', function () { return triangle(P.xmark); });
  def('B19', 'Céder le passage aux conducteurs venant en sens inverse', 'B', function () {
    return circleRed('<path d="M38 82V36H30l10-18 10 18h-8v46z" fill="' + RED + '"/><path d="M62 18v46h8L60 82 50 64h8V18z" fill="' + BLK + '"/>');
  }, 'Passage étroit : vous devez laisser passer ceux qui arrivent en face.');
  def('B21', 'Priorité par rapport aux conducteurs venant en sens inverse', 'B', function () {
    return square('<path d="M36 84V36H26l12-22 12 22H40v48z" fill="#fff"/><path d="M64 14v46h8L64 78l-8-18h8V14z" fill="' + RED + '"/>');
  });
  def('B22', 'Cyclistes : franchir le feu rouge pour tourner à droite', 'B', function () {
    return triangle('', true).replace('M22 18h56L50 72z', 'M22 18h56L50 72z') + g('<g transform="translate(28 18) scale(.44)">' + P.bike + '</g><path d="M48 46h10v-8l10 12-10 12v-8H48z"/>', '#e48a00');
  }, 'Placé sous un feu : les cyclistes (et speed pedelecs) peuvent passer au rouge ou à l\'orange pour tourner à droite, en cédant le passage.');
  def('B23', 'Cyclistes : franchir le feu rouge pour aller tout droit', 'B', function () {
    return triangle('', true) + g('<g transform="translate(28 18) scale(.44)">' + P.bike + '</g><path d="M66 60V44h-6l8-12 8 12h-6v16z"/>', '#e48a00');
  });

  // C. Interdiction
  def('C1', 'Sens interdit pour tout conducteur', 'C', function () {
    return '<circle cx="50" cy="50" r="46" fill="' + RED + '"/><rect x="16" y="41" width="68" height="18" fill="#fff"/>';
  });
  def('C3', 'Accès interdit, dans les deux sens, à tout conducteur', 'C', function () { return circleRed(); });
  def('C5', 'Accès interdit aux véhicules à moteur (sauf 2 roues sans side-car)', 'C', function () { return circleRed(inCircle(P.car, .6)); });
  def('C7', 'Accès interdit aux motos', 'C', function () { return circleRed(inCircle(P.moto, .6)); });
  def('C9', 'Accès interdit aux cyclomoteurs', 'C', function () { return circleRed(inCircle(P.cyclomoteur, .6)); });
  def('C11', 'Accès interdit aux cyclistes', 'C', function () { return circleRed(inCircle(P.bike, .6)); });
  def('C15', 'Accès interdit aux cavaliers', 'C', function () { return circleRed(inCircle(P.horse, .58)); });
  def('C19', 'Accès interdit aux piétons', 'C', function () { return circleRed(inCircle(P.ped, .6)); });
  def('C21', 'Accès interdit aux véhicules de plus de x tonnes (masse réelle)', 'C', function (o) {
    return circleRed(txt(50, 60, (o && o.v ? o.v : '5,5') + 't', 25));
  });
  def('C23', 'Accès interdit aux véhicules transportant des choses (MMA > 3,5 t)', 'C', function () { return circleRed(inCircle(P.truck, .58)); });
  def('C25', 'Accès interdit aux véhicules plus longs que x m', 'C', function (o) {
    return circleRed('<path d="M18 50h64M18 50l10-8v16zM82 50l-10-8v16z" fill="#111" stroke="#111" stroke-width="3"/>' + txt(50, 40, (o && o.v ? o.v : '10') + 'm', 17));
  });
  def('C27', 'Accès interdit aux véhicules plus larges que x m', 'C', function (o) {
    return circleRed('<path d="M24 34l10 10-10 10M76 34L66 44l10 10" fill="none" stroke="#111" stroke-width="4"/>' + txt(50, 70, (o && o.v ? o.v : '2') + 'm', 19));
  });
  def('C29', 'Accès interdit aux véhicules plus hauts que x m', 'C', function (o) {
    return circleRed('<path d="M40 22l10 12 10-12M40 78l10-12 10 12" fill="none" stroke="#111" stroke-width="4"/>' + txt(50, 57, (o && o.v ? o.v : '3,5') + 'm', 17));
  });
  def('C31a', 'Interdiction de tourner à gauche', 'C', function () { return circleRed(inCircle(P.arrowTurnL, .55) + bar()); }, 'Valable au prochain carrefour.');
  def('C31b', 'Interdiction de tourner à droite', 'C', function () { return circleRed(inCircle(P.arrowTurnR, .55) + bar()); }, 'Valable au prochain carrefour.');
  def('C33', 'Interdiction de faire demi-tour', 'C', function () { return circleRed(inCircle(P.uturn, .55) + bar()); }, 'Jusqu\'au prochain carrefour (ou au carrefour suivant).');
  def('C35', 'Interdiction de dépasser', 'C', function () {
    return circleRed('<g transform="translate(14 26) scale(.4)">' + g(P.carFront, RED) + '</g><g transform="translate(46 26) scale(.4)">' + g(P.carFront, BLK) + '</g>');
  }, 'Interdit de dépasser par la gauche un véhicule à plus de deux roues (les motos, cyclos et vélos peuvent être dépassés). Valable jusqu\'au signal C37 ou au prochain carrefour selon la signalisation.');
  def('C37', 'Fin de l\'interdiction de dépasser', 'C', function () {
    return '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#999" stroke-width="2"/><g opacity=".55"><g transform="translate(14 26) scale(.4)">' + g(P.carFront, '#777') + '</g><g transform="translate(46 26) scale(.4)">' + g(P.carFront, '#222') + '</g></g>' + endBars();
  });
  def('C39', 'Interdiction aux camions de dépasser', 'C', function () {
    return circleRed('<g transform="translate(10 28) scale(.42)">' + g(P.truck, RED) + '</g><g transform="translate(48 28) scale(.42)">' + g(P.carFront, BLK) + '</g>');
  });
  def('C43', 'Vitesse maximale autorisée', 'C', function (o) {
    return circleRed(txt(50, 63, (o && o.v ? o.v : '50'), (o && String(o.v).length > 2) ? 30 : 38));
  }, 'Valable jusqu\'au prochain carrefour (sauf s\'il est placé dans un signal de zone).');
  def('C45', 'Fin de la limitation de vitesse', 'C', function (o) {
    return '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#999" stroke-width="2"/>' + txt(50, 63, (o && o.v ? o.v : '70'), 38, '#777') + endBars();
  });
  def('C46', 'Fin de toutes les interdictions locales', 'C', function () {
    return '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#999" stroke-width="2"/>' + endBars();
  });

  // D. Obligation
  def('D1a', 'Obligation de suivre la direction (tout droit)', 'D', function () { return circleBlue(inCircleW(P.arrowUp, .58)); });
  def('D1b', 'Obligation de tourner à droite', 'D', function () { return circleBlue(inCircleW(P.arrowTurnR, .58)); }, 'Flèche coudée : l\'obligation vaut au carrefour.');
  def('D1c', 'Obligation de tourner à gauche', 'D', function () { return circleBlue(inCircleW(P.arrowTurnL, .58)); });
  def('D1d', 'Obligation de passer à droite (de l\'obstacle)', 'D', function () { return circleBlue(inCircleW('<path d="M30 20l42 42V44h12v40H44V72h18L22 30z"/>', .6)); }, 'Flèche oblique : passer du côté indiqué de l\'obstacle.');
  def('D1e', 'Obligation : tout droit ou à droite', 'D', function () { return circleBlue(inCircleW('<path d="M30 94V36H18l18-28 18 28H42v20h14V44l26 20-26 20V72H42v22z"/>', .6)); });
  def('D1f', 'Obligation : tout droit ou à gauche', 'D', function () { return circleBlue(inCircleW('<g transform="translate(100 0) scale(-1 1)"><path d="M30 94V36H18l18-28 18 28H42v20h14V44l26 20-26 20V72H42v22z"/></g>', .6)); });
  def('D3', 'Contournement obligatoire par la droite ou par la gauche', 'D', function () { return circleBlue(inCircleW('<path d="M50 50L22 22M50 50l28-28M50 50v44" stroke="#fff" stroke-width="10" fill="none"/><path d="M8 8h28L8 36zM92 8H64l28 28z"/>', .62)); });
  def('D5', 'Carrefour giratoire (rond-point)', 'D', function () { return circleBlue(inCircleW(P.ring, .66)); });
  def('D7', 'Piste cyclable obligatoire', 'D', function () { return circleBlue(inCircleW(P.bike, .64)); });
  def('D9', 'Chemin obligatoire pour piétons et cyclistes', 'D', function () {
    return circleBlue('<path d="M50 6v88" stroke="#fff" stroke-width="3"/><g transform="translate(14 28) scale(.38)">' + g(P.ped, WHT) + '</g><g transform="translate(51 30) scale(.38)">' + g(P.bike, WHT) + '</g>');
  });
  def('D10', 'Chemin partagé piétons et cyclistes', 'D', function () {
    return circleBlue('<g transform="translate(30 10) scale(.4)">' + g(P.ped, WHT) + '</g><g transform="translate(30 50) scale(.4)">' + g(P.bike, WHT) + '</g>');
  });
  def('D11', 'Chemin obligatoire pour piétons', 'D', function () { return circleBlue(inCircleW(P.ped, .62)); });
  def('D13', 'Chemin obligatoire pour cavaliers', 'D', function () { return circleBlue(inCircleW(P.horse, .62)); });

  // E. Arrêt et stationnement
  def('E1', 'Stationnement interdit', 'E', function () {
    return '<circle cx="50" cy="50" r="46" fill="' + RED + '"/><circle cx="50" cy="50" r="35" fill="' + BLUE + '"/>' + bar();
  }, 'Du côté où il est placé, jusqu\'au prochain carrefour. L\'arrêt reste permis.');
  def('E3', 'Arrêt et stationnement interdits', 'E', function () {
    return '<circle cx="50" cy="50" r="46" fill="' + RED + '"/><circle cx="50" cy="50" r="35" fill="' + BLUE + '"/><path d="M22 78L78 22M22 22l56 56" stroke="' + RED + '" stroke-width="9"/>';
  });
  def('E5', 'Stationnement interdit du 1er au 15 du mois', 'E', function () {
    return S.E1.draw() + txt(38, 56, 'I', 22, WHT);
  }, 'Stationnement alterné semi-mensuel (supprimé par le nouveau Code au 1er juin 2027).');
  def('E7', 'Stationnement interdit du 16 à la fin du mois', 'E', function () {
    return S.E1.draw() + txt(62, 56, 'II', 22, WHT);
  });
  def('E9a', 'Stationnement autorisé (parking)', 'E', function () { return square(txt(50, 74, 'P', 70, WHT)); });
  def('E9b', 'Parking réservé aux voitures, minibus, motos', 'E', function () { return square(txt(50, 48, 'P', 44, WHT) + '<g transform="translate(25 52) scale(.5)">' + g(P.car, WHT) + '</g>'); });
  def('E9handi', 'Parking réservé aux personnes handicapées', 'E', function () { return square(txt(50, 48, 'P', 44, WHT) + '<g transform="translate(33 52)"><circle cx="18" cy="6" r="5" fill="#fff"/><path d="M14 14h7v12h12l6 14-5 2-5-10H14z" fill="#fff"/><path d="M10 26a14 14 0 1 0 22 12" stroke="#fff" stroke-width="4" fill="none"/></g>'); });
  def('E11', 'Stationnement alterné : changer de côté à la date', 'E', function () { return square('<rect x="16" y="20" width="68" height="60" fill="#fff"/>' + txt(50, 46, '1-15', 16, BLUE) + txt(50, 70, '16-31', 16, BLUE)); });
  def('E9disc', 'Zone de stationnement à durée limitée (disque)', 'E', function () {
    return square('<rect x="12" y="12" width="76" height="76" fill="#fff"/>' + txt(50, 52, 'ZONE', 16, BLUE) + '<g transform="translate(30 56)"><rect x="0" y="0" width="40" height="28" rx="3" fill="' + BLUE + '"/><circle cx="20" cy="14" r="10" fill="#fff"/><path d="M20 14V7M20 14h6" stroke="' + BLUE + '" stroke-width="2"/></g>');
  });

  // F. Indication
  def('F1', 'Début d\'agglomération', 'F', function (o) {
    return '<rect x="2" y="22" width="96" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/>' + txt(50, 58, (o && o.v) || 'NAMUR', 18, BLK);
  }, 'Vitesse max. 50 km/h (30 km/h par défaut en Région bruxelloise).');
  def('F3', 'Fin d\'agglomération', 'F', function (o) {
    return S.F1.draw(o) + '<path d="M6 74L94 26" stroke="' + RED + '" stroke-width="6"/>';
  });
  def('F4a', 'Début de zone 30', 'F', function () {
    return '<rect x="10" y="2" width="80" height="96" rx="4" fill="#fff" stroke="#111" stroke-width="2"/>' + txt(50, 22, 'ZONE', 17) + '<g transform="translate(18 28) scale(.64)">' + circleRed(txt(50, 63, '30', 38)) + '</g>';
  });
  def('F4b', 'Fin de zone 30', 'F', function () {
    return S.F4a.draw() + '<path d="M14 92L86 8" stroke="#222" stroke-width="4"/>';
  });
  def('F5', 'Début d\'autoroute', 'F', function () {
    return square('<path d="M26 92L42 40M74 92L58 40" stroke="#fff" stroke-width="7" fill="none"/><path d="M50 92V74M50 64V52" stroke="#fff" stroke-width="4"/><path d="M14 30h72v10H14z" fill="#fff"/><path d="M22 40v10M78 40v10" stroke="#fff" stroke-width="6"/>');
  }, 'Vitesse max. 120 km/h, min. 70 km/h (si les conditions le permettent).');
  def('F7', 'Fin d\'autoroute', 'F', function () { return S.F5.draw() + '<path d="M10 90L90 10" stroke="' + RED + '" stroke-width="7"/>'; });
  def('F9', 'Route pour automobiles', 'F', function () { return square('<g transform="translate(15 15) scale(.7)">' + g(P.car, WHT) + '</g>'); }, 'Réservée aux véhicules à moteur pouvant rouler à au moins 70 km/h (pas de cyclos, vélos, piétons).');
  def('F11', 'Fin de route pour automobiles', 'F', function () { return S.F9.draw() + '<path d="M10 90L90 10" stroke="' + RED + '" stroke-width="7"/>'; });
  def('F12a', 'Début de zone résidentielle / zone de rencontre', 'F', function () {
    return '<rect x="4" y="4" width="92" height="92" rx="6" fill="' + BLUE + '" stroke="#fff" stroke-width="3"/><rect x="10" y="10" width="80" height="80" fill="#fff"/><path d="M14 78h72" stroke="#555" stroke-width="2"/><path d="M18 76V50l12-10 12 10v26z" fill="#e33"/><g transform="translate(46 40) scale(.36)">' + g(P.ped, BLK) + '</g><g transform="translate(64 50) scale(.26)">' + g(P.child, BLK) + '</g><g transform="translate(46 64) scale(.2)">' + g(P.car, '#333') + '</g>';
  }, 'Vitesse max. 20 km/h. Les piétons peuvent utiliser toute la largeur de la voie ; jeux autorisés.');
  def('F12b', 'Fin de zone résidentielle', 'F', function () { return S.F12a.draw() + '<path d="M10 90L90 10" stroke="' + RED + '" stroke-width="6"/>'; });
  def('F17', 'Bande réservée aux bus (et autres véhicules autorisés)', 'F', function () {
    return square('<path d="M28 20v62M72 20v62" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/>' + txt(50, 56, 'BUS', 20, WHT));
  });
  def('F19', 'Voie publique à sens unique', 'F', function () { return square(inCircleW(P.arrowUp, .66)); });
  def('F45', 'Voie sans issue', 'F', function () {
    return square('<path d="M42 92V40" stroke="#fff" stroke-width="16"/><rect x="22" y="18" width="40" height="16" fill="' + RED + '"/>');
  });
  def('F47', 'Fin de travaux', 'F', function () { return square('<rect x="10" y="30" width="80" height="40" fill="#fff"/>' + txt(50, 56, 'FIN', 20, BLUE)); });
  def('F49', 'Passage pour piétons', 'F', function () {
    return square('<path d="M50 14l38 70H12z" fill="#fff"/><g transform="translate(32 36) scale(.38)">' + g(P.ped, BLK) + '</g><path d="M16 88h68" stroke="#fff" stroke-width="4"/>');
  });
  def('F50', 'Passage pour cyclistes et cyclomotoristes', 'F', function () {
    return square('<path d="M50 14l38 70H12z" fill="#fff"/><g transform="translate(30 44) scale(.4)">' + g(P.bike, BLK) + '</g>');
  });
  def('F59', 'Parking de délestage / P+R', 'F', function () { return square(txt(50, 60, 'P+R', 34, WHT)); });
  def('F87', 'Ralentisseur (dispositif surélevé)', 'F', function () { return square('<path d="M50 14l38 70H12z" fill="#fff"/><path d="M22 76h10q18-26 36 0h10" fill="none" stroke="#111" stroke-width="6"/>'); });
  def('F99a', 'Chemin réservé (piétons, cyclistes, cavaliers...)', 'F', function () {
    return '<rect x="14" y="2" width="72" height="96" rx="4" fill="#fff" stroke="#111" stroke-width="2"/><g transform="translate(24 6) scale(.5)">' + g(P.ped, BLK) + '</g><g transform="translate(24 36) scale(.5)">' + g(P.bike, BLK) + '</g><g transform="translate(24 66) scale(.5)">' + g(P.horse, BLK) + '</g>';
  });
  def('F103', 'Début de zone piétonne', 'F', function () {
    return '<rect x="10" y="2" width="80" height="96" rx="4" fill="#fff" stroke="#111" stroke-width="2"/>' + txt(50, 22, 'ZONE', 17) + '<g transform="translate(22 30) scale(.56)">' + square(inCircleW(P.ped, .64)) + '</g>';
  }, 'Accès aux véhicules seulement si autorisés, à l\'allure du pas.');
  def('F111', 'Début de rue cyclable', 'F', function () {
    return '<rect x="4" y="4" width="92" height="92" rx="6" fill="#fff" stroke="#111" stroke-width="2"/>' + txt(50, 22, 'RUE', 14) + '<g transform="translate(24 26) scale(.52)">' + circleBlue(inCircleW(P.bike, .62)) + '</g><g transform="translate(36 80) scale(.28)">' + g(P.car, BLK) + '</g>' + txt(70, 92, '30', 12);
  }, 'Les cyclistes peuvent utiliser toute la largeur de la bande ; les véhicules à moteur ne peuvent pas les dépasser ; 30 km/h max.');
  def('F23', 'Numéro de route', 'F', function (o) { return '<rect x="6" y="28" width="88" height="44" rx="5" fill="' + ((o && o.c) || '#fff') + '" stroke="#111" stroke-width="2"/>' + txt(50, 60, (o && o.v) || 'N4', 24, (o && o.tc) || BLK); });
  def('Zone30', 'Zone 30 (abords d\'école)', 'F', function () { return S.F4a.draw(); });

  def('Tri', 'Triangle de danger (accessoire)', 'X', function () { return '<path d="M50 8l44 80H6z" fill="none" stroke="' + RED + '" stroke-width="10" stroke-linejoin="round"/><path d="M50 30l24 44H26z" fill="#fff" stroke="' + RED + '" stroke-width="3"/><path d="M50 88v10" stroke="#555" stroke-width="4"/>'; });
  def('B3', 'Annonce du signal « Céder le passage »', 'B', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'B3', 18); }, '', '0 0 100 100'); S['B3'].pngOnly = true;
  def('B13', 'Annonce de la fin de la voie prioritaire', 'B', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'B13', 18); }, '', '0 0 100 100'); S['B13'].pngOnly = true;
  def('B15a', 'Priorité au prochain carrefour (forme du carrefour indiquée)', 'B', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'B15a', 18); }, '', '0 0 100 100'); S['B15a'].pngOnly = true;
  def('C6', 'Accès interdit aux quads', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C6', 18); }, '', '0 0 100 100'); S['C6'].pngOnly = true;
  def('C13', 'Accès interdit aux véhicules attelés', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C13', 18); }, '', '0 0 100 100'); S['C13'].pngOnly = true;
  def('C17', 'Accès interdit aux charrettes à bras', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C17', 18); }, '', '0 0 100 100'); S['C17'].pngOnly = true;
  def('C22', 'Accès interdit aux autocars', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C22', 18); }, '', '0 0 100 100'); S['C22'].pngOnly = true;
  def('C24a', 'Accès interdit aux véhicules transportant des marchandises dangereuses', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C24a', 18); }, '', '0 0 100 100'); S['C24a'].pngOnly = true;
  def('C41', "Fin de l'interdiction de dépasser pour les camions", 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C41', 18); }, '', '0 0 100 100'); S['C41'].pngOnly = true;
  def('C47', 'Péage', 'C', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'C47', 18); }, '', '0 0 100 100'); S['C47'].pngOnly = true;
  def('D9a', 'Chemin obligatoire : piétons et cyclistes séparés', 'D', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'D9a', 18); }, '', '0 0 100 100'); S['D9a'].pngOnly = true;
  def('E9c', 'Parking réservé aux camionnettes et camions', 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9c', 18); }, '', '0 0 100 100'); S['E9c'].pngOnly = true;
  def('E9d', 'Parking réservé aux autocars', 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9d', 18); }, '', '0 0 100 100'); S['E9d'].pngOnly = true;
  def('E9h', 'Parking réservé aux mobilhomes', 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9h', 18); }, '', '0 0 100 100'); S['E9h'].pngOnly = true;
  def('E9i', 'Parking réservé aux motos', 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9i', 18); }, '', '0 0 100 100'); S['E9i'].pngOnly = true;
  def('E9e', "Stationnement obligatoire sur l'accotement ou le trottoir", 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9e', 18); }, '', '0 0 100 100'); S['E9e'].pngOnly = true;
  def('E9f', "Stationnement obligatoire en partie sur l'accotement ou le trottoir", 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9f', 18); }, '', '0 0 100 100'); S['E9f'].pngOnly = true;
  def('E9g', 'Stationnement obligatoire sur la chaussée', 'E', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'E9g', 18); }, '', '0 0 100 100'); S['E9g'].pngOnly = true;
  def('F105', 'Fin de zone piétonne', 'F', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'F105', 18); }, '', '0 0 100 100'); S['F105'].pngOnly = true;
  def('F113', 'Fin de rue cyclable', 'F', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'F113', 18); }, '', '0 0 100 100'); S['F113'].pngOnly = true;
  def('F99b', 'Fin de chemin réservé', 'F', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'F99b', 18); }, '', '0 0 100 100'); S['F99b'].pngOnly = true;
  def('F101a complet', 'Fin de chemin réservé', 'F', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'F101a complet', 18); }, '', '0 0 100 100'); S['F101a complet'].pngOnly = true;
  def('F21', 'Voie publique à sens unique (au carrefour)', 'F', function () { return '<rect x="6" y="6" width="88" height="88" rx="8" fill="#eee" stroke="#999"/>' + txt(50, 58, 'F21', 18); }, '', '0 0 100 100'); S['F21'].pngOnly = true;
  // Panneau additionnel (texte)
  def('Mtxt', 'Panneau additionnel', 'M', function (o) {
    return '<rect x="4" y="22" width="92" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/>' + txt(50, 59, (o && o.v) || '150 m', (o && o.s) || 22);
  });
  def('Mlen', 'Panneau additionnel : longueur du tronçon', 'M', function (o) {
    return '<rect x="4" y="22" width="92" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="M20 30v40M14 36l6-8 6 8M14 64l6 8 6-8" fill="none" stroke="#111" stroke-width="3"/>' + txt(58, 59, (o && o.v) || '200 m', 20);
  });
  def('Mup', 'Panneau additionnel : début de réglementation', 'M', function () { return '<rect x="4" y="22" width="92" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="M50 70V34M40 44l10-12 10 12" fill="none" stroke="#111" stroke-width="5"/>'; });
  def('Mdown', 'Panneau additionnel : fin de réglementation', 'M', function () { return '<rect x="4" y="22" width="92" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="M50 30v36M40 56l10 12 10-12" fill="none" stroke="#111" stroke-width="5"/>'; });
  def('Mtrace', 'Panneau additionnel : tracé de la voie prioritaire', 'M', function (o) {
    var d = (o && o.v) || 'right';
    var main = d === 'right' ? 'M50 92V54h40' : 'M50 92V54H10';
    var other = d === 'right' ? 'M10 54h40V12' : 'M90 54H50V12';
    return '<rect x="6" y="6" width="88" height="88" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><path d="' + other + '" stroke="#111" stroke-width="5" fill="none"/><path d="' + main + '" stroke="#111" stroke-width="13" fill="none"/>';
  });

  // Feux de signalisation (spécial)
  function light(state, extra) {
    var on = { r: '#e41b1b', o: '#ffa000', v: '#18b34a', off: '#3a3a3a' };
    var r = state === 'rouge' || state === 'rouge+fleche' ? on.r : on.off;
    var o = state === 'orange' || state === 'orangecl' ? on.o : on.off;
    var v = state === 'vert' ? on.v : on.off;
    var s = '<rect x="30" y="4" width="40" height="92" rx="8" fill="#1e1e1e"/>' +
      '<circle cx="50" cy="20" r="11" fill="' + r + '"/><circle cx="50" cy="50" r="11" fill="' + o + '"/>';
    if (state === 'flechevert') s += '<circle cx="50" cy="80" r="11" fill="' + on.off + '"/><path d="M42 80h10v-6l8 6-8 6v-6" fill="' + on.v + '" stroke="' + on.v + '" stroke-width="3"/>';
    else s += '<circle cx="50" cy="80" r="11" fill="' + v + '"/>';
    if (state === 'rouge+fleche') s += '<rect x="72" y="66" width="24" height="28" rx="5" fill="#1e1e1e"/><path d="M76 80h10v-6l8 6-8 6v-6z" fill="' + on.v + '"/>';
    return s;
  }
  def('L-rouge', 'Feu rouge', 'L', function () { return light('rouge'); }, '', '0 0 100 100');
  def('L-orange', 'Feu orange fixe', 'L', function () { return light('orange'); });
  def('L-vert', 'Feu vert', 'L', function () { return light('vert'); });
  def('L-off', 'Feux éteints', 'L', function () { return light('off'); });
  def('L-orangecl', 'Feu orange clignotant', 'L', function () { return light('orangecl') + '<path d="M66 40l8-4M66 60l8 4M34 40l-8-4M34 60l-8 4" stroke="#ffa000" stroke-width="3"/>'; });
  def('L-rougefleche', 'Feu rouge avec flèche verte (à droite)', 'L', function () { return light('rouge+fleche'); });
  def('L-flechevert', 'Flèche verte', 'L', function () { return light('flechevert'); });
  def('L-tram', 'Feux pour trams et bus (barres blanches)', 'L', function () {
    return '<rect x="30" y="4" width="40" height="92" rx="8" fill="#1e1e1e"/><path d="M40 20h20" stroke="#fff" stroke-width="5"/><circle cx="50" cy="50" r="6" fill="#555"/><path d="M50 72v16" stroke="#555" stroke-width="5"/>';
  });
  def('L-pn', 'Passage à niveau : 2 feux rouges clignotants', 'L', function () {
    return '<rect x="4" y="22" width="92" height="44" rx="22" fill="#111"/><circle cx="26" cy="44" r="14" fill="#e41b1b"/><circle cx="74" cy="44" r="14" fill="#3a3a3a"/><path d="M50 66v32" stroke="#888" stroke-width="5"/>';
  });
  def('L-blanc', 'Passage à niveau : feu blanc lunaire clignotant', 'L', function () {
    return '<rect x="4" y="22" width="92" height="44" rx="22" fill="#111"/><circle cx="26" cy="44" r="14" fill="#3a3a3a"/><circle cx="74" cy="44" r="14" fill="#3a3a3a"/><circle cx="50" cy="44" r="9" fill="#eef4ff"/><path d="M50 66v32" stroke="#888" stroke-width="5"/>';
  });

  /* ---------- Rendu ---------- */
  var PNG = null;
  function pngFor(code, v) {
    if (!window.PANNEAUX) return null;
    if (!PNG) { PNG = {}; window.PANNEAUX.forEach(function (x) { var k = x.k.toLowerCase(); if (!PNG[k]) PNG[k] = x.p; }); }
    var c = code.toLowerCase();
    if (v && /^c4[35]$/.test(c)) return PNG[c + ' ' + v + 'kmh'] || null;
    if (v) return null;
    if (c === 'e9disc') return PNG['e9a disque'] || null;
    if (c === 'e9handi') return PNG['e9a handicap'] || null;
    if (c === 'f4a') return PNG['f4a 400x600'] || null;
    if (c === 'f4b') return PNG['f4b 400x600'] || null;
    if (c === 'f99a') return PNG['f99a complet'] || null;
    if (c === 'd9') return PNG['d9a'] || null;
    if (c === 'b15') return PNG['b15a'] || null;
    if (c === 'd3') return PNG['d3a'] || null;
    return PNG[c] || null;
  }
  function encPath(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  function render(code, size, opt) {
    var parts0 = String(code).split(':'), png = SIGNS_USE_PNG ? pngFor(parts0[0], parts0[1]) : null;
    if (png) {
      var d0 = S[parts0[0]], nm = d0 ? d0.name : parts0[0];
      return '<img class="sign" src="' + encPath(png) + '" alt="' + nm.replace(/"/g, '') + '" width="' + (size || 64) + '" height="' + (size || 64) + '" loading="lazy" data-code="' + code + '" onerror="this.outerHTML=window.SIGNS.svg(this.getAttribute(\'data-code\'),' + (size || 64) + ')">';
    }
    return svgRender(code, size, opt);
  }
  var SIGNS_USE_PNG = true;
  function svgRender(code, size, opt) {
    var parts = String(code).split(':'); // ex. C43:90
    var c = parts[0], o = opt || {};
    if (parts[1] && !o.v) o.v = parts[1];
    var d = S[c];
    if (!d) return '<span class="sign-missing">' + code + '</span>';
    var sz = size || 64;
    return '<svg class="sign" role="img" aria-label="' + d.name.replace(/"/g, '') + '" viewBox="' + d.vb + '" width="' + sz + '" height="' + sz + '" xmlns="http://www.w3.org/2000/svg">' + d.draw(o) + '</svg>';
  }
  /* Pile de panneaux sur un poteau : ex ['A1a', 'Mlen:200 m'] */
  function stack(codes, size) {
    var sz = size || 80;
    var h = '<div class="sign-stack">';
    codes.forEach(function (c) { h += render(c, /^M/.test(c) ? sz * .9 : sz); });
    return h + '<div class="pole"></div></div>';
  }
  window.SIGNS = { render: render, svg: svgRender, png: pngFor, enc: encPath, stack: stack, catalogue: S, pict: P };
})();
