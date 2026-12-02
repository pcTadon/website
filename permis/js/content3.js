/* Cours – Parties E (croisement et dépassement) et F (la priorité) */
window.COURSE.push(
{
  id: 'e14-croisement', part: 'E', num: 14, title: 'Le croisement',
  summary: 'Rencontrer un usager qui vient en sens inverse : comment croiser et qui passe en premier.',
  base: ['art:15', 'art:19', 'art:30', 'art:67'],
  html: `
<p class="chapo">Croiser, c'est rencontrer un usager qui vient en sens inverse. Sur une route étroite ou encombrée, il faut savoir qui passe en premier.</p>
<h3>Les règles de base</h3>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>croiser <strong>par la droite</strong> ;</li>
    <li>laisser une distance latérale suffisante et, au besoin, serrer à droite ;</li>
    <li>si un <strong>obstacle</strong> ou d'autres usagers gênent ma progression, ralentir et au besoin m'arrêter pour laisser passer ceux qui viennent en face ;</li>
    <li>la nuit, passer en feux de croisement pour croiser tout usager.</li>
  </ul></div>
  <div class="regle peut"><h4>Je peux</h4><ul>
    <li>sur une route trop étroite, emprunter l'<strong>accotement de plain-pied</strong> ou la <strong>bande latérale</strong>, sans mettre en danger ceux qui s'y trouvent (jamais un accotement en saillie) ;</li>
    <li>croiser un tram par la gauche si c'est impossible à droite (passage étroit, véhicule arrêté, obstacle), sans gêner personne.</li>
  </ul></div>
</div>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Celui qui a l'obstacle <strong>de son côté</strong> (voitures garées, travaux) laisse passer celui qui vient en face, même si c'est une voiture de police sans sirène.</p>
</div>
<h3>Les panneaux de passage étroit</h3>
<div class="sign-row">{{signcap:B19|B19 : je cède le passage à ceux qui viennent en face}}{{signcap:B21|B21 : j'ai la priorité sur ceux qui viennent en face}}</div>
<h3>Deux voitures qui tournent à gauche face à face</h3>
<p>Le Code demande de tourner à gauche <strong>le plus largement possible</strong>, pour aborder la nouvelle rue par la droite. Deux voitures qui tournent à gauche face à face passent donc <strong>chacune derrière l'autre</strong>, autour du centre du carrefour, sauf si un marquage au sol indique de passer devant.</p>
<div class="retenir"><h4>À retenir</h4>On croise par la droite. Obstacle de mon côté : je laisse passer celui qui vient en face. Route étroite : accotement de plain-pied ou bande latérale, jamais l'accotement en saillie. B19 : je cède le passage ; B21 : j'ai la priorité.</div>
`,
  quiz: [
    { q: 'Des voitures sont stationnées de mon côté. Une voiture arrive en face. Qui doit céder le passage ?', a: ['Moi', 'La voiture d’en face'], c: 0, g: true, img: { signs: ['A7a'] }, e: 'L\'obstacle est de ton côté : tu laisses passer celui qui vient en face.' },
    { q: 'Ce panneau signifie', a: ['J\'ai la priorité sur ceux qui viennent en face', 'Je cède le passage à ceux qui viennent en face', 'Circulation dans les deux sens'], c: 1, img: { signs: ['B19'] }, e: 'B19 : céder le passage aux conducteurs venant en sens inverse.' },
    { q: 'Ce panneau signifie', a: ['J\'ai la priorité sur ceux qui viennent en face', 'Sens unique', 'Je dois céder le passage'], c: 0, img: { signs: ['B21'] }, e: 'B21 : priorité par rapport aux conducteurs venant en sens inverse.' },
    { q: 'Route trop étroite pour croiser. Je peux utiliser l\'accotement de plain-pied', a: ['Oui, sans mettre en danger ceux qui y circulent', 'Non, jamais'], c: 0, img: { signs: ['B19'] }, e: 'C\'est permis pour l\'accotement de plain-pied, jamais pour l\'accotement en saillie.' }
  ]
},
{
  id: 'e15-depasser', part: 'E', num: 15, title: 'Dépasser',
  summary: 'Préparer et réussir un dépassement par la gauche ; les cas où l’on dépasse par la droite.',
  base: ['art:16', 'art:33', 'art:40', 'art:40ter'],
  html: `
<p class="chapo">Dépasser, c'est passer devant un usager qui roule dans le même sens. C'est la manœuvre la plus dangereuse sur une route à double sens : elle se prépare.</p>
<p>Un véhicule à l'arrêt ou en stationnement, on ne le dépasse pas : on le contourne.</p>
<h3>On dépasse par la gauche</h3>
<div class="regles">
  <div class="regle doit"><h4>Avant de dépasser, je vérifie</h4><ul>
    <li>que je vois assez loin et que personne n'arrive en face ;</li>
    <li>que personne derrière moi n'a déjà commencé à me dépasser ;</li>
    <li>que le conducteur devant n'a pas annoncé qu'il allait lui-même dépasser ou tourner à gauche ;</li>
    <li>que je peux dépasser rapidement <strong>sans dépasser la vitesse maximale</strong> ;</li>
    <li>que j'aurai la place pour revenir à droite sans gêner ;</li>
    <li>qu'aucun panneau ni marquage ne l'interdit.</li>
  </ul></div>
</div>
<div class="steps">
  <div class="step"><span>1</span><h4>Regarder</h4><p>Rétroviseurs, puis angle mort.</p></div>
  <div class="step"><span>2</span><h4>Annoncer</h4><p>Clignotant gauche.</p></div>
  <div class="step"><span>3</span><h4>Dépasser</h4><p>Rapidement, avec assez d'espace latéral.</p></div>
  <div class="step"><span>4</span><h4>Revenir</h4><p>Clignotant droit, sans couper la route.</p></div>
</div>
<h3>Les distances latérales</h3>
<table class="tbl cmp">
<tr><th>Usager dépassé</th><th>{{signsm:F1}}En agglomération</th><th>{{signsm:F3}}Hors agglomération</th></tr>
<tr><td>Piéton, cycliste, cyclomoteur à deux roues, trottinette</td><td class="num">1 m</td><td class="num">1,5 m</td></tr>
<tr><td>Autre véhicule</td><td colspan="2">Une distance latérale suffisante</td></tr>
</table>
<p>Hors agglomération, tu peux prévenir le conducteur devant toi d'un coup de klaxon bref le jour ; la nuit, d'un appel de phares.</p>
<h3>Quand on dépasse par la droite</h3>
<ul>
  <li>Le véhicule devant toi a mis son clignotant gauche et s'est placé à gauche pour tourner : tu le dépasses <strong>par la droite</strong>, sans rouler sur une piste cyclable ni au-delà de la ligne de bord.</li>
  <li>Les <strong>trams</strong> se dépassent par la droite. Si c'est impossible (place insuffisante, rails du côté droit), tu peux les dépasser par la gauche, prudemment.</li>
  <li>Quand on roule en files dans un trafic dense, avancer plus vite dans une file que dans l'autre n'est pas un dépassement.</li>
</ul>
<h3>Être dépassé</h3>
<p>Serre à droite et <strong>n'accélère pas</strong>.</p>
<div class="retenir"><h4>À retenir</h4>On dépasse par la gauche, en commençant par les rétroviseurs et l'angle mort. Jamais au-dessus de la vitesse maximale. Dépasser un vélo ou un piéton : 1 m en agglomération, 1,5 m hors agglomération. Tram et véhicule qui tourne à gauche : par la droite. Quand on est dépassé, on n'accélère pas.</div>
`,
  quiz: [
    { q: 'Pour dépasser, je commence par', a: ['Mettre le clignotant', 'Regarder dans le rétroviseur', 'Accélérer'], c: 1, img: { photo: 'camionDepasse' }, e: 'D\'abord les rétroviseurs (et l\'angle mort), ensuite le clignotant.' },
    { q: 'La voiture devant moi a mis son clignotant gauche et s\'est placée à gauche. Je la dépasse', a: ['Par la gauche', 'Par la droite', 'Je ne peux pas la dépasser'], c: 1, img: { photo: 'carrefour2' }, e: 'Exception : on dépasse par la droite un véhicule qui s\'est porté à gauche pour tourner à gauche.' },
    { q: 'Un tram roule devant moi. Normalement, je le dépasse', a: ['Par la gauche', 'Par la droite'], c: 1, img: { photo: 'tram' }, e: 'Les trams se dépassent par la droite.' },
    { q: 'Quand une voiture me dépasse, je', a: ['Accélère', 'Garde ma vitesse et serre à droite', 'Freine fort'], c: 1, img: { photo: 'camionDepasse' }, e: 'Ne pas accélérer quand on est dépassé.' },
    { q: 'Une voiture est stationnée devant moi. La contourner, c\'est un dépassement', a: ['Vrai', 'Faux'], c: 1, img: { photo: 'carrefour3' }, e: 'On ne dépasse que des véhicules en mouvement. Un véhicule à l\'arrêt se contourne.' }
  ]
},
{
  id: 'e16-interdit', part: 'E', num: 16, title: 'Quand le dépassement est interdit',
  summary: 'Virages, sommets de côte, carrefours, passages pour piétons, passages à niveau, ralentisseurs, panneaux et lignes.',
  base: ['art:17', 'art:22ter', 'art:68', 'art:72'],
  html: `
<p class="chapo">Dans certaines situations, le Code interdit de dépasser par la gauche un <strong>véhicule à plus de deux roues</strong>, un <strong>véhicule attelé</strong> ou un <strong>deux-roues à moteur</strong>. En pratique, on ne peut alors dépasser que les vélos, s'il y a la place et la visibilité.</p>
<h3>Les situations d'interdiction</h3>
<table class="tbl">
<tr><th>Situation</th><th>Règle</th></tr>
<tr><td>{{sign:A1a}} Virage ou {{sign:A5}} sommet de côte</td><td>Interdit quand la visibilité est insuffisante, sauf si tu peux dépasser sans franchir la ligne blanche continue qui délimite la partie réservée à la circulation en sens inverse.</td></tr>
<tr><td>{{sign:B17}} Carrefour où s'applique la priorité de droite</td><td>Interdit (sauf les vélos).</td></tr>
<tr><td>{{sign:B1}} Autre carrefour où tu dois céder le passage</td><td>Interdit (sauf les vélos).</td></tr>
<tr><td>{{sign:A45}} Passage à niveau sans barrières</td><td>Interdit (sauf les vélos). Permis s'il y a des barrières ou des feux de circulation.</td></tr>
<tr><td>{{sign:F49}} Passage pour piétons ou pour cyclistes sans feux ni agent</td><td>Interdit de dépasser un véhicule qui s'en approche ou s'arrête devant : un piéton peut être caché.</td></tr>
<tr><td>{{sign:A14}} Dispositif surélevé</td><td>Interdit.</td></tr>
</table>
<h3>Les panneaux</h3>
<div class="sign-row">{{signcap:C35|C35 : interdiction de dépasser}}{{signcap:C37|C37 : fin de l'interdiction}}{{signcap:C39|C39 : interdit aux camions de dépasser}}</div>
<ul>
  <li><strong>C35</strong> : interdit de dépasser par la gauche un véhicule à plus de deux roues ou attelé. Tu peux donc dépasser une moto, un cyclomoteur à deux roues ou un vélo. Valable jusqu'au prochain carrefour inclus, ou jusqu'au C37.</li>
  <li><strong>C39</strong> : seuls les véhicules de transport de choses de plus de 3,5 t ne peuvent pas dépasser. Ta voiture peut dépasser un camion.</li>
</ul>
<h3>Les lignes et le « triplement »</h3>
<div class="regles">
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>franchir une <strong>ligne continue</strong> ; avec une ligne double, c'est la ligne de ton côté qui compte ;</li>
    <li>sur une route à double sens, dépasser un véhicule qui dépasse lui-même un autre véhicule (<strong>« tripler »</strong>).</li>
  </ul></div>
  <div class="regle peut"><h4>Permis</h4><ul>
    <li>dépasser une voiture qui dépasse elle-même un vélo, un cyclomoteur à deux roues ou une moto ;</li>
    <li>tripler quand il y a au moins <strong>3 bandes</strong> dans ton sens.</li>
  </ul></div>
</div>
<div class="retenir"><h4>À retenir</h4>Virage ou côte sans visibilité, carrefour où je dois céder le passage ou à priorité de droite, passage à niveau sans barrières : je ne dépasse que les vélos. Devant un passage pour piétons, je ne dépasse pas le véhicule qui ralentit. C35 : je peux dépasser les deux-roues. C39 : seulement pour les camions.</div>
`,
  quiz: [
    { q: 'Après ce panneau, je peux dépasser une moto', a: ['Oui', 'Non'], c: 0, img: { signs: ['C35'] }, e: 'Le C35 interdit de dépasser les véhicules à plus de deux roues. Une moto peut être dépassée.' },
    { q: 'Après ce panneau, je peux dépasser une camionnette', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['C35'] }, e: 'Une camionnette a plus de deux roues : dépassement interdit.' },
    { q: 'Après ce panneau, avec ma voiture, je peux dépasser un camion', a: ['Oui', 'Non'], c: 0, img: { signs: ['C39'] }, e: 'Le C39 vise seulement les camions de plus de 3,5 t.' },
    { q: 'J\'approche d\'un carrefour où s\'applique la priorité de droite. Je peux dépasser le cycliste', a: ['Oui', 'Non'], c: 0, img: { signs: ['B17'] }, e: 'Les cyclistes peuvent être dépassés. Les autres véhicules (sauf vélos) non.' },
    { q: 'J\'approche d\'un carrefour où s\'applique la priorité de droite. Je peux dépasser le cyclomoteur', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['B17'] }, e: 'Un cyclomoteur est un deux-roues motorisé : interdit.' },
    { q: 'La voiture devant moi ralentit devant un passage pour piétons. Je la dépasse', a: ['Oui, si aucun piéton ne traverse', 'Non'], c: 1, g: true, img: { photo: 'zebra' }, e: 'Interdit de dépasser un véhicule qui approche ou s\'arrête devant un passage pour piétons : un piéton peut être caché devant lui.' },
    { q: 'La ligne blanche au milieu de la chaussée est continue. Je peux la franchir pour dépasser', a: ['Oui', 'Non'], c: 1, img: { photo: 'ligneContinue' }, e: 'Ligne continue : interdit de la franchir.' }
  ]
},
{
  id: 'f17-agents', part: 'F', num: 17, title: 'Les agents qualifiés',
  summary: 'Leurs gestes, ceux à qui tu dois obéir, et l’ordre entre agents, feux, panneaux et règles.',
  base: ['art:3', 'art:4', 'art:6', 'art:40bis', 'art:41'],
  html: `
<p class="chapo">Quand un agent règle la circulation, ses gestes passent avant tout le reste : feux, panneaux, marquages et règles de priorité.</p>
<h3>Qui peut te donner des ordres ?</h3>
<ul>
  <li>Les <strong>agents qualifiés</strong> : les policiers, les agents des douanes, la police des chemins de fer et certains agents publics dans les limites de leur mission. Pour arrêter un véhicule en mouvement, ils portent des insignes visibles de jour comme de nuit.</li>
  <li>Tu dois aussi obéir aux <strong>signaleurs</strong> (courses, manifestations), aux surveillants de chantier, aux capitaines de route et aux <strong>surveillants qui font traverser des enfants</strong> (patrouille scolaire). Pour arrêter la circulation, ils montrent un disque rouge et blanc (signal C3).</li>
</ul>
<h3>L'ordre d'importance</h3>
<div class="steps">
  <div class="step"><span>1</span><h4>Agents</h4><p>Leurs gestes priment sur tout.</p></div>
  <div class="step"><span>2</span><h4>Feux</h4><p>Ils annulent les panneaux de priorité placés sur la même voie.</p></div>
  <div class="step"><span>3</span><h4>Panneaux et marquages</h4><p>Ils priment sur les règles générales.</p></div>
  <div class="step"><span>4</span><h4>Règles</h4><p>Par exemple la priorité de droite.</p></div>
</div>
<p>Exemple : si un agent te fait signe de passer, tu passes même si le feu est rouge ou s'il y a un STOP. Le feu orange clignotant, lui, ne change rien aux règles de priorité.</p>
<h3>Les gestes</h3>
{{photo:agent|Agent vu de face, les bras tendus : pour toi, c'est l'équivalent d'un feu rouge.}}
<table class="tbl">
<tr><th>Geste de l'agent</th><th>Ce que tu fais</th></tr>
<tr><td><strong>Bras levé verticalement</strong></td><td>Tout le monde s'arrête, sauf ceux qui sont déjà <strong>dans le carrefour</strong> : ils le dégagent.</td></tr>
<tr><td><strong>Bras tendu(s) horizontalement</strong>, tu vois l'agent <strong>de face ou de dos</strong></td><td>Tu t'arrêtes, comme à un feu rouge.</td></tr>
<tr><td>Bras tendu(s), tu vois l'agent <strong>de côté</strong></td><td>Tu peux passer, comme au feu vert, en respectant les autres usagers (par exemple ceux d'en face quand tu tournes à gauche).</td></tr>
<tr><td><strong>Balancement d'une lampe rouge</strong> vers toi</td><td>Tu t'arrêtes.</td></tr>
</table>
<div class="regles">
  <div class="regle doit"><h4>Je dois aussi</h4><ul>
    <li>déplacer ma voiture si un agent me le demande, <strong>même si elle est bien stationnée</strong>. Si je refuse ou si je suis absent, il peut la faire déplacer (à mes frais, sauf si j'étais absent et bien stationné) ;</li>
    <li>ne jamais couper un groupe d'enfants qui traverse sous la conduite d'une patrouille scolaire ou d'un surveillant.</li>
  </ul></div>
</div>
<div class="retenir"><h4>À retenir</h4>Agent, puis feux, puis panneaux et marquages, puis règles générales. Agent vu de face ou de dos, bras tendus : arrêt. Vu de côté : passage. Bras levé : tout le monde s'arrête, sauf ceux déjà dans le carrefour.</div>
`,
  quiz: [
    { q: 'L\'agent me fait face, bras tendus. Je', a: ['Peux passer', 'Dois m\'arrêter'], c: 1, g: true, img: { photo: 'agent' }, e: 'De face ou de dos, bras tendus : équivalent d\'un feu rouge.' },
    { q: 'Je vois l\'agent de côté, bras tendu. Je veux tourner à gauche', a: ['Je peux tourner', 'Je dois m\'arrêter'], c: 0, g: true, img: { photo: 'policeVan' }, e: 'Vu de côté : feu vert, toutes directions permises.' },
    { q: 'L\'agent lève le bras verticalement. Je suis à 30 m du carrefour', a: ['Je continue', 'Je m\'arrête'], c: 1, g: true, img: { photo: 'policeMinibus' }, e: 'Bras levé = arrêt pour tous, sauf pour ceux déjà engagés dans le carrefour.' },
    { q: 'Le feu est vert, mais l\'agent m\'ordonne de m\'arrêter', a: ['Je passe au vert', 'Je m\'arrête'], c: 1, g: true, img: { photo: 'feuVert' }, e: 'L\'injonction de l\'agent prime sur le feu.' },
    { q: 'Qu\'est-ce qui prime sur un panneau STOP ?', a: ['Une marque au sol', 'Un feu vert', 'La priorité de droite'], c: 1, img: { photo: 'stop' }, e: 'Des feux qui fonctionnent annulent les panneaux de priorité placés sur la même voie. Les agents priment sur tout.' },
    { q: 'Les douaniers sont des agents qualifiés', a: ['Oui', 'Non'], c: 0, img: { photo: 'police' }, e: 'Oui, ils peuvent t\'arrêter pour un contrôle.' }
  ]
},
{
  id: 'f18-feux', part: 'F', num: 18, title: 'Les signaux lumineux',
  summary: 'Rouge, orange, vert, flèches, feux clignotants, feux de bande et passage à niveau.',
  base: ['art:6', 'art:61', 'art:62bis', 'art:62ter', 'art:64'],
  html: `
<p class="chapo">Les feux règlent le passage aux carrefours et sur certaines bandes. Le vert n'est pas une priorité absolue : il faut toujours laisser passer certains usagers.</p>
<h3>Les feux tricolores</h3>
<div class="photo-row">{{photo:feuRouge|Rouge}}{{photo:feuOrange|Orange}}{{photo:feuVert|Vert}}</div>
<table class="tbl">
<tr><th>Feu</th><th>Ce que tu dois faire</th></tr>
<tr><td><strong>Rouge</strong></td><td>Arrêt avant la ligne d'arrêt ; s'il n'y en a pas, avant le feu.</td></tr>
<tr><td><strong>Orange fixe</strong></td><td>Arrêt, sauf si tu es si près que tu ne peux plus t'arrêter en sécurité. Dans ce cas, tu traverses le carrefour sans mettre personne en danger.</td></tr>
<tr><td><strong>Vert</strong></td><td>Tu peux passer, mais tu ne t'engages pas si tu ne peux pas dégager le carrefour. En tournant, tu laisses passer les piétons et les cyclistes qui traversent ; en tournant à gauche, ceux qui viennent en face.</td></tr>
<tr><td><strong>Orange clignotant</strong></td><td>Tu passes en redoublant de prudence. Il ne change pas les règles de priorité : les panneaux s'appliquent, sinon la priorité de droite.</td></tr>
<tr><td><strong>Feux éteints ou en panne</strong></td><td>Tu suis les panneaux ; s'il n'y en a pas, la priorité de droite.</td></tr>
</table>
<h3>Les flèches</h3>
{{photo:flecheVerte|Flèches vertes : tu peux aller dans la direction indiquée, en restant attentif aux piétons et aux cyclistes.}}
<ul>
  <li><strong>Flèche dans le feu</strong> (rouge, orange ou verte) : même sens que le feu, mais seulement pour la direction de la flèche.</li>
  <li><strong>Feu rouge + flèche verte supplémentaire</strong> : tu peux aller dans la direction de la flèche, en <strong>cédant le passage</strong> aux conducteurs qui viennent d'autres directions et aux piétons. Pour les autres directions, c'est rouge.</li>
  <li><strong>Flèche orange clignotante</strong> : tu peux passer dans cette direction en cédant le passage aux piétons et aux cyclistes qui traversent.</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Des feux qui fonctionnent <strong>annulent les panneaux de priorité</strong> placés sur la même voie. Mais le feu orange clignotant, lui, laisse les panneaux s'appliquer. Et au rouge, certains cyclistes peuvent tourner à droite ou continuer tout droit si un panneau B22 ou B23 l'autorise : attends-toi à les voir passer.</p>
</div>
<h3>Les feux au-dessus des bandes</h3>
<ul>
  <li><strong>Croix rouge</strong> : bande interdite.</li>
  <li><strong>Flèche verte vers le bas</strong> : bande ouverte.</li>
  <li><strong>Flèche orange oblique</strong>, parfois clignotante : quitte cette bande dans le sens de la flèche.</li>
</ul>
<h3>Les feux pour trams et bus</h3>
<p>Les feux à barres et points blancs s'adressent aux trams et aux bus. Une barre horizontale signifie l'arrêt pour eux. Tu ne les suis pas.</p>
<h3>Le passage à niveau</h3>
{{photo:feuxPN|Les feux d'un passage à niveau sont fixés sur la croix de Saint-André.}}
<p>Deux feux <strong>rouges clignotant en alternance</strong> : arrêt obligatoire avant la ligne d'arrêt ou le signal. Le <strong>feu blanc lunaire clignotant</strong> : tu peux passer, prudemment.</p>
<div class="retenir"><h4>À retenir</h4>Orange fixe : arrêt si c'est possible en sécurité. Vert : pas une priorité absolue, je laisse passer piétons, cyclistes et ceux d'en face quand je tourne à gauche. Rouge et flèche verte : je passe en cédant le passage. Orange clignotant : prudence et panneaux de priorité.</div>
`,
  quiz: [
    { q: 'Le feu passe à l\'orange. Je suis à 30 m, je roule à 40 km/h', a: ['Je passe vite', 'Je m\'arrête'], c: 1, img: { photo: 'feuOrange' }, e: 'À 40 km/h, tu peux t\'arrêter en moins de 30 m : tu dois t\'arrêter.' },
    { q: 'Le feu est vert, mais le carrefour est encombré. Je', a: ['M\'engage quand même', 'Attends avant le carrefour'], c: 1, img: { photo: 'feuVert' }, e: 'Ne t\'engage pas si tu ne peux pas dégager le carrefour.' },
    { q: 'Feu rouge avec flèche verte vers la droite. Je veux tourner à droite', a: ['J\'attends le vert', 'Je tourne en cédant le passage aux autres usagers', 'Je tourne, j\'ai priorité'], c: 1, g: true, img: { photo: 'flecheVerte' }, e: 'La flèche verte autorise à tourner dans sa direction, mais tu cèdes le passage aux usagers qui viennent d’autres directions et aux piétons.' },
    { q: 'Le feu orange clignote. Qui a la priorité ?', a: ['Moi', 'On applique les panneaux de priorité'], c: 1, img: { photo: 'feuOrange' }, e: 'Le feu orange clignotant ne règle pas la priorité : les panneaux s\'appliquent.' },
    { q: 'Les feux sont en panne et il n\'y a aucun panneau. Je', a: ['Applique la priorité de droite', 'Ai priorité si je suis sur la route la plus large'], c: 0, img: { signs: ['A33'] }, e: 'Sans feux ni panneaux ni agent : priorité de droite.' },
    { q: 'Feu rouge. Je m\'arrête', a: ['À la ligne d\'arrêt', 'Juste à côté du feu, après la ligne'], c: 0, g: true, img: { photo: 'feuRouge' }, e: 'La ligne d\'arrêt indique où s\'arrêter.' },
    { q: 'Passage à niveau : le feu blanc lunaire clignote', a: ['Je peux passer', 'Je dois m\'arrêter'], c: 0, img: { photo: 'feuxPN' }, e: 'Feu blanc lunaire = passage autorisé.' }
  ]
},
{
  id: 'f19-panneaux', part: 'F', num: 19, title: 'Les panneaux de priorité',
  summary: 'Céder le passage, STOP, voie prioritaire, rond-point et véhicules prioritaires.',
  base: ['art:12', 'art:19', 'art:37', 'art:38', 'art:67', 'art:76'],
  html: `
<p class="chapo">Les panneaux de priorité remplacent la priorité de droite. Il faut les reconnaître au premier coup d'œil et savoir exactement ce qu'ils imposent.</p>
<h3>Les panneaux</h3>
<div class="sign-grid">
  <div>{{sign:B1}}<p><strong>B1 – Céder le passage</strong> aux conducteurs venant de droite et de gauche. Tu ne t'arrêtes que si c'est nécessaire. Il peut être annoncé à 150 m par le même panneau avec « 150 m ».</p></div>
  <div>{{sign:B5}}<p><strong>B5 – STOP</strong> : arrêt obligatoire à la ligne d'arrêt (sinon au bord de la chaussée), puis tu cèdes le passage à droite et à gauche.</p></div>
  <div>{{sign:B7}}<p><strong>B7</strong> : annonce d'un STOP, avec la distance sur un panneau additionnel.</p></div>
  <div>{{sign:B9}}<p><strong>B9 – Voie prioritaire</strong> : tu as la priorité à tous les carrefours, jusqu'au panneau de fin.</p></div>
  <div>{{sign:B11}}<p><strong>B11</strong> : fin de la voie prioritaire.</p></div>
  <div>{{sign:B15}}<p><strong>B15</strong> : priorité au <strong>prochain carrefour seulement</strong>.</p></div>
  <div>{{sign:B17}}<p><strong>B17</strong> : carrefour où s'applique la priorité de droite.</p></div>
  <div>{{sign:Mtrace}}<p><strong>Panneau additionnel « tracé »</strong> : le trait épais montre le tracé de la voie prioritaire. Si tu le quittes, tu n'as plus la priorité sur ceux qui le suivent.</p></div>
</div>
<h3>Les marques au sol</h3>
<ul>
  <li><strong>Triangles blancs</strong> (dents de requin) : même valeur que le B1, céder le passage sans arrêt obligatoire.</li>
  <li><strong>Large ligne d'arrêt</strong>, avec ou sans « STOP » : même valeur que le B5, arrêt obligatoire.</li>
</ul>
{{photo:stop|Au signal STOP, arrête-toi à la ligne d'arrêt, puis cède le passage à tous.}}
<div class="piege"><h4>Piège à l'examen</h4>
<p>Au <strong>STOP</strong>, tu t'arrêtes <strong>toujours</strong>, même si personne n'arrive. Au <strong>B1</strong>, tu ne t'arrêtes que si c'est nécessaire.</p>
</div>
<h3>Le rond-point</h3>
<div class="sign-row">{{signcap:D5|D5 : rond-point}}{{signcap:B1|B1 : céder le passage}}</div>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>céder le passage à ceux qui roulent déjà sur l'anneau ;</li>
    <li>mettre mon <strong>clignotant droit pour sortir</strong> et laisser passer les piétons et les cyclistes qui traversent.</li>
  </ul></div>
  <div class="regle peut"><h4>Bon à savoir</h4><ul>
    <li>entrer dans un rond-point ne demande pas de clignotant ;</li>
    <li>sur l'anneau, tu n'as pas à céder le passage à ceux qui arrivent de ta droite.</li>
  </ul></div>
</div>
<h3>Les véhicules prioritaires</h3>
{{photo:ambulance|Ambulance en intervention : quand elle utilise sa sirène, dégage-lui le passage.}}
<p>Police, pompiers, ambulances… sont prioritaires <strong>dès qu'ils utilisent l'avertisseur sonore spécial</strong> (la sirène). Tu dois alors <strong>dégager immédiatement</strong> et leur céder le passage, en t'arrêtant au besoin. Les feux bleus seuls ne donnent pas la priorité, mais appellent à la prudence. Un tracteur avec un gyrophare orange n'est pas prioritaire.</p>
<div class="retenir"><h4>À retenir</h4>B1 : céder le passage à droite et à gauche, arrêt seulement si nécessaire. STOP : arrêt toujours. B9 : priorité jusqu'au B11 ; B15 : au prochain carrefour seulement. Rond-point : je cède le passage à ceux qui sont sur l'anneau, clignotant droit pour sortir. Véhicule prioritaire : seulement avec la sirène.</div>
`,
  quiz: [
    { q: 'À ce panneau, je dois toujours m\'arrêter', a: ['Oui', 'Non, seulement si nécessaire'], c: 1, img: { signs: ['B1'] }, e: 'Le B1 oblige à céder le passage, pas à s\'arrêter.' },
    { q: 'Personne n\'arrive. À ce panneau je', a: ['Ralentis et passe', 'M\'arrête complètement'], c: 1, g: true, img: { signs: ['B5'] }, e: 'Le STOP impose l\'arrêt, même si personne n\'arrive.' },
    { q: 'Ce panneau me donne la priorité', a: ['À tous les carrefours', 'Au prochain carrefour seulement'], c: 1, img: { signs: ['B15'] }, e: 'B15 : priorité au prochain carrefour.' },
    { q: 'Ces panneaux sont placés avant le carrefour. Je continue tout droit ; une voiture arrive par la voie prioritaire, de ma droite. J’ai la priorité sur elle', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['B9', 'Mtrace'] }, e: 'Le panneau additionnel montre que la voie prioritaire tourne à droite. En continuant tout droit, tu la quittes : tu cèdes le passage à ceux qui la suivent.' },
    { q: 'Une ambulance arrive derrière moi avec sa sirène. Je', a: ['Accélère pour libérer la route', 'Dégage le passage, je m\'arrête si nécessaire', 'Allume mes feux de détresse et reste sur place'], c: 1, g: true, img: { photo: 'ambulance' }, e: 'Avec la sirène, l\'ambulance est prioritaire : tu dégages.' },
    { q: 'Un véhicule de police avec seulement ses feux bleus (sans sirène) est prioritaire', a: ['Oui', 'Non'], c: 1, img: { photo: 'policeVan' }, e: 'C\'est l\'avertisseur sonore spécial qui donne la priorité.' },
    { q: 'Ces panneaux sont placés à l’entrée d’un rond-point. Une voiture roule déjà sur l’anneau. Je', a: ['Passe : elle vient de ma gauche', 'La laisse passer'], c: 1, g: true, img: { signs: ['D5', 'B1'] }, e: 'Rond-point signalé par le B1 : tu cèdes le passage à ceux qui circulent sur l’anneau.' }
  ]
},
{
  id: 'f20-droite', part: 'F', num: 20, title: 'La priorité de droite',
  summary: 'La règle de base et ses exceptions : tram, manœuvres, chemins de terre, sens interdit, rond-point.',
  base: ['art:12', 'art:12bis', 'art:19'],
  html: `
<p class="chapo">C'est la règle de base de la priorité en Belgique : sans agent, sans feux et sans panneau de priorité, le conducteur qui vient de ta droite passe en premier.</p>
<h3>La règle</h3>
<p>Tu dois céder le passage au conducteur qui vient de ta droite, <strong>peu importe</strong> :</p>
<ul>
  <li>la direction qu'il prend (tout droit, à droite ou à gauche) ;</li>
  <li>la largeur ou l'importance des routes ;</li>
  <li>le type de véhicule (bus, camion, vélo, cavalier…).</li>
</ul>
{{photo:prioDroite|Le signal B17 annonce un carrefour où s'applique la priorité de droite (ici avec le panneau « RAPPEL »).}}
<h3>Les exceptions</h3>
<table class="tbl">
<tr><th>Situation</th><th>Qui passe ?</th></tr>
<tr><td>Un <strong>tram</strong> (véhicule sur rails)</td><td>Il a toujours la priorité, sauf feu ou agent.</td></tr>
<tr><td>Un conducteur qui fait une <strong>manœuvre</strong> : sortir d'une propriété ou d'un garage, entrer dans une place de stationnement ou en sortir, faire demi-tour ou marche arrière, traverser la chaussée, changer de bande ou de file</td><td>Il cède le passage à <strong>tous</strong> les autres usagers.</td></tr>
<tr><td>Un conducteur qui sort d'un <strong>chemin de terre</strong> ou d'un sentier vers une route revêtue</td><td>Il cède le passage à tous.</td></tr>
<tr><td>Un conducteur qui sort d'une rue avec un <strong>B1 ou un STOP</strong></td><td>Il cède le passage à tous.</td></tr>
<tr><td>Le conducteur de droite arrive d'un <strong>sens interdit</strong></td><td>Il n'a pas la priorité.</td></tr>
<tr><td>Tu roules <strong>sur l'anneau d'un rond-point</strong></td><td>Tu n'as pas à céder le passage à ceux qui arrivent de ta droite.</td></tr>
</table>
<p>Ne sont <strong>pas</strong> des manœuvres : tourner à un carrefour, sortir d'une voie sans issue, rejoindre la chaussée tout droit au bout d'une piste cyclable, s'insérer en tirette. Quand tu traverses un trottoir ou une piste cyclable (pour entrer dans une propriété, par exemple), tu cèdes le passage à ceux qui y circulent.</p>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Une voiture arrive de ta droite et <strong>tourne à droite</strong> : elle garde la priorité. Et un <strong>vélo</strong> qui vient de droite a la priorité comme une voiture.</p>
</div>
<h3>Redouble de prudence</h3>
<p>Même quand tu as la priorité, approche chaque carrefour prudemment : quelqu'un peut ne pas la respecter. Le conducteur qui doit céder le passage ne repart que s'il peut le faire sans risque, compte tenu de la position, de la vitesse et de la distance des autres.</p>
<div class="retenir"><h4>À retenir</h4>Sans signalisation : priorité au conducteur de droite, quelle que soit sa direction et quel que soit son véhicule. Exceptions : le tram, les manœuvres, la sortie d'un chemin de terre, celui qui vient d'un sens interdit, et l'anneau du rond-point.</div>
`,
  quiz: [
    { q: 'Carrefour sans signalisation. Une voiture arrive de ma droite et tourne à droite. J’ai la priorité', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'carrefourRural' }, e: 'Elle vient de droite : elle a la priorité, quelle que soit sa direction.' },
    { q: 'Une voiture sort d’un chemin de terre à ma droite. J’ai la priorité', a: ['Oui', 'Non'], c: 0, img: { photo: 'carrefourVillage' }, e: 'Celui qui sort d\'un chemin de terre doit céder le passage à tous.' },
    { q: 'Une voiture sort d’un parking à ma droite. Qui a la priorité ?', a: ['Moi', 'La voiture qui sort du parking'], c: 0, img: { photo: 'carrefour2' }, e: 'Quitter un parking est une manœuvre : il doit céder le passage.' },
    { q: 'Le bus vient de ma droite à un carrefour sans signalisation. Je', a: ['Lui cède le passage', 'Passe : les bus n\'ont pas la priorité'], c: 0, img: { photo: 'carrefour3' }, e: 'Le bus vient de droite : priorité de droite.' },
    { q: 'Je sors d\'une voie sans issue. Je perds la priorité de droite', a: ['Oui', 'Non'], c: 1, img: { photo: 'prioDroite' }, e: 'Ce n\'est pas une manœuvre.' },
    { q: 'Carrefour sans signalisation. Une voiture arrive de ma droite, une autre de ma gauche. Je dois céder le passage', a: ['À celle de droite seulement', 'À celle de gauche seulement', 'Aux deux'], c: 0, img: { photo: 'carrefourRural' }, e: 'Sans signalisation, tu cèdes le passage seulement à celui qui vient de droite. Celui qui vient de gauche doit te céder le passage.' }
  ]
},
{
  id: 'f21-tourner', part: 'F', num: 21, title: 'Tourner à droite et à gauche',
  summary: 'Bien se placer, signaler, et à qui céder le passage quand on tourne.',
  base: ['art:12', 'art:19', 'art:77'],
  html: `
<p class="chapo">Tourner, c'est couper la trajectoire d'autres usagers. Le Code fixe l'ordre des gestes, la bonne place sur la chaussée et les usagers à laisser passer.</p>
<h3>Dans quel ordre ?</h3>
<div class="steps">
  <div class="step"><span>1</span><h4>Regarder</h4><p>Rétroviseurs et angle mort : t'assurer que tu peux tourner sans danger.</p></div>
  <div class="step"><span>2</span><h4>Annoncer</h4><p>Clignotant à temps, même si la direction est obligatoire.</p></div>
  <div class="step"><span>3</span><h4>Se placer</h4><p>Et ralentir : le virage se fait à allure modérée.</p></div>
  <div class="step"><span>4</span><h4>Céder le passage</h4><p>À ceux qui doivent passer, puis tourner.</p></div>
</div>
<h3>Bien se placer</h3>
<table class="tbl">
<tr><th>Je tourne…</th><th>Je me place</th></tr>
<tr><td>à <strong>droite</strong></td><td>Le plus près possible du bord droit, et je tourne court.</td></tr>
<tr><td>à <strong>gauche</strong>, route à double sens</td><td>Vers la gauche, près de l'axe de la chaussée, sans gêner ceux qui viennent en face. Au carrefour, je tourne <strong>largement</strong> pour arriver à droite dans la nouvelle rue.</td></tr>
<tr><td>à <strong>gauche</strong>, route à sens unique</td><td>Le plus près possible du bord gauche.</td></tr>
<tr><td>en <strong>files</strong> ou sur plusieurs bandes</td><td>À droite seulement depuis la bande ou la file de droite, à gauche seulement depuis celle de gauche. Avec des flèches au sol, je prends la bonne bande à temps.</td></tr>
</table>
<h3>À qui céder le passage ?</h3>
<div class="regles">
  <div class="regle doit"><h4>Quand je tourne, je laisse passer</h4><ul>
    <li>les <strong>piétons</strong> qui traversent la rue dans laquelle j'entre ;</li>
    <li>les <strong>cyclistes et cyclomotoristes</strong> qui continuent tout droit, sur la chaussée ou sur une piste cyclable ;</li>
    <li>à gauche : ceux qui viennent <strong>en face</strong>.</li>
  </ul></div>
  <div class="regle peut"><h4>Bon à savoir</h4><ul>
    <li>je tourne à droite et celui d'en face tourne à gauche : <strong>je passe en premier</strong> ;</li>
    <li>tourner ne change pas les autres règles : la priorité de droite et les panneaux s'appliquent toujours.</li>
  </ul></div>
</div>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Carrefour sans signalisation, je tourne à gauche ; une voiture vient d'en face tout droit, une autre arrive de ma droite. Ordre : <strong>celle d'en face</strong> (celle de droite vient à sa gauche), puis <strong>celle de droite</strong>, puis <strong>moi</strong>.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Rétroviseurs, clignotant, placement, puis céder le passage. À gauche : je laisse passer ceux d'en face. En tournant : piétons et cyclistes qui vont tout droit d'abord. En files : je tourne depuis la bande du bon côté.</div>
`,
  quiz: [
    { q: 'Je tourne à gauche. Une voiture vient en face et va tout droit', a: ['J\'ai la priorité', 'Je la laisse passer'], c: 1, g: true, img: { photo: 'rondPoint' }, e: 'En tournant à gauche, tu cèdes le passage à ceux qui viennent en face.' },
    { q: 'Je tourne à droite ; la voiture d’en face tourne à gauche. Qui passe en premier ?', a: ['Moi', 'La voiture d’en face'], c: 0, img: { photo: 'rondPoint' }, e: 'Celui qui tourne à gauche doit céder le passage à celui d\'en face.' },
    { q: 'Je veux tourner à gauche sur une chaussée à sens unique. Je me place', a: ['Au milieu', 'Le plus à gauche possible'], c: 1, img: { signs: ['F19'] }, e: 'Sur une chaussée à sens unique : le plus à gauche possible.' },
    { q: 'La direction est obligatoire. Je dois quand même mettre mon clignotant', a: ['Oui', 'Non'], c: 0, img: { signs: ['D1b'] }, e: 'Le clignotant est obligatoire à chaque changement de direction.' },
    { q: 'Avant de tourner, je commence par', a: ['Mettre le clignotant', 'Regarder dans les rétroviseurs', 'Freiner'], c: 1, img: { photo: 'prioDroite' }, e: 'Rétroviseurs, clignotant, puis freiner/se placer.' },
    { q: 'Carrefour sans signalisation. Je tourne à gauche. Une voiture rouge vient d’en face et va tout droit ; une voiture bleue arrive de ma droite. Dans quel ordre passe-t-on ?', a: ['La rouge, la bleue, moi', 'La bleue, moi, la rouge', 'Moi, la rouge, la bleue'], c: 0, img: { photo: 'carrefourVillage' }, e: 'La rouge passe d’abord : la bleue arrive à sa gauche. La bleue passe ensuite : elle vient de ta droite. Toi, tu tournes à gauche : tu passes en dernier.' }
  ]
},
{
  id: 'f22-tram', part: 'F', num: 22, title: 'Train, tram et bus',
  summary: 'Passages à niveau, priorité et dépassement des trams, bus et transport scolaire.',
  base: ['art:12', 'art:16', 'art:20', 'art:25', 'art:39', 'art:39bis', 'art:40'],
  html: `
<p class="chapo">Les véhicules sur rails ne peuvent ni freiner court ni se déporter. Le Code leur donne la priorité et protège les voyageurs qui montent et descendent.</p>
<h3>Le passage à niveau</h3>
{{photo:passageNiveau|Passage à niveau avec barrières, à Appelterre : on s'arrête à la ligne quand les feux clignotent ou que les barrières bougent.}}
<div class="sign-row">{{signcap:A41|A41 : avec barrières (150 m)}}{{signcap:A43|A43 : sans barrières (150 m)}}{{signcap:A45|A45 : une voie}}{{signcap:A47|A47 : plusieurs voies}}</div>
<div class="regles">
  <div class="regle interdit"><h4>Interdit de m'engager</h4><ul>
    <li>quand les barrières sont <strong>fermées ou en mouvement</strong> ;</li>
    <li>quand les <strong>feux rouges clignotent</strong>, même si les barrières se lèvent ;</li>
    <li>quand la <strong>sonnerie</strong> retentit ;</li>
    <li>quand le trafic risque de m'immobiliser sur les rails.</li>
  </ul></div>
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>m'approcher en redoublant de prudence ;</li>
    <li>sans barrières ni feux, ou s'ils ne fonctionnent pas : m'assurer qu'aucun train n'arrive avant de traverser ;</li>
    <li>si ma voiture est bloquée sur les rails : faire sortir tout le monde et prévenir immédiatement (numéro sur le boîtier du passage, ou 112).</li>
  </ul></div>
</div>
<h3>Le tram</h3>
<div class="media-pair">{{signcap:A49|A49 : traversée de tram}}{{photo:tram|Le tram roule sur ses rails : il a la priorité, sauf si un feu ou un agent l'arrête.}}</div>
<ul>
  <li>Tout usager doit <strong>céder le passage au tram</strong>, même s'il tourne, sauf feu ou agent, et s'écarter des rails dès que possible.</li>
  <li>On dépasse le tram <strong>par la droite</strong> ; par la gauche seulement si c'est impossible à droite.</li>
  <li>Tram arrêté sans refuge, voyageurs qui montent ou descendent par la chaussée : <strong>tu t'arrêtes</strong> pour les laisser passer, puis tu repars à allure modérée.</li>
</ul>
<h3>Le bus et le car scolaire</h3>
{{photo:bus|En agglomération, laisse le bus quitter son arrêt quand il met son clignotant.}}
<ul>
  <li>En agglomération, quand un bus met son clignotant pour quitter son arrêt, tu le laisses partir : ralentis et arrête-toi au besoin.</li>
  <li>Un véhicule de <strong>transport scolaire</strong> (panneau carré à l'avant et à l'arrière) qui allume ses feux de détresse : ralentis fortement et arrête-toi au besoin, des enfants montent ou descendent.</li>
  <li>Stationnement interdit à <strong>moins de 15 m</strong> de part et d'autre d'un panneau d'arrêt de bus ou de tram.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Passage à niveau : on ne s'engage pas si les barrières bougent, si les feux rouges clignotent ou si la sonnerie retentit. Le tram a toujours la priorité et se dépasse par la droite. En agglomération, le bus qui quitte son arrêt passe. Pas de stationnement à moins de 15 m d'un arrêt.</div>
`,
  quiz: [
    { q: 'Les barrières se lèvent mais les feux rouges clignotent encore. Je démarre', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'passageNiveau' }, e: 'Il faut que les barrières soient levées et les feux éteints.' },
    { q: 'Je continue tout droit. Le tram d\'en face tourne à gauche', a: ['J\'ai la priorité', 'Je laisse passer le tram'], c: 1, g: true, img: { photo: 'tram' }, e: 'Les véhicules sur rails ont toujours la priorité.' },
    { q: 'Je peux stationner à 10 m d\'un arrêt de bus', a: ['Oui', 'Non'], c: 1, img: { photo: 'bus' }, e: 'Stationnement interdit à moins de 15 m de part et d\'autre.' },
    { q: 'En agglomération, le bus met son clignotant pour quitter l\'arrêt. Je', a: ['Le laisse partir', 'Passe, j\'ai priorité'], c: 0, img: { photo: 'bus' }, e: 'En agglomération, on laisse le bus quitter son arrêt.' },
    { q: 'Ce panneau annonce', a: ['Un passage à niveau avec barrières', 'Un passage à niveau sans barrières', 'Une gare'], c: 1, img: { signs: ['A43'] }, e: 'A43 : passage à niveau sans barrières, à environ 150 m.' }
  ]
}
);
