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
  summary: 'Les limites légales, les tests et les sanctions.',
  html: `
<h3>Les limites</h3>
<table class="tbl">
<tr><th></th><th>Dans le sang</th><th>Dans l'air expiré</th></tr>
<tr><td>Tous les conducteurs</td><td><strong>0,5 g/l</strong></td><td><strong>0,22 mg/l</strong></td></tr>
<tr><td>Conducteurs professionnels (camion, bus, taxi...)</td><td>0,2 g/l</td><td>0,09 mg/l</td></tr>
</table>
<p>L'<strong>imprégnation alcoolique</strong> se mesure (taux d'alcool). L'<strong>ivresse</strong> est un état : la personne n'a plus le contrôle permanent de ses actes. On peut être ivre avec un taux faible.</p>
<h3>Les tests</h3>
<ul>
  <li>Le <strong>test d'haleine</strong> peut être imposé à <strong>tout conducteur</strong>, même sans infraction, à celui qui s'apprête à conduire, et à l'accompagnateur (guide, moniteur).</li>
  <li>Il n'y a <strong>plus de délai de 15 minutes</strong> : depuis le 1<sup>er</sup> mai 2024, tu dois souffler tout de suite.</li>
  <li>Résultat <strong>S</strong> (safe) : tu peux continuer. <strong>A</strong> (alerte, 0,22 à 0,35 mg/l) ou <strong>P</strong> (positif, 0,35 mg/l ou plus) : on fait une analyse d'haleine.</li>
  <li>Une <strong>prise de sang</strong> (par un médecin) est faite si le test d'haleine est impossible.</li>
  <li><strong>Refuser</strong> le test est puni comme un résultat positif.</li>
</ul>
<h3>Les sanctions (depuis le 1<sup>er</sup> juillet 2026)</h3>
<ul>
  <li>Entre 0,22 et 0,35 mg/l : <strong>interdiction de conduire de 12 heures</strong> et amende.</li>
  <li>À partir de 0,35 mg/l (0,8 g/l) : interdiction de conduire de 12 heures, amende et <strong>retrait immédiat du permis</strong> possible (15 jours).</li>
  <li>Ivresse ou taux élevés : amende, <strong>déchéance</strong> du droit de conduire, et même <strong>prison</strong>.</li>
  <li><strong>Récidive</strong> dans les 3 ans : déchéance d'au moins 3 mois et obligation de repasser les examens (théorique, pratique, médical et psychologique).</li>
  <li>L'<strong>éthylotest antidémarrage</strong> (alcolock) peut être imposé ; il l'est obligatoirement à partir de 1,8 g/l (sauf décision motivée du juge).</li>
  <li>Pendant une interdiction temporaire, ton véhicule n'est pas forcément immobilisé : un autre conducteur en état peut le reprendre.</li>
</ul>
<h3>Les drogues et les médicaments</h3>
<ul>
  <li>Test salivaire en cas d'indice de consommation (et toujours après un accident). Résultat positif : <strong>interdiction de conduire de 12 heures</strong> et retrait immédiat possible.</li>
  <li>Certains médicaments ont des effets comme l'alcool : lis la notice.</li>
</ul>
<h3>Le corps et l'alcool</h3>
<ul>
  <li>Il faut environ <strong>1 à 2 heures</strong> pour éliminer un verre standard. Tu peux encore être positif <strong>le lendemain matin</strong>.</li>
  <li>Seul le <strong>temps</strong> élimine l'alcool : ni le café, ni l'eau, ni le sport. Le café cache la fatigue mais ne fait pas baisser le taux.</li>
  <li>L'alcool <strong>augmente le temps de réaction</strong> et réduit le champ de vision.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>0,5 g/l (0,22 mg/l). Plus de délai de 15 minutes. 12 heures d'interdiction de conduire dès 0,22 mg/l. Seul le temps fait baisser le taux.</div>
`,
  quiz: [
    { q: 'La limite d\'alcool pour un conducteur de voiture (non professionnel) est de', a: ['0,2 g/l de sang', '0,5 g/l de sang', '0,8 g/l de sang'], c: 1, img: { photo: 'alcootest' }, e: '0,5 g/l de sang, soit 0,22 mg/l d\'air expiré.' },
    { q: 'Un policier me demande de souffler. Je peux demander d\'attendre 15 minutes', a: ['Oui', 'Non'], c: 1, img: { photo: 'alcootest' }, e: 'Ce délai a été supprimé le 1er mai 2024.' },
    { q: 'L\'analyse d\'haleine indique 0,30 mg/l. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'policeMinibus' }, e: 'Depuis le 1er juillet 2026 : 12 heures.' },
    { q: 'Le test de drogue est positif. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'police' }, e: '12 heures (et retrait immédiat possible).' },
    { q: 'Boire du café fait baisser le taux d\'alcool', a: ['Vrai', 'Faux'], c: 1, img: { photo: 'alcootest' }, e: 'Seul le temps élimine l\'alcool.' },
    { q: 'L\'alcool rend le temps de réaction', a: ['Plus court', 'Plus long'], c: 1, img: { photo: 'policeVan' }, e: 'Les réflexes diminuent : le temps de réaction augmente.' },
    { q: 'Refuser le test d\'haleine', a: ['N\'est pas puni', 'Est puni comme un résultat positif'], c: 1, img: { photo: 'policeMinibus' }, e: 'Le refus est sanctionné comme un résultat positif.' }
  ]
},
{
  id: 'i29-accident', part: 'I', num: 29, title: 'Panne, accident et tunnel',
  summary: 'Sécuriser, alerter, secourir ; le constat ; que faire dans un tunnel.',
  html: `
<h3>Les accessoires obligatoires</h3>
<div class="pill-row"><span>Triangle de danger</span><span>Extincteur (à portée de main)</span><span>Trousse de secours</span><span>Veste fluo (1 au moins, pour le conducteur)</span></div>
<p>Une roue de secours et un cric sont conseillés mais pas obligatoires.</p>
<h3>En cas de panne</h3>
<ul>
  <li>Range-toi si possible en dehors de la chaussée. Allume les <strong>feux de détresse</strong>.</li>
  <li>Si ton véhicule est un danger pour les autres, place le <strong>triangle</strong> :
    <ul><li>à au moins <strong>30 m</strong> derrière le véhicule sur une route normale, visible à <strong>50 m</strong> (en agglomération, plus près si 30 m est impossible) ;</li>
    <li>à au moins <strong>100 m</strong> sur l'autoroute.</li></ul>
  </li>
  <li>Si ton véhicule est <strong>correctement stationné</strong>, le triangle n'est pas obligatoire.</li>
  <li><strong>Veste fluo</strong> obligatoire quand tu sors du véhicule en panne sur l'autoroute ou la route pour automobiles (et conseillée partout).</li>
  <li>Un véhicule en panne correctement stationné peut rester au maximum <strong>24 heures</strong> sur la voie publique.</li>
  <li><strong>Remorquage de fortune</strong> (corde, câble) : maximum <strong>25 km/h</strong>, interdit sur autoroute et route pour automobiles ; si plus de 3 m entre les véhicules, signaler le câble avec un morceau d'étoffe rouge ; feux de détresse sur le véhicule remorqué.</li>
</ul>
<div class="info"><strong>Nouveau Code (1<sup>er</sup> juin 2027) :</strong> après une panne ou un accident, il faudra toujours allumer les feux de détresse ; le triangle ne sera obligatoire que si ce n'est pas possible.</div>
<h3>En cas d'accident</h3>
<ol>
  <li><strong>Sécuriser</strong> : penser d'abord à <strong>ta sécurité</strong> et à celle de la circulation (feux de détresse, veste, triangle) pour éviter un sur-accident.</li>
  <li><strong>Alerter</strong> : <strong>112</strong> (numéro d'urgence européen) ou 100 ; sur autoroute, de préférence la <strong>borne d'appel</strong>.</li>
  <li><strong>Secourir</strong> : ne déplace pas un blessé sauf danger immédiat (incendie...), ne lui donne <strong>rien à boire</strong> ni de médicament, n'enlève <strong>pas le casque</strong> d'un motard, comprime une plaie qui saigne (pas de garrot sans formation). Pour vérifier si la personne est consciente, demande-lui de <strong>serrer ta main</strong> ou d'ouvrir la bouche.</li>
</ol>
<h3>Le constat</h3>
<ul>
  <li><strong>Dégâts matériels seulement</strong> : il faut <strong>déplacer</strong> les véhicules si possible. Vous faites le constat <strong>ensemble</strong> (constat européen) ou vous appelez la police, au choix.</li>
  <li>La <strong>face avant</strong> du constat se remplit et se signe <strong>ensemble</strong> ; on ne peut plus la modifier ensuite. La face arrière se remplit chacun chez soi.</li>
  <li>Chaque personne impliquée doit montrer sa <strong>carte d'identité</strong> aux autres personnes impliquées qui la demandent.</li>
  <li><strong>Blessés</strong> : la police doit venir faire les constatations. Les véhicules peuvent être déplacés après avoir marqué leur position. Si la police ne peut pas venir dans un délai raisonnable, déclaration à la police dans les <strong>24 heures</strong>.</li>
  <li>Quitter les lieux pour échapper aux constatations = <strong>délit de fuite</strong> (amende, déchéance, prison).</li>
</ul>
<h3>Dans un tunnel</h3>
<ul>
  <li>Allume les <strong>feux de croisement</strong>, garde tes distances, ne fais pas demi-tour.</li>
  <li>Embouteillage : allume les feux de détresse, garde de l'espace, coupe le moteur si l'arrêt dure.</li>
  <li><strong>Incendie</strong> : range-toi, coupe le moteur, <strong>laisse la clé sur le contact</strong> et rejoins à pied l'<strong>issue de secours</strong>. Utilise la borne d'appel d'urgence du tunnel plutôt que le GSM.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Triangle : 30 m (100 m sur autoroute), visible à 50 m. Accident : sécuriser, alerter (112), secourir. Blessés : la police doit venir.</div>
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
  html: `
<h3>Choisir le bon moyen de déplacement</h3>
<p>La <strong>mobilité</strong>, c'est l'ensemble de nos déplacements. Pour un petit trajet (moins d'1 km), marche ; jusqu'à quelques kilomètres, prends le vélo ; pense aux transports en commun, au <strong>covoiturage</strong> et aux <strong>voitures partagées</strong> (des voitures utilisées à tour de rôle par plusieurs personnes).</p>
<h3>Les bons gestes au volant</h3>
<ul>
  <li><strong>Démarre tout de suite</strong>, sans faire chauffer le moteur à l'arrêt ; roule doucement les premiers kilomètres (un moteur froid consomme beaucoup plus).</li>
  <li><strong>Passe les rapports tôt</strong> : vers <strong>2 000 tr/min</strong> (diesel) ou <strong>2 500 tr/min</strong> (essence).</li>
  <li><strong>Anticipe</strong> : roule de façon fluide, utilise le <strong>frein moteur</strong>, évite les freinages et accélérations brusques.</li>
  <li><strong>Coupe le moteur</strong> quand tu attends plus d'une minute (passage à niveau, enfant à l'école...).</li>
  <li>Ne fais pas d'<strong>accélérations à vide</strong> (au point mort) : c'est interdit et inutile.</li>
  <li>Rouler longtemps dans un rapport trop bas augmente la consommation et la pollution.</li>
</ul>
<h3>L'entretien et le chargement</h3>
<ul>
  <li>Vérifie la <strong>pression des pneus</strong> (à froid) : des pneus sous-gonflés augmentent la consommation et l'usure.</li>
  <li>Enlève le <strong>coffre de toit</strong> et la <strong>galerie</strong> quand tu ne t'en sers pas ; un porte-vélos à l'arrière consomme moins que sur le toit.</li>
  <li>La <strong>climatisation</strong> et les <strong>fenêtres ouvertes</strong> à vitesse élevée augmentent la consommation.</li>
  <li>Un filtre à air encrassé augmente la consommation.</li>
</ul>
<h3>La pollution</h3>
<p>Les gaz d'échappement contiennent du CO₂ (réchauffement climatique), des oxydes d'azote (NOₓ), des particules fines... Sous le soleil, les oxydes d'azote forment de l'<strong>ozone</strong>. Un véhicule qui fume anormalement ne peut pas circuler. Les grandes villes ont des <strong>zones de basses émissions (LEZ)</strong> où les véhicules les plus polluants sont interdits.</p>
<div class="retenir"><h4>À retenir</h4>Démarrer sans chauffer, passer les vitesses tôt, anticiper, pneus bien gonflés, pas de coffre de toit inutile.</div>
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
  summary: 'Pneus, freins, ABS, ESP, témoins lumineux, aquaplanage.',
  html: `
<h3>Les pneus</h3>
<ul>
  <li>Profondeur minimale des rainures principales : <strong>1,6 mm</strong>. Le repère <strong>TWI</strong> sur le flanc indique l'emplacement des témoins d'usure.</li>
  <li>Les pneus <strong>retaillés</strong> (rainures recreusées) sont interdits sur une voiture.</li>
  <li>Les deux pneus d'un même essieu doivent être du même type et de la même dimension.</li>
  <li>Vérifie la pression <strong>à froid</strong>. Ne dégonfle jamais les pneus pour la neige.</li>
  <li><strong>Pneus à clous</strong> : permis seulement du <strong>1<sup>er</sup> novembre au 31 mars</strong>. <strong>Chaînes</strong> : seulement sur route enneigée ou verglacée.</li>
</ul>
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
  <li><strong>ABS</strong> : empêche les roues de se <strong>bloquer</strong> au freinage, tu peux continuer à diriger la voiture. Témoin ABS allumé : les freins fonctionnent encore, mais va vite au garage.</li>
  <li><strong>ESP</strong> : système <strong>antidérapage</strong> qui aide à garder la trajectoire (par exemple pour éviter un obstacle).</li>
  <li>Le <strong>liquide de frein</strong> transmet la pression de la pédale aux freins. Son niveau baisse quand les plaquettes s'usent.</li>
  <li>Si la voiture tire d'un côté au freinage : les freins sont déséquilibrés.</li>
  <li>Le servofrein et la direction assistée fonctionnent avec le moteur en marche : ne coupe <strong>jamais le contact</strong> en roulant (en descente non plus).</li>
  <li>Freinage d'urgence : freine d'abord, débraye seulement juste avant l'arrêt.</li>
</ul>
<h3>Les situations difficiles</h3>
<ul>
  <li><strong>Aquaplanage</strong> (la voiture « flotte » sur l'eau) : ne freine pas, <strong>débraye</strong>, tiens le volant droit jusqu'à ce que les pneus retrouvent l'adhérence. Le risque augmente avec des pneus usés et la vitesse.</li>
  <li><strong>Virage</strong> : freine <strong>avant</strong> le virage, pas dedans ; n'accélère pas dans le virage.</li>
  <li><strong>Descente</strong> : garde une vitesse engagée pour profiter du frein moteur.</li>
  <li><strong>Vent latéral</strong> : surtout dangereux en dépassant un camion ou à la sortie d'un tunnel ou d'un bois.</li>
</ul>
<h3>Les témoins lumineux</h3>
<ul>
  <li><strong>Rouge</strong> : problème grave, arrête-toi dès que possible (pression d'huile, freins, température...).</li>
  <li><strong>Orange</strong> : défaut à faire réparer rapidement (ABS, moteur...).</li>
  <li><strong>Vert / bleu</strong> : simple information (clignotants, feux de croisement ; <strong>bleu = feux de route</strong>).</li>
</ul>
<h3>L'huile moteur</h3>
<p>Elle <strong>lubrifie</strong>, <strong>refroidit</strong> et <strong>nettoie</strong> le moteur.</p>
<h3>L'entretien et les papiers</h3>
<ul>
  <li><strong>Contrôle technique</strong> : premier passage quand le véhicule a <strong>4 ans</strong>, puis régulièrement.</li>
  <li>La <strong>plaque d'immatriculation</strong> reçue de la DIV se place à l'<strong>arrière</strong> ; une reproduction rétroréfléchissante est obligatoire à l'avant.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Pneus : 1,6 mm minimum. ABS = pas de roues bloquées. ESP = antidérapage. Aquaplanage = débrayer, ne pas freiner.</div>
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
  summary: 'Les 4 degrés d\'infractions, le retrait immédiat et la déchéance.',
  html: `
<h3>Les 4 degrés d'infractions</h3>
<p>Les infractions sont classées en <strong>4 degrés</strong> selon leur gravité. Plus le degré est élevé, plus l'amende est lourde.</p>
<table class="tbl">
<tr><th>Degré</th><th>Exemples</th></tr>
<tr><td>1<sup>er</sup> degré</td><td>La plupart des infractions de stationnement, ne pas avoir ses documents...</td></tr>
<tr><td>2<sup>e</sup> degré</td><td>Infractions qui mettent indirectement en danger (par ex. arrêt ou stationnement dangereux, ne pas laisser assez de distance latérale...).</td></tr>
<tr><td>3<sup>e</sup> degré</td><td>Mise en danger directe : <strong>GSM en main au volant</strong>, franchir un <strong>feu rouge</strong>, dépassement interdit, refus de priorité...</td></tr>
<tr><td>4<sup>e</sup> degré</td><td>Les plus graves : franchir un <strong>passage à niveau</strong> fermé, faire <strong>demi-tour ou marche arrière sur l'autoroute</strong>, ne pas s'arrêter à l'ordre d'un agent...</td></tr>
</table>
<p>Pour les infractions moins graves, la police peut proposer une <strong>perception immédiate</strong> (amende payée tout de suite). Sinon, le dossier va au parquet et peut finir devant le <strong>tribunal de police</strong>.</p>
<h3>Le retrait immédiat du permis</h3>
<ul>
  <li>Décidé par le <strong>procureur du Roi</strong> (magistrat) et exécuté par la police, sur place.</li>
  <li>Exemples : excès de vitesse important, alcool, drogue, délit de fuite, infractions graves.</li>
  <li>Durée en principe de <strong>15 jours</strong> (prolongeable).</li>
</ul>
<h3>La déchéance du droit de conduire</h3>
<ul>
  <li>Prononcée par le <strong>juge</strong>, pour une durée de <strong>8 jours à 5 ans</strong> (ou définitive).</li>
  <li>Le juge peut obliger à repasser les examens théorique, pratique, médical ou psychologique.</li>
  <li>Quand la déchéance est prononcée, tu remets ton permis au greffe dans les <strong>4 jours</strong> qui suivent l'invitation ; elle prend cours le 5<sup>e</sup> jour.</li>
</ul>
<div class="info">Les conducteurs <strong>débutants</strong> (permis depuis moins de 2 ans) et, depuis le 1<sup>er</sup> juillet 2026, les titulaires d'un <strong>permis provisoire</strong> qui commettent une infraction grave peuvent devoir <strong>repasser les examens</strong>.</div>
<div class="retenir"><h4>À retenir</h4>4 degrés. Retrait immédiat = décision d'un magistrat. Déchéance = décision du juge (8 jours à 5 ans).</div>
`,
  quiz: [
    { q: 'Combien y a-t-il de degrés d\'infractions ?', a: ['3', '4', '5'], c: 1, img: { photo: 'radar' }, e: '4 degrés.' },
    { q: 'Qui décide du retrait immédiat du permis ?', a: ['Le policier seul', 'Un magistrat (procureur du Roi)', 'La commune'], c: 1, img: { photo: 'radar2' }, e: 'Le policier l\'exécute, mais c\'est le magistrat qui décide.' },
    { q: 'Une déchéance du droit de conduire est prononcée par', a: ['Le juge', 'La police', 'L\'assurance'], c: 0, img: { photo: 'radar' }, e: 'Par le juge, de 8 jours à 5 ans.' },
    { q: 'Tenir son GSM en main au volant est une infraction du', a: ['1er degré', '2e degré', '3e degré'], c: 2, img: { photo: 'gsm' }, e: 'Infraction du 3e degré.' }
  ]
}
);
