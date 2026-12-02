/* Cours – Introduction et partie A (La voie publique) */
window.COURSE = window.COURSE || [];
window.COURSE.push(
{
  id: 'intro-permis', part: 'Intro', num: 0, title: 'Le permis de conduire B',
  summary: 'Le parcours en Wallonie : examen théorique, test de perception des risques, apprentissage et examen pratique.',
  base: ['loi:38', 'arrêté royal du 23 mars 1998 relatif au permis de conduire', 'brochures Autosécurité catégorie B, 2025-2026'],
  html: `
<p class="chapo">Pour conduire une voiture en Belgique, il te faut le permis de catégorie B. Voici le parcours en <strong>Wallonie</strong>, tel qu'il s'applique en 2026. Bruxelles et la Flandre ont leurs propres règles pour l'apprentissage et les examens pratiques.</p>
<div class="steps">
  <div class="step"><span>1</span><h4>Examen théorique</h4><p>Dès <strong>17 ans</strong>, 50 questions sur ordinateur.</p></div>
  <div class="step"><span>2</span><h4>Perception des risques</h4><p>Le <strong>TPR</strong> : repérer les dangers dans 5 films.</p></div>
  <div class="step"><span>3</span><h4>Apprentissage</h4><p>Avec un <strong>guide</strong>, une <strong>auto-école agréée</strong>, ou les deux.</p></div>
  <div class="step"><span>4</span><h4>Examen pratique</h4><p>Dès <strong>18 ans</strong>, sur la voie publique. Réussi : permis définitif.</p></div>
</div>
<h3>L'examen théorique</h3>
<ul>
  <li><strong>50 questions</strong> à choix multiples, sur écran, dès 17 ans.</li>
  <li>Il faut au moins <strong>41 points sur 50</strong>.</li>
  <li>Une erreur coûte <strong>1 point</strong>. Une <span class="fg">faute grave</span> coûte <strong>5 points</strong> : ce sont les questions sur les infractions les plus dangereuses (3<sup>e</sup> et 4<sup>e</sup> degrés) et sur les excès de vitesse. Deux fautes graves, c'est l'échec.</li>
  <li>La réussite est valable <strong>3 ans</strong>. Elle doit encore être valable le jour de l'examen pratique.</li>
  <li>Après <strong>2 échecs</strong> de suite, tu dois suivre <strong>12 heures</strong> de cours théoriques dans une auto-école agréée avant de te représenter.</li>
  <li>Depuis le 1<sup>er</sup> janvier 2026, toutes les épreuves théoriques doivent être réussies <strong>en Wallonie</strong> pour passer les épreuves pratiques en Wallonie.</li>
</ul>
<h3>Le test de perception des risques (TPR)</h3>
<p>Il doit être réussi <strong>avant toute épreuve pratique</strong>. Tu regardes <strong>5 films</strong> et tu cliques quand tu repères un risque : il y a <strong>10 risques</strong> à trouver et tu disposes de <strong>10 clics</strong>. Il faut au moins <strong>6 sur 10</strong>. Après 2 échecs de suite, tu dois suivre <strong>3 heures</strong> de formation en auto-école agréée. Sa validité se termine en même temps que celle de ton examen théorique.</p>
<h3>Les manières d'apprendre</h3>
<table class="tbl">
<tr><th>Filière</th><th>Comment ?</th><th>Ensuite</th></tr>
<tr><td><strong>Filière libre</strong>, avec un guide</td><td>Permis provisoire <strong>modèle 36 mois</strong>. Rendez-vous pédagogique suivi au moins 3 mois avant l'examen, par toi et tes guides. Stage accompagné de <strong>3 mois minimum</strong>.</td><td>Examen pratique après au moins <strong>1 500 km</strong> notés dans le journal de bord.</td></tr>
<tr><td><strong>Auto-école</strong>, puis conduite seul</td><td>Au moins <strong>20 heures</strong> de cours pratiques, puis le <strong>TCTC</strong> (test sur les capacités techniques de conduite), dès 18 ans.</td><td>Permis provisoire <strong>modèle 18 mois</strong> : tu peux conduire seul jusqu'à l'examen pratique.</td></tr>
<tr><td><strong>Auto-école, accès direct</strong></td><td>Au moins <strong>30 heures</strong> de cours pratiques.</td><td>Examen pratique directement, sans permis provisoire.</td></tr>
</table>
<div class="regles">
  <div class="regle doit"><h4>Pour être guide</h4><ul>
    <li>avoir le permis B belge ou européen depuis <strong>au moins 8 ans</strong> ;</li>
    <li>ne pas être déchu du droit de conduire, ni l'avoir été dans les <strong>3 dernières années</strong> ;</li>
    <li>être inscrit en Belgique.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit avec un permis provisoire</h4><ul>
    <li>conduire de <strong>22 h à 6 h</strong> les nuits du vendredi, du samedi, du dimanche, la veille et le jour d'un jour férié ;</li>
    <li>conduire <strong>à l'étranger</strong> ;</li>
    <li>tracter une <strong>remorque</strong> ou transporter des marchandises à titre commercial ;</li>
    <li>rouler sans le <strong>signe « L »</strong> à l'arrière et sans le journal de bord quand il est exigé.</li>
  </ul></div>
</div>
<p>Avec un permis provisoire, tu peux rouler partout en Belgique, <strong>autoroutes comprises</strong>.</p>
<h3>L'examen pratique et le permis définitif</h3>
<ul>
  <li>Le TCTC et l'examen pratique se passent dès <strong>18 ans</strong>. Le nombre de tentatives n'est pas limité, mais après <strong>2 échecs</strong> de suite, il faut suivre au moins <strong>6 heures</strong> de cours dans une auto-école agréée.</li>
  <li>L'examen commence par une vérification technique du véhicule (feux, clignotants, pneus, essuie-glaces…). Il comprend des manœuvres et un moment de conduite indépendante.</li>
  <li>Le permis définitif, au format carte, est valable <strong>10 ans</strong>. Tu le renouvelles à la commune, sans repasser d'examen.</li>
</ul>
<div class="piege"><h4>Nouveau conducteur : attention</h4>
<p>Si tu as ton permis depuis <strong>moins de 2 ans</strong>, ou un permis provisoire, et que tu commets une infraction qui peut entraîner une déchéance, le juge <strong>doit</strong> prononcer une déchéance du droit de conduire et t'obliger à repasser au moins l'examen théorique ou pratique.</p>
</div>
<h3>Les documents à avoir sur toi</h3>
<ul>
  <li>ton permis de conduire (l'original : une photocopie ne suffit pas) et ta carte d'identité ;</li>
  <li>le certificat d'immatriculation du véhicule ;</li>
  <li>l'attestation d'assurance ;</li>
  <li>le certificat de contrôle technique (première visite quand la voiture a 4 ans) ;</li>
  <li>le certificat de conformité, délivré par le constructeur.</li>
</ul>
<p>Si un médecin te déclare inapte à conduire, tu ne peux plus conduire et tu dois remettre ton permis à la commune dans les <strong>4 jours ouvrables</strong>.</p>
<div class="retenir"><h4>À retenir</h4>Examen théorique dès 17 ans : 50 questions, au moins 41/50, une faute grave coûte 5 points. Le test de perception des risques se réussit avant toute épreuve pratique (6/10 minimum). Avec un guide : 8 ans de permis au moins. Permis provisoire : signe L, pas la nuit du week-end ni à l'étranger. Examen pratique dès 18 ans ; permis définitif valable 10 ans.</div>
`,
  quiz: [
    { q: 'Combien de points faut-il au minimum pour réussir l\'examen théorique ?', a: ['35/50', '41/50', '45/50'], c: 1, img: { photo: 'rondPoint' }, e: '41 points sur 50 au minimum.' },
    { q: 'À l\'examen théorique, une faute grave coûte', a: ['1 point', '3 points', '5 points'], c: 2, img: { photo: 'hero' }, e: 'Une faute grave retire 5 points : tu ne peux en commettre qu\'une seule.' },
    { q: 'Avec un permis provisoire, je peux conduire le samedi à 23 h', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'embouteillage' }, e: 'Interdit la nuit du week-end, de 22 h à 6 h.' },
    { q: 'Avec un permis provisoire, je peux conduire', a: ['Aux Pays-Bas', 'Sur l\'autoroute en Belgique', 'Les deux'], c: 1, img: { photo: 'ring' }, e: 'Le permis provisoire n\'est valable qu\'en Belgique, mais sur toutes les routes, autoroutes comprises.' },
    { q: 'Le permis définitif (format carte) est valable', a: ['5 ans', '10 ans', 'À vie'], c: 1, img: { photo: 'police' }, e: 'Il est valable 10 ans et se renouvelle à la commune.' },
    { q: 'Après combien d\'échecs à l\'examen théorique dois-je suivre 12 heures de cours ?', a: ['1', '2', '3'], c: 1, img: { photo: 'ring2' }, e: 'Après 2 échecs : 12 heures de cours dans une auto-école agréée.' },
    { q: 'Quelle plaque doit être placée à l\'arrière d\'une voiture conduite avec un permis provisoire ?', a: ['Un « L »', 'Un « P »', 'Un « A »'], c: 0, img: { photo: 'embouteillage2' }, e: 'La plaque L (lettre blanche sur fond bleu) est obligatoire.' }
  ]
},
{
  id: 'intro-vehicules', part: 'Intro', num: 0, title: 'Les types de véhicules',
  summary: 'Les mots précis du Code (véhicule automobile, cyclomoteur, speed pedelec…) et ce que permet le permis B.',
  base: ['art:2', 'art:7bis', 'art:11', 'arrêté royal du 23 mars 1998 relatif au permis de conduire'],
  html: `
<p class="chapo">Le Code de la route utilise des mots précis. À l'examen, une question peut porter sur un « véhicule automobile », un « cyclomoteur » ou un « speed pedelec » : il faut savoir exactement de quoi on parle.</p>
<h3>Les mots du Code</h3>
<table class="tbl">
<tr><th>Terme</th><th>Ce que le Code entend</th></tr>
<tr><td><strong>Véhicule à moteur</strong></td><td>Tout véhicule qui a un moteur et avance par ses propres moyens. Les vélos à assistance électrique jusqu'à 25 km/h restent des cycles.</td></tr>
<tr><td><strong>Véhicule automobile</strong></td><td>Véhicule à moteur qui n'est <strong>ni un cyclomoteur, ni une moto</strong>, ni un tricycle ou un quadricycle à moteur : voiture, camionnette, camion, bus, trolleybus.</td></tr>
<tr><td><strong>Cyclomoteur classe A</strong></td><td>Deux ou trois roues, moteur jusqu'à 50 cm³ (ou électrique jusqu'à 4 kW), <strong>25 km/h</strong> au maximum.</td></tr>
<tr><td><strong>Cyclomoteur classe B</strong></td><td>Même moteur, <strong>45 km/h</strong> au maximum.</td></tr>
<tr><td><strong>Speed pedelec</strong></td><td>Vélo à pédales avec assistance jusqu'à <strong>45 km/h</strong>. C'est un <strong>type de cyclomoteur</strong> : casque et plaque obligatoires.</td></tr>
<tr><td><strong>Motocyclette</strong></td><td>Deux-roues à moteur qui ne répond pas à la définition du cyclomoteur (plus rapide ou plus puissant).</td></tr>
<tr><td><strong>Engin de déplacement</strong></td><td>Trottinette électrique, monoroue, gyropode… Motorisé, il roule à 25 km/h au maximum et son conducteur est <strong>assimilé à un cycliste</strong>. Non motorisé et au pas, il est assimilé à un piéton.</td></tr>
<tr><td><strong>Voiture, camionnette</strong></td><td>Une voiture transporte des personnes (8 passagers au maximum en plus du conducteur). Une camionnette transporte des choses, avec une MMA de 3,5 t au maximum.</td></tr>
</table>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Une <strong>moto n'est pas un véhicule automobile</strong> au sens du Code, et un <strong>speed pedelec n'est pas un vélo</strong> : c'est un cyclomoteur.</p>
</div>
<h3>Ce que tu peux conduire avec le permis B</h3>
<div class="regles">
  <div class="regle peut"><h4>Je peux conduire</h4><ul>
    <li>un véhicule dont la <strong>MMA</strong> (masse maximale autorisée) ne dépasse pas <strong>3 500 kg</strong> ;</li>
    <li>avec au maximum <strong>8 places passagers</strong> en plus de la mienne ;</li>
    <li>avec une remorque de <strong>750 kg</strong> de MMA au maximum, ou plus lourde si l'ensemble voiture + remorque ne dépasse pas <strong>3 500 kg</strong> de MMA ;</li>
    <li>un cyclomoteur : le permis B comprend la catégorie <strong>AM</strong>.</li>
  </ul></div>
  <div class="regle interdit"><h4>Il faut un autre permis</h4><ul>
    <li>au-delà de 8 passagers (minibus, bus) : permis D1 ou D ;</li>
    <li>au-delà de 3 500 kg de MMA (camion) : permis C1 ou C ;</li>
    <li>pour une moto : permis A1, A2 ou A.</li>
  </ul></div>
</div>
<p>Il n'existe pas d'âge maximum pour conduire, mais tu dois toujours être en état de conduire et en bonne condition physique.</p>
<div class="retenir"><h4>À retenir</h4>Véhicule automobile : ni cyclomoteur ni moto. Cyclomoteur classe A : 25 km/h ; classe B et speed pedelec : 45 km/h. Engin de déplacement motorisé : comme un cycliste. Permis B : 3 500 kg de MMA et 8 passagers au maximum, remorque de 750 kg ou ensemble de 3 500 kg.</div>
`,
  quiz: [
    { q: 'Un speed pedelec (vélo électrique jusqu\'à 45 km/h) est considéré comme', a: ['Un vélo', 'Un cyclomoteur', 'Une moto'], c: 1, img: { photo: 'rueCyclable' }, e: 'Le speed pedelec (assistance jusqu’à 45 km/h) est un type de cyclomoteur : casque et plaque obligatoires.' },
    { q: 'Un cyclomoteur classe A peut rouler au maximum à', a: ['25 km/h', '45 km/h', '50 km/h'], c: 0, img: { signs: ['D7'] }, e: 'Classe A : 25 km/h ; classe B : 45 km/h.' },
    { q: 'Avec un permis B, je peux conduire une camionnette de 3 500 kg de MMA', a: ['Oui', 'Non'], c: 0, img: { photo: 'camion' }, e: 'Jusqu\'à 3 500 kg de MMA, le permis B suffit.' },
    { q: 'Avec un permis B, combien de passagers puis-je transporter au maximum ?', a: ['4', '8', '16'], c: 1, img: { photo: 'bus' }, e: '8 passagers en plus du conducteur.' }
  ]
},
{
  id: 'a1-chaussee', part: 'A', num: 1, title: 'La chaussée',
  summary: 'Voie publique, chaussée, accotement, trottoir, bord fictif et la règle « tenir sa droite ».',
  base: ['art:2', 'art:9', 'art:15', 'art:16', 'art:75'],
  html: `
<p class="chapo">La voie publique, c'est toute la largeur de la rue, d'une façade à l'autre. Chaque partie a un nom précis et un usage précis : c'est la base de toutes les autres règles.</p>
{{photo:pisteCyclable|La voie publique ne se limite pas à la chaussée : elle comprend aussi les pistes cyclables, les trottoirs et les accotements.}}
<h3>Les mots à connaître</h3>
<table class="tbl">
<tr><th>Terme</th><th>Ce que c'est</th></tr>
<tr><td><strong>Chaussée</strong></td><td>La partie aménagée pour la circulation des véhicules, en général asphaltée ou pavée.</td></tr>
<tr><td><strong>Bande de circulation</strong></td><td>Une partie de la chaussée, souvent délimitée par des lignes, assez large pour une file de voitures.</td></tr>
<tr><td><strong>Accotement</strong></td><td>La partie à côté de la chaussée. <strong>De plain-pied</strong> : au même niveau. <strong>En saillie</strong> : surélevé, avec une bordure.</td></tr>
<tr><td><strong>Trottoir</strong></td><td>La partie aménagée pour les piétons, revêtue en dur, surélevée ou non, et nettement séparée du reste.</td></tr>
<tr><td><strong>Bord fictif</strong></td><td>Une <strong>large ligne blanche continue</strong> tracée sur la chaussée. Au-delà, c'est une <strong>bande de stationnement</strong> (sur autoroute et route pour automobiles : la bande d'arrêt d'urgence).</td></tr>
<tr><td><strong>Carrefour</strong></td><td>Le lieu où deux voies publiques ou plus se rencontrent, avec ou sans feux.</td></tr>
<tr><td><strong>Croiser / dépasser</strong></td><td><strong>Croiser</strong> : rencontrer un usager qui vient en sens inverse. <strong>Dépasser</strong> : passer devant un usager qui roule dans le même sens.</td></tr>
</table>
<h3>Où dois-je rouler ?</h3>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>rouler sur la <strong>chaussée</strong> ;</li>
    <li>me tenir <strong>le plus près possible du bord droit</strong>, à une distance raisonnable des usagers arrêtés ou sur le côté ;</li>
    <li>laisser à ma gauche les îlots, les bornes et les refuges qui canalisent la circulation, sauf signal contraire ;</li>
    <li>reprendre ma place à droite dès que possible.</li>
  </ul></div>
  <div class="regle peut"><h4>Je peux m'écarter de la droite</h4><ul>
    <li>pour <strong>dépasser</strong> ou pour me placer avant de <strong>tourner à gauche</strong> ;</li>
    <li>pour <strong>éviter un obstacle</strong> ;</li>
    <li>quand la circulation se fait <strong>en files</strong>, et dans l'anneau d'un rond-point (je choisis la bande qui convient à ma sortie) ;</li>
    <li>sur une route étroite, pour croiser ou dépasser, rouler sur l'<strong>accotement de plain-pied</strong> sans mettre personne en danger.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>rouler sur un <strong>trottoir</strong> ou un <strong>accotement en saillie</strong> ;</li>
    <li>prendre la chaussée de gauche d'une route à chaussées séparées (terre-plein) ;</li>
    <li>rouler sur la <strong>bande d'arrêt d'urgence</strong> (réservée aux secours et aux dépanneuses en cas d'incident).</li>
  </ul></div>
</div>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Au-delà de la large ligne blanche continue, ce n'est pas un accotement où l'on peut rouler : c'est une <strong>bande de stationnement</strong>, réservée à l'arrêt et au stationnement.</p>
</div>
<h3>Les numéros de route</h3>
<div class="sign-row">{{signcap:F23:A|A : autoroute}}{{signcap:F23:E|E : route européenne}}{{signcap:F23|N : route nationale}}</div>
<div class="retenir"><h4>À retenir</h4>Les véhicules roulent sur la chaussée, le plus près possible du bord droit. On ne roule jamais sur un trottoir ni sur un accotement en saillie. La large ligne blanche continue marque le bord fictif de la chaussée : au-delà, c'est une bande de stationnement. Croiser : en sens inverse ; dépasser : dans le même sens.</div>
`,
  quiz: [
    { q: 'Une large ligne blanche continue est tracée sur le côté droit de la route. Elle indique', a: ['Le bord de la chaussée', 'Une bande pour les tracteurs', 'Une piste cyclable'], c: 0, img: { photo: 'zoneHachuree' }, e: 'C’est le bord fictif de la chaussée. Au-delà de cette ligne, c’est une bande de stationnement (sur autoroute : la bande d’arrêt d’urgence).' },
    { q: 'Un accotement au même niveau que la chaussée s\'appelle', a: ['Accotement en saillie', 'Accotement de plain-pied', 'Trottoir'], c: 1, img: { photo: 'carrefourVillage' }, e: 'De plain-pied = au même niveau.' },
    { q: 'Je peux rouler sur un accotement en saillie pour croiser un camion', a: ['Oui, prudemment', 'Non'], c: 1, img: { photo: 'carrefour2' }, e: 'Jamais sur un accotement en saillie.' },
    { q: '« Croiser » un autre usager, c\'est', a: ['Le rencontrer en sens inverse', 'Le dépasser', 'Traverser un carrefour'], c: 0, img: { photo: 'carrefour3' }, e: 'Croiser : l\'usager vient en face. Dépasser : il roule dans le même sens.' },
    { q: 'Sur une route à double sens de circulation, je roule normalement', a: ['Au milieu de la chaussée', 'Le plus à droite possible', 'Où je veux'], c: 1, img: { photo: 'carrefourRural' }, e: 'Règle de base : tenir sa droite.' }
  ]
},
{
  id: 'a2-bandes', part: 'A', num: 2, title: 'Les bandes de circulation',
  summary: 'Choisir sa bande, les files, la tirette, le couloir de secours, la bande bus, la voie centrale et les lignes au sol.',
  base: ['art:2', 'art:9', 'art:12', 'art:12bis', 'art:16', 'art:72', 'art:73', 'art:75', 'art:77'],
  html: `
<p class="chapo">Sur une chaussée à plusieurs bandes, le choix de ta bande dépend de l'endroit (agglomération ou non) et de la densité de la circulation. Les lignes au sol te disent ce que tu peux franchir.</p>
<h3>Quelle bande choisir ?</h3>
<table class="tbl cmp">
<tr><th>Situation</th><th>Hors agglomération</th><th>En agglomération</th></tr>
<tr><td>Circulation fluide, plusieurs bandes dans ton sens</td><td>La <strong>bande de droite</strong>. Les autres servent à dépasser, puis tu reviens à droite.</td><td>Sur une chaussée à sens unique, ou à 2 bandes au moins dans ton sens : la bande qui convient le mieux à ta <strong>destination</strong>.</td></tr>
<tr><td>Circulation dense</td><td colspan="2">On peut rouler <strong>en files</strong>. Si ta file avance plus vite qu'une autre, ce n'est pas un dépassement.</td></tr>
<tr><td>Anneau d'un rond-point</td><td colspan="2">La bande qui convient le mieux à ta sortie, en respectant les marquages.</td></tr>
</table>
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>céder le passage quand je change de bande ou de file : c'est une manœuvre ;</li>
    <li>former un <strong>couloir de secours</strong> dès qu'une file se forme : sur la bande de gauche, je serre à gauche ; sur toutes les autres bandes, je serre à droite ;</li>
    <li>suivre la direction indiquée par les flèches de sélection de ma bande.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>rester sur la bande de gauche hors agglomération quand la bande de droite est libre ;</li>
    <li>rouler sur la bande d'arrêt d'urgence ;</li>
    <li>rouler, m'arrêter ou stationner sur une zone hachurée.</li>
  </ul></div>
</div>
<p>Les motos peuvent rouler entre deux files arrêtées ou lentes, à <strong>50 km/h au maximum</strong> et sans aller plus de <strong>20 km/h</strong> plus vite qu'elles.</p>
<h3>La tirette (fermeture éclair)</h3>
{{photo:tirette|Quand une bande se termine dans un bouchon, on se rejoint chacun son tour, au bout de la bande.}}
<p>Quand la circulation est <strong>fortement ralentie</strong> et qu'une bande se termine :</p>
<ul>
  <li>les conducteurs de la bande qui disparaît continuent et ne s'insèrent <strong>que juste devant le rétrécissement</strong> ;</li>
  <li>ceux de la bande qui continue laissent passer <strong>un véhicule à tour de rôle</strong> ;</li>
  <li>si la circulation est interrompue à gauche et à droite, on laisse d'abord passer celui de droite, puis celui de gauche.</li>
</ul>
<div class="piege"><h4>Piège à l'examen</h4>
<p>La tirette ne vaut que dans un trafic <strong>fortement ralenti</strong>. Quand la circulation est fluide, passer sur l'autre bande est une manœuvre : tu <strong>cèdes le passage</strong>.</p>
</div>
<h3>La bande bus</h3>
<div class="media-pair">{{signcap:F17|Bande bus}}{{photo:bandeBus|Une bande bus marquée « BUS » au sol.}}</div>
<p>Elle est réservée aux bus et aux usagers indiqués par les panneaux (taxis, cyclistes…). Elle ne fait pas partie de la chaussée. Avec ta voiture, tu peux l'utiliser seulement pour <strong>contourner un obstacle</strong>, pour <strong>changer de direction juste avant un carrefour</strong>, pour la <strong>traverser dans un carrefour</strong> ou pour entrer dans une propriété ou une place de stationnement.</p>
<h3>La chaussée à voie centrale</h3>
<p>Sur certaines routes étroites, deux lignes discontinues faites de paires de traits courts délimitent une <strong>voie centrale</strong> et, de chaque côté, une <strong>bande latérale</strong>.</p>
<ul>
  <li>Tu roules sur la voie centrale. Les bandes latérales ne font pas partie de la chaussée : les cyclistes, les cyclomoteurs classe A et les speed pedelecs y roulent.</li>
  <li>Pour croiser ou dépasser quand la place manque, tu peux emprunter la bande latérale, sans mettre en danger ceux qui s'y trouvent.</li>
  <li>Hors agglomération, la vitesse y est limitée à <strong>70 km/h</strong>.</li>
</ul>
<h3>Les lignes au sol</h3>
{{photo:zoneHachuree|Zone hachurée : interdit d'y rouler, de s'y arrêter et d'y stationner.}}
<table class="tbl">
<tr><th>Marque</th><th>Signification</th></tr>
<tr><td><span class="line-demo dashed"></span> Ligne discontinue</td><td>Tu peux la franchir pour dépasser, tourner, faire demi-tour ou changer de bande. Des traits plus courts et plus serrés annoncent une ligne continue.</td></tr>
<tr><td><span class="line-demo solid"></span> Ligne continue</td><td>Interdit de la franchir. Interdit aussi de rouler à sa gauche quand elle sépare les deux sens.</td></tr>
<tr><td><span class="line-demo mixed"></span> Ligne double (continue + discontinue)</td><td>Tu suis la ligne de ton côté. Après un dépassement, tu peux la refranchir pour reprendre ta place.</td></tr>
<tr><td>Zone hachurée (lignes obliques)</td><td>Interdit d'y rouler, de s'y arrêter et d'y stationner.</td></tr>
<tr><td>Flèches de sélection</td><td>Dans une bande marquée d'une flèche, tu dois suivre la direction indiquée.</td></tr>
<tr><td>Marques orange</td><td>Marques provisoires de chantier : elles ont la même valeur que les marques blanches.</td></tr>
<tr><td>Ligne jaune discontinue sur la bordure</td><td>Stationnement interdit le long de cette ligne.</td></tr>
</table>
<div class="retenir"><h4>À retenir</h4>Hors agglomération : la bande de droite, les autres servent à dépasser. En agglomération : la bande qui convient à ta destination. Changer de bande, c'est céder le passage. Bande qui se termine dans un bouchon : tirette juste devant le rétrécissement. File : couloir de secours. On ne roule jamais sur une zone hachurée.</div>
`,
  quiz: [
    { q: 'Chaussée à deux bandes dans mon sens, circulation fluide, hors agglomération. Je reste sur la bande de gauche', a: ['Oui', 'Seulement si personne ne veut me dépasser', 'Non, je reviens à droite'], c: 2, img: { photo: 'autorouteBandes' }, e: 'Hors agglomération, la bande de droite est obligatoire sauf pour dépasser.' },
    { q: 'Embouteillage sur une route à 3 bandes. Je suis sur la bande de gauche. Je me serre', a: ['À gauche', 'À droite', 'Je reste au milieu'], c: 0, g: true, img: { photo: 'embouteillage' }, e: 'Bande de gauche : à gauche. Toutes les autres bandes : à droite. Ainsi se forme le couloir de secours.' },
    { q: 'Trafic fortement ralenti, ma bande se termine. Je dois m\'insérer', a: ['Le plus tôt possible', 'Juste avant le rétrécissement, en tirette', 'Seulement quand la bande de gauche est vide'], c: 1, img: { photo: 'tirette' }, e: 'Principe de la tirette : continuer jusqu\'au bout et s\'insérer un par un.' },
    { q: 'Au milieu de la chaussée, la ligne est double : discontinue de mon côté, continue de l’autre côté. Je peux la franchir pour dépasser', a: ['Oui', 'Non'], c: 0, img: { photo: 'ligneContinue' }, e: 'La ligne de mon côté est discontinue : je peux la franchir.' },
    { q: 'Au milieu de la chaussée, la ligne est double : continue de mon côté, discontinue de l’autre côté. Je peux la franchir pour dépasser', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'ligneContinue' }, e: 'La ligne de mon côté est continue : interdit de la franchir.' },
    { q: 'Je peux rouler sur une zone hachurée', a: ['Oui, si personne n\'arrive', 'Non'], c: 1, img: { photo: 'zoneHachuree' }, e: 'On ne roule pas et on ne s\'arrête pas sur les zones hachurées.' }
  ]
},
{
  id: 'a3-cyclistes', part: 'A', num: 3, title: 'Piste cyclable, zone cyclable et passage pour cyclistes',
  summary: 'Où roulent les cyclistes, la zone cyclable, et comment les dépasser en sécurité.',
  base: ['art:9', 'art:22novies', 'art:24', 'art:40ter', 'art:43', 'art:74'],
  html: `
<p class="chapo">Les cyclistes sont des usagers vulnérables : pas de carrosserie pour les protéger. Le Code leur réserve des espaces et impose aux automobilistes des règles précises pour les respecter.</p>
<h3>La piste cyclable</h3>
<div class="sign-row">{{signcap:D7|D7 : piste cyclable obligatoire}}{{signcap:D9|D9 : piétons et cyclistes séparés}}{{signcap:D10|D10 : chemin partagé piétons et cyclistes}}</div>
<p>Une piste cyclable est indiquée par un panneau D7 ou par deux lignes blanches discontinues parallèles, trop proches pour laisser passer une voiture. Elle est souvent colorée en rouge ou en ocre.</p>
<ul>
  <li>Les cyclistes et les cyclomoteurs classe A doivent la suivre si elle se trouve à leur droite.</li>
  <li>Les cyclomoteurs classe B et les speed pedelecs : là où la vitesse est limitée à plus de 50 km/h, ils doivent la prendre ; à 50 km/h ou moins, ils peuvent la prendre.</li>
</ul>
<div class="regles">
  <div class="regle interdit"><h4>Interdit à ma voiture</h4><ul>
    <li>rouler sur une piste cyclable ;</li>
    <li>s'y arrêter, même quelques secondes, ou y stationner ;</li>
    <li>s'arrêter ou stationner sur un passage pour cyclistes et <strong>à moins de 5 m avant</strong>.</li>
  </ul></div>
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>céder le passage aux cyclistes quand je traverse la piste pour entrer dans une propriété, en sortir ou tourner ;</li>
    <li>en tournant à droite, regarder dans le rétroviseur et l'angle mort : le cycliste qui continue tout droit garde la priorité ;</li>
    <li>approcher d'un passage pour cyclistes à allure modérée.</li>
  </ul></div>
</div>
<h3>Dépasser un cycliste</h3>
<table class="tbl cmp">
<tr><th>Distance latérale minimale</th><th>{{signsm:F1}}En agglomération</th><th>{{signsm:F3}}Hors agglomération</th></tr>
<tr><td>Entre ta voiture et le cycliste (même sur une piste cyclable)</td><td class="num">1 m</td><td class="num">1,5 m</td></tr>
</table>
<ul>
  <li>Sur la chaussée, les cyclistes peuvent rouler <strong>à deux de front</strong>, sauf si le croisement devient impossible.</li>
  <li>Hors agglomération, ils doivent se mettre <strong>en file dès qu'un véhicule arrive par derrière</strong>.</li>
  <li>Les enfants de <strong>moins de 10 ans</strong> peuvent rouler à vélo sur le trottoir.</li>
  <li>Redouble de prudence avec les enfants et les personnes âgées à vélo.</li>
</ul>
<h3>La zone cyclable</h3>
<div class="media-pair">{{signcap:F111|F111 : zone cyclable}}<div><ul>
  <li>Les cyclistes peuvent utiliser toute la largeur de la chaussée, ou la moitié droite si elle est à double sens.</li>
  <li>Les voitures peuvent y rouler, mais <strong>ne peuvent pas dépasser les cyclistes</strong>.</li>
  <li>Vitesse maximale : <strong>30 km/h</strong>. Les anciens panneaux « Rue cyclable » restent valables jusqu'en 2035.</li>
</ul></div></div>
<h3>Le sas vélo et le sens unique limité</h3>
<p>Aux feux, il y a parfois deux lignes d'arrêt : tu t'arrêtes à la première ; l'espace devant, le <strong>sas</strong>, est réservé aux cyclistes et aux cyclomoteurs à deux roues. Dans certaines rues à sens unique, le panneau additionnel « excepté cyclistes » sous le sens interdit autorise les vélos à rouler en sens inverse : attends-toi à les croiser.</p>
<div class="retenir"><h4>À retenir</h4>Piste cyclable : ni rouler, ni s'arrêter, ni stationner. En tournant à droite, le cycliste qui va tout droit est prioritaire. Dépasser un vélo : au moins 1 m en agglomération, 1,5 m hors agglomération. Zone cyclable : 30 km/h et on ne dépasse pas les cyclistes. Hors agglomération, les cyclistes se mettent en file quand un véhicule arrive par derrière.</div>
`,
  quiz: [
    { q: 'Je veux tourner à droite. Un cycliste roule tout droit sur la piste cyclable à ma droite. Je dois lui céder le passage', a: ['Oui', 'Non'], c: 0, g: true, img: { photo: 'pisteCyclable' }, e: 'Le cycliste qui continue tout droit garde la priorité quand tu tournes.' },
    { q: 'Dans une zone cyclable, je peux dépasser un cycliste', a: ['Oui, à 1 m', 'Non'], c: 1, img: { signs: ['F111'] }, e: 'Dans une zone cyclable (anciennement « rue cyclable »), les véhicules à moteur ne peuvent pas dépasser les cyclistes.' },
    { q: 'La vitesse maximale dans une zone cyclable est', a: ['20 km/h', '30 km/h', '50 km/h'], c: 1, img: { signs: ['F111'] }, e: 'Dans une zone cyclable : 30 km/h maximum.' },
    { q: 'En agglomération, je dépasse un cycliste. Je garde une distance latérale d\'au moins', a: ['50 cm', '1 mètre', '2 mètres'], c: 1, g: true, img: { photo: 'rueCyclable' }, e: 'Au moins 1 m en agglomération (1,5 m hors agglomération).' },
    { q: 'Hors agglomération, je dépasse un cycliste. Je garde une distance latérale d\'au moins', a: ['1 mètre', '1,5 mètre', '3 mètres'], c: 1, g: true, img: { photo: 'pisteCyclable' }, e: 'Au moins 1,5 m hors agglomération.' },
    { q: 'Je peux m\'arrêter quelques secondes sur la piste cyclable pour déposer un passager', a: ['Oui', 'Non'], c: 1, img: { signs: ['D9'] }, e: 'Ni arrêt ni stationnement sur une piste cyclable.' },
    { q: 'Au feu, un sas pour cyclistes est marqué entre deux lignes d’arrêt. Le feu est rouge. Je m’arrête', a: ['À la première ligne, avant le sas', 'À la deuxième ligne, dans le sas'], c: 0, g: true, img: { photo: 'feuRouge' }, e: 'L\'espace entre les deux lignes (le sas) est réservé aux cyclistes.' }
  ]
},
{
  id: 'a4-autoroute', part: 'A', num: 4, title: 'L\'autoroute',
  summary: 'Qui peut y rouler, vitesse, entrée et sortie, interdictions et que faire en cas de panne.',
  base: ['art:9', 'art:11', 'art:21', 'art:49', 'art:51'],
  html: `
<div class="sign-row">{{signcap:F5|F5 : début d'autoroute}}{{signcap:F7|F7 : fin d'autoroute}}</div>
<p class="chapo">L'autoroute est la route la plus sûre, à condition d'en respecter les règles strictes : on y roule vite, dans un seul sens, et la moindre erreur peut avoir des conséquences graves.</p>
<h3>Qui peut y rouler ?</h3>
<p>Seulement les véhicules à moteur capables de rouler à <strong>70 km/h au moins en palier</strong>. Sont interdits : les piétons, les cyclistes, les cyclomoteurs, les cavaliers, les véhicules agricoles, les quadricycles sans habitacle et les véhicules remorqués avec une attache de fortune. On n'entre et on ne sort qu'aux endroits prévus.</p>
<h3>Vitesse et bandes</h3>
<ul>
  <li>Vitesse maximale : <strong>120 km/h</strong>, sauf panneau. Vitesse minimale : <strong>70 km/h</strong>, sauf si un panneau indique moins ou si la circulation ou la météo t'obligent à ralentir.</li>
  <li>Tu roules sur la <strong>bande de droite</strong> ; les autres servent à dépasser. Quand la circulation est dense, on peut rouler en files.</li>
  <li>Avec <strong>3 bandes ou plus</strong>, les bus, les autocars et les véhicules de plus de 3,5 t n'utilisent que les <strong>deux bandes de droite</strong>.</li>
</ul>
{{photo:autorouteBandes|Sur l'autoroute, tu roules sur la bande de droite ; les autres servent à dépasser.}}
<h3>Entrer et sortir</h3>
{{photo:insertion|Bretelle d'accès : prends de la vitesse sur la bande d'accélération et cède le passage à ceux qui roulent déjà sur l'autoroute.}}
<div class="regles">
  <div class="regle doit"><h4>Je dois</h4><ul>
    <li>à l'entrée, prendre de la vitesse sur la bande d'accélération, puis m'insérer en <strong>cédant le passage</strong> aux véhicules qui roulent déjà sur l'autoroute ;</li>
    <li>pour sortir, me placer tôt à droite, mettre mon clignotant et ralentir sur la bande de décélération ;</li>
    <li>si j'ai raté ma sortie, <strong>continuer jusqu'à la suivante</strong>.</li>
  </ul></div>
  <div class="regle interdit"><h4>Interdit sur l'autoroute</h4><ul>
    <li>faire <strong>marche arrière</strong>, faire <strong>demi-tour</strong> ou rouler à contresens ;</li>
    <li>emprunter les <strong>raccordements transversaux</strong> du terre-plein central ;</li>
    <li>m'arrêter ou stationner ailleurs que sur les aires prévues (sauf panne) ;</li>
    <li>rouler sur la bande d'arrêt d'urgence ;</li>
    <li>remorquer un véhicule avec une <strong>attache de fortune</strong> (corde, câble) ;</li>
    <li>traverser l'autoroute à pied.</li>
  </ul></div>
</div>
<h3>En cas de panne</h3>
<ol>
  <li>Range-toi le plus à droite possible, de préférence sur la bande d'arrêt d'urgence, et allume les <strong>feux de détresse</strong>.</li>
  <li>Enfile la <strong>veste de sécurité rétroréfléchissante</strong> avant de sortir de la voiture : c'est obligatoire.</li>
  <li>Place le <strong>triangle de danger</strong> à <strong>100 m au moins</strong> derrière la voiture, visible à environ 50 m (30 m sur les autres routes).</li>
  <li>Mettez-vous tous en sécurité derrière la glissière, puis appelle les secours ou un dépanneur. La borne d'appel indique ta position exacte.</li>
</ol>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Sortie ratée : <strong>jamais de marche arrière</strong>, même sur la bande d'arrêt d'urgence. Tu continues jusqu'à la sortie suivante.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Sur autoroute : 120 km/h au maximum, 70 km/h au minimum. On roule à droite et on cède le passage en s'insérant. Ni marche arrière, ni demi-tour, ni remorquage avec une corde. En panne : feux de détresse, veste de sécurité, triangle à 100 m au moins.</div>
`,
  quiz: [
    { q: 'Sur autoroute, la vitesse maximale pour une voiture est', a: ['110 km/h', '120 km/h', '130 km/h'], c: 1, img: { signs: ['F5'] }, e: '120 km/h.' },
    { q: 'J\'ai raté ma sortie d\'autoroute', a: ['Je recule sur la bande d\'arrêt d\'urgence', 'Je fais demi-tour par un raccordement transversal', 'Je continue jusqu\'à la sortie suivante'], c: 2, g: true, img: { photo: 'autorouteNuit' }, e: 'Marche arrière et demi-tour sont interdits sur l\'autoroute.' },
    { q: 'Panne sur autoroute. Je place le triangle de danger à au moins', a: ['30 m', '50 m', '100 m'], c: 2, img: { photo: 'triangle' }, e: 'Au moins 100 m sur autoroute (30 m sur les autres routes, y compris la route pour automobiles), visible à environ 50 m.' },
    { q: 'Un cyclomoteur peut rouler sur l\'autoroute', a: ['Oui, sur la bande d\'arrêt d\'urgence', 'Non'], c: 1, img: { signs: ['F5'] }, e: 'Les cyclomoteurs sont interdits sur l\'autoroute.' },
    { q: 'Je m\'insère sur l\'autoroute depuis la bande d\'accélération', a: ['J\'ai priorité', 'Je dois céder le passage'], c: 1, g: true, img: { photo: 'insertion' }, e: 'S\'insérer est une manœuvre : tu laisses passer les véhicules qui sont déjà sur l\'autoroute.' },
    { q: 'Je peux utiliser la borne d\'appel d\'urgence pour une simple panne', a: ['Oui', 'Non'], c: 0, img: { photo: 'triangle' }, e: 'Oui, la borne sert aussi à appeler un dépanneur.' }
  ]
},
{
  id: 'a5-route-auto', part: 'A', num: 5, title: 'La route pour automobiles',
  summary: 'Une route réservée aux véhicules à moteur : ce qui est pareil que sur l’autoroute et ce qui change.',
  base: ['art:2', 'art:11', 'art:21', 'art:22', 'art:51'],
  html: `
<div class="sign-row">{{signcap:F9|F9 : route pour automobiles}}{{signcap:F11|F11 : fin de route pour automobiles}}</div>
<p class="chapo">La route pour automobiles ressemble à l'autoroute, mais ce n'en est pas une : elle peut avoir des carrefours, et la vitesse y est celle d'une route ordinaire.</p>
<h3>Ce qui est pareil que sur l'autoroute</h3>
<div class="regles">
  <div class="regle interdit"><h4>Interdit</h4><ul>
    <li>l'accès aux piétons, cyclistes, cyclomoteurs, véhicules agricoles et quadricycles sans habitacle ;</li>
    <li>la marche arrière, le demi-tour et les raccordements transversaux ;</li>
    <li>l'arrêt et le stationnement en dehors des aires prévues (sauf panne) ;</li>
    <li>le remorquage avec une attache de fortune.</li>
  </ul></div>
  <div class="regle doit"><h4>En cas de panne</h4><ul>
    <li>enfiler la <strong>veste de sécurité rétroréfléchissante</strong> avant de sortir du véhicule ;</li>
    <li>placer le triangle de danger à <strong>30 m au moins</strong> (les 100 m ne valent que sur l'autoroute), visible à environ 50 m.</li>
  </ul></div>
</div>
<h3>Les différences avec l'autoroute</h3>
<table class="tbl">
<tr><th></th><th>{{signsm:F5}}Autoroute</th><th>{{signsm:F9}}Route pour automobiles</th></tr>
<tr><td>Vitesse maximale</td><td class="num">120</td><td>Celle d'une route ordinaire hors agglomération : <strong>90</strong> en Wallonie, <strong>70</strong> en Flandre et à Bruxelles ; <strong>120</strong> si 2×2 bandes séparées par un terre-plein</td></tr>
<tr><td>Vitesse minimale</td><td class="num">70</td><td>Aucune</td></tr>
<tr><td>Véhicules lents (moins de 70 km/h)</td><td>Interdits</td><td>Admis s'ils ne font pas partie des véhicules interdits</td></tr>
<tr><td>Carrefours</td><td>Non, des échangeurs</td><td>Possibles, avec feux ou panneaux de priorité</td></tr>
<tr><td>Triangle en cas de panne</td><td>100 m au moins</td><td>30 m au moins</td></tr>
</table>
<div class="piege"><h4>Piège à l'examen</h4>
<p>Il n'y a <strong>pas de vitesse minimale</strong> sur une route pour automobiles, et pas de 120 km/h automatique : en Wallonie, c'est 90 km/h sauf sur une route à 2×2 bandes séparées par un terre-plein.</p>
</div>
<div class="retenir"><h4>À retenir</h4>Route pour automobiles : réservée aux véhicules à moteur, sans demi-tour ni marche arrière. Sa vitesse est celle d'une route ordinaire et il n'y a pas de minimum. En panne : veste de sécurité et triangle à 30 m au moins.</div>
`,
  quiz: [
    { q: 'Ce panneau indique', a: ['Une autoroute', 'Une route pour automobiles', 'Un parking'], c: 1, img: { signs: ['F9'] }, e: 'F9 : route pour automobiles.' },
    { q: 'Sur une route pour automobiles, je dois rouler à au moins 70 km/h', a: ['Oui', 'Non'], c: 1, img: { signs: ['F9'] }, e: 'Il n\'y a pas de vitesse minimale sur une route pour automobiles.' },
    { q: 'Je peux faire demi-tour sur une route pour automobiles', a: ['Oui, si personne n\'arrive', 'Non'], c: 1, g: true, img: { photo: 'autorouteBandes' }, e: 'Demi-tour et marche arrière sont interdits.' },
    { q: 'Les cyclistes peuvent emprunter une route pour automobiles', a: ['Oui', 'Non'], c: 1, img: { photo: 'ring' }, e: 'Elle est réservée aux véhicules à moteur.' }
  ]
},
{
  id: 'a6-endroits', part: 'A', num: 6, title: 'Endroits particuliers',
  summary: 'Agglomération, zone 30, zone résidentielle, zone piétonne, site spécial franchissable et ralentisseurs.',
  base: ['art:2', 'art:11', 'art:17', 'art:22bis', 'art:22ter', 'art:22quater', 'art:22quinquies', 'art:22sexies', 'art:24', 'art:72'],
  html: `
<p class="chapo">Certains panneaux changent les règles dans toute une zone, et pas seulement jusqu'au prochain carrefour. Il faut savoir les reconnaître et retenir ce qu'ils imposent.</p>
<h3>L'agglomération</h3>
{{photo:agglo|Entrée d'agglomération au Rœulx (Hainaut) : à partir de ce panneau, 50 km/h maximum, sauf autre signal. Le B17 au-dessus annonce la priorité de droite.}}
<div class="sign-row">{{signcap:F1|F1 : début d'agglomération}}{{signcap:F3|F3 : fin d'agglomération}}</div>
<p>Le panneau blanc avec le nom de la localité marque le début de l'agglomération : <strong>50 km/h</strong> au maximum (<strong>30 km/h</strong> par défaut dans la Région de Bruxelles-Capitale), sauf autre signal. Seul ce panneau compte : un autre panneau qui indique simplement le nom ou la limite d'une commune ne change pas la vitesse.</p>
<h3>Les zones et leurs règles</h3>
<table class="tbl">
<tr><th>Zone</th><th>Ce qui change</th></tr>
<tr><td>{{signsm:F4a}}<strong>Zone 30</strong> (F4a, fin F4b)</td><td>30 km/h dans <strong>toute la zone</strong>, même après les carrefours, jusqu'au panneau de fin. Aux abords des écoles, elle peut ne valoir qu'à certaines heures (panneau additionnel ou à message variable).</td></tr>
<tr><td>{{signsm:F12a}}<strong>Zone résidentielle, zone de rencontre</strong> (F12a, fin F12b)</td><td>20 km/h. Les piétons peuvent utiliser toute la largeur de la voie et les jeux sont autorisés. Stationnement seulement aux emplacements marqués d'un « P » ou autorisés par un panneau, à droite ou à gauche.</td></tr>
<tr><td>{{signsm:F103}}<strong>Zone piétonne</strong> (F103, fin F105)</td><td>Réservée aux piétons. Seuls certains véhicules peuvent y entrer (secours, transports en commun, riverains dont le garage s'y trouve, livraisons si un panneau l'autorise…), <strong>au pas</strong>.</td></tr>
<tr><td>{{signsm:F99a}}<strong>Chemin réservé</strong> (F99a, fin F101a)</td><td>Réservé aux usagers dessinés sur le panneau (piétons, cyclistes, cavaliers…). Les autres n'y ont pas accès.</td></tr>
</table>
<div class="regles">
  <div class="regle doit"><h4>Dans une zone résidentielle, je dois</h4><ul>
    <li>rouler à 20 km/h au maximum ;</li>
    <li>ne pas mettre en danger ni gêner les piétons, et m'arrêter au besoin ;</li>
    <li>redoubler de prudence en présence d'enfants.</li>
  </ul></div>
</div>
<h3>Le site spécial franchissable</h3>
<p>C'est un espace réservé aux trams et aux bus, délimité par le signal F18 et de larges lignes blanches continues ou des carrés blancs. Il ne fait pas partie de la chaussée. Tu peux le <strong>traverser dans un carrefour</strong>, ou l'emprunter pour <strong>contourner un obstacle</strong>, mais pas y rouler dans le sens de la longueur. Les feux à barres blanches s'adressent aux trams et aux bus.</p>
<h3>Les dispositifs surélevés (ralentisseurs)</h3>
<div class="sign-row">{{signcap:A14|A14 : dispositif surélevé}}{{signcap:F87|F87 : emplacement du dispositif}}</div>
<ul>
  <li>Tu t'en approches à allure modérée et tu le franchis à <strong>30 km/h au maximum</strong>.</li>
  <li>Il est <strong>interdit de dépasser</strong> sur un dispositif surélevé, et d'y <strong>s'arrêter</strong> ou d'y stationner.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Agglomération : 50 km/h (30 km/h à Bruxelles). Zone 30 : 30 km/h jusqu'au panneau de fin de zone. Zone résidentielle ou de rencontre : 20 km/h, piétons sur toute la largeur. Zone piétonne : seulement les véhicules autorisés, au pas. Ralentisseur : 30 km/h au maximum, ni dépassement ni arrêt.</div>
`,
  quiz: [
    { q: 'Après ce panneau, ma vitesse est limitée à', a: ['20 km/h', '30 km/h', '50 km/h'], c: 0, g: true, img: { signs: ['F12a'] }, e: 'Zone résidentielle : 20 km/h.' },
    { q: 'Après ce panneau d’entrée d’agglomération (ici au Rœulx, en Wallonie), sauf autre signal, ma vitesse maximale est', a: ['30 km/h', '50 km/h', '70 km/h'], c: 1, img: { photo: 'agglo' }, e: 'Début d\'agglomération : 50 km/h sauf signal contraire (30 km/h par défaut dans la Région de Bruxelles-Capitale).' },
    { q: 'La limitation à 30 km/h est valable', a: ['Jusqu\'au prochain carrefour', 'Jusqu\'au panneau de fin de zone'], c: 1, img: { signs: ['F4a'] }, e: 'Dans une zone, la limite vaut jusqu\'à la sortie de la zone.' },
    { q: 'Dans une zone résidentielle, je peux stationner', a: ['Partout sur la chaussée', 'Seulement aux endroits marqués', 'Uniquement sur le trottoir'], c: 1, img: { signs: ['F12a'] }, e: 'Stationnement interdit sauf aux emplacements indiqués.' },
    { q: 'Autorisé à entrer dans une zone piétonne, je roule', a: ['À 20 km/h', 'À l\'allure du pas', 'À 30 km/h'], c: 1, g: true, img: { signs: ['F103'] }, e: 'À l\'allure du pas et sans gêner les piétons.' },
    { q: 'Dans la Région de Bruxelles-Capitale, la vitesse par défaut en agglomération est de', a: ['30 km/h', '50 km/h'], c: 0, img: { photo: 'zebraVille' }, e: 'Depuis 2021, Bruxelles est une « ville 30 » : 30 km/h sauf indication contraire.' }
  ]
}
);
