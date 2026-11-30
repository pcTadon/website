/* Schémas nommés utilisés dans les cours et les questions + dessins des agents */
(function () {
  var ME = '#1f6feb', RED = '#e23b3b', GRN = '#21a35a';
  var L = {};
  L.tirette = { type: 'road', lanes: 2, lines: [{ at: 1, type: 'dashed', to: 400 }], hatch: [{ x: 224, y: 0, w: 48, h: 120 }], vehicles: [
    { x: 176, y: 70, kind: 'car', color: '#888' }, { x: 176, y: 150, kind: 'car', color: GRN, label: '1', labelSide: 'side' }, { x: 248, y: 180, kind: 'car', color: RED, label: '2', labelSide: 'side', blink: 'left', path: 'M240 158 L196 110' }, { x: 176, y: 230, kind: 'car', color: '#f2b705', label: '3', labelSide: 'side' }, { x: 248, y: 260, kind: 'car', color: ME, label: '4', labelSide: 'side' }, { x: 176, y: 310, kind: 'car', color: '#8e44ad', label: '5', labelSide: 'side' }],
    notes: [{ x: 300, y: 60, t: 'La bande se termine', anchor: 'start', size: 12 }] };
  L.panneAutoroute = { type: 'road', lanes: 3, laneWidth: 40, shoulder: 44, lines: [{ at: 1, type: 'dashed' }, { at: 2, type: 'dashed' }, { at: 'right', type: 'solid', width: 4 }], vehicles: [{ x: 284, y: 90, kind: 'car', color: ME, label: 'Panne', labelSide: 'side', blink: 'left' }, { x: 220, y: 330, kind: 'truck', color: RED }], signs: [{ x: 284, y: 320, codes: ['B1'] }], notes: [{ x: 336, y: 210, t: '100 m', size: 16, anchor: 'start' }, { x: 336, y: 228, t: 'minimum', size: 12, anchor: 'start' }] };
  L.panneAutoroute.signs = [{ x: 296, y: 300, codes: ['Tri'], size: 34 }];
  L.passagePietons = { type: 'road', lanes: 2, urban: true, lines: [{ at: 1, type: 'dashed', to: 150 }, { at: 1, type: 'dashed', from: 196 }], zebra: [150], hatch: [], vehicles: [{ x: 224, y: 290, kind: 'car', color: ME, label: 'Vous', me: true }], people: [{ x: 210, y: 166, r: 270, label: 'Engagé' }, { x: 112, y: 168, r: 90 }], notes: [{ x: 70, y: 150, t: 'Va s\'engager', size: 12 }, { x: 330, y: 260, t: '5 m : ni arrêt', size: 12 }, { x: 330, y: 276, t: 'ni stationnement', size: 12 }] };
  L.obstacle = { type: 'road', lanes: 2, lines: [{ at: 1, type: 'dashed' }], vehicles: [{ x: 224, y: 330, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 228, y: 210, kind: 'car', color: '#888' }, { x: 228, y: 160, kind: 'car', color: '#aaa' }, { x: 228, y: 110, kind: 'truck', color: '#888' }, { x: 176, y: 60, r: 180, kind: 'car', color: RED, label: 'A', labelSide: 'side' }] };
  L.stop = { arms: ['N', 'E', 'S', 'W'], marks: { S: 'stop' }, signs: [{ arm: 'S', codes: ['B5'] }], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', dist: 4 }, { arm: 'E', color: RED, label: 'A' }, { arm: 'W', color: GRN, label: 'B' }], notes: [{ x: 300, y: 380, t: 'Arrêt à la ligne, puis céder à A et B', size: 12 }] };
  L.prioDroite = { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', color: RED, label: 'Prioritaire', move: 'left', blink: 'left' }], notes: [{ x: 300, y: 384, t: 'Il vient de droite : je lui cède le passage', size: 12 }] };
  L.tournerGauche = { arms: ['N', 'E', 'S', 'W'], zebra: ['W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }, { arm: 'N', color: RED, label: '1', move: 'straight' }], people: [{ x: 110, y: 186, r: 0, label: '2' }] , notes: [{ x: 290, y: 384, t: '1 et 2 passent avant moi', size: 12 }] };
  L.fleches = { type: 'road', lanes: 3, laneWidth: 48, cross: 70, lines: [{ at: 1, type: 'solid', from: 70 }, { at: 2, type: 'solid', from: 70, to: 250 }, { at: 2, type: 'dashed', from: 250 }], arrows: [{ x: 200, y: 140, dir: 'left' }, { x: 248, y: 140, dir: 'straight' }], vehicles: [{ x: 200, y: 300, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 248, y: 330, kind: 'car', color: '#888' }] };

  function profil() {
    var h = '<svg class="scene wide" viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coupe de la voie publique">';
    h += '<rect width="600" height="230" fill="#f4f1ea"/>';
    h += '<rect x="0" y="40" width="40" height="120" fill="#c9b79c"/><rect x="560" y="40" width="40" height="120" fill="#c9b79c"/>';
    h += '<rect x="40" y="140" width="80" height="20" fill="#d9d6cf"/><rect x="120" y="148" width="50" height="12" fill="#b5523b"/><rect x="170" y="152" width="40" height="8" fill="#9cc985"/>';
    h += '<rect x="210" y="152" width="250" height="8" fill="#596069"/><path d="M335 155h0" stroke="#fff"/>';
    h += '<rect x="460" y="144" width="40" height="16" fill="#9cc985"/><rect x="500" y="140" width="60" height="20" fill="#d9d6cf"/>';
    function lab(x1, x2, t, y) { var m = (x1 + x2) / 2; return '<path d="M' + x1 + ' ' + y + 'H' + x2 + 'M' + x1 + ' ' + (y - 5) + 'v10M' + x2 + ' ' + (y - 5) + 'v10" stroke="#333"/><text x="' + m + '" y="' + (y + 18) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="#222">' + t + '</text>'; }
    h += lab(40, 120, 'Trottoir', 178) + lab(120, 170, 'Piste cyclable', 200) + lab(170, 210, 'Accotement', 178) + lab(210, 460, 'Chaussée', 200) + lab(460, 500, 'Accotement', 178) + lab(500, 560, 'Trottoir', 200);
    h += lab(0, 600, 'Voie publique (de façade à façade)', 22);
    h += '<g transform="translate(270 128) scale(.9)"><rect x="-11" y="-8" width="60" height="18" rx="6" fill="' + ME + '"/><circle cx="2" cy="12" r="6" fill="#222"/><circle cx="38" cy="12" r="6" fill="#222"/></g>';
    return h + '</svg>';
  }
  function enfant() {
    var h = '<svg class="scene wide" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Taille de 1,35 m">';
    h += '<rect width="600" height="200" fill="#f4f1ea"/>';
    h += '<path d="M60 180V20" stroke="#333" stroke-width="3"/>';
    for (var i = 0; i <= 14; i++) h += '<path d="M60 ' + (180 - i * 11) + 'h' + (i % 5 === 0 ? 14 : 7) + '" stroke="#333"/>';
    h += '<path d="M50 31H560" stroke="#e23b3b" stroke-width="2" stroke-dasharray="6 5"/><text x="66" y="26" font-family="Arial" font-weight="700" font-size="14" fill="#e23b3b">1,35 m</text>';
    // enfant petit dans un siège
    h += '<g transform="translate(150 70)"><rect x="0" y="40" width="70" height="70" rx="12" fill="#1f5aa6"/><rect x="5" y="0" width="60" height="50" rx="14" fill="#1f5aa6"/><circle cx="35" cy="34" r="14" fill="#f1c27d"/><rect x="20" y="50" width="30" height="40" rx="6" fill="#f39c12"/></g>';
    h += '<text x="185" y="196" text-anchor="middle" font-family="Arial" font-size="13" fill="#222">Moins de 1,35 m : siège adapté</text>';
    // enfant grand avec ceinture
    h += '<g transform="translate(400 20)"><circle cx="35" cy="20" r="16" fill="#f1c27d"/><rect x="15" y="38" width="40" height="70" rx="10" fill="#27ae60"/><rect x="18" y="106" width="14" height="54" fill="#34495e"/><rect x="38" y="106" width="14" height="54" fill="#34495e"/><path d="M18 42L54 100" stroke="#222" stroke-width="5"/></g>';
    h += '<text x="435" y="196" text-anchor="middle" font-family="Arial" font-size="13" fill="#222">1,35 m ou plus : ceinture normale</text>';
    return h + '</svg>';
  }
  function triangleNote(svg) { return svg; }

  /* Agents qualifiés (dessins originaux) */
  function agent(kind) {
    var body = '#1d3557', skin = '#f1c27d';
    var h = '<svg class="agent" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agent qualifié">';
    h += '<rect width="200" height="220" rx="12" fill="#eef3f8"/>';
    if (kind === 'side') {
      h += '<ellipse cx="100" cy="212" rx="40" ry="5" fill="rgba(0,0,0,.12)"/>';
      h += '<rect x="86" y="120" width="26" height="88" rx="6" fill="#16263e"/>';
      h += '<rect x="80" y="62" width="40" height="66" rx="12" fill="' + body + '"/>';
      h += '<rect x="106" y="70" width="80" height="13" rx="6" fill="' + body + '"/><circle cx="188" cy="76" r="7" fill="' + skin + '"/>';
      h += '<circle cx="100" cy="40" r="17" fill="' + skin + '"/><path d="M80 32h44l-4-12H86z" fill="' + body + '"/><rect x="78" y="30" width="48" height="6" fill="#111"/>';
      h += '<path d="M84 90h32" stroke="#ffd60a" stroke-width="5"/>';
    } else if (kind === 'up') {
      h += '<ellipse cx="100" cy="212" rx="44" ry="5" fill="rgba(0,0,0,.12)"/>';
      h += '<rect x="78" y="124" width="20" height="84" rx="6" fill="#16263e"/><rect x="102" y="124" width="20" height="84" rx="6" fill="#16263e"/>';
      h += '<rect x="70" y="66" width="60" height="64" rx="14" fill="' + body + '"/>';
      h += '<rect x="118" y="6" width="14" height="70" rx="7" fill="' + body + '"/><circle cx="125" cy="6" r="7" fill="' + skin + '"/>';
      h += '<rect x="64" y="72" width="14" height="56" rx="7" fill="' + body + '"/>';
      h += '<circle cx="100" cy="44" r="18" fill="' + skin + '"/><path d="M78 36h44l-4-12H82z" fill="' + body + '"/><rect x="76" y="34" width="48" height="6" fill="#111"/>';
      h += '<path d="M72 96h56" stroke="#ffd60a" stroke-width="6"/>';
    } else { // face, bras tendus
      h += '<ellipse cx="100" cy="212" rx="44" ry="5" fill="rgba(0,0,0,.12)"/>';
      h += '<rect x="78" y="124" width="20" height="84" rx="6" fill="#16263e"/><rect x="102" y="124" width="20" height="84" rx="6" fill="#16263e"/>';
      h += '<rect x="70" y="66" width="60" height="64" rx="14" fill="' + body + '"/>';
      h += '<rect x="6" y="70" width="70" height="14" rx="7" fill="' + body + '"/><rect x="124" y="70" width="70" height="14" rx="7" fill="' + body + '"/>';
      h += '<circle cx="8" cy="77" r="7" fill="' + skin + '"/><circle cx="192" cy="77" r="7" fill="' + skin + '"/>';
      h += '<circle cx="100" cy="44" r="18" fill="' + skin + '"/><path d="M78 36h44l-4-12H82z" fill="' + body + '"/><rect x="76" y="34" width="48" height="6" fill="#111"/>';
      h += '<path d="M72 96h56" stroke="#ffd60a" stroke-width="6"/>';
    }
    return h + '</svg>';
  }

  window.SCENES = L;
  window.SPECIAL = { profil: profil, enfant: enfant, agent: agent };
})();
