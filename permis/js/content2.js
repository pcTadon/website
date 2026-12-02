/* Cours – Parties B (usagers), C (la voiture) et D (la vitesse) */
window.COURSE.push(
{
  id: 'b7-pietons', part: 'B', num: 7, title: 'Les piétons',
  summary: 'Trottoir, passage pour piétons et comportement à adopter.',
  html: `
<h3>Où marchent les piétons ?</h3>
<p>Les piétons utilisent le <strong>trottoir</strong>, l'<strong>accotement</strong> ou les espaces qui leur sont réservés. S'il n'y en a pas, ou s'ils sont <strong>impraticables</strong> (travaux, neige...), ils peuvent marcher sur la <strong>chaussée</strong>. Dans ce cas, tu dois les respecter et ne pas les mettre en danger.</p>
<h3>Le passage pour piétons</h3>
<div class="sign-row">{{signcap:A21|Annonce (150 m)}}{{signcap:F49|Passage pour piétons}}</div>
{{photo:zebra|Passage pour piétons : ralentis et laisse passer les piétons qui traversent ou qui s’apprêtent à traverser.}}
<ul>
  <li>Tu dois <strong>céder le passage</strong> au piéton qui est <strong>engagé</strong> sur le passage <strong>ou qui s'apprête à s'y engager</strong>.</li>
  <li>Approche le passage à une <strong>vitesse modérée</strong>, prêt à t'arrêter.</li>
  <li>Il est interdit de <strong>dépasser</strong> un véhicule à 4 roues ou plus à l'approche d'un passage pour piétons qui n'est pas réglé par des feux ou un agent.</li>
  <li>Il est interdit de <strong>s'arrêter et de stationner</strong> sur le passage et à moins de <strong>5 m avant</strong> celui-ci.</li>
</ul>
<h3>Quand tu tournes</h3>
<p>Quand tu tournes à droite ou à gauche, tu dois laisser passer les <strong>piétons qui traversent</strong> la chaussée dans laquelle tu entres, même s'il n'y a pas de passage marqué.</p>
<h3>Les usagers vulnérables</h3>
<ul>
  <li><strong>Enfants</strong> et <strong>personnes âgées</strong> : redouble de prudence. Tu ne dois pas forcément t'arrêter, mais tu dois être prêt à le faire.</li>
  <li>Une personne avec une <strong>canne blanche</strong> ou un <strong>chien guide</strong> : laisse-la traverser.</li>
  <li><strong>Groupes</strong> (colonnes de piétons, cortèges, colonnes militaires) : il est interdit de <strong>couper</strong> le groupe.</li>
  <li>Il n'y a <strong>pas d'âge minimum</strong> pour circuler seul à pied.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Piéton engagé <strong>ou qui va s'engager</strong> sur le passage = je lui cède le passage. Pas d'arrêt à moins de 5 m avant le passage.</div>
`,
  quiz: [
    { q: 'Un piéton attend au bord du passage pour piétons, prêt à traverser. Je dois le laisser passer', a: ['Oui', 'Non, il n\'est pas encore engagé'], c: 0, g: true, img: { photo: 'zebra' }, e: 'Tu cèdes le passage au piéton engagé ou qui s\'apprête à s\'engager.' },
    { q: 'Je peux stationner juste avant le passage pour piétons', a: ['Oui', 'Seulement à plus de 5 m avant', 'Seulement la nuit'], c: 1, img: { signs: ['F49'] }, e: 'Interdit sur le passage et à moins de 5 m avant.' },
    { q: 'Je tourne à droite. Des piétons traversent la rue dans laquelle j\'entre', a: ['Je les laisse passer', 'J\'ai priorité car ils ne sont pas sur un passage'], c: 0, g: true, img: { photo: 'zebraVille' }, e: 'En tournant, tu dois céder le passage aux piétons qui traversent.' },
    { q: 'Une colonne de scouts marche sur l\'accotement. Il m\'est interdit de', a: ['La dépasser', 'La couper', 'La croiser'], c: 1, img: { photo: 'carrefourVillage' }, e: 'On ne coupe pas un groupe.' },
    { q: 'Un enfant de 8 ans peut marcher seul sur la voie publique', a: ['Oui', 'Non, il faut 10 ans'], c: 0, img: { signs: ['A23'] }, e: 'Il n\'y a pas d\'âge minimum pour les piétons.' }
  ]
},
{
  id: 'b8-conducteurs', part: 'B', num: 8, title: 'Les conducteurs',
  summary: 'Être maître de son véhicule : état physique, attention, GSM et comportement.',
  html: `
<h3>Être maître de son véhicule</h3>
<p>Tout conducteur doit être <strong>en état de conduire</strong>, avoir les <strong>qualités physiques</strong> nécessaires et les connaissances requises. Il doit pouvoir faire à tout moment les manœuvres nécessaires et garder son véhicule sous contrôle.</p>
<ul>
  <li><strong>Fatigue</strong> : elle allonge ton temps de réaction. Fais une pause toutes les 2 heures.</li>
  <li><strong>Médicaments</strong> : certains rendent somnolent. Lis la notice (pictogramme triangle).</li>
  <li><strong>Blessure</strong> (bras dans le plâtre...) : si tu ne peux pas manœuvrer correctement, tu ne peux pas conduire.</li>
</ul>
<h3>Le GSM et les distractions</h3>
<ul>
  <li>Il est <strong>interdit de tenir son GSM en main</strong> en conduisant (téléphoner, écrire, lire...), même arrêté à un feu ou dans un embouteillage.</li>
  <li>C'est permis seulement quand le véhicule est <strong>à l'arrêt réglementaire ou en stationnement</strong>.</li>
  <li>Un GSM fixé sur un <strong>support</strong> ou un <strong>kit mains libres</strong> est autorisé, mais reste une distraction dangereuse.</li>
  <li>Le GSM tenu en main au volant est une infraction du <strong>3<sup>e</sup> degré</strong>.</li>
</ul>
<h3>Conduire calmement</h3>
<ul>
  <li>Rouler <strong>anormalement lentement</strong> sans raison est aussi une infraction : tu gênes les autres.</li>
  <li>Il est interdit de faire tourner le moteur inutilement à l'arrêt (accélérations au point mort).</li>
  <li>Les <strong>courses</strong> sur la voie publique sont interdites.</li>
</ul>
<h3>Les animaux et les cavaliers</h3>
<ul>
  <li>Près d'animaux, ralentis ; arrête-toi s'ils ont peur.</li>
  <li>Un cavalier doit avoir au moins <strong>14 ans</strong> pour circuler seul. Les cavaliers sont des <strong>conducteurs</strong> : ils suivent les mêmes règles de priorité que les autres.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>GSM en main au volant : interdit, sauf à l'arrêt ou en stationnement. Il n'y a pas d'âge maximum pour conduire, mais il faut être en état de le faire.</div>
`,
  quiz: [
    { q: 'Arrêté dans un embouteillage, je peux écrire un message sur mon GSM tenu en main', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'gsm' }, e: 'Seulement à l\'arrêt réglementaire ou en stationnement, pas dans la circulation.' },
    { q: 'L\'utilisation d\'un kit mains libres en conduisant est', a: ['Interdite', 'Autorisée mais déconseillée', 'Obligatoire'], c: 1, img: { photo: 'gsm' }, e: 'Autorisée, mais elle diminue ton attention.' },
    { q: 'Rouler anormalement lentement sans raison', a: ['Est une infraction', 'Est toujours permis'], c: 0, img: { photo: 'embouteillage2' }, e: 'Tu gênes la circulation : c\'est une infraction.' },
    { q: 'Des cavaliers arrivent de ma droite à un carrefour sans signalisation', a: ['Je leur cède le passage', 'Ils doivent me laisser passer'], c: 0, img: { photo: 'prioDroite' }, e: 'Les cavaliers sont des conducteurs et ont la priorité de droite comme les autres.' }
  ]
},
{
  id: 'c9-mma', part: 'C', num: 9, title: 'La MMA et la masse en charge',
  summary: 'Comprendre les masses d\'un véhicule et ce que permet le permis B.',
  html: `
<h3>Les deux masses à connaître</h3>
<table class="tbl">
<tr><th>Terme</th><th>Ce que c'est</th></tr>
<tr><td><strong>MMA</strong> – masse maximale autorisée</td><td>Le poids <strong>maximum</strong> que le véhicule peut peser, chargement compris. Elle est fixée et indiquée sur le certificat d'immatriculation.</td></tr>
<tr><td><strong>Masse en charge (MEC)</strong></td><td>Le poids <strong>réel</strong> du véhicule à un moment donné : véhicule + conducteur + passagers + chargement.</td></tr>
</table>
<div class="attention">La masse en charge ne peut <strong>jamais dépasser</strong> la MMA.</div>
<h3>Le permis B</h3>
<ul>
  <li>Véhicules avec une <strong>MMA de 3 500 kg maximum</strong>. Au-delà, pour transporter des choses, il faut un permis <strong>C</strong> (ou C1).</li>
  <li>Maximum <strong>8 places passagers</strong> en plus du conducteur. Au-delà, il faut un permis <strong>D</strong> (ou D1).</li>
  <li>Remorque : MMA de <strong>750 kg</strong> au maximum, ou plus si la MMA totale de l'ensemble ne dépasse pas <strong>3 500 kg</strong>. Avec une formation complémentaire (code <strong>96</strong>), l'ensemble peut aller jusqu'à 4 250 kg.</li>
</ul>
<h3>Les panneaux liés à la masse</h3>
<div class="sign-row">{{signcap:C21:5,5|Interdit si masse en charge &gt; 5,5 t}}{{signcap:C23|Interdit aux véhicules de transport de choses &gt; 3,5 t}}</div>
<p>Le panneau <strong>C21</strong> vise la <strong>masse en charge</strong> (le poids réel). Le panneau <strong>C23</strong> vise les véhicules destinés au transport de choses dont la <strong>MMA</strong> dépasse 3,5 t (ou la masse indiquée sur un panneau additionnel).</p>
<div class="retenir"><h4>À retenir</h4>MMA = maximum autorisé. Masse en charge = poids réel. Masse en charge ≤ MMA. Permis B = MMA 3 500 kg.</div>
`,
  quiz: [
    { q: 'La masse en charge, c\'est', a: ['Le poids maximum autorisé', 'Le poids réel du véhicule chargé', 'Le poids du véhicule vide'], c: 1, img: { signs: ['C21:5,5'] }, e: 'Masse en charge = poids réel à ce moment-là.' },
    { q: 'Un camion a une MMA de 12 t, mais il est vide et pèse en ce moment 5 t. Il peut passer', a: ['Oui', 'Non'], c: 0, img: { signs: ['C21:5,5'] }, e: 'Le C21 vise la masse en charge, c’est-à-dire le poids réel au moment du passage : 5 t < 5,5 t, il peut passer.' },
    { q: 'Avec le permis B, puis-je conduire un camion de 6 t de MMA ?', a: ['Oui', 'Non, il faut un permis C'], c: 1, img: { photo: 'camionDepasse' }, e: 'Au-delà de 3 500 kg de MMA pour le transport de choses : permis C.' },
    { q: 'Permis B. Ma voiture a une MMA de 1 800 kg. Je peux tracter une remorque de 1 500 kg de MMA', a: ['Oui', 'Non'], c: 0, img: { signs: ['C23'] }, e: 'La remorque dépasse 750 kg, mais l\'ensemble fait 1 800 + 1 500 = 3 300 kg, donc pas plus de 3 500 kg : c\'est permis avec le permis B.' }
  ]
},
{
  id: 'c10-chargement', part: 'C', num: 10, title: 'Chargement, passagers et ceinture',
  summary: 'Bien charger sa voiture, transporter des passagers et des enfants en sécurité.',
  html: `
<h3>Le chargement</h3>
<ul>
  <li>Le chargement doit être <strong>bien arrimé</strong> : il ne peut pas tomber, traîner, faire du bruit ou soulever de la poussière.</li>
  <li>Il ne peut <strong>jamais dépasser l'avant</strong> du véhicule.</li>
  <li>Il peut dépasser l'<strong>arrière</strong> d'au maximum <strong>1 m</strong> (3 m pour une pièce indivisible).</li>
  <li>S'il dépasse l'arrière de <strong>plus d'1 m</strong>, il doit être signalé par un <strong>panneau carré de 50 cm à bandes rouges et blanches</strong> (rétroréfléchissant).</li>
  <li>Largeur maximale : <strong>2,55 m</strong>. Hauteur maximale : <strong>4 m</strong>.</li>
  <li>Le conducteur doit garder une bonne visibilité et sa liberté de mouvement : au moins <strong>55 cm</strong> de largeur pour le conducteur et <strong>40 cm</strong> par passager avant.</li>
</ul>
<div class="info">Si ton chargement tombe sur la route et que tu ne peux pas l'enlever tout de suite, signale-le avec le <strong>triangle de danger</strong>.</div>
<h3>La ceinture de sécurité</h3>
<ul>
  <li>Obligatoire à <strong>toutes les places équipées</strong>, à l'avant comme à l'arrière.</li>
  <li>Exceptions : le conducteur qui fait une <strong>marche arrière</strong>, et les personnes avec un certificat médical de dispense. Les <strong>femmes enceintes ne sont pas dispensées</strong>.</li>
</ul>
<h3>Transporter des enfants</h3>
<ul>
  <li>Un enfant de <strong>moins de 1,35 m</strong> doit être attaché dans un <strong>système de retenue adapté</strong> (siège, rehausseur) à sa taille et à son poids.</li>
  <li>Un siège <strong>dos à la route</strong> à l'avant : seulement si l'<strong>airbag frontal est désactivé</strong>.</li>
  <li>Un enfant de moins de 1,35 m sans système de retenue ne peut pas s'asseoir à l'avant. Exception : quand tu transportes <strong>occasionnellement</strong> les enfants d'une autre personne et qu'il n'y a pas assez de sièges, un enfant de 3 ans ou plus peut s'asseoir à l'arrière avec la ceinture.</li>
  <li>À partir de <strong>1,35 m</strong>, l'enfant utilise la ceinture normale (à l'avant ou à l'arrière).</li>
</ul>
<h3>Le siège et l'appuie-tête</h3>
<ul>
  <li>Règle d'abord le <strong>siège</strong>, puis les rétroviseurs, puis attache ta ceinture.</li>
  <li>Le siège est bien réglé si ta <strong>jambe reste légèrement fléchie</strong> quand l'embrayage est enfoncé à fond.</li>
  <li>Le <strong>haut de l'appuie-tête</strong> doit être au niveau du <strong>sommet du crâne</strong>, le plus près possible de la tête.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Chargement : jamais devant, max 1 m derrière (panneau rouge et blanc au-delà). Ceinture partout. Enfant &lt; 1,35 m = siège adapté.</div>
`,
  quiz: [
    { q: 'Mon chargement dépasse l\'arrière de 1,5 m. Je dois le signaler avec', a: ['Un chiffon rouge', 'Un panneau carré à bandes rouges et blanches', 'Le triangle de danger'], c: 1, img: { photo: 'coffreToit' }, e: 'Au-delà d\'1 m : panneau carré de 50 cm, rouge et blanc, rétroréfléchissant.' },
    { q: 'Le chargement peut dépasser l\'avant de la voiture', a: ['Oui, de 1 m', 'Non, jamais'], c: 1, img: { photo: 'coffreToit' }, e: 'Jamais vers l\'avant.' },
    { q: 'Un enfant de 1,30 m doit voyager', a: ['Avec la ceinture normale', 'Dans un système de retenue adapté', 'Sans rien à l\'arrière'], c: 1, g: true, img: { photo: 'siegeEnfant' }, e: 'En dessous de 1,35 m : système de retenue adapté.' },
    { q: 'Je place un siège bébé dos à la route à l\'avant', a: ['C\'est interdit', 'C\'est permis si l\'airbag est désactivé', 'C\'est toujours permis'], c: 1, g: true, img: { photo: 'siegeEnfant' }, e: 'L\'airbag pourrait écraser le bébé contre le dossier.' },
    { q: 'Une femme enceinte est dispensée de la ceinture', a: ['Oui', 'Non'], c: 1, img: { photo: 'ceinture' }, e: 'Elle doit la porter (sauf certificat médical).' }
  ]
},
{
  id: 'c11-feux', part: 'C', num: 11, title: 'Les feux et le klaxon',
  summary: 'Quels feux utiliser, quand et comment ; l\'usage de l\'avertisseur sonore.',
  html: `
<h3>Les différents feux</h3>
<table class="tbl">
<tr><th>Feux</th><th>Quand les utiliser ?</th></tr>
<tr><td><strong>Feux de position</strong></td><td>Pour <strong>s'arrêter ou stationner</strong> la nuit dans une rue <strong>sans éclairage</strong> (sur la chaussée ou l'accotement). En agglomération, un <strong>feu de stationnement</strong> (côté circulation) peut les remplacer.</td></tr>
<tr><td><strong>Feux de croisement</strong></td><td>La nuit et quand la visibilité est inférieure à <strong>200 m</strong>. Autorisés aussi en plein jour.</td></tr>
<tr><td><strong>Feux de route</strong> (« pleins phares »)</td><td>La nuit, sur une route peu éclairée. <strong>Interdits</strong> : quand tu croises un usager (même un piéton), quand tu suis un véhicule à moins de <strong>50 m</strong>, et quand la visibilité est réduite par le brouillard.</td></tr>
<tr><td><strong>Feux de brouillard avant</strong> (facultatifs)</td><td>Seulement par <strong>brouillard, chute de neige ou forte pluie</strong>. Jamais obligatoires. Ils peuvent remplacer ou accompagner les feux de croisement.</td></tr>
<tr><td><strong>Feu de brouillard arrière</strong></td><td><strong>Obligatoire</strong> par brouillard ou chute de neige réduisant la visibilité à <strong>moins de 100 m</strong>, et par <strong>forte pluie</strong>. Interdit dans les autres cas.</td></tr>
<tr><td><strong>Feux de détresse</strong> (tous les clignotants)</td><td>Panne, accident, danger, freinage brusque ou fort ralentissement (sur autoroute, pour prévenir ceux qui suivent), véhicule remorqué. Jamais pour un « stationnement en double file ».</td></tr>
</table>
<div class="info">Brouillard : visibilité de 150 m → feux de croisement (pas les feux de route ; le feu brouillard arrière n'est pas encore permis). Visibilité de 75 m → feu brouillard arrière obligatoire.</div>
<h3>Les clignotants</h3>
<p>Utilise les clignotants <strong>à temps</strong> avant chaque changement de direction ou de bande, même si la direction est obligatoire. Fréquence normale : <strong>60 à 120 clignotements par minute</strong>. Si une ampoule est grillée, le clignotant bat plus vite.</p>
<h3>Le klaxon (avertisseur sonore)</h3>
<ul>
  <li>Seulement pour <strong>éviter un accident</strong>.</li>
  <li><strong>Hors agglomération</strong>, de jour, aussi pour prévenir le conducteur que tu vas le dépasser. La nuit, utilise plutôt un appel de phares bref.</li>
  <li>Jamais pour faire démarrer quelqu'un au feu vert ou pour saluer.</li>
</ul>
<h3>Bien voir et être vu</h3>
<p>Des phares mal réglés <strong>éblouissent</strong> les autres. La nuit, il est plus difficile d'estimer les distances : redouble de prudence.</p>
<div class="retenir"><h4>À retenir</h4>Feux de route : éteints à moins de 50 m derrière quelqu'un et pour croiser tout usager. Brouillard &lt; 100 m ou forte pluie : feu brouillard arrière obligatoire.</div>
`,
  quiz: [
    { q: 'Brouillard : la visibilité est de 70 m. Le feu de brouillard arrière est', a: ['Interdit', 'Autorisé', 'Obligatoire'], c: 2, img: { photo: 'antibrouillardArriere' }, e: 'Visibilité inférieure à 100 m par brouillard : obligatoire.' },
    { q: 'Je suis une voiture à 40 m la nuit, hors agglomération. J\'utilise', a: ['Les feux de route', 'Les feux de croisement'], c: 1, img: { photo: 'antibrouillardAvant' }, e: 'Feux de route interdits à moins de 50 m derrière un véhicule.' },
    { q: 'Je croise un piéton la nuit avec mes feux de route', a: ['Je les garde', 'Je passe en feux de croisement'], c: 1, img: { photo: 'routeCampagne' }, e: 'On éteint les feux de route en croisant n\'importe quel usager.' },
    { q: 'Je peux klaxonner pour faire démarrer le conducteur qui tarde au feu vert', a: ['Oui', 'Non'], c: 1, img: { photo: 'feuVert' }, e: 'Le klaxon sert à éviter un accident (ou à prévenir d\'un dépassement hors agglomération).' },
    { q: 'Les feux de brouillard avant sont', a: ['Obligatoires par brouillard', 'Facultatifs', 'Interdits'], c: 1, img: { photo: 'antibrouillardArriere' }, e: 'Ils ne sont jamais obligatoires.' },
    { q: 'Je peux allumer mes feux de détresse pour m\'arrêter en double file « juste une minute »', a: ['Oui', 'Non'], c: 1, img: { photo: 'embouteillage' }, e: 'Les feux de détresse ne rendent pas un arrêt interdit autorisé.' }
  ]
},
{
  id: 'd12-vitesse', part: 'D', num: 12, title: 'La vitesse maximale',
  summary: 'Les limites de vitesse selon la route et la région, le panneau C43 et les sanctions.',
  base: ['art:10', 'art:11', 'art:21', 'art:22bis', 'art:22quater', 'art:22sexies', 'art:22septies', 'art:22novies', 'art:22undecies', 'art:49', 'art:68', 'loi:29', 'loi:38', 'loi:55'],
  html: `
<p class="chapo">La vitesse maximale dépend de l'endroit où tu roules (en agglomération, hors agglomération ou sur autoroute) et de la région. C'est un plafond, pas un objectif.</p>
<h3>Adapter sa vitesse</h3>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>adapter ma vitesse aux autres usagers, surtout les plus vulnérables, à la météo, à la visibilité, à la densité de la circulation, à l'état de la route et au chargement ;</li>
    <li>pouvoir m'arrêter à tout moment devant un obstacle prévisible ;</li>
    <li>garder une distance de sécurité suffisante avec le véhicule qui me précède ;</li>
    <li>prévenir avec mes feux stop avant de ralentir fortement.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>dépasser la vitesse maximale, même un court instant pour doubler ;</li>
    <li>gêner les autres en roulant anormalement lentement sans raison valable ;</li>
    <li>freiner brusquement sans raison de sécurité ;</li>
    <li>pousser un autre conducteur à rouler trop vite.</li>
  </ul></div>
</div>
<h3>Les limites selon la route et la région</h3>
<p>Ces vitesses valent pour une voiture quand aucun panneau n'indique autre chose.</p>
<table class="tbl cmp">
<tr><th>Type de route</th><th>Wallonie</th><th>Flandre</th><th>Bruxelles</th></tr>
<tr><td>{{signsm:F1}}En agglomération</td><td class="num">50</td><td class="num">50</td><td class="num">30</td></tr>
<tr><td>{{signsm:F3}}Hors agglomération</td><td class="num">90</td><td><span class="num">70</span><small>90 seulement si un panneau C43 l'indique</small></td><td class="num">70</td></tr>
<tr><td>Route à 2×2 bandes ou plus, sens séparés par un terre-plein ou une glissière</td><td class="num">120</td><td class="num">120</td><td class="num">120</td></tr>
<tr><td>Route à 2×2 bandes ou plus, sens séparés seulement par un marquage</td><td class="num">90</td><td><span class="num">70</span><small>90 si un panneau C43 l'indique</small></td><td class="num">70</td></tr>
<tr><td>Chaussée à voie centrale, hors agglomération</td><td class="num">70</td><td class="num">70</td><td class="num">70</td></tr>
<tr><td>{{signsm:F5}}Autoroute</td><td colspan="3"><span class="num">120</span> au maximum, <span class="num">70</span> au minimum</td></tr>
</table>
<h3>Les zones à vitesse réduite</h3>
<table class="tbl">
<tr><th>Zone</th><th>Vitesse maximale (partout en Belgique)</th></tr>
<tr><td>{{signsm:F4a}}Zone 30, y compris aux abords des écoles</td><td><span class="num">30</span></td></tr>
<tr><td>{{signsm:F111}}Zone cyclable</td><td><span class="num">30</span><small>Interdit de dépasser les cyclistes.</small></td></tr>
<tr><td>{{signsm:F12a}}Zone résidentielle, zone de rencontre</td><td><span class="num">20</span></td></tr>
<tr><td>{{signsm:F103}}Zone piétonne, rue réservée au jeu, rue scolaire</td><td>Au pas, et seulement si ton véhicule est autorisé à y entrer</td></tr>
</table>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Hors agglomération, la limite n'est pas la même partout : <strong>90 km/h en Wallonie</strong>, mais <strong>70 km/h en Flandre et à Bruxelles</strong>. En agglomération, c'est <strong>30 km/h à Bruxelles</strong>.</p>
<p>Il n'existe <strong>aucune limite spéciale</strong> pour les nouveaux conducteurs, ni avec un permis provisoire.</p>
</div>
<h3>Le panneau de limitation de vitesse</h3>
<div class="sign-row">{{signcap:C43:50|C43 : limitation de vitesse}}{{signcap:C45:50|C45 : fin de la limitation}}{{signcap:C46|C46 : fin de toutes les interdictions locales}}</div>
<ul>
  <li>Le C43 vaut <strong>du panneau jusqu'au prochain carrefour inclus</strong>. Il s'arrête aussi au C43 suivant, ou à l'entrée ou à la sortie d'une agglomération, d'une zone résidentielle, d'une zone de rencontre ou d'une zone piétonne.</li>
  <li>Placé dans un panneau « ZONE », il vaut dans <strong>toute la zone</strong>, jusqu'au panneau de fin de zone.</li>
  <li>Un C43 <strong>« 30 » placé au-dessus du panneau d'agglomération</strong> vaut dans <strong>toutes les rues de l'agglomération</strong>.</li>
  <li>Le C43 peut <strong>imposer moins</strong> ou <strong>autoriser plus</strong> que la limite générale, par exemple 70 km/h sur une grande avenue en agglomération.</li>
  <li>Avec un panneau additionnel qui indique une masse, il ne vise que les véhicules plus lourds que cette masse.</li>
</ul>
<h3>Remorquer un véhicule en panne</h3>
<p>Avec une attache de fortune (corde, sangle), tu peux remorquer un véhicule en panne <strong>seulement jusqu'au lieu de réparation</strong>, à <strong>25 km/h au maximum</strong>. C'est <strong>interdit sur autoroute</strong>.</p>
<h3>Les sanctions</h3>
<table class="tbl">
<tr><th>Excès de vitesse de plus de…</th><th>En agglomération, zone 30, abords d'école, zone résidentielle ou de rencontre</th><th>Ailleurs (hors agglomération, autoroute)</th></tr>
<tr><td><strong>Retrait immédiat du permis</strong> possible, ordonné par le procureur du Roi ou un officier de police judiciaire</td><td class="num">+20 km/h</td><td class="num">+30 km/h</td></tr>
<tr><td><strong>Déchéance du droit de conduire</strong> possible, prononcée par le juge</td><td class="num">+20 km/h</td><td class="num">+30 km/h</td></tr>
<tr><td><strong>Déchéance de 8 jours à 5 ans</strong>, en principe obligatoire : le juge doit se justifier s'il ne la prononce pas</td><td class="num">+30 km/h</td><td class="num">+40 km/h</td></tr>
</table>
<p>Ces sanctions s'ajoutent à l'amende. La leçon I32 explique les infractions et les sanctions.</p>
<div class="retenir"><h4>À retenir</h4>En agglomération : 50 km/h en Wallonie et en Flandre, 30 km/h à Bruxelles. Hors agglomération : 90 km/h en Wallonie, 70 km/h en Flandre et à Bruxelles. Sur autoroute : 120 km/h au maximum et 70 km/h au minimum. Zone 30 et zone cyclable : 30 km/h ; zone résidentielle ou de rencontre : 20 km/h. Un panneau C43 remplace la limite générale. Aucune limite spéciale pour les nouveaux conducteurs.</div>
`,
  quiz: [
    { q: 'En Flandre, hors agglomération, sur une route normale, la vitesse maximale est', a: ['70 km/h', '90 km/h', '120 km/h'], c: 0, img: { signs: ['C43:70'] }, e: 'Hors agglomération : 70 km/h en Flandre (et à Bruxelles), 90 km/h en Wallonie.' },
    { q: 'En Wallonie, hors agglomération, sur une route normale, la vitesse maximale est', a: ['70 km/h', '90 km/h', '120 km/h'], c: 1, g: true, img: { signs: ['C43:90'] }, e: 'Hors agglomération en Wallonie : 90 km/h (70 km/h en Flandre et à Bruxelles).' },
    { q: 'Je roule à 127 km/h sur autoroute. Je risque un retrait immédiat du permis', a: ['Oui', 'Non'], c: 1, img: { signs: ['C43:120'] }, e: 'Sur autoroute, le retrait immédiat est possible au-delà de 30 km/h de trop, donc à plus de 150 km/h. À 127 km/h, c’est une infraction, sans retrait immédiat.' },
    { q: 'Je roule à 72 km/h en agglomération (limite 50). Je risque un retrait immédiat', a: ['Oui', 'Non'], c: 0, img: { photo: 'radar' }, e: 'En agglomération, le retrait immédiat est possible au-delà de 20 km/h de trop : ici, 22 km/h de trop.' },
    { q: 'Avec mon permis depuis moins de 2 ans, je suis limité à 110 km/h sur autoroute', a: ['Vrai', 'Faux'], c: 1, img: { photo: 'radar2' }, e: 'Il n\'existe pas de limite spéciale pour les jeunes conducteurs en Belgique.' },
    { q: 'Ce panneau est valable', a: ['Jusqu\'au prochain carrefour', 'Pendant 1 km', 'Jusqu\'à un panneau de fin'], c: 0, img: { signs: ['C43:70'] }, e: 'Le C43 vaut jusqu’au prochain carrefour inclus, sauf s’il est placé dans un panneau « ZONE ».' },
    { q: 'Le remorquage avec une corde se fait à', a: ['25 km/h maximum', '50 km/h maximum'], c: 0, g: true, img: { photo: 'camion' }, e: 'Avec une attache de fortune (corde, sangle) : 25 km/h maximum, seulement jusqu’au lieu de réparation, et jamais sur autoroute.' }
  ]
},
{
  id: 'd13-arret', part: 'D', num: 13, title: 'La distance d\'arrêt',
  summary: 'Temps de réaction, distance de freinage et distance de sécurité.',
  base: ['art:10', 'art:18'],
  html: `
<p class="chapo">Entre le moment où tu vois un danger et l'arrêt complet de ta voiture, tu parcours toujours une distance. Elle grandit très vite avec la vitesse : c'est pour cela qu'il faut garder ses distances.</p>
<h3>Les définitions</h3>
<div class="formula">Distance d'arrêt = distance de réaction + distance de freinage</div>
<ul>
  <li><strong>Temps de réaction</strong> : entre le moment où tu <strong>vois le danger</strong> et le moment où tu <strong>commences à freiner</strong>, environ 1 seconde. Il augmente avec la <strong>fatigue</strong>, l'<strong>alcool</strong>, les drogues, certains médicaments et les distractions (téléphone, GPS…).</li>
  <li><strong>Distance de réaction</strong> : la distance parcourue pendant ce temps, avant même de freiner.</li>
  <li><strong>Distance de freinage</strong> : du début du freinage jusqu'à l'arrêt.</li>
</ul>
<h3>Les calculs de l'examen</h3>
<table class="tbl">
<tr><th>Quoi ?</th><th>Calcul</th><th>À 50 km/h</th><th>À 70 km/h</th><th>À 90 km/h</th></tr>
<tr><td>Distance de réaction (1 seconde)</td><td>(vitesse ÷ 10) × 3</td><td class="num">15 m</td><td class="num">21 m</td><td class="num">27 m</td></tr>
<tr><td>Distance de freinage (route sèche)</td><td>(vitesse ÷ 10) × (vitesse ÷ 10)</td><td class="num">25 m</td><td class="num">49 m</td><td class="num">81 m</td></tr>
<tr><td>Distance d'arrêt</td><td>réaction + freinage</td><td class="num">40 m</td><td class="num">70 m</td><td class="num">108 m</td></tr>
</table>
<p>Ce sont des approximations : la distance réelle dépend des pneus, de la route et du véhicule.</p>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Si ta vitesse <strong>double</strong>, ta distance de freinage n'est pas multipliée par 2 mais <strong>par 4</strong> (elle augmente avec le carré de la vitesse).</p>
</div>
<h3>La distance de sécurité</h3>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>garder une distance de sécurité suffisante avec le véhicule devant moi, selon ma vitesse ;</li>
    <li>pouvoir m'arrêter à tout moment devant un obstacle prévisible ;</li>
    <li>hors agglomération, si je roule en convoi avec d'autres voitures (trajet fait ensemble), laisser <strong>au moins 50 m</strong> entre chaque véhicule.</li>
  </ul></div>
  <div class="regle peut"><h4>Repères pratiques</h4><ul>
    <li><strong>Règle des 2 secondes</strong> : quand la voiture devant toi passe un point fixe, compte « mille et un, mille et deux ». Si tu passes le point avant la fin, tu es trop près.</li>
    <li>Sur route sèche : distance en mètres ≈ <strong>la moitié de ta vitesse</strong> (à 90 km/h, environ 45 m).</li>
    <li>Sous la pluie, garde environ <strong>la moitié de distance en plus</strong> ; sur la neige ou le verglas, beaucoup plus.</li>
  </ul></div>
</div>
<h3>Ce qui allonge le freinage</h3>
<ul>
  <li>une route mouillée, verglacée, enneigée, pavée ou couverte de feuilles ;</li>
  <li>des pneus usés ou mal gonflés, des freins en mauvais état ;</li>
  <li>un véhicule plus lourd ou chargé ;</li>
  <li>des roues qui se bloquent : la voiture glisse et tu ne peux plus la diriger. L'ABS empêche le blocage des roues pour que tu puisses continuer à diriger, mais il ne raccourcit pas toujours la distance.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Distance d'arrêt = distance de réaction + distance de freinage. Distance de réaction en 1 seconde : (vitesse ÷ 10) × 3. Distance de freinage sur route sèche : (vitesse ÷ 10) × (vitesse ÷ 10). Vitesse doublée : freinage multiplié par 4. Distance de sécurité : au moins 2 secondes, soit environ la moitié de la vitesse en mètres.</div>
`,
  quiz: [
    { q: 'À 50 km/h, en une seconde, je parcours environ', a: ['5 m', '10 m', '15 m'], c: 2, img: { signs: ['C43:50'] }, e: '(50 ÷ 10) × 3 = 15 m.' },
    { q: 'Le temps de réaction, c\'est le temps entre', a: ['Voir le danger et commencer à freiner', 'Commencer à freiner et l\'arrêt', 'Voir le danger et l\'arrêt'], c: 0, img: { photo: 'hero' }, e: 'Réaction : je vois → je freine.' },
    { q: 'À 90 km/h sur route sèche, ma distance de sécurité est d\'environ', a: ['25 m', '45 m', '90 m'], c: 1, img: { signs: ['C43:90'] }, e: 'Moitié de la vitesse : 45 m (environ 2 secondes).' },
    { q: 'Si je roule deux fois plus vite, ma distance de freinage est', a: ['2 fois plus longue', '4 fois plus longue', 'La même'], c: 1, img: { photo: 'ring2' }, e: 'Elle augmente avec le carré de la vitesse.' },
    { q: 'Quelle distance est la plus longue ?', a: ['La distance de freinage', 'La distance d\'arrêt'], c: 1, img: { photo: 'autorouteNuit' }, e: 'Distance d\'arrêt = réaction + freinage.' }
  ]
}
);
