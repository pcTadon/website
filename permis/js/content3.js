/* Cours – Parties E (croisement et dépassement) et F (la priorité) */
var RED = '#e23b3b', GRN = '#21a35a', YEL = '#f2b705', GRY = '#8a8f96';
window.COURSE.push(
{
  id: 'e14-croisement', part: 'E', num: 14, title: 'Le croisement',
  summary: 'Rencontrer un usager qui vient en sens inverse : qui passe, et comment.',
  html: `
<p><strong>Croiser</strong>, c'est rencontrer un usager qui vient <strong>en sens inverse</strong>.</p>
<h3>Les règles de base</h3>
<ul>
  <li>Le croisement se fait <strong>par la droite</strong> : chacun reste sur sa droite.</li>
  <li>Garde une <strong>distance latérale suffisante</strong> et, si nécessaire, serre à droite ou ralentis.</li>
  <li>Si la route est trop étroite, tu peux utiliser un <strong>accotement de plain-pied</strong>, sans mettre en danger ceux qui s'y trouvent. Jamais un accotement en saillie.</li>
  <li>La nuit, passe en <strong>feux de croisement</strong> pour croiser tout usager.</li>
</ul>
<h3>Un obstacle sur la route</h3>
{{scene:obstacle}}
<p>Le conducteur qui a l'<strong>obstacle de son côté</strong> (voitures stationnées, travaux...) doit <strong>céder le passage</strong> à celui qui vient en face. Un véhicule de police <strong>sans sirène</strong> n'a pas de priorité particulière.</p>
<h3>Les panneaux de passage étroit</h3>
<div class="sign-row">{{signcap:B19|Je cède le passage à ceux qui viennent en face}}{{signcap:B21|J'ai la priorité sur ceux qui viennent en face}}</div>
<h3>Deux véhicules qui tournent à gauche face à face</h3>
<p>En Belgique, ils se croisent <strong>par la droite</strong> : chacun passe <strong>derrière</strong> l'autre (« tourner autour du centre du carrefour »), sauf si le marquage au sol indique autre chose.</p>
<div class="retenir"><h4>À retenir</h4>On croise par la droite. Obstacle de mon côté = je laisse passer celui qui vient en face.</div>
`,
  quiz: [
    { q: 'Des voitures sont stationnées de mon côté. La voiture rouge arrive en face. Qui doit céder le passage ?', a: ['Moi', 'La voiture rouge'], c: 0, g: true, img: { scene: 'obstacle' }, e: 'L\'obstacle est de ton côté : tu laisses passer celui qui vient en face.' },
    { q: 'Ce panneau signifie', a: ['J\'ai la priorité sur ceux qui viennent en face', 'Je cède le passage à ceux qui viennent en face', 'Circulation dans les deux sens'], c: 1, img: { signs: ['B19'] }, e: 'B19 : céder le passage aux conducteurs venant en sens inverse.' },
    { q: 'Ce panneau signifie', a: ['J\'ai la priorité sur ceux qui viennent en face', 'Sens unique', 'Je dois céder le passage'], c: 0, img: { signs: ['B21'] }, e: 'B21 : priorité par rapport aux conducteurs venant en sens inverse.' },
    { q: 'Route trop étroite pour croiser. Je peux utiliser l\'accotement de plain-pied', a: ['Oui, sans mettre en danger ceux qui y circulent', 'Non, jamais'], c: 0, e: 'C\'est permis pour l\'accotement de plain-pied, jamais pour l\'accotement en saillie.' }
  ]
},
{
  id: 'e15-depasser', part: 'E', num: 15, title: 'Dépasser',
  summary: 'Comment dépasser correctement, par la gauche ; les cas où l\'on dépasse par la droite.',
  html: `
<p><strong>Dépasser</strong>, c'est passer devant un usager qui roule <strong>dans le même sens</strong>. Un véhicule à l'arrêt ou stationné, on ne le dépasse pas : on le <strong>contourne</strong>.</p>
<h3>On dépasse par la gauche</h3>
<p>Avant de dépasser, vérifie que :</p>
<ul>
  <li>tu vois assez loin et <strong>personne n'arrive en face</strong> ;</li>
  <li>personne derrière toi n'a <strong>déjà commencé à te dépasser</strong> ;</li>
  <li>le conducteur devant n'a pas annoncé qu'il allait lui-même dépasser ou tourner à gauche ;</li>
  <li>tu peux dépasser <strong>rapidement</strong> sans dépasser la vitesse maximale ;</li>
  <li>tu as la place pour <strong>revenir à droite</strong> sans gêner ;</li>
  <li>aucun panneau ni marquage ne l'interdit.</li>
</ul>
<div class="steps small">
  <div class="step"><span>1</span><p>Rétroviseurs + angle mort</p></div>
  <div class="step"><span>2</span><p>Clignotant gauche</p></div>
  <div class="step"><span>3</span><p>Dépasser vite, avec assez d'espace</p></div>
  <div class="step"><span>4</span><p>Clignotant droit et revenir à droite sans couper la route</p></div>
</div>
<h3>Les distances latérales</h3>
<ul>
  <li>Piétons, cyclistes, cyclomotoristes, trottinettes : au moins <strong>1 m en agglomération</strong> et <strong>1,5 m hors agglomération</strong>.</li>
  <li>Autres véhicules : une distance latérale suffisante.</li>
</ul>
<h3>Le klaxon et les phares</h3>
<p>Hors agglomération, tu peux prévenir le conducteur devant par un coup de klaxon (de jour) ou un appel de phares bref (de nuit).</p>
<h3>Quand on dépasse par la droite</h3>
<ul>
  <li>Le véhicule devant toi a mis son <strong>clignotant gauche</strong> et s'est placé à gauche pour tourner : tu le dépasses <strong>par la droite</strong>, sans rouler sur une piste cyclable ni au-delà de la ligne de bord.</li>
  <li>Les <strong>trams</strong> se dépassent <strong>par la droite</strong>. Si c'est impossible (manque de place, travaux) ou si les rails sont du côté droit, tu peux dépasser par la gauche, prudemment.</li>
  <li>Quand on roule <strong>en files</strong> (trafic dense), avancer plus vite dans la file de droite n'est pas un dépassement.</li>
</ul>
<h3>Être dépassé</h3>
<p>Serre à droite et <strong>n'accélère pas</strong>.</p>
<div class="retenir"><h4>À retenir</h4>Dépasser = par la gauche, en commençant par le rétroviseur. Tram = par la droite. Véhicule qui tourne à gauche = par la droite.</div>
`,
  quiz: [
    { q: 'Pour dépasser, je commence par', a: ['Mettre le clignotant', 'Regarder dans le rétroviseur', 'Accélérer'], c: 1, e: 'D\'abord les rétroviseurs (et l\'angle mort), ensuite le clignotant.' },
    { q: 'La voiture devant moi a mis son clignotant gauche et s\'est placée à gauche. Je la dépasse', a: ['Par la gauche', 'Par la droite', 'Je ne peux pas la dépasser'], c: 1, img: { scene: { type: 'road', lanes: 2, laneWidth: 50, lines: [{ at: 1, type: 'dashed' }], vehicles: [{ x: 225, y: 320, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 204, y: 180, r: -8, kind: 'car', color: RED, label: 'A', blink: 'left', labelSide: 'side' }] } }, e: 'Exception : on dépasse par la droite un véhicule qui s\'est porté à gauche pour tourner à gauche.' },
    { q: 'Un tram roule devant moi. Normalement, je le dépasse', a: ['Par la gauche', 'Par la droite'], c: 1, img: { scene: { type: 'road', lanes: 2, laneWidth: 54, lines: [], urban: true, vehicles: [{ x: 230, y: 330, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 190, y: 150, kind: 'tram', label: 'Tram', labelSide: 'side' }] } }, e: 'Les trams se dépassent par la droite.' },
    { q: 'Quand une voiture me dépasse, je', a: ['Accélère', 'Garde ma vitesse et serre à droite', 'Freine fort'], c: 1, e: 'Ne pas accélérer quand on est dépassé.' },
    { q: 'Une voiture est stationnée devant moi. La contourner, c\'est un dépassement', a: ['Vrai', 'Faux'], c: 1, e: 'On ne dépasse que des véhicules en mouvement. Un véhicule à l\'arrêt se contourne.' }
  ]
},
{
  id: 'e16-interdit', part: 'E', num: 16, title: 'Quand le dépassement est interdit',
  summary: 'Virages, sommets de côte, carrefours, passages pour piétons, passages à niveau, panneaux et lignes.',
  html: `
<p>Dans les situations suivantes, il est interdit de dépasser par la gauche <strong>un véhicule à plus de deux roues, un véhicule remorqué ou un deux-roues motorisé</strong> (moto, cyclomoteur). Les <strong>cyclistes</strong> (et trottinettes) peuvent encore être dépassés s'il y a la place et la visibilité.</p>
<table class="tbl">
<tr><th>Situation</th><th>Règle</th></tr>
<tr><td>{{sign:A1a}} Virage ou {{sign:A5}} sommet de côte</td><td>Interdit quand la <strong>visibilité est insuffisante</strong>. Permis si la route a des bandes et que tu ne franchis pas une ligne continue.</td></tr>
<tr><td>{{sign:B17}} Carrefour où s'applique la <strong>priorité de droite</strong></td><td>Interdit (sauf cyclistes).</td></tr>
<tr><td>{{sign:A45}} Passage à niveau <strong>sans barrières</strong></td><td>Interdit (sauf cyclistes). Permis aux passages à niveau avec barrières ou quand le feu blanc clignote.</td></tr>
<tr><td>{{sign:F49}} À l'approche d'un <strong>passage pour piétons</strong> ou pour cyclistes</td><td>Interdit de dépasser un véhicule qui approche, ralentit ou s'arrête devant le passage.</td></tr>
</table>
<h3>Les panneaux</h3>
<div class="sign-row">{{signcap:C35|Interdiction de dépasser}}{{signcap:C37|Fin}}{{signcap:C39|Interdit aux camions de dépasser}}</div>
<ul>
  <li><strong>C35</strong> : interdit de dépasser par la gauche un véhicule à plus de deux roues ou remorqué. Tu peux donc dépasser une moto, un cyclomoteur ou un vélo. Valable jusqu'au prochain carrefour ou jusqu'au C37.</li>
  <li><strong>C39</strong> : seuls les camions (MMA &gt; 3,5 t) ne peuvent pas dépasser. Une voiture peut dépasser un camion.</li>
</ul>
<h3>Les lignes</h3>
<ul>
  <li><strong>Ligne continue</strong> : interdit de la franchir.</li>
  <li><strong>Ligne double</strong> : la ligne <strong>de ton côté</strong> décide. Discontinue de ton côté : tu peux franchir pour dépasser.</li>
</ul>
<h3>Tripler</h3>
<ul>
  <li>Sur une route à double sens, il est interdit de dépasser une voiture qui est elle-même en train de dépasser une autre voiture (« tripler »). Tu peux dépasser une voiture qui dépasse un deux-roues.</li>
  <li>Avec au moins 3 bandes dans le même sens (autoroute à 3 bandes), c'est permis.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Virage ou côte sans visibilité, carrefour à priorité de droite, passage à niveau sans barrières : on ne dépasse que les vélos. Passage pour piétons : on ne dépasse pas.</div>
`,
  quiz: [
    { q: 'Après ce panneau, je peux dépasser une moto', a: ['Oui', 'Non'], c: 0, img: { signs: ['C35'] }, e: 'Le C35 interdit de dépasser les véhicules à plus de deux roues. Une moto peut être dépassée.' },
    { q: 'Après ce panneau, je peux dépasser une camionnette', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['C35'] }, e: 'Une camionnette a plus de deux roues : dépassement interdit.' },
    { q: 'Après ce panneau, avec ma voiture, je peux dépasser un camion', a: ['Oui', 'Non'], c: 0, img: { signs: ['C39'] }, e: 'Le C39 vise seulement les camions de plus de 3,5 t.' },
    { q: 'J\'approche d\'un carrefour où s\'applique la priorité de droite. Je peux dépasser le cycliste', a: ['Oui', 'Non'], c: 0, img: { signs: ['B17'] }, e: 'Les cyclistes peuvent être dépassés. Les autres véhicules (sauf vélos) non.' },
    { q: 'J\'approche d\'un carrefour où s\'applique la priorité de droite. Je peux dépasser le cyclomoteur', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['B17'] }, e: 'Un cyclomoteur est un deux-roues motorisé : interdit.' },
    { q: 'La voiture devant moi ralentit devant un passage pour piétons. Je la dépasse', a: ['Oui, si aucun piéton ne traverse', 'Non'], c: 1, g: true, img: { scene: { type: 'road', lanes: 2, urban: true, lines: [{ at: 1, type: 'dashed', to: 130 }, { at: 1, type: 'dashed', from: 176 }], zebra: [130], vehicles: [{ x: 224, y: 330, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 224, y: 220, kind: 'car', color: RED, label: 'A', labelSide: 'side' }] } }, e: 'Interdit de dépasser un véhicule qui approche ou s\'arrête devant un passage pour piétons : un piéton peut être caché devant lui.' },
    { q: 'Je peux franchir cette ligne pour dépasser', a: ['Oui', 'Non'], c: 1, img: { scene: { type: 'road', lanes: 2, lines: [{ at: 1, type: 'solid' }], vehicles: [{ x: 224, y: 300, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 224, y: 170, kind: 'car', color: RED }] } }, e: 'Ligne continue : interdit de la franchir.' }
  ]
},
{
  id: 'f17-agents', part: 'F', num: 17, title: 'Les agents qualifiés',
  summary: 'Leurs gestes et l\'ordre des priorités entre agents, feux, panneaux et règles.',
  html: `
<h3>Qui sont les agents qualifiés ?</h3>
<p>Ce sont notamment les <strong>policiers</strong>, les <strong>agents des douanes</strong>, les <strong>signaleurs</strong> (courses, travaux), les <strong>patrouilleurs scolaires</strong> et certains agents des sociétés de transport ou du chemin de fer, dans les limites de leur mission.</p>
<h3>L'ordre d'importance (échelle des valeurs)</h3>
<ol class="ladder">
  <li><strong>Injonctions des agents qualifiés</strong></li>
  <li>Signaux lumineux (feux)</li>
  <li>Panneaux de signalisation</li>
  <li>Marques routières</li>
  <li>Règles générales (comme la priorité de droite)</li>
</ol>
<p>Ce qui est plus haut l'emporte sur ce qui est plus bas. Exemple : si un agent te fait signe de passer, tu passes même si le feu est rouge ou s'il y a un STOP.</p>
<h3>Les gestes</h3>
<div class="agents">
  <figure>{{agent:up}}<figcaption><strong>Bras levé verticalement</strong> : tout le monde s'arrête (comme un feu orange), sauf ceux qui sont déjà dans le carrefour, qui le dégagent.</figcaption></figure>
  <figure>{{agent:front}}<figcaption><strong>Bras tendu(s) horizontalement, tu vois l'agent de face ou de dos</strong> : tu t'arrêtes (comme un feu rouge).</figcaption></figure>
  <figure>{{agent:side}}<figcaption><strong>Bras tendu(s), tu vois l'agent de côté</strong> : tu peux passer (comme un feu vert) et aller dans toutes les directions.</figcaption></figure>
</div>
<ul>
  <li>Un agent qui balance une lampe rouge vers toi : arrêt.</li>
  <li>Un agent qui fait signe d'avancer : il ouvre le carrefour, tu peux prendre la direction que tu veux (en respectant les autres usagers, par exemple ceux qui viennent en face quand tu tournes à gauche).</li>
</ul>
<div class="info">Un agent peut aussi te demander de <strong>déplacer ton véhicule</strong>, même s'il est bien stationné (par exemple pour une manifestation). Si tu refuses, il peut le faire déplacer.</div>
<div class="retenir"><h4>À retenir</h4>Agent &gt; feux &gt; panneaux &gt; marques &gt; règles. Agent vu de face ou de dos avec les bras tendus = arrêt. Agent vu de côté = passage.</div>
`,
  quiz: [
    { q: 'L\'agent me fait face, bras tendus. Je', a: ['Peux passer', 'Dois m\'arrêter'], c: 1, g: true, img: { agent: 'front' }, e: 'De face ou de dos, bras tendus : équivalent d\'un feu rouge.' },
    { q: 'Je vois l\'agent de côté, bras tendu. Je veux tourner à gauche', a: ['Je peux tourner', 'Je dois m\'arrêter'], c: 0, g: true, img: { agent: 'side' }, e: 'Vu de côté : feu vert, toutes directions permises.' },
    { q: 'L\'agent lève le bras verticalement. Je suis à 30 m du carrefour', a: ['Je continue', 'Je m\'arrête'], c: 1, g: true, img: { agent: 'up' }, e: 'Bras levé = arrêt pour tous, sauf pour ceux déjà engagés dans le carrefour.' },
    { q: 'Le feu est vert, mais l\'agent m\'ordonne de m\'arrêter', a: ['Je passe au vert', 'Je m\'arrête'], c: 1, g: true, e: 'L\'injonction de l\'agent prime sur le feu.' },
    { q: 'Qu\'est-ce qui prime sur un panneau STOP ?', a: ['Une marque au sol', 'Un feu vert', 'La priorité de droite'], c: 1, e: 'Les feux priment sur les panneaux (et les agents priment sur tout).' },
    { q: 'Les douaniers sont des agents qualifiés', a: ['Oui', 'Non'], c: 0, e: 'Oui, ils peuvent t\'arrêter pour un contrôle.' }
  ]
},
{
  id: 'f18-feux', part: 'F', num: 18, title: 'Les signaux lumineux',
  summary: 'Rouge, orange, vert, flèches, feux clignotants et feux de bande.',
  html: `
<h3>Les feux tricolores</h3>
<div class="sign-row">{{signcap:L-rouge|Rouge}}{{signcap:L-orange|Orange fixe}}{{signcap:L-vert|Vert}}{{signcap:L-orangecl|Orange clignotant}}</div>
<table class="tbl">
<tr><th>Feu</th><th>Ce que tu dois faire</th></tr>
<tr><td><strong>Rouge</strong></td><td>Arrêt à la <strong>ligne d'arrêt</strong>. S'il n'y en a pas, avant le feu. Le feu vaut pour toi s'il est à ta <strong>droite</strong> ou au-dessus de la chaussée (un feu à gauche ne fait que répéter).</td></tr>
<tr><td><strong>Orange fixe</strong></td><td>Arrêt, <strong>sauf</strong> si tu es si près que tu ne peux plus t'arrêter en sécurité.</td></tr>
<tr><td><strong>Vert</strong></td><td>Tu peux passer, mais : ne t'engage pas si tu ne peux pas <strong>dégager le carrefour</strong> ; en tournant, laisse passer les piétons et cyclistes qui traversent ; en tournant à gauche, laisse passer ceux qui viennent en face.</td></tr>
<tr><td><strong>Orange clignotant</strong></td><td>Passe avec prudence. Les <strong>panneaux de priorité</strong> s'appliquent (ou la priorité de droite).</td></tr>
<tr><td><strong>Feux éteints / en panne</strong></td><td>Suis les <strong>panneaux</strong> ; s'il n'y en a pas, priorité de droite.</td></tr>
</table>
<h3>Les flèches</h3>
<div class="sign-row">{{signcap:L-rougefleche|Rouge + flèche verte}}{{signcap:L-flechevert|Flèche verte seule}}</div>
<ul>
  <li><strong>Feu rouge + flèche verte</strong> à côté : tu peux aller dans la direction de la flèche, mais tu <strong>cèdes le passage</strong> aux usagers qui viennent d'autres directions (et aux piétons). Pour aller dans les autres directions, c'est rouge.</li>
  <li><strong>Flèche verte dans le feu</strong> : tu peux aller dans cette direction ; en principe les usagers qui pourraient te couper sont arrêtés, mais reste prudent (piétons, cyclistes).</li>
  <li>Une <strong>flèche verte seule à gauche</strong>, en sortie de carrefour : les véhicules d'en face sont arrêtés, tu peux tourner sans attendre.</li>
  <li><strong>Flèche orange clignotante</strong> : tu peux passer dans cette direction en cédant le passage aux piétons et cyclistes qui traversent.</li>
</ul>
<h3>Les feux au-dessus des bandes</h3>
<ul>
  <li><strong>Croix rouge</strong> : bande interdite.</li>
  <li><strong>Flèche verte vers le bas</strong> : bande ouverte.</li>
  <li><strong>Flèche orange oblique</strong> (clignotante) : quitte cette bande dans le sens de la flèche.</li>
</ul>
<h3>Les feux pour trams et bus</h3>
<div class="sign-row">{{signcap:L-tram|Barre horizontale = arrêt}}</div>
<p>Les feux à <strong>barres et points blancs</strong> sont réservés aux trams et aux bus. Une barre horizontale en haut équivaut à un feu rouge pour eux. Tu ne les suis pas.</p>
<h3>Le passage à niveau</h3>
<div class="sign-row">{{signcap:L-pn|Feux rouges clignotants}}{{signcap:L-blanc|Feu blanc lunaire}}</div>
<p>Deux feux <strong>rouges clignotant en alternance</strong> : arrêt obligatoire. Le <strong>feu blanc lunaire clignotant</strong> : tu peux passer.</p>
<div class="retenir"><h4>À retenir</h4>Orange fixe = arrêt si possible. Vert ≠ priorité absolue : piétons, cyclistes et trafic d'en face quand tu tournes. Rouge + flèche verte = passage en cédant le passage.</div>
`,
  quiz: [
    { q: 'Le feu passe à l\'orange. Je suis à 30 m, je roule à 40 km/h', a: ['Je passe vite', 'Je m\'arrête'], c: 1, img: { light: 'L-orange' }, e: 'À 40 km/h, tu peux t\'arrêter en moins de 30 m : tu dois t\'arrêter.' },
    { q: 'Le feu est vert, mais le carrefour est encombré. Je', a: ['M\'engage quand même', 'Attends avant le carrefour'], c: 1, img: { light: 'L-vert' }, e: 'Ne t\'engage pas si tu ne peux pas dégager le carrefour.' },
    { q: 'Feu rouge avec flèche verte vers la droite. Je veux tourner à droite', a: ['J\'attends le vert', 'Je tourne en cédant le passage aux autres usagers', 'Je tourne, j\'ai priorité'], c: 1, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], marks: { S: 'stop' }, lights: { S: 'rouge+flechedroite' }, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'right', blink: 'right' }, { arm: 'W', color: RED, label: 'A', move: 'straight' }] } }, e: 'La flèche verte autorise à tourner, mais tu cèdes le passage à la voiture A et aux piétons.' },
    { q: 'Le feu orange clignote. Qui a la priorité ?', a: ['Moi', 'On applique les panneaux de priorité'], c: 1, img: { light: 'L-orangecl' }, e: 'Le feu orange clignotant ne règle pas la priorité : les panneaux s\'appliquent.' },
    { q: 'Les feux sont en panne et il n\'y a aucun panneau. Je', a: ['Applique la priorité de droite', 'Ai priorité si je suis sur la route la plus large'], c: 0, e: 'Sans feux ni panneaux ni agent : priorité de droite.' },
    { q: 'Feu rouge. Je m\'arrête', a: ['À la ligne d\'arrêt', 'Juste à côté du feu, après la ligne'], c: 0, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], marks: { S: 'stop' }, lights: { S: 'rouge' }, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous' }] } }, e: 'La ligne d\'arrêt indique où s\'arrêter.' },
    { q: 'Passage à niveau : le feu blanc lunaire clignote', a: ['Je peux passer', 'Je dois m\'arrêter'], c: 0, img: { light: 'L-blanc' }, e: 'Feu blanc lunaire = passage autorisé.' }
  ]
},
{
  id: 'f19-panneaux', part: 'F', num: 19, title: 'Les panneaux de priorité',
  summary: 'Céder le passage, STOP, voie prioritaire et les autres signaux de priorité.',
  html: `
<div class="sign-grid">
  <div>{{sign:B1}}<p><strong>B1 – Céder le passage</strong> aux conducteurs venant de droite <strong>et</strong> de gauche. Tu ne dois t'arrêter que si nécessaire. Annoncé à 150 m par le même panneau avec « 150 m ».</p></div>
  <div>{{sign:B5}}<p><strong>B5 – STOP</strong> : arrêt <strong>obligatoire</strong> à la ligne d'arrêt (ou au bord de la chaussée), puis céder le passage à droite et à gauche.</p></div>
  <div>{{sign:B7}}<p><strong>Annonce du STOP</strong> (avec la distance sur un panneau additionnel).</p></div>
  <div>{{sign:B9}}<p><strong>B9 – Voie prioritaire</strong> : tu as la priorité à <strong>tous les carrefours</strong> jusqu'au panneau de fin.</p></div>
  <div>{{sign:B11}}<p><strong>B11 – Fin de voie prioritaire</strong>.</p></div>
  <div>{{sign:B15}}<p><strong>B15 – Priorité au prochain carrefour</strong> seulement.</p></div>
  <div>{{sign:B17}}<p><strong>B17 – Carrefour à priorité de droite</strong> : attention, tu dois céder le passage à droite.</p></div>
  <div>{{sign:Mtrace:right}}<p><strong>Panneau additionnel « tracé »</strong> : le trait épais montre le tracé de la voie prioritaire. Si tu quittes ce tracé, tu n'as plus la priorité sur ceux qui le suivent.</p></div>
</div>
<h3>Les marques au sol</h3>
<ul>
  <li><strong>Triangles blancs</strong> (dents de requin) : comme le B1, céder le passage. Pas d'arrêt obligatoire.</li>
  <li><strong>Large ligne d'arrêt</strong> avec ou sans « STOP » : comme le B5, arrêt obligatoire.</li>
</ul>
{{scene:stop}}
<h3>Les véhicules prioritaires</h3>
<p>Police, pompiers, ambulances : ils ont priorité seulement quand ils utilisent l'<strong>avertisseur sonore spécial</strong> (sirène), en général avec les feux bleus. Tu dois alors <strong>dégager</strong> le passage (te serrer, t'arrêter si nécessaire). Les feux bleus seuls ne donnent pas la priorité, mais incitent à la prudence. Les tracteurs ne sont jamais prioritaires.</p>
<h3>Le rond-point</h3>
<div class="sign-row">{{signcap:D5|Rond-point}}{{signcap:B1|+ céder le passage}}</div>
<p>À un carrefour giratoire signalé par le D5 et le B1, tu <strong>cèdes le passage</strong> à ceux qui sont déjà sur l'anneau. Pour sortir, mets ton clignotant droit et laisse passer les cyclistes et piétons.</p>
<div class="retenir"><h4>À retenir</h4>B1 = céder à droite et à gauche, arrêt seulement si nécessaire. STOP = arrêt toujours. Véhicule prioritaire = seulement avec la sirène.</div>
`,
  quiz: [
    { q: 'À ce panneau, je dois toujours m\'arrêter', a: ['Oui', 'Non, seulement si nécessaire'], c: 1, img: { signs: ['B1'] }, e: 'Le B1 oblige à céder le passage, pas à s\'arrêter.' },
    { q: 'Personne n\'arrive. À ce panneau je', a: ['Ralentis et passe', 'M\'arrête complètement'], c: 1, g: true, img: { signs: ['B5'] }, e: 'Le STOP impose l\'arrêt, même si personne n\'arrive.' },
    { q: 'Ce panneau me donne la priorité', a: ['À tous les carrefours', 'Au prochain carrefour seulement'], c: 1, img: { signs: ['B15'] }, e: 'B15 : priorité au prochain carrefour.' },
    { q: 'Je continue tout droit. J\'ai la priorité sur la voiture A', a: ['Oui', 'Non'], c: 1, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], signs: [{ arm: 'S', codes: ['B9', 'Mtrace:right'] }], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', color: RED, label: 'A', move: 'left' }] } }, e: 'La voie prioritaire tourne vers la droite. En continuant tout droit, tu la quittes : tu dois céder le passage à A qui vient de cette voie prioritaire.' },
    { q: 'Une ambulance arrive derrière moi avec sa sirène. Je', a: ['Accélère pour libérer la route', 'Dégage le passage, je m\'arrête si nécessaire', 'Allume mes feux de détresse et reste sur place'], c: 1, g: true, img: { scene: { type: 'road', lanes: 2, lines: [{ at: 1, type: 'dashed' }], vehicles: [{ x: 224, y: 180, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 224, y: 330, kind: 'ambulance', siren: true, label: 'Ambulance', labelSide: 'side' }] } }, e: 'Avec la sirène, l\'ambulance est prioritaire : tu dégages.' },
    { q: 'Un véhicule de police avec seulement ses feux bleus (sans sirène) est prioritaire', a: ['Oui', 'Non'], c: 1, e: 'C\'est l\'avertisseur sonore spécial qui donne la priorité.' },
    { q: 'J\'entre dans ce rond-point. La voiture A est déjà sur l\'anneau', a: ['J\'ai priorité car elle vient de gauche', 'Je la laisse passer'], c: 1, g: true, img: { scene: { type: 'round', signs: [{ x: 280, y: 330, codes: ['D5', 'B1'] }], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', dist: 20 }, { x: 140, y: 240, r: 140, color: RED, label: 'A', labelSide: 'side' }] } }, e: 'Rond-point avec B1 : céder le passage à ceux qui sont sur l\'anneau.' }
  ]
},
{
  id: 'f20-droite', part: 'F', num: 20, title: 'La priorité de droite',
  summary: 'La règle de base et ses exceptions : manœuvres, chemins de terre, véhicules sur rails.',
  html: `
<h3>La règle</h3>
<p>Quand il n'y a <strong>ni agent, ni feux, ni panneaux de priorité</strong>, tu dois <strong>céder le passage au conducteur qui vient de ta droite</strong>, peu importe :</p>
<ul>
  <li>la direction qu'il prend (tout droit, à droite ou à gauche) ;</li>
  <li>la largeur ou l'importance des routes ;</li>
  <li>le type de véhicule (bus, camion, vélo, cavalier...).</li>
</ul>
{{scene:prioDroite}}
<h3>Les exceptions : qui doit céder le passage à tout le monde ?</h3>
<ul>
  <li><strong>Celui qui fait une manœuvre</strong> : sortir d'un parking, d'une propriété ou d'un garage, quitter un stationnement, faire demi-tour ou marche arrière, changer de bande ou de file. Tourner à un carrefour n'est <strong>pas</strong> une manœuvre.</li>
  <li><strong>Celui qui sort d'un chemin de terre</strong> ou d'un sentier (route non revêtue) et arrive sur une route revêtue.</li>
  <li><strong>Celui qui croise des véhicules sur rails</strong> : le tram a toujours la priorité (sauf feux ou agent).</li>
  <li>Les piétons et cyclistes qui traversent la route que tu prends en tournant, ceux qui sont sur un passage...</li>
</ul>
<div class="info">Sortir d'une <strong>voie sans issue</strong> n'est pas une manœuvre : celui qui en sort garde la priorité de droite.</div>
<h3>Redouble de prudence</h3>
<p>Même quand tu as la priorité, approche chaque carrefour <strong>prudemment</strong> : quelqu'un peut ne pas respecter ta priorité. La première voiture qui croise ta trajectoire vient en général de <strong>gauche</strong>.</p>
<div class="retenir"><h4>À retenir</h4>Sans signalisation : priorité au conducteur de droite, quelle que soit sa direction. Exceptions : manœuvres, chemins de terre, trams.</div>
`,
  quiz: [
    { q: 'Carrefour sans signalisation. La voiture A vient de droite et tourne à droite. J\'ai la priorité', a: ['Oui', 'Non'], c: 1, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', color: RED, label: 'A', move: 'right', blink: 'right' }] } }, e: 'A vient de droite : il a la priorité, peu importe sa direction.' },
    { q: 'La voiture A sort d\'un chemin de terre à ma droite. J\'ai la priorité', a: ['Oui', 'Non'], c: 0, img: { scene: { arms: ['N', 'E', 'S', 'W'], urban: false, dirt: ['E'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', color: RED, label: 'A', move: 'straight' }] } }, e: 'Celui qui sort d\'un chemin de terre doit céder le passage à tous.' },
    { q: 'La voiture bleu clair sort d\'un parking à ma droite. Qui a la priorité ?', a: ['Moi', 'La voiture qui sort du parking'], c: 0, img: { scene: { type: 'road', lanes: 2, urban: true, lines: [{ at: 1, type: 'dashed' }], vehicles: [{ x: 224, y: 330, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 290, y: 170, r: -60, kind: 'car', color: '#7fc8f8', label: 'A', labelSide: 'side' }], notes: [{ x: 330, y: 120, t: 'PARKING' }] } }, e: 'Quitter un parking est une manœuvre : il doit céder le passage.' },
    { q: 'Le bus vient de ma droite à un carrefour sans signalisation. Je', a: ['Lui cède le passage', 'Passe : les bus n\'ont pas la priorité'], c: 0, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', kind: 'bus', label: 'Bus', move: 'straight', dist: 20 }] } }, e: 'Le bus vient de droite : priorité de droite.' },
    { q: 'Je sors d\'une voie sans issue. Je perds la priorité de droite', a: ['Oui', 'Non'], c: 1, e: 'Ce n\'est pas une manœuvre.' },
    { q: 'Je dois céder le passage à', a: ['A seulement', 'B seulement', 'A et B'], c: 0, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', color: RED, label: 'A', move: 'straight' }, { arm: 'W', color: GRN, label: 'B', move: 'straight' }] } }, e: 'Sans signalisation : seulement à celui qui vient de droite (A). B doit te céder le passage.' }
  ]
},
{
  id: 'f21-tourner', part: 'F', num: 21, title: 'Tourner à droite et à gauche',
  summary: 'Bien se placer, signaler, et à qui céder le passage quand on tourne.',
  html: `
<h3>Dans quel ordre ?</h3>
<div class="steps small">
  <div class="step"><span>1</span><p>Regarder dans les <strong>rétroviseurs</strong> (et l'angle mort)</p></div>
  <div class="step"><span>2</span><p>Mettre le <strong>clignotant</strong> (même si la direction est obligatoire)</p></div>
  <div class="step"><span>3</span><p><strong>Se placer</strong> et ralentir</p></div>
  <div class="step"><span>4</span><p>Céder le passage à ceux qui doivent passer, puis tourner</p></div>
</div>
<h3>Bien se placer</h3>
<ul>
  <li><strong>À droite</strong> : serre le plus possible à droite.</li>
  <li><strong>À gauche</strong> sur une route à double sens : serre vers le <strong>milieu</strong> (l'axe) de la chaussée, même s'il y a des rails de tram intégrés à la chaussée.</li>
  <li><strong>À gauche</strong> sur une route à sens unique : serre le plus possible à <strong>gauche</strong>.</li>
  <li>S'il y a des bandes avec flèches, prends la bonne bande à temps : une fois la ligne continue franchie, tu dois suivre la flèche.</li>
</ul>
<h3>À qui céder le passage ?</h3>
<ul>
  <li>Quand tu tournes à <strong>gauche</strong>, tu laisses passer ceux qui viennent <strong>en face</strong> et qui vont tout droit ou à droite.</li>
  <li>Quand tu tournes (à droite ou à gauche), tu laisses passer les <strong>piétons</strong> qui traversent et les <strong>cyclistes et cyclomotoristes</strong> qui continuent tout droit sur la chaussée ou une piste cyclable.</li>
  <li>Tourner à droite quand celui d'en face tourne à gauche : <strong>tu as la priorité</strong> (il doit te laisser passer).</li>
  <li>Changer de direction ne change pas les règles de priorité : la priorité de droite et les panneaux restent valables.</li>
</ul>
{{scene:tournerGauche}}
<div class="retenir"><h4>À retenir</h4>Rétro, clignotant, placement. À gauche : laisser passer ceux d'en face. En tournant : piétons et cyclistes d'abord.</div>
`,
  quiz: [
    { q: 'Je tourne à gauche. La voiture A vient en face et va tout droit', a: ['J\'ai la priorité', 'Je la laisse passer'], c: 1, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }, { arm: 'N', color: RED, label: 'A', move: 'straight' }] } }, e: 'En tournant à gauche, tu cèdes le passage à ceux qui viennent en face.' },
    { q: 'Je tourne à droite, la voiture A d\'en face tourne à gauche. Qui passe en premier ?', a: ['Moi', 'La voiture A'], c: 0, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'right', blink: 'right' }, { arm: 'N', color: RED, label: 'A', move: 'left', blink: 'left' }] } }, e: 'Celui qui tourne à gauche doit céder le passage à celui d\'en face.' },
    { q: 'Je veux tourner à gauche sur une chaussée à sens unique. Je me place', a: ['Au milieu', 'Le plus à gauche possible'], c: 1, e: 'Sur une chaussée à sens unique : le plus à gauche possible.' },
    { q: 'La direction est obligatoire. Je dois quand même mettre mon clignotant', a: ['Oui', 'Non'], c: 0, e: 'Le clignotant est obligatoire à chaque changement de direction.' },
    { q: 'Avant de tourner, je commence par', a: ['Mettre le clignotant', 'Regarder dans les rétroviseurs', 'Freiner'], c: 1, e: 'Rétroviseurs, clignotant, puis freiner/se placer.' },
    { q: 'Je tourne à gauche. A vient en face tout droit, B vient de ma droite. Dans quel ordre passe-t-on ?', a: ['A, B, moi', 'B, moi, A', 'Moi, A, B'], c: 0, img: { scene: { arms: ['N', 'E', 'S', 'W'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }, { arm: 'N', color: RED, label: 'A', move: 'straight' }, { arm: 'E', color: GRN, label: 'B', move: 'straight' }] } }, e: 'A a la priorité sur B (B arrive à la gauche de A). Toi, tu dois céder le passage à A (il vient d\'en face et tu tournes à gauche) et à B (il vient de ta droite). Ordre : A, puis B, puis toi.' }
  ]
},
{
  id: 'f22-tram', part: 'F', num: 22, title: 'Train, tram et bus',
  summary: 'Passages à niveau, priorité des trams, dépassement des trams, arrêts de bus.',
  html: `
<h3>Le passage à niveau</h3>
<div class="sign-row">{{signcap:A41|Avec barrières (150 m)}}{{signcap:A43|Sans barrières (150 m)}}{{signcap:A45|Croix de Saint-André (1 voie)}}{{signcap:A47|Plusieurs voies}}</div>
<ul>
  <li>Approche avec prudence et à vitesse réduite.</li>
  <li>Il est <strong>interdit de s'engager</strong> quand les <strong>barrières</strong> sont fermées ou <strong>en mouvement</strong> (qui se ferment ou se lèvent), quand les <strong>feux rouges clignotent</strong> ou quand la sonnerie retentit.</li>
  <li>Quand les barrières se lèvent, attends que les feux rouges soient <strong>éteints</strong>.</li>
  <li>Ne t'engage jamais si tu n'es pas sûr de pouvoir <strong>dégager</strong> le passage (embouteillage après les rails).</li>
  <li>En attendant le passage du train, coupe le moteur si l'attente dure.</li>
  <li>Si ton véhicule est bloqué sur les rails : fais sortir tout le monde et préviens immédiatement (numéro sur le boîtier près du passage, ou 112).</li>
</ul>
<h3>Le tram</h3>
<div class="sign-row">{{signcap:A49|Traversée de tram}}</div>
<ul>
  <li>Le tram (véhicule sur rails) a <strong>toujours la priorité</strong>, même s'il tourne, sauf si un feu ou un agent l'arrête.</li>
  <li>Tu ne peux pas t'arrêter sur les rails ni gêner le tram. Au feu rouge, arrête-toi <strong>avant les rails</strong> si tu ne peux pas les dégager.</li>
  <li>On dépasse le tram <strong>par la droite</strong> (à gauche seulement si impossible à droite).</li>
  <li>Tram à l'arrêt, passagers qui descendent sur la chaussée : tu dois <strong>ralentir</strong> et t'arrêter si nécessaire pour les laisser passer ; tu peux dépasser prudemment par la droite si personne ne traverse.</li>
  <li>Il est interdit de <strong>stationner</strong> à moins de <strong>15 m</strong> de part et d'autre d'un arrêt de tram (l'arrêt pour déposer un passager reste permis si tu ne gênes pas).</li>
</ul>
<h3>Le bus</h3>
<ul>
  <li>Le bus suit les mêmes règles de priorité que les autres (priorité de droite, panneaux...).</li>
  <li>En <strong>agglomération</strong>, tu dois laisser le bus <strong>quitter son arrêt</strong> quand il met son clignotant : ralentis et arrête-toi si nécessaire.</li>
  <li>Stationnement interdit à moins de <strong>15 m</strong> de part et d'autre d'un arrêt de bus.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Barrières en mouvement ou feux rouges clignotants : on ne passe pas. Le tram a toujours la priorité et se dépasse par la droite. Arrêt de bus ou tram : pas de stationnement à moins de 15 m.</div>
`,
  quiz: [
    { q: 'Les barrières se lèvent mais les feux rouges clignotent encore. Je démarre', a: ['Oui', 'Non'], c: 1, g: true, img: { light: 'L-pn' }, e: 'Il faut que les barrières soient levées et les feux éteints.' },
    { q: 'Je continue tout droit. Le tram d\'en face tourne à gauche', a: ['J\'ai la priorité', 'Je laisse passer le tram'], c: 1, g: true, img: { scene: { arms: ['N', 'E', 'S', 'W'], tram: 'NS', vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { x: 190, y: 90, r: 180, kind: 'tram', label: 'Tram', labelSide: 'side', path: 'M190 155 C190 190 220 200 290 200' }] } }, e: 'Les véhicules sur rails ont toujours la priorité.' },
    { q: 'Je peux stationner à 10 m d\'un arrêt de bus', a: ['Oui', 'Non'], c: 1, e: 'Stationnement interdit à moins de 15 m de part et d\'autre.' },
    { q: 'En agglomération, le bus met son clignotant pour quitter l\'arrêt. Je', a: ['Le laisse partir', 'Passe, j\'ai priorité'], c: 0, img: { scene: { type: 'road', lanes: 2, urban: true, lines: [{ at: 1, type: 'dashed' }], vehicles: [{ x: 224, y: 330, kind: 'car', color: ME, label: 'Vous', me: true }, { x: 240, y: 170, kind: 'bus', label: 'Bus', blink: 'left', labelSide: 'side' }] } }, e: 'En agglomération, on laisse le bus quitter son arrêt.' },
    { q: 'Ce panneau annonce', a: ['Un passage à niveau avec barrières', 'Un passage à niveau sans barrières', 'Une gare'], c: 1, img: { signs: ['A43'] }, e: 'A43 : passage à niveau sans barrières, à environ 150 m.' }
  ]
}
);
