/* Cours – Parties G (où circuler), H (arrêt et stationnement) et I (divers) */
window.COURSE.push(
{
  id: 'g23-interdits', part: 'G', num: 23, title: 'Les sens interdits et les interdictions d\'accès',
  summary: 'Les panneaux ronds bordés de rouge : où ils valent, jusqu’où, et pour qui.',
  base: ['art:65', 'art:68', 'art:71'],
  html: `
<p class="chapo">Les panneaux d'interdiction sont ronds et bordés de rouge. Certains interdisent l'accès à une rue, d'autres une manœuvre ou une vitesse sur une distance précise.</p>
<h3>Où et jusqu'où ?</h3>
<ul>
  <li>Ils sont placés <strong>à droite</strong>, ou au-dessus de la chaussée quand la place manque ; un panneau à gauche ne fait que répéter.</li>
  <li>Les panneaux d'<strong>accès</strong> (C1, C3, C5…) se placent à l'entrée de la rue qu'ils interdisent.</li>
  <li>D'autres valent <strong>jusqu'au prochain carrefour inclus</strong> : demi-tour (C33), dépassement (C35), vitesse (C43)…</li>
  <li>Un panneau additionnel avec une distance (« 100 m ») annonce le début de l'interdiction.</li>
</ul>
<h3>Les panneaux d'accès</h3>
<div class="sign-grid">
  <div>{{sign:C1}}<p><strong>C1 – Sens interdit</strong> pour tout conducteur. Souvent avec « excepté cyclistes » (sens unique limité).</p></div>
  <div>{{sign:C3}}<p><strong>C3 – Accès interdit dans les deux sens</strong> à tout conducteur, sauf exceptions sur un panneau additionnel (« excepté circulation locale »).</p></div>
  <div>{{sign:C5}}<p><strong>C5</strong> – Interdit aux véhicules à moteur à plus de deux roues et aux motos avec side-car.</p></div>
  <div>{{sign:C7}}<p><strong>C7</strong> – Interdit aux motos.</p></div>
  <div>{{sign:C9}}<p><strong>C9</strong> – Interdit aux cyclomoteurs.</p></div>
  <div>{{sign:C11}}<p><strong>C11</strong> – Interdit aux cyclistes.</p></div>
  <div>{{sign:C19}}<p><strong>C19</strong> – Interdit aux piétons.</p></div>
  <div>{{sign:C21:5,5}}<p><strong>C21</strong> – Interdit si la <strong>masse en charge</strong> dépasse la valeur indiquée.</p></div>
  <div>{{sign:C23}}<p><strong>C23</strong> – Interdit aux véhicules de transport de choses de plus de 3,5 t de MMA (ou la valeur indiquée).</p></div>
  <div>{{sign:C25:10}}<p><strong>C25</strong> – Longueur maximale, chargement compris.</p></div>
  <div>{{sign:C27:2}}<p><strong>C27</strong> – Largeur maximale, chargement compris.</p></div>
  <div>{{sign:C29:3,5}}<p><strong>C29</strong> – Hauteur maximale, chargement compris.</p></div>
</div>
<h3>Les interdictions de manœuvre</h3>
<div class="sign-grid">
  <div>{{sign:C31a}}<p><strong>C31</strong> – Interdit de tourner à gauche (ou à droite) <strong>au prochain carrefour</strong>.</p></div>
  <div>{{sign:C33}}<p><strong>C33</strong> – Interdit de faire demi-tour, jusqu'au prochain carrefour inclus.</p></div>
  <div>{{sign:C46}}<p><strong>C46</strong> – Fin de toutes les interdictions locales signalées (vitesse, dépassement…).</p></div>
</div>
<h3>Les panneaux additionnels</h3>
<ul>
  <li>Un dessin ou un texte (« excepté bus », « excepté circulation locale ») : l'interdiction ne vaut pas pour ces usagers.</li>
  <li>Une flèche vers une sortie : l'interdiction ne vaut que pour cette sortie.</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Le panneau carré bleu avec une flèche blanche (F19) indique seulement une <strong>rue à sens unique</strong> : c'est une information, pas une obligation de direction. Et pour un C29, la hauteur se mesure <strong>chargement compris</strong>.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Rond à bord rouge : interdiction. C1 : sens interdit ; C3 : accès interdit dans les deux sens. C21 : masse en charge ; C23 : MMA. C29 : hauteur chargement compris. C33 et C35 : jusqu'au prochain carrefour inclus.</div>
`,
  quiz: [
    { q: 'Ce panneau signifie', a: ['Sens interdit pour tout conducteur', 'Accès interdit dans les deux sens'], c: 0, g: true, img: { signs: ['C1'] }, e: 'C1 : sens interdit.' },
    { q: 'Ce panneau signifie', a: ['Fin de toutes les interdictions', 'Accès interdit dans les deux sens à tout conducteur', 'Sens unique'], c: 1, img: { signs: ['C3'] }, e: 'C3 : accès interdit dans les deux sens.' },
    { q: 'Un signal d\'interdiction est valable s\'il est placé', a: ['À ma gauche', 'À ma droite'], c: 1, img: { signs: ['C1'] }, e: 'À droite (ou au-dessus). À gauche, il répète seulement.' },
    { q: 'Ma camionnette fait 3,20 m de haut et transporte un chargement de 40 cm sur le toit. Je peux passer', a: ['Oui', 'Non'], c: 1, img: { signs: ['C29:3,5'] }, e: '3,20 + 0,40 = 3,60 m : plus que 3,50 m. La hauteur compte chargement compris.' },
    { q: 'Ce panneau m\'interdit', a: ['De tourner à gauche au prochain carrefour', 'De dépasser', 'De faire demi-tour'], c: 0, img: { signs: ['C31a'] }, e: 'C31a : interdiction de tourner à gauche.' },
    { q: 'Ce panneau indique', a: ['L\'obligation d\'aller tout droit', 'Une voie à sens unique'], c: 1, img: { signs: ['F19'] }, e: 'Carré bleu : panneau d\'indication. F19 = sens unique.' }
  ]
},
{
  id: 'g24-obligatoire', part: 'G', num: 24, title: 'Les directions obligatoires',
  summary: 'Les panneaux ronds bleus et les flèches de sélection au sol.',
  base: ['art:9', 'art:69', 'art:77'],
  html: `
<p class="chapo">Les panneaux d'obligation sont ronds à fond bleu. Ils t'imposent une direction, un côté de passage ou une voie réservée.</p>
<h3>Les panneaux de direction</h3>
<div class="sign-grid">
  <div>{{sign:D1a}}<p><strong>D1</strong> – Tout droit obligatoire.</p></div>
  <div>{{sign:D1b}}<p><strong>D1, flèche coudée</strong> – Obligation de tourner au carrefour dans le sens de la flèche.</p></div>
  <div>{{sign:D1c}}<p><strong>D1</strong> – Obligation de tourner à gauche au carrefour.</p></div>
  <div>{{sign:D1d}}<p><strong>D1, flèche non coudée sur un obstacle</strong> – Obligation de passer du côté indiqué. Ce n'est pas une obligation de tourner.</p></div>
  <div>{{sign:D3}}<p><strong>D3</strong> – Tout droit ou à droite : tu suis l'une des directions indiquées.</p></div>
  <div>{{sign:D3a}}<p><strong>D3</strong> – Tout droit ou à gauche, au choix.</p></div>
  <div>{{sign:D5}}<p><strong>D5</strong> – Rond-point : on tourne dans le sens des flèches.</p></div>
  <div>{{sign:D7}}<p><strong>D7</strong> – Piste cyclable obligatoire pour les cyclistes et les cyclomoteurs classe A.</p></div>
</div>
<p>Un panneau d'obligation peut être annoncé par le même panneau avec la distance sur un panneau additionnel.</p>
<h3>Les bandes avec flèches</h3>
<p>Quand les bandes sont marquées de flèches de sélection et séparées par une ligne continue, tu dois suivre la direction de la flèche de ta bande. Choisis ta bande à temps : une fois la ligne continue franchie, tu ne peux plus en changer.</p>
{{photo:ligneContinue|Bandes séparées par une ligne continue et marquées d'une flèche : choisis ta bande à temps.}}
<div class="piege"><h4>Piège à l'examen</h4>
<p><strong>Flèche coudée</strong> : tourner au carrefour. <strong>Flèche droite et oblique</strong> placée sur un obstacle : passer à côté de l'obstacle. Ne les confonds pas.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Rond bleu : obligation. Flèche coudée : tourner au carrefour. Flèche oblique sur un obstacle : passer du côté indiqué. D3 : l'une des directions indiquées, au choix. Dans une bande fléchée, je suis la flèche.</div>
`,
  quiz: [
    { q: 'Ce panneau m\'oblige à', a: ['Tourner à droite au carrefour', 'Passer à droite de l\'obstacle'], c: 1, img: { signs: ['D1d'] }, e: 'Flèche oblique : passer du côté indiqué.' },
    { q: 'Ce panneau m\'oblige à', a: ['Tourner à droite au carrefour', 'Rouler sur une voie à sens unique'], c: 0, img: { signs: ['D1b'] }, e: 'Flèche coudée : tourner au carrefour.' },
    { q: 'Avec ce panneau, au carrefour, je peux tourner à gauche', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['D3'] }, e: 'D3 : seulement tout droit ou à droite.' },
    { q: 'Je suis dans la bande de gauche marquée d\'une flèche vers la gauche. Au carrefour, je', a: ['Peux aller tout droit', 'Dois tourner à gauche'], c: 1, img: { photo: 'ligneContinue' }, e: 'Une fois dans une bande fléchée, tu dois suivre la flèche.' }
  ]
},
{
  id: 'h25-stationnement1', part: 'H', num: 25, title: 'Arrêt et stationnement : les principes',
  summary: 'Différence entre arrêt et stationnement, où et comment ranger son véhicule, et comment le quitter.',
  base: ['art:2', 'art:8', 'art:23', 'art:25', 'art:27', 'art:28'],
  html: `
<p class="chapo">S'arrêter et stationner ne sont pas la même chose pour le Code. La différence compte, car certains endroits interdisent le stationnement mais permettent l'arrêt.</p>
<h3>Arrêt ou stationnement ?</h3>
<table class="tbl">
<tr><th>Arrêt</th><th>Stationnement</th></tr>
<tr><td>Le temps nécessaire pour faire <strong>monter ou descendre des personnes</strong>, ou <strong>charger ou décharger des choses</strong>.</td><td>Tout ce qui dure plus longtemps ou sert à autre chose : attendre quelqu'un, consulter une carte, faire une course…</td></tr>
</table>
<p>S'immobiliser à cause de la circulation (feu rouge, embouteillage) ou d'une panne n'est <strong>ni un arrêt ni un stationnement</strong>.</p>
<h3>Où ranger mon véhicule ?</h3>
<table class="tbl cmp">
<tr><th>Où ?</th><th>{{signsm:F1}}En agglomération</th><th>{{signsm:F3}}Hors agglomération</th></tr>
<tr><td>Sur l'accotement, d'abord</td><td>Seulement sur un accotement <strong>de plain-pied</strong>.</td><td>Sur <strong>tout accotement</strong>, de plain-pied ou en saillie.</td></tr>
<tr><td>Si les piétons doivent emprunter l'accotement</td><td colspan="2">Leur laisser une bande d'au moins <strong>1,5 m</strong>, du côté extérieur.</td></tr>
<tr><td>Accotement trop étroit</td><td colspan="2">En partie sur l'accotement et en partie sur la chaussée.</td></tr>
<tr><td>Pas d'accotement praticable</td><td colspan="2">Sur la chaussée.</td></tr>
</table>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>me ranger <strong>à droite</strong> dans le sens de ma marche ; sur une chaussée <strong>à sens unique</strong>, à droite <strong>ou à gauche</strong> ;</li>
    <li>sur la chaussée : le plus loin possible de l'axe, parallèlement au bord, <strong>en une seule file</strong> ;</li>
    <li>laisser au moins <strong>1 m</strong> devant et derrière ma voiture entre deux véhicules ;</li>
    <li>laisser au moins <strong>3 m</strong> de passage libre sur la chaussée.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>stationner en double file ;</li>
    <li>laisser plus de <strong>24 heures</strong> d'affilée sur la voie publique une remorque ou un véhicule hors d'état de rouler ;</li>
    <li>ouvrir ma portière, la laisser ouverte, monter ou descendre sans m'être assuré qu'il n'y a ni danger ni gêne, surtout pour les piétons et les cyclistes.</li>
  </ul></div>
</div>
<h3>Quitter son véhicule</h3>
<ul>
  <li>Coupe le moteur, serre le frein à main, emporte la clé et les documents de bord ; utilise l'antivol s'il y en a un.</li>
  <li>Ouvre la portière avec la main la plus éloignée : tu tournes naturellement la tête et tu vois les cyclistes qui arrivent.</li>
  <li>Pour rejoindre le trottoir, passe par l'arrière du véhicule, face à la circulation.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Arrêt : faire monter ou descendre quelqu'un, charger ou décharger. Le reste, c'est du stationnement. Accotement d'abord (en agglomération, seulement de plain-pied), sinon à droite sur la chaussée. 1 m entre les véhicules, 3 m de passage libre. Portière : ouvrir seulement sans danger.</div>
`,
  quiz: [
    { q: 'Je m\'immobilise 5 minutes pour consulter une carte. C\'est', a: ['Un arrêt', 'Un stationnement'], c: 1, img: { signs: ['E9a'] }, e: 'Il n\'y a ni embarquement ni débarquement : c\'est un stationnement.' },
    { q: 'Je dépose un passager. C\'est', a: ['Un arrêt', 'Un stationnement'], c: 0, img: { signs: ['E1'] }, e: 'Faire descendre une personne = arrêt.' },
    { q: 'En agglomération, je peux stationner sur un accotement en saillie', a: ['Oui', 'Non'], c: 1, img: { photo: 'rueStationnement' }, e: 'En agglomération : seulement de plain-pied (sauf signalisation).' },
    { q: 'Sur une chaussée à double sens, je peux stationner à gauche', a: ['Oui', 'Non'], c: 1, img: { photo: 'rueStationnement' }, e: 'Toujours à droite, sauf sur une chaussée à sens unique.' },
    { q: 'Sur une chaussée à sens unique, je peux stationner à gauche', a: ['Oui', 'Non'], c: 0, img: { photo: 'agglo' }, e: 'Sur une chaussée à sens unique : à droite ou à gauche.' },
    { q: 'Je stationne sur une chaussée étroite. Je dois laisser une largeur libre d\'au moins', a: ['2 m', '3 m', '5 m'], c: 1, img: { photo: 'rueStationnement' }, e: 'Au moins 3 m.' }
  ]
},
{
  id: 'h26-stationnement2', part: 'H', num: 26, title: 'Arrêt et stationnement : les interdictions',
  summary: 'Là où on ne peut ni s’arrêter ni stationner, et là où seul le stationnement est interdit.',
  base: ['art:24', 'art:25', 'art:26', 'art:27bis', 'art:70', 'art:75', 'art:77'],
  html: `
<p class="chapo">Le Code distingue deux listes : les endroits où l'on ne peut <strong>ni s'arrêter ni stationner</strong>, et ceux où seul le <strong>stationnement</strong> est interdit (déposer quelqu'un reste permis).</p>
<h3>Arrêt ET stationnement interdits</h3>
<div class="regles">
  <div class="regle interdit"><h4>Ni arrêt ni stationnement</h4><ul>
    <li>sur les <strong>trottoirs</strong> et, en agglomération, sur les accotements en saillie (sauf signalisation) ;</li>
    <li>sur les <strong>pistes cyclables</strong>, et à moins de 5 m de l'endroit où les cyclistes doivent la quitter ou la rejoindre ;</li>
    <li>sur les <strong>passages pour piétons et pour cyclistes</strong>, et <strong>à moins de 5 m avant</strong> ;</li>
    <li>aux abords des <strong>carrefours</strong>, à moins de <strong>5 m</strong> du bord de la chaussée transversale (sauf signalisation) ;</li>
    <li>à moins de <strong>20 m avant un feu</strong> placé à un carrefour (sauf signalisation) ;</li>
    <li>à moins de <strong>20 m avant un feu hors carrefour ou un panneau</strong> ; exception pour un véhicule de 1,65 m de haut au maximum, si le bas du feu ou du panneau est à 2 m au moins ;</li>
    <li>sur les passages à niveau, dans les tunnels et les passages inférieurs, sous les ponts (sauf signalisation) ;</li>
    <li>près du sommet d'une côte et dans un virage, quand la visibilité est insuffisante ;</li>
    <li>sur un ralentisseur, une zone hachurée, des marques en damier ou un îlot ;</li>
    <li>sur l'autoroute et la route pour automobiles, hors des aires prévues ;</li>
    <li>partout où ton véhicule serait dangereux ou gênerait sans nécessité.</li>
  </ul></div>
</div>
<h3>Seul le STATIONNEMENT est interdit</h3>
<div class="regles">
  <div class="regle peut"><h4>L'arrêt reste permis, pas le stationnement</h4><ul>
    <li>à moins de <strong>1 m</strong> devant ou derrière un autre véhicule, ou en l'empêchant de sortir ;</li>
    <li>à moins de <strong>15 m</strong> de part et d'autre d'un arrêt de bus, de trolleybus ou de tram ;</li>
    <li>devant une <strong>entrée carrossable</strong>, sauf le véhicule dont la plaque est affichée à cette entrée ;</li>
    <li>là où il resterait moins de <strong>3 m</strong> de passage libre, ou là où le tram serait gêné ;</li>
    <li>là où les piétons et les cyclistes doivent passer sur la chaussée pour contourner un obstacle ;</li>
    <li>en face d'un véhicule arrêté, si deux autres véhicules ne peuvent plus se croiser facilement ;</li>
    <li>sur la chaussée d'une <strong>voie prioritaire</strong> (B9) hors agglomération ;</li>
    <li>sur une chaussée divisée en bandes de circulation, sauf aux endroits signalés (E9a, E9b) ;</li>
    <li>le long d'une <strong>ligne jaune discontinue</strong> tracée sur la bordure ;</li>
    <li>sur les <strong>bandes latérales</strong> d'une chaussée à voie centrale ;</li>
    <li>sur un emplacement réservé aux personnes handicapées, sans la carte spéciale.</li>
  </ul></div>
</div>
<p>Il est aussi interdit d'<strong>exposer</strong> un véhicule à vendre ou à louer sur la voie publique. Une ligne blanche continue sur la bordure du trottoir la rend seulement plus visible : elle n'interdit rien.</p>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Les <strong>20 m</strong> valent avant un feu, mais aussi avant <strong>n'importe quel panneau</strong>. La petite voiture (1,65 m au maximum) n'échappe à cette règle que hors carrefour, et si le bas du feu ou du panneau est à 2 m au moins.</p>
</div>
<h3>Les panneaux</h3>
<div class="sign-row">{{signcap:E1|E1 : stationnement interdit}}{{signcap:E3|E3 : arrêt et stationnement interdits}}{{signcap:Mup|Début}}{{signcap:Mdown|Fin}}</div>
<ul>
  <li>Ils valent du côté de la rue où ils sont placés, sur la chaussée et l'accotement, à partir du panneau jusqu'au prochain carrefour (sauf panneau additionnel).</li>
  <li>Flèche vers le haut : début de l'interdiction ; vers le bas : fin ; dans les deux sens : de part et d'autre du panneau.</li>
</ul>
<h3>Le stationnement alterné semi-mensuel</h3>
<div class="sign-row">{{signcap:E5|E5 : interdit du 1 au 15}}{{signcap:E7|E7 : interdit du 16 à la fin du mois}}</div>
<p>Du 1<sup>er</sup> au 15, on stationne du côté des numéros impairs ; du 16 à la fin du mois, du côté des numéros pairs. Le dernier jour de chaque période, on change de côté <strong>entre 19 h 30 et 20 h</strong>. Le nouveau Code de la voie publique (1<sup>er</sup> juin 2027) supprimera cette règle ; elle reste en vigueur jusque-là.</p>
<div class="retenir"><h4>À retenir</h4>Ni arrêt ni stationnement : trottoir, piste cyclable, 5 m avant un passage, 5 m d'un carrefour, 20 m avant un feu ou un panneau. Seulement le stationnement : 1 m entre les véhicules, 15 m d'un arrêt de bus ou de tram, devant une entrée carrossable, ligne jaune discontinue. E1 et E3 : du côté où ils sont placés, jusqu'au prochain carrefour.</div>
`,
  quiz: [
    { q: 'Je peux m\'arrêter pour déposer un passager à 3 m avant un passage pour piétons', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['F49'] }, e: 'Ni arrêt ni stationnement à moins de 5 m avant le passage.' },
    { q: 'Je peux m\'arrêter à 10 m d\'un arrêt de bus pour déposer quelqu\'un', a: ['Oui', 'Non'], c: 0, img: { photo: 'bus' }, e: 'Seul le stationnement est interdit à moins de 15 m.' },
    { q: 'Ce panneau interdit', a: ['Le stationnement seulement', 'L\'arrêt et le stationnement'], c: 1, img: { signs: ['E3'] }, e: 'E3 : arrêt et stationnement interdits.' },
    { q: 'Une ligne jaune discontinue est peinte sur la bordure du trottoir. Elle interdit', a: ['Le stationnement', 'L\'arrêt et le stationnement', 'Rien'], c: 0, img: { photo: 'rueStationnement' }, e: 'Ligne jaune discontinue = stationnement interdit (l\'arrêt reste permis).' },
    { q: 'Le 15 du mois à 21 h, avec le stationnement alterné, je stationne', a: ['Du côté du 1 au 15', 'Du côté du 16 à la fin du mois'], c: 1, img: { signs: ['E5'] }, e: 'Le dernier jour (le 15), on change de côté entre 19 h 30 et 20 h. À 21 h, on est déjà du côté de la seconde quinzaine.' },
    { q: 'Le panneau de stationnement interdit est valable', a: ['Des deux côtés de la rue', 'Du côté où il est placé'], c: 1, img: { signs: ['E1'] }, e: 'Du côté où il est placé, jusqu\'au prochain carrefour.' },
    { q: 'Je peux stationner sur la chaussée d\'une voie prioritaire hors agglomération', a: ['Oui', 'Non'], c: 1, img: { signs: ['B9'] }, e: 'Interdit sur la chaussée ; l\'accotement est permis.' }
  ]
},
{
  id: 'h27-stationnement3', part: 'H', num: 27, title: 'Zone bleue, disque et stationnement payant',
  summary: 'La zone bleue et le disque, le stationnement payant et les emplacements réservés.',
  base: ['art:27', 'art:27bis', 'art:70'],
  html: `
<p class="chapo">Dans beaucoup de centres-villes, le stationnement est limité dans le temps ou payant. Le disque et l'horodateur ont des règles précises.</p>
<h3>La zone bleue (stationnement à durée limitée)</h3>
<div class="media-pair">{{signcap:E9disc|Zone bleue}}{{photo:disque|Le disque de stationnement belge.}}</div>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>placer le disque derrière le pare-brise les <strong>jours ouvrables</strong> (du lundi au samedi, sauf jours fériés), de <strong>9 h à 18 h</strong>, sauf autres modalités indiquées ;</li>
    <li>mettre la flèche sur le <strong>trait qui suit</strong> mon heure d'arrivée ;</li>
    <li>partir au plus tard à la fin de la durée autorisée : <strong>2 heures</strong>, sauf autre indication.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>mettre une heure inexacte sur le disque ;</li>
    <li>changer l'heure du disque sans avoir déplacé la voiture.</li>
  </ul></div>
</div>
<p>Le disque concerne les voitures et les autres véhicules automobiles, pas les motos. Une <strong>carte communale de stationnement</strong> (carte de riverain par exemple) remplace le disque quand la réglementation le prévoit.</p>
<h3>Le stationnement payant</h3>
<p>Tu paies au parcmètre ou à l'horodateur (ou avec la carte ou l'application prévue). Dans une zone bleue, le disque n'est pas nécessaire à un emplacement payant. <strong>Si l'appareil est hors d'usage, tu utilises ton disque</strong>, avec les règles de la zone bleue.</p>
<h3>Les emplacements réservés</h3>
<div class="sign-row">{{signcap:E9a|E9a : parking}}{{signcap:E9b|E9b : réservé à certains véhicules}}{{signcap:E9handi|Personnes handicapées}}</div>
<ul>
  <li>Le panneau P indique un endroit où le stationnement est autorisé.</li>
  <li>Avec un dessin ou un texte, il est réservé à certains véhicules ou usagers (voitures, camions, véhicules électriques, personnes handicapées…).</li>
  <li>Une flèche ou une distance sur un panneau additionnel précise où l'autorisation s'applique.</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Le <strong>samedi</strong> est un jour ouvrable : le disque est obligatoire jusqu'à 18 h. Et j'arrive à 10 h 10 : la flèche va sur le trait suivant, <strong>10 h 30</strong>.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Zone bleue : jours ouvrables, 9 h à 18 h, 2 heures au maximum, flèche sur le trait qui suit l'heure d'arrivée. On ne change pas l'heure sans déplacer la voiture. Horodateur hors d'usage : disque.</div>
`,
  quiz: [
    { q: 'En zone bleue, le disque est obligatoire', a: ['Du lundi au vendredi', 'Du lundi au samedi', 'Tous les jours'], c: 1, img: { signs: ['E9disc'] }, e: 'Jours ouvrables : du lundi au samedi (sauf jours fériés).' },
    { q: 'En zone bleue, je peux stationner au maximum', a: ['1 heure', '2 heures', '4 heures'], c: 1, img: { signs: ['E9disc'] }, e: '2 heures, sauf autre indication.' },
    { q: 'L\'horodateur est en panne', a: ['Je stationne gratuitement sans rien', 'J\'utilise mon disque de stationnement', 'Je ne peux pas stationner'], c: 1, img: { photo: 'horodateur' }, e: 'Appareil en panne : disque de stationnement.' },
    { q: 'J\'arrive à 10 h 10. Je place la flèche du disque sur', a: ['10 h', '10 h 30', '12 h 10'], c: 1, img: { photo: 'disque' }, e: 'On place la flèche sur le trait qui suit l\'heure d\'arrivée (les traits sont tous les quarts ou demi-heures).' }
  ]
},
{
  id: 'i28-alcool', part: 'I', num: 28, title: 'Alcool, drogues et médicaments',
  summary: 'Les limites légales, les tests, les sanctions et ce qui fait vraiment baisser le taux.',
  base: ['loi:34', 'loi:35', 'loi:37/1', 'loi:55', 'loi:56', 'loi:60', 'loi:61ter'],
  html: `
<p class="chapo">L'alcool, les drogues et certains médicaments allongent le temps de réaction et faussent le jugement. Les limites sont basses et les contrôles fréquents, même sans infraction.</p>
<h3>Les limites</h3>
<table class="tbl">
<tr><th></th><th>Dans le sang</th><th>Dans l'air expiré</th></tr>
<tr><td>Tous les conducteurs, et les accompagnateurs (guide, moniteur)</td><td class="num">0,5 g/l</td><td class="num">0,22 mg/l</td></tr>
<tr><td>Conducteurs professionnels (camion, bus, taxi…)</td><td class="num">0,2 g/l</td><td class="num">0,09 mg/l</td></tr>
</table>
<p>Le taux d'alcool se mesure. L'<strong>ivresse</strong> est un état : la personne n'a plus le contrôle permanent de ses actes. On peut être ivre avec un taux faible.</p>
<h3>Les tests</h3>
<ul>
  <li>Le test d'haleine peut être imposé à tout conducteur, même sans infraction, à celui qui s'apprête à conduire et à l'accompagnateur. Tu souffles <strong>tout de suite</strong> : il n'y a pas de délai d'attente.</li>
  <li>Résultat <strong>S</strong> (safe) : tu peux continuer. <strong>A</strong> (alerte, de 0,22 à 0,35 mg/l) ou <strong>P</strong> (positif, 0,35 mg/l ou plus) : une analyse d'haleine suit.</li>
  <li>Si le test d'haleine est impossible, un médecin fait une prise de sang.</li>
  <li><strong>Refuser</strong> le test entraîne les mêmes conséquences qu'un résultat positif.</li>
</ul>
<h3>Les sanctions</h3>
<table class="tbl">
<tr><th>Taux (air expiré)</th><th>Conséquences</th></tr>
<tr><td>De 0,22 à moins de 0,35 mg/l<br><small>0,5 à 0,8 g/l de sang</small></td><td><strong>Interdiction de conduire de 12 heures</strong>, retrait immédiat du permis possible, amende de 200 à 4 000 € (doublée en cas de récidive dans les 3 ans).</td></tr>
<tr><td>0,35 mg/l ou plus<br><small>0,8 g/l ou plus</small></td><td>Interdiction de conduire de 12 heures, retrait immédiat possible et sanctions plus lourdes : amendes plus élevées, déchéance du droit de conduire.</td></tr>
<tr><td>0,78 mg/l ou plus<br><small>1,8 g/l ou plus</small></td><td>Le juge impose en principe l'<strong>éthylotest antidémarrage</strong> (il doit se justifier s'il ne le fait pas).</td></tr>
<tr><td>Ivresse, récidive</td><td>Déchéance, examens à repasser, et même prison.</td></tr>
</table>
<p>Un permis retiré immédiatement est rendu après <strong>15 jours</strong>, sauf si le tribunal de police prolonge le retrait. Pendant l'interdiction de 12 heures, un autre conducteur en état de conduire peut reprendre ton véhicule.</p>
<h3>Les drogues et les médicaments</h3>
<ul>
  <li>Test salivaire en cas de signes de consommation (et après un accident). Résultat positif : <strong>interdiction de conduire de 12 heures</strong> et retrait immédiat possible.</li>
  <li>Certains médicaments ont des effets comme l'alcool : lis la notice (pictogramme en triangle).</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Seul le <strong>temps</strong> élimine l'alcool, environ 1 à 2 heures par verre standard : ni le café, ni l'eau, ni le sport. Tu peux encore être positif <strong>le lendemain matin</strong>.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Limite : 0,5 g/l de sang ou 0,22 mg/l d'air expiré (0,2 g/l pour les professionnels). On souffle tout de suite. Dès 0,22 mg/l : 12 heures d'interdiction de conduire et retrait immédiat possible. Refus = comme un résultat positif. Seul le temps fait baisser le taux.</div>
`,
  quiz: [
    { q: 'La limite d\'alcool pour un conducteur de voiture (non professionnel) est de', a: ['0,2 g/l de sang', '0,5 g/l de sang', '0,8 g/l de sang'], c: 1, img: { photo: 'alcootest' }, e: '0,5 g/l de sang, soit 0,22 mg/l d\'air expiré.' },
    { q: 'Un policier me demande de souffler. Je peux demander d\'attendre 15 minutes', a: ['Oui', 'Non'], c: 1, img: { photo: 'alcootest' }, e: 'Il n’y a pas de délai d’attente : tu dois souffler tout de suite.' },
    { q: 'L\'analyse d\'haleine indique 0,30 mg/l. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'policeMinibus' }, e: 'Dès 0,22 mg/l d’air expiré : interdiction de conduire de 12 heures, et retrait immédiat du permis possible.' },
    { q: 'Le test de drogue est positif. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'police' }, e: '12 heures (et retrait immédiat possible).' },
    { q: 'Boire du café fait baisser le taux d\'alcool', a: ['Vrai', 'Faux'], c: 1, img: { photo: 'alcootest' }, e: 'Seul le temps élimine l\'alcool.' },
    { q: 'L\'alcool rend le temps de réaction', a: ['Plus court', 'Plus long'], c: 1, img: { photo: 'policeVan' }, e: 'Les réflexes diminuent : le temps de réaction augmente.' },
    { q: 'Refuser le test d\'haleine', a: ['N\'est pas puni', 'Est puni comme un résultat positif'], c: 1, img: { photo: 'policeMinibus' }, e: 'Le refus est sanctionné comme un résultat positif.' }
  ]
},
{
  id: 'i29-accident', part: 'I', num: 29, title: 'Panne, accident et tunnel',
  summary: 'L’équipement obligatoire, la panne, le remorquage, l’accident et le constat, le tunnel.',
  base: ['art:49', 'art:51', 'art:52', 'art:81'],
  html: `
<p class="chapo">Une panne ou un accident se gère dans un ordre précis : se protéger et protéger les autres, alerter, puis secourir. Le Code fixe aussi tes obligations envers les autres personnes impliquées.</p>
<h3>Ce qui doit être à bord</h3>
<ul>
  <li>un <strong>triangle de danger</strong> ;</li>
  <li>un <strong>extincteur</strong> ;</li>
  <li>une <strong>trousse de secours</strong>.</li>
</ul>
<p>Garde aussi une <strong>veste de sécurité</strong> à portée de main : sur l'autoroute et la route pour automobiles, tu dois la porter dès que tu sors du véhicule en panne. Une roue de secours et un cric sont conseillés, pas obligatoires.</p>
<h3>En cas de panne</h3>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>ranger le véhicule comme un véhicule en stationnement, hors de la chaussée si possible ;</li>
    <li>s'il ne peut être rangé qu'à un endroit où l'arrêt est interdit, le signaler avec le <strong>triangle</strong> : à <strong>30 m</strong> au moins sur les routes ordinaires, <strong>100 m</strong> sur l'autoroute, visible à environ 50 m (en agglomération, plus près si 30 m est impossible) ;</li>
    <li>ne pas laisser plus de <strong>24 heures</strong> d'affilée sur la voie publique un véhicule hors d'état de rouler.</li>
  </ul></div>
  <div class="regle peut"><h4>Je peux aussi</h4><ul>
    <li>allumer les <strong>feux de détresse</strong> ou placer un feu portatif orange clignotant.</li>
  </ul></div>
</div>
<h3>Remorquer un véhicule en panne</h3>
<ul>
  <li>Attache de fortune (corde, câble) : seulement jusqu'au lieu de réparation, à <strong>25 km/h</strong> au maximum, jamais sur l'autoroute ni la route pour automobiles.</li>
  <li>Si plus de <strong>3 m</strong> séparent les deux véhicules, l'attache est signalée par un morceau d'<strong>étoffe rouge</strong> ; la nuit, par un feu orange visible de côté.</li>
</ul>
<h3>En cas d'accident</h3>
<div class="steps">
  <div class="step"><span>1</span><h4>Sécuriser</h4><p>Feux de détresse, veste, triangle : éviter un deuxième accident.</p></div>
  <div class="step"><span>2</span><h4>Alerter</h4><p>Le <strong>112</strong> (urgence européenne) ; sur l'autoroute, la borne d'appel donne ta position.</p></div>
  <div class="step"><span>3</span><h4>Secourir</h4><p>Porter secours aux blessés si c'est nécessaire.</p></div>
</div>
<ul>
  <li>Ne déplace pas un blessé, sauf danger immédiat (incendie…). Ne lui donne rien à boire ni aucun médicament. N'enlève pas le casque d'un motard.</li>
  <li>Comprime une plaie qui saigne. Pour savoir si une personne est consciente, demande-lui de serrer ta main ou d'ouvrir la bouche.</li>
</ul>
<h3>Le constat et tes obligations</h3>
<table class="tbl">
<tr><th>Accident…</th><th>Ce que je dois faire</th></tr>
<tr><td><strong>avec dégâts matériels seulement</strong></td><td>Dégager les véhicules si possible. Rester sur place pour faire les constatations <strong>ensemble</strong> (constat européen) ou, si vous n'êtes pas d'accord, permettre à la police de les faire. Si aucun agent ne vient dans un délai raisonnable, déclarer l'accident <strong>dès que possible</strong> à la police. Si la personne lésée est absente, laisser ton nom et ton adresse.</td></tr>
<tr><td><strong>avec blessés</strong></td><td>Porter secours, rester sur place jusqu'à l'arrivée de la police. Déplacer les véhicules n'est pas obligatoire.</td></tr>
<tr><td>dans tous les cas</td><td>À partir de 15 ans, montrer ta carte d'identité aux autres personnes impliquées qui la demandent.</td></tr>
</table>
<p>La face avant du constat se remplit et se signe ensemble ; on ne la modifie plus ensuite. La face arrière se remplit chacun chez soi. Quitter les lieux pour échapper aux constatations est un <strong>délit de fuite</strong> : amende, déchéance du droit de conduire, voire prison.</p>
<h3>Dans un tunnel</h3>
<ul>
  <li>Feux de croisement allumés, distances respectées, jamais de demi-tour ni de marche arrière.</li>
  <li>Embouteillage : feux de détresse, garde de l'espace devant toi, coupe le moteur si l'arrêt dure.</li>
  <li>Incendie : range-toi, coupe le moteur, laisse la clé sur le contact et rejoins à pied l'issue de secours. Utilise la borne d'appel du tunnel plutôt que ton GSM.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>À bord : triangle, extincteur, trousse de secours. Triangle à 30 m (100 m sur autoroute), visible à 50 m. Accident : sécuriser, alerter (112), secourir. Dégâts matériels : constat ensemble ou police. Blessés : rester jusqu'à l'arrivée de la police. Délit de fuite : lourdement sanctionné.</div>
`,
  quiz: [
    { q: 'Panne hors agglomération sur une route normale. Je place le triangle à au moins', a: ['10 m', '30 m', '100 m'], c: 1, img: { photo: 'triangle' }, e: '30 m, visible à 50 m.' },
    { q: 'Accident avec blessé. Ma première préoccupation est', a: ['Sécuriser les lieux', 'Remplir le constat', 'Déplacer le blessé'], c: 0, img: { photo: 'ambulance' }, e: 'D\'abord éviter un sur-accident.' },
    { q: 'Un motard blessé est conscient. J\'enlève son casque', a: ['Oui', 'Non'], c: 1, img: { photo: 'ambulance' }, e: 'On n\'enlève jamais le casque (risque pour la colonne vertébrale).' },
    { q: 'Accident sans blessé. Le constat se fait', a: ['Obligatoirement par la police', 'Ensemble ou par la police, au choix'], c: 1, img: { photo: 'ambulance' }, e: 'Dégâts matériels : au choix.' },
    { q: 'Le numéro d\'urgence européen est', a: ['101', '112', '911'], c: 1, img: { photo: 'ambulance' }, e: '112.' },
    { q: 'Incendie dans un tunnel. Je', a: ['Reste dans la voiture fenêtres fermées', 'Quitte la voiture en laissant la clé sur le contact', 'Fais demi-tour'], c: 1, img: { photo: 'pompiers' }, e: 'Laisse la clé pour les secours et rejoins une issue de secours.' }
  ]
},
{
  id: 'i30-eco', part: 'I', num: 30, title: 'Éco-conduite et mobilité',
  summary: 'Consommer moins, polluer moins et choisir le bon moyen de transport.',
  base: ['art:8', 'art:81'],
  html: `
<p class="chapo">Conduire plus souplement, c'est consommer moins, polluer moins et rouler plus en sécurité. Et parfois, le meilleur trajet en voiture est celui qu'on ne fait pas.</p>
<h3>Choisir le bon moyen de déplacement</h3>
<p>Pour un petit trajet (moins d'1 km), marche ; jusqu'à quelques kilomètres, prends le vélo. Pense aux transports en commun, au covoiturage et aux voitures partagées.</p>
<h3>Les bons gestes au volant</h3>
<div class="regles">
  <div class="regle interdit"><h4>Interdit par le Code</h4><ul>
    <li>accélérer à répétition au point mort ;</li>
    <li>laisser tourner le moteur à l'arrêt sans nécessité ;</li>
    <li>faire du bruit qui incommode ou effraie, répandre de l'huile ou de la fumée anormale.</li>
  </ul></div>
  <div class="regle peut"><h4>Conseils d'éco-conduite</h4><ul>
    <li>démarre tout de suite, sans faire chauffer le moteur, et roule doucement les premiers kilomètres ;</li>
    <li>passe les rapports tôt : vers 2 000 tr/min (diesel) ou 2 500 tr/min (essence) ;</li>
    <li>anticipe, utilise le frein moteur, évite les freinages et accélérations brusques ;</li>
    <li>coupe le moteur si tu attends plus d'une minute.</li>
  </ul></div>
</div>
<h3>L'entretien et le chargement</h3>
<ul>
  <li>Vérifie la pression des pneus, à froid : des pneus sous-gonflés augmentent la consommation et l'usure, et réduisent la sécurité.</li>
  <li>Enlève le coffre de toit et la galerie quand tu ne t'en sers pas ; un porte-vélos à l'arrière consomme moins que sur le toit.</li>
  <li>La climatisation, les fenêtres ouvertes à vitesse élevée et un filtre à air encrassé augmentent la consommation.</li>
</ul>
<h3>La pollution</h3>
<p>Les gaz d'échappement contiennent du CO₂ (réchauffement climatique), des oxydes d'azote (NOₓ) et des particules fines. Sous le soleil, les oxydes d'azote forment de l'ozone. Plusieurs villes ont des <strong>zones de basses émissions</strong> (LEZ) interdites aux véhicules les plus polluants : vérifie les règles avant d'y entrer.</p>
<div class="retenir"><h4>À retenir</h4>Démarrer sans faire chauffer, passer les vitesses tôt, anticiper. Pas d'accélérations au point mort ni de moteur qui tourne inutilement. Pneus bien gonflés, pas de coffre de toit inutile.</div>
`,
  quiz: [
    { q: 'En hiver, avant de partir, je', a: ['Fais chauffer le moteur 5 minutes', 'Démarre tout de suite en roulant calmement', 'Accélère à vide pour chauffer plus vite'], c: 1, img: { photo: 'recharge' }, e: 'Faire chauffer à l\'arrêt consomme inutilement.' },
    { q: 'Avec un moteur essence, pour rouler économiquement, je passe le rapport supérieur vers', a: ['1 500 tr/min', '2 500 tr/min', '4 000 tr/min'], c: 1, img: { photo: 'zebra' }, e: 'Vers 2 500 tr/min (2 000 pour un diesel).' },
    { q: 'Pour un trajet de 500 m, je choisis de préférence', a: ['La marche', 'La voiture'], c: 0, img: { photo: 'zonePietonne' }, e: 'À pied pour moins d\'1 km.' },
    { q: 'Des pneus sous-gonflés', a: ['Diminuent la consommation', 'Augmentent la consommation'], c: 1, img: { photo: 'pneu' }, e: 'Plus de frottement = plus de consommation (et moins de sécurité).' }
  ]
},
{
  id: 'i31-technique', part: 'I', num: 31, title: 'La technique du véhicule',
  summary: 'Pneus, freins, ABS, ESP, aquaplanage, témoins lumineux et entretien.',
  base: ['art:81', 'règlement technique des véhicules automobiles (arrêté royal du 15 mars 1968)'],
  html: `
<p class="chapo">Tu n'as pas besoin d'être mécanicien, mais tu dois connaître l'état minimal de ta voiture et réagir correctement quand elle te signale un problème.</p>
<h3>Les pneus</h3>
<div class="regles">
  <div class="regle doit"><h4>Obligatoire</h4><ul>
    <li>des rainures principales d'au moins <strong>1,6 mm</strong> de profondeur (le repère TWI sur le flanc montre les témoins d'usure) ;</li>
    <li>sur un même essieu, deux pneus du même type et de la même dimension.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>les pneus retaillés (rainures recreusées) sur une voiture ;</li>
    <li>les pneus à clous en dehors de la période du 1<sup>er</sup> novembre au 31 mars ;</li>
    <li>les chaînes sur une route qui n'est pas enneigée ou verglacée.</li>
  </ul></div>
</div>
<p>Vérifie la pression à froid. Ne dégonfle jamais les pneus pour rouler sur la neige.</p>
<p><strong>205/55 R 16 91V</strong></p>
<div class="tyre"><span>205</span>/<span>55</span> <span>R</span> <span>16</span> <span>91</span><span>V</span></div>
<table class="tbl">
<tr><td><strong>205</strong></td><td>largeur du pneu en mm</td></tr>
<tr><td><strong>55</strong></td><td>rapport hauteur/largeur en % (série)</td></tr>
<tr><td><strong>R</strong></td><td>structure radiale</td></tr>
<tr><td><strong>16</strong></td><td>diamètre de la jante en pouces</td></tr>
<tr><td><strong>91</strong></td><td>indice de charge (charge maximale)</td></tr>
<tr><td><strong>V</strong></td><td>indice de vitesse (vitesse maximale du pneu)</td></tr>
</table>

<h3>Les freins et les aides à la conduite</h3>
<ul>
  <li><strong>ABS</strong> : empêche les roues de se bloquer au freinage, tu peux continuer à diriger. Témoin ABS allumé : les freins fonctionnent encore, mais va vite au garage.</li>
  <li><strong>ESP</strong> : système antidérapage qui aide à garder la trajectoire.</li>
  <li>Le liquide de frein transmet la pression de la pédale ; son niveau baisse quand les plaquettes s'usent. Une voiture qui tire d'un côté au freinage a des freins déséquilibrés.</li>
  <li>Le servofrein et la direction assistée ont besoin du moteur : ne coupe jamais le contact en roulant, même en descente.</li>
  <li>Freinage d'urgence : freine d'abord, débraie seulement juste avant l'arrêt.</li>
</ul>
<h3>Les situations difficiles</h3>
<ul>
  <li><strong>Aquaplanage</strong> (la voiture « flotte » sur l'eau) : ne freine pas, débraie, tiens le volant droit jusqu'à ce que les pneus retrouvent l'adhérence. Le risque augmente avec la vitesse et des pneus usés.</li>
  <li><strong>Virage</strong> : freine avant, pas dedans ; n'accélère pas dans le virage.</li>
  <li><strong>Descente</strong> : garde une vitesse engagée pour profiter du frein moteur.</li>
  <li><strong>Vent latéral</strong> : surtout en dépassant un camion, à la sortie d'un tunnel ou d'un bois.</li>
</ul>
<h3>Les témoins lumineux</h3>
<table class="tbl">
<tr><th>Couleur</th><th>Ce que ça veut dire</th></tr>
<tr><td><strong>Rouge</strong></td><td>Problème grave (pression d'huile, freins, température) : arrête-toi dès que possible.</td></tr>
<tr><td><strong>Orange</strong></td><td>Défaut à faire réparer rapidement (ABS, moteur…).</td></tr>
<tr><td><strong>Vert ou bleu</strong></td><td>Simple information (clignotants, feux de croisement ; bleu : feux de route).</td></tr>
</table>
<p>L'huile moteur lubrifie, refroidit et nettoie le moteur.</p>
<h3>L'entretien et les papiers</h3>
<ul>
  <li>Contrôle technique : premier passage quand le véhicule a 4 ans, puis régulièrement.</li>
  <li>La plaque d'immatriculation reçue se place à l'arrière ; une reproduction rétroréfléchissante est obligatoire à l'avant.</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>L'ABS ne raccourcit pas toujours la distance de freinage : il t'évite de bloquer les roues pour que tu puisses <strong>continuer à diriger</strong>.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Pneus : 1,6 mm minimum, pneus à clous du 1er novembre au 31 mars. ABS : pas de roues bloquées. ESP : antidérapage. Aquaplanage : débrayer, ne pas freiner. Témoin rouge : s'arrêter dès que possible.</div>
`,
  quiz: [
    { q: 'La profondeur minimale des rainures des pneus est de', a: ['1 mm', '1,6 mm', '3 mm'], c: 1, img: { photo: 'pneu' }, e: '1,6 mm.' },
    { q: 'L\'ABS', a: ['Raccourcit toujours la distance de freinage', 'Empêche les roues de se bloquer', 'Évite de reculer en côte'], c: 1, img: { signs: ['A15'] }, e: 'Il empêche le blocage des roues pour garder la direction.' },
    { q: 'Aquaplanage. Je', a: ['Freine fort', 'Débraye et ne freine pas', 'Accélère'], c: 1, img: { signs: ['A15'] }, e: 'Débrayer et tenir le volant droit.' },
    { q: 'Dans le code « 205/55 R16 91V », le chiffre 16 indique', a: ['La largeur', 'Le diamètre de la jante', 'La charge'], c: 1, img: { photo: 'pneu' }, e: 'Diamètre de la jante en pouces.' },
    { q: 'Un témoin rouge s\'allume (pression d\'huile). Je', a: ['Continue jusqu\'à la maison', 'M\'arrête dès que possible'], c: 1, img: { photo: 'hero' }, e: 'Rouge = problème grave.' },
    { q: 'Les pneus à clous sont autorisés', a: ['Quand il neige', 'Du 1er novembre au 31 mars', 'Toute l\'année'], c: 1, img: { photo: 'pneu' }, e: 'Du 1er novembre au 31 mars, quelle que soit la météo.' }
  ]
},
{
  id: 'i32-infractions', part: 'I', num: 32, title: 'Les infractions et les sanctions',
  summary: 'Les 4 degrés d’infractions, la perception immédiate, le retrait immédiat et la déchéance.',
  base: ['loi:29', 'loi:38', 'loi:40', 'loi:55', 'loi:55bis', 'loi:56'],
  html: `
<p class="chapo">Toutes les infractions n'ont pas le même poids. La loi les classe en quatre degrés de gravité, et prévoit deux mesures qui touchent directement ton permis : le retrait immédiat et la déchéance.</p>
<h3>Les 4 degrés d'infractions</h3>
<table class="tbl">
<tr><th>Degré</th><th>Ce que c'est</th><th>Devant le juge</th></tr>
<tr><td><strong>1<sup>er</sup> degré</strong></td><td>Les autres infractions : la plupart des infractions de stationnement, ne pas avoir ses documents…</td><td>Amende</td></tr>
<tr><td><strong>2<sup>e</sup> degré</strong></td><td>Mise en danger indirecte : arrêt ou stationnement dangereux, distance latérale insuffisante…</td><td>Amende plus élevée</td></tr>
<tr><td><strong>3<sup>e</sup> degré</strong></td><td>Mise en danger directe, ou ne pas obéir à un agent : GSM en main au volant, feu rouge, dépassement interdit, refus de priorité…</td><td>Amende de 240 à 4 000 €</td></tr>
<tr><td><strong>4<sup>e</sup> degré</strong></td><td>Les plus graves, qui mènent presque toujours à des blessés en cas d'accident, ou ne pas s'arrêter à l'ordre d'un agent : passage à niveau fermé, demi-tour ou marche arrière sur l'autoroute…</td><td>Amende de 320 à 4 000 € <strong>et déchéance</strong> de 8 jours à 5 ans</td></tr>
</table>
<p>Pour les infractions moins graves, la police peut proposer une <strong>perception immédiate</strong> (une somme à payer tout de suite). Sinon, le dossier va au parquet et peut finir devant le tribunal de police.</p>
<h3>Le retrait immédiat du permis</h3>
<ul>
  <li>Ordonné par le <strong>procureur du Roi</strong> ; pour les grands excès de vitesse, l'alcool (dès 0,22 mg/l) et la drogue, il peut aussi être ordonné sur place par un <strong>officier de police judiciaire</strong>.</li>
  <li>Exemples : excès de vitesse important, alcool, drogue, délit de fuite, accident grave dû à une faute grave, infractions des 2<sup>e</sup>, 3<sup>e</sup> ou 4<sup>e</sup> degrés désignées par le Roi.</li>
  <li>Le permis est rendu après <strong>15 jours</strong>, sauf si le tribunal de police prolonge le retrait (jusqu'à 3 mois, renouvelable).</li>
</ul>
<h3>La déchéance du droit de conduire</h3>
<ul>
  <li>Prononcée par le <strong>juge</strong>, de <strong>8 jours à 5 ans</strong>, ou définitivement.</li>
  <li>Le juge peut obliger à repasser les examens théorique, pratique, médical ou psychologique.</li>
  <li>Elle prend cours le <strong>5<sup>e</sup> jour</strong> (ouvrable) après l'avertissement du ministère public : tu remets ton permis avant.</li>
</ul>
<div class="piege"><h4>Nouveau conducteur : attention</h4>
<p>Avec un permis depuis <strong>moins de 2 ans</strong>, ou un permis provisoire, une infraction qui peut entraîner une déchéance oblige le juge à prononcer une déchéance et à exiger au moins la réussite de l'examen théorique ou pratique.</p>
</div>
<div class="retenir"><h4>À retenir</h4>4 degrés : plus le degré est élevé, plus la sanction est lourde ; au 4e degré, déchéance de 8 jours à 5 ans. Retrait immédiat : procureur du Roi (ou officier de police judiciaire dans certains cas), 15 jours en principe. Déchéance : décidée par le juge.</div>
`,
  quiz: [
    { q: 'Combien y a-t-il de degrés d\'infractions ?', a: ['3', '4', '5'], c: 1, img: { photo: 'radar' }, e: '4 degrés.' },
    { q: 'Le retrait immédiat du permis est ordonné par', a: ['La commune', 'Le procureur du Roi, ou dans certains cas un officier de police judiciaire', 'L’assureur'], c: 1, img: { photo: 'radar2' }, e: 'Le procureur du Roi ordonne le retrait. Pour les grands excès de vitesse, l’alcool et la drogue, un officier de police judiciaire peut aussi l’ordonner sur place.' },
    { q: 'Une déchéance du droit de conduire est prononcée par', a: ['Le juge', 'La police', 'L\'assurance'], c: 0, img: { photo: 'radar' }, e: 'Par le juge, de 8 jours à 5 ans.' },
    { q: 'Tenir son GSM en main au volant est une infraction du', a: ['1er degré', '2e degré', '3e degré'], c: 2, img: { photo: 'gsm' }, e: 'Infraction du 3e degré.' }
  ]
}
);
