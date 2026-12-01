/* Cours – Introduction et partie A (La voie publique) */
window.COURSE = window.COURSE || [];
window.COURSE.push(
{
  id: 'intro-permis', part: 'Intro', num: 0, title: 'Le permis de conduire B',
  summary: 'Les étapes pour obtenir ton permis : examen théorique, permis provisoire, examen pratique.',
  html: `
<p>Pour conduire une voiture en Belgique, il faut un <strong>permis de conduire de catégorie B</strong>. Tu l'obtiens en trois grandes étapes.</p>
<div class="steps">
  <div class="step"><span>1</span><h4>Examen théorique</h4><p>Dès <strong>17 ans</strong>, dans un centre d'examen agréé (en Wallonie et à Bruxelles : centres GOCA).</p></div>
  <div class="step"><span>2</span><h4>Permis provisoire</h4><p>Tu apprends à conduire avec un <strong>guide</strong> ou une <strong>auto-école</strong>.</p></div>
  <div class="step"><span>3</span><h4>Examen pratique</h4><p>Dès <strong>18 ans</strong>. Si tu réussis, tu reçois ton permis définitif.</p></div>
</div>
<h3>L'examen théorique</h3>
<ul>
  <li><strong>50 questions</strong> à choix multiples, sur écran.</li>
  <li>Pour réussir, il faut au moins <strong>41 points sur 50</strong>.</li>
  <li>Une erreur normale coûte <strong>1 point</strong>. Une <strong>faute grave</strong> (erreur dangereuse) coûte <strong>5 points</strong>.</li>
  <li>Tu ne peux donc faire qu'<strong>une seule faute grave</strong> au maximum (et alors au plus 4 petites erreurs).</li>
  <li>Le document de réussite est valable <strong>3 ans</strong>.</li>
  <li>Après <strong>2 échecs</strong>, tu dois suivre <strong>12 heures de cours</strong> théoriques dans une auto-école agréée.</li>
</ul>
<div class="info"><strong>Nouveauté 2026 :</strong> depuis le 1<sup>er</sup> janvier 2026, la théorie et la pratique doivent être suivies dans la <strong>même région</strong>. Le format de l'examen ne change pas : toujours 50 questions et 41/50 pour réussir.</div>
<h3>Le permis provisoire</h3>
<table class="tbl">
<tr><th></th><th>Avec guide (36 mois)</th><th>Sans guide (18 mois)</th></tr>
<tr><td>Âge minimum</td><td>17 ans</td><td>18 ans</td></tr>
<tr><td>Condition</td><td>Un guide qui a son permis B depuis plusieurs années et sans déchéance récente</td><td>20 heures de cours pratiques à l'auto-école + attestation</td></tr>
<tr><td>Accompagnement</td><td>Le guide est toujours à côté de toi</td><td>Tu peux conduire seul</td></tr>
</table>
<p>Avec un permis provisoire :</p>
<ul>
  <li>tu dois mettre la plaque <strong>« L »</strong> à l'arrière de la voiture ;</li>
  <li>tu peux rouler partout <strong>en Belgique</strong>, aussi sur l'autoroute, mais <strong>pas à l'étranger</strong> ;</li>
  <li>tu ne peux <strong>pas conduire la nuit du week-end et des jours fériés</strong>, de <strong>22 h à 6 h</strong> : nuits du vendredi au samedi, du samedi au dimanche, du dimanche au lundi, la veille d'un jour férié et la nuit du jour férié.</li>
</ul>
<h3>L'examen pratique et le permis définitif</h3>
<ul>
  <li>Après 2 échecs à l'examen pratique, il faut suivre <strong>6 heures</strong> de cours à l'auto-école.</li>
  <li>Le permis définitif a le format d'une carte bancaire et est valable <strong>10 ans</strong>. Tu le renouvelles à la commune, sans repasser d'examen.</li>
  <li>Depuis le 1<sup>er</sup> juillet 2026, une <strong>infraction grave</strong> commise avec un permis provisoire est traitée comme pour un conducteur débutant : le juge peut retirer le droit de conduire et obliger à repasser les examens.</li>
</ul>
<h3>Les documents à avoir sur soi</h3>
<ul>
  <li>ton <strong>permis de conduire</strong> (une photocopie ne suffit pas) et ta <strong>carte d'identité</strong> ;</li>
  <li>le <strong>certificat d'immatriculation</strong> du véhicule ;</li>
  <li>l'<strong>attestation d'assurance</strong> ;</li>
  <li>le <strong>certificat de contrôle technique</strong> (première visite quand la voiture a 4 ans) ;</li>
  <li>le <strong>certificat de conformité</strong> : il est délivré par le <strong>constructeur</strong> et prouve que la voiture respecte les règles techniques.</li>
</ul>
<div class="attention">Si un médecin te déclare <strong>inapte à conduire</strong>, tu ne peux plus conduire et tu dois remettre ton permis à la commune <strong>dans les 4 jours ouvrables</strong>.</div>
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
  summary: 'Voiture, cyclomoteur, moto, speed pedelec, trottinette : savoir qui est qui.',
  html: `
<p>Le code de la route utilise des mots précis. Pour bien répondre aux questions, il faut savoir de quel véhicule on parle.</p>
<table class="tbl">
<tr><th>Véhicule</th><th>Ce qu'il faut savoir</th></tr>
<tr><td><strong>Véhicule à moteur</strong></td><td>Tout véhicule avec un moteur, sauf les vélos électriques à assistance (max 25 km/h).</td></tr>
<tr><td><strong>Véhicule automobile</strong></td><td>Véhicule à moteur qui peut rouler à plus de 45 km/h (voiture, camion, moto...).</td></tr>
<tr><td><strong>Voiture</strong></td><td>Transporte des personnes, au maximum <strong>8 passagers</strong> en plus du conducteur.</td></tr>
<tr><td><strong>Camionnette</strong></td><td>Transporte des choses, MMA jusqu'à 3,5 t : permis B suffit.</td></tr>
<tr><td><strong>Cyclomoteur classe A</strong></td><td>Vitesse max <strong>25 km/h</strong>.</td></tr>
<tr><td><strong>Cyclomoteur classe B</strong></td><td>Vitesse max <strong>45 km/h</strong> (moteur jusqu'à 50 cm³ ou électrique).</td></tr>
<tr><td><strong>Speed pedelec</strong></td><td>Vélo électrique rapide jusqu'à <strong>45 km/h</strong> : c'est un cyclomoteur (classe P). Casque et plaque obligatoires.</td></tr>
<tr><td><strong>Motocyclette</strong></td><td>Deux-roues motorisé qui dépasse 45 km/h ou 50 cm³.</td></tr>
<tr><td><strong>Engin de déplacement</strong></td><td>Trottinette électrique, monoroue... max <strong>25 km/h</strong>. Le conducteur suit en général les règles des cyclistes.</td></tr>
</table>
<h3>Ce que tu peux conduire avec le permis B</h3>
<ul>
  <li>des véhicules dont la <strong>MMA</strong> (masse maximale autorisée) ne dépasse pas <strong>3 500 kg</strong> ;</li>
  <li>avec au maximum <strong>8 places passagers</strong> en plus du conducteur ;</li>
  <li>avec une <strong>remorque de 750 kg</strong> de MMA au maximum, ou une remorque plus lourde si l'ensemble (voiture + remorque) ne dépasse pas 3 500 kg ;</li>
  <li>le permis B donne aussi le droit de conduire un cyclomoteur (catégorie AM).</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Permis B = <strong>3,5 tonnes</strong> et <strong>8 passagers</strong> maximum. Il n'y a <strong>pas d'âge maximum</strong> pour conduire, mais il faut toujours être en bonne condition physique.</div>
`,
  quiz: [
    { q: 'Un speed pedelec (vélo électrique jusqu\'à 45 km/h) est considéré comme', a: ['Un vélo', 'Un cyclomoteur', 'Une moto'], c: 1, img: { photo: 'rueCyclable' }, e: 'Il est assimilé à un cyclomoteur (classe P).' },
    { q: 'Un cyclomoteur classe A peut rouler au maximum à', a: ['25 km/h', '45 km/h', '50 km/h'], c: 0, img: { signs: ['D7'] }, e: 'Classe A : 25 km/h ; classe B : 45 km/h.' },
    { q: 'Avec un permis B, je peux conduire une camionnette de 3 500 kg de MMA', a: ['Oui', 'Non'], c: 0, img: { photo: 'camion' }, e: 'Jusqu\'à 3 500 kg de MMA, le permis B suffit.' },
    { q: 'Avec un permis B, combien de passagers puis-je transporter au maximum ?', a: ['4', '8', '16'], c: 1, img: { photo: 'bus' }, e: '8 passagers en plus du conducteur.' }
  ]
},
{
  id: 'a1-chaussee', part: 'A', num: 1, title: 'La chaussée',
  summary: 'Voie publique, chaussée, accotement, trottoir et la règle « tenir sa droite ».',
  html: `
<p>La <strong>voie publique</strong>, c'est toute la route, d'une façade à l'autre : la chaussée, les accotements, les trottoirs, les pistes cyclables...</p>
{{photo:pisteCyclable|La voie publique, ce n’est pas que la chaussée : elle comprend aussi les pistes cyclables, les trottoirs et les accotements.}}
<h3>Les mots à connaître</h3>
<ul>
  <li><strong>Chaussée</strong> : la partie aménagée pour la circulation des véhicules (en général asphaltée ou pavée).</li>
  <li><strong>Accotement</strong> : la partie à côté de la chaussée. Il peut être <strong>de plain-pied</strong> (au même niveau que la chaussée) ou <strong>en saillie</strong> (surélevé, avec une bordure).</li>
  <li><strong>Trottoir</strong> : partie réservée aux piétons, en général surélevée et revêtue.</li>
  <li><strong>Bord fictif</strong> : une <strong>large ligne blanche continue</strong> peut indiquer le bord de la chaussée. Ce qui se trouve à droite de cette ligne est un accotement.</li>
  <li><strong>Carrefour</strong> : endroit où deux voies publiques ou plus se rejoignent.</li>
  <li><strong>Croiser</strong> = rencontrer un usager qui vient <strong>en sens inverse</strong>. <strong>Dépasser</strong> = passer devant un usager qui roule <strong>dans le même sens</strong>.</li>
</ul>
<h3>Où dois-je rouler ?</h3>
<p>Les véhicules roulent <strong>sur la chaussée</strong>. Sur une chaussée normale, tu dois rester <strong>le plus près possible du bord droit</strong>, en gardant une distance raisonnable avec les usagers à l'arrêt ou sur le côté.</p>
<p>Tu peux t'écarter de la droite seulement pour :</p>
<ul>
  <li>dépasser ;</li>
  <li>te placer à gauche pour tourner à gauche ;</li>
  <li>éviter un obstacle ;</li>
  <li>circuler en files quand la circulation est dense (voir la leçon suivante).</li>
</ul>
<div class="attention">Il est interdit de rouler sur un <strong>accotement en saillie</strong> ou sur un trottoir. Un accotement <strong>de plain-pied</strong> peut être utilisé exceptionnellement (par exemple pour croiser sur une route étroite) si tu ne mets personne en danger.</div>
<h3>Les numéros de route</h3>
<div class="sign-row">{{signcap:F23:A|A = autoroute}}{{signcap:F23:E|E = route européenne}}{{signcap:F23|N = route nationale}}</div>
<div class="retenir"><h4>À retenir</h4>Chaussée = pour les véhicules. Tiens ta droite. La large ligne blanche = bord de la chaussée.</div>
`,
  quiz: [
    { q: 'Une large ligne blanche continue est tracée sur le côté droit de la route. Elle indique', a: ['Le bord de la chaussée', 'Une bande pour les tracteurs', 'Une piste cyclable'], c: 0, img: { photo: 'zoneHachuree' }, e: 'C\'est le bord fictif de la chaussée. À droite de cette ligne, c\'est un accotement de plain-pied.' },
    { q: 'Un accotement au même niveau que la chaussée s\'appelle', a: ['Accotement en saillie', 'Accotement de plain-pied', 'Trottoir'], c: 1, img: { photo: 'carrefourVillage' }, e: 'De plain-pied = au même niveau.' },
    { q: 'Je peux rouler sur un accotement en saillie pour croiser un camion', a: ['Oui, prudemment', 'Non'], c: 1, img: { photo: 'carrefour2' }, e: 'Jamais sur un accotement en saillie.' },
    { q: '« Croiser » un autre usager, c\'est', a: ['Le rencontrer en sens inverse', 'Le dépasser', 'Traverser un carrefour'], c: 0, img: { photo: 'carrefour3' }, e: 'Croiser : l\'usager vient en face. Dépasser : il roule dans le même sens.' },
    { q: 'Sur une route à double sens de circulation, je roule normalement', a: ['Au milieu de la chaussée', 'Le plus à droite possible', 'Où je veux'], c: 1, img: { photo: 'carrefourRural' }, e: 'Règle de base : tenir sa droite.' }
  ]
},
{
  id: 'a2-bandes', part: 'A', num: 2, title: 'Les bandes de circulation',
  summary: 'Choisir sa bande, circuler en files, la tirette, la bande bus et les lignes au sol.',
  html: `
<p>Une <strong>bande de circulation</strong> est une partie de la chaussée assez large pour une file de voitures. Elle est souvent délimitée par des lignes blanches.</p>
<h3>Quelle bande choisir ?</h3>
<ul>
  <li><strong>Hors agglomération</strong>, tu dois utiliser la <strong>bande de droite</strong>. Les autres bandes servent à dépasser. Après le dépassement, tu reviens à droite.</li>
  <li><strong>En agglomération</strong>, sur une chaussée à sens unique ou avec au moins deux bandes dans ton sens, tu peux prendre la bande <strong>la plus adaptée à ta destination</strong>.</li>
</ul>
<h3>La circulation en files</h3>
<p>Quand la circulation est <strong>dense</strong> (beaucoup de véhicules) sur une chaussée avec au moins deux bandes dans le même sens, les véhicules peuvent rouler en <strong>files parallèles</strong>. Dans ce cas, si la file de droite avance plus vite que celle de gauche, ce n'est <strong>pas un dépassement interdit</strong>. Mais il est interdit de changer de file pour gagner une place.</p>
<h3>La tirette (fermeture éclair)</h3>
{{photo:tirette|Quand une bande se termine, on se rejoint chacun son tour, au bout de la bande.}}
<p>Quand une bande se termine et que la circulation est <strong>fortement ralentie</strong> :</p>
<ul>
  <li>les conducteurs de la bande qui disparaît continuent <strong>jusqu'au rétrécissement</strong> ;</li>
  <li>là, ils s'insèrent <strong>un par un</strong> : un véhicule de la bande qui continue, puis un de la bande qui se termine, etc.</li>
</ul>
<div class="info">La tirette s'applique seulement quand le trafic est très ralenti. Quand la circulation est fluide, changer de bande est une <strong>manœuvre</strong> : tu dois céder le passage.</div>
<h3>Le couloir de secours</h3>
<p>Dès qu'il y a un <strong>embouteillage</strong> sur une route d'au moins deux bandes dans le même sens, tu dois former un <strong>couloir de secours</strong> (obligatoire depuis le 1<sup>er</sup> octobre 2020) :</p>
<ul>
  <li>les véhicules de la <strong>bande de gauche</strong> se serrent <strong>le plus à gauche</strong> possible ;</li>
  <li>ceux de <strong>toutes les autres bandes</strong> se serrent <strong>le plus à droite</strong> possible.</li>
</ul>
<h3>La bande bus</h3>
<div class="media-pair">{{signcap:F17|Bande bus}}{{photo:bandeBus|Une bande bus marquée « BUS » au sol.}}</div>
<p>Une bande marquée <strong>« BUS »</strong> est réservée aux bus. Selon les panneaux additionnels, elle peut aussi être utilisée par les taxis, les cyclistes... Tu peux la <strong>franchir</strong>, et pour tourner tu dois l'emprunter <strong>juste avant le carrefour</strong> (à proximité immédiate).</p>
<h3>Les lignes au sol</h3>
{{photo:zoneHachuree|Zone hachurée : interdit d’y rouler et de s’y arrêter.}}
<table class="tbl">
<tr><th>Marque</th><th>Signification</th></tr>
<tr><td><span class="line-demo dashed"></span> Ligne discontinue</td><td>Tu peux la franchir.</td></tr>
<tr><td><span class="line-demo solid"></span> Ligne continue</td><td>Interdit de la franchir ou de rouler dessus.</td></tr>
<tr><td><span class="line-demo mixed"></span> Ligne double (continue + discontinue)</td><td>Tu suis la ligne qui est <strong>de ton côté</strong> : discontinue de ton côté = tu peux franchir.</td></tr>
<tr><td>Zone hachurée (lignes obliques)</td><td>Interdit de rouler ou de s'arrêter dessus.</td></tr>
<tr><td>Flèches de sélection</td><td>Dans une bande marquée d'une flèche, tu dois suivre la direction indiquée.</td></tr>
<tr><td>Marques <strong>orange</strong> (travaux)</td><td>Elles remplacent les marques blanches pendant les travaux.</td></tr>
</table>
<div class="retenir"><h4>À retenir</h4>Hors agglomération : bande de droite. Trafic dense : on peut rouler en files. Bande qui se termine dans un bouchon : tirette au bout. Embouteillage : couloir de secours.</div>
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
  id: 'a3-cyclistes', part: 'A', num: 3, title: 'Piste cyclable, rue cyclable et passage pour cyclistes',
  summary: 'Où roulent les cyclistes et comment les respecter.',
  html: `
<h3>La piste cyclable</h3>
<div class="sign-row">{{signcap:D7|Piste cyclable obligatoire}}{{signcap:D9|Piétons et cyclistes séparés}}{{signcap:D10|Chemin partagé}}</div>
<p>Une piste cyclable est indiquée par un panneau <strong>D7</strong> ou par <strong>deux lignes blanches discontinues parallèles</strong> sur la chaussée. Elle est souvent colorée (rouge ou ocre).</p>
<ul>
  <li>Elle est réservée aux <strong>cyclistes</strong> et, selon les cas, aux cyclomoteurs (classe A, et classe B/speed pedelecs hors agglomération si c'est indiqué).</li>
  <li>Une voiture ne peut <strong>pas rouler</strong> sur une piste cyclable, ni s'y <strong>arrêter</strong>, ni y <strong>stationner</strong>.</li>
  <li>Tu peux la <strong>traverser</strong> pour entrer dans une propriété, en sortir ou tourner, mais tu dois <strong>céder le passage</strong> aux cyclistes qui l'utilisent.</li>
</ul>
<div class="attention">Quand tu tournes à droite, regarde dans le rétroviseur et dans l'<strong>angle mort</strong> : le cycliste qui continue tout droit sur la piste cyclable a la priorité. C'est une faute grave de lui couper la route.</div>
<h3>Le passage pour cyclistes</h3>
<p>Il est marqué par <strong>deux lignes de carrés blancs</strong>. Tu ne peux pas t'arrêter ni stationner dessus ni à moins de <strong>5 mètres avant</strong>.</p>
<h3>La rue cyclable</h3>
<div class="sign-row">{{signcap:F111|Rue cyclable}}</div>
<ul>
  <li>Les cyclistes peuvent utiliser <strong>toute la largeur</strong> de la chaussée (ou de leur moitié si la circulation est à double sens).</li>
  <li>Les véhicules à moteur peuvent y rouler mais <strong>ne peuvent pas dépasser les cyclistes</strong>.</li>
  <li>Vitesse maximale : <strong>30 km/h</strong>.</li>
</ul>
<h3>Dépasser un cycliste</h3>
<ul>
  <li>Laisse une distance latérale d'<strong>au moins 1 mètre en agglomération</strong> et d'<strong>au moins 1,5 mètre hors agglomération</strong> (aussi quand le cycliste roule sur une piste cyclable).</li>
  <li>Les cyclistes peuvent rouler <strong>à deux de front</strong> ; hors agglomération, ils se mettent en file quand un véhicule arrive par derrière, si la route est trop étroite.</li>
  <li>Les enfants de <strong>moins de 10 ans</strong> peuvent rouler à vélo sur le trottoir.</li>
</ul>
<h3>Le sas vélo et le sens unique limité</h3>
<p>Aux feux, il y a parfois <strong>deux lignes d'arrêt</strong> : la voiture s'arrête à la <strong>première</strong>, l'espace devant (le <strong>sas</strong>) est réservé aux cyclistes. Dans certaines rues à sens unique, un panneau additionnel <strong>« excepté cyclistes »</strong> sous le sens interdit autorise les vélos à rouler en sens inverse : attends-toi à les croiser.</p>
<div class="retenir"><h4>À retenir</h4>Piste cyclable : ni rouler, ni arrêt, ni stationnement. Dépasser un vélo : au moins 1 m en agglomération, 1,5 m hors agglomération. Rue cyclable : 30 km/h et on ne dépasse pas les vélos.</div>
`,
  quiz: [
    { q: 'Je veux tourner à droite. Un cycliste roule tout droit sur la piste cyclable à ma droite. Je dois lui céder le passage', a: ['Oui', 'Non'], c: 0, g: true, img: { photo: 'pisteCyclable' }, e: 'Le cycliste qui continue tout droit garde la priorité quand tu tournes.' },
    { q: 'Dans une rue cyclable, je peux dépasser un cycliste', a: ['Oui, à 1 m', 'Non'], c: 1, img: { signs: ['F111'] }, e: 'Les véhicules à moteur ne peuvent pas dépasser les cyclistes dans une rue cyclable.' },
    { q: 'La vitesse maximale dans une rue cyclable est', a: ['20 km/h', '30 km/h', '50 km/h'], c: 1, img: { signs: ['F111'] }, e: '30 km/h maximum.' },
    { q: 'En agglomération, je dépasse un cycliste. Je garde une distance latérale d\'au moins', a: ['50 cm', '1 mètre', '2 mètres'], c: 1, g: true, img: { photo: 'rueCyclable' }, e: 'Au moins 1 m en agglomération (1,5 m hors agglomération).' },
    { q: 'Hors agglomération, je dépasse un cycliste. Je garde une distance latérale d\'au moins', a: ['1 mètre', '1,5 mètre', '3 mètres'], c: 1, g: true, img: { photo: 'pisteCyclable' }, e: 'Au moins 1,5 m hors agglomération.' },
    { q: 'Je peux m\'arrêter quelques secondes sur la piste cyclable pour déposer un passager', a: ['Oui', 'Non'], c: 1, img: { signs: ['D9'] }, e: 'Ni arrêt ni stationnement sur une piste cyclable.' },
    { q: 'Au feu, un sas pour cyclistes est marqué entre deux lignes d’arrêt. Le feu est rouge. Je m’arrête', a: ['À la première ligne, avant le sas', 'À la deuxième ligne, dans le sas'], c: 0, g: true, img: { photo: 'feuRouge' }, e: 'L\'espace entre les deux lignes (le sas) est réservé aux cyclistes.' }
  ]
},
{
  id: 'a4-autoroute', part: 'A', num: 4, title: 'L\'autoroute',
  summary: 'Accès, vitesse, interdictions, bande d\'arrêt d\'urgence et que faire en cas de panne.',
  html: `
<div class="sign-row">{{signcap:F5|Début d'autoroute}}{{signcap:F7|Fin d'autoroute}}</div>
<h3>Qui peut rouler sur l'autoroute ?</h3>
<p>Seulement les <strong>véhicules à moteur</strong> qui peuvent rouler à au moins <strong>70 km/h</strong> en palier. Sont <strong>interdits</strong> : piétons, cyclistes, cyclomoteurs, cavaliers, tracteurs agricoles, et les véhicules en remorquage de fortune.</p>
<h3>Vitesse</h3>
<ul>
  <li>Vitesse <strong>maximale : 120 km/h</strong> (sauf panneau qui indique moins).</li>
  <li>Vitesse <strong>minimale : 70 km/h</strong> sur toutes les bandes, si les conditions le permettent (pas en cas d'embouteillage ou de brouillard, par exemple).</li>
  <li>Il n'y a <strong>pas de vitesse plus basse</strong> pour les jeunes conducteurs en Belgique.</li>
</ul>
<h3>Entrer et sortir</h3>
{{photo:insertion|Bretelle d’accès : prends de la vitesse sur la bande d’accélération et cède le passage à ceux qui roulent déjà sur l’autoroute.}}
<ul>
  <li>À l'entrée, tu prends la <strong>bande d'accélération</strong> pour atteindre la vitesse du trafic, puis tu t'insères en <strong>cédant le passage</strong> aux véhicules sur l'autoroute.</li>
  <li>Pour sortir, prépare-toi tôt, regarde dans le rétroviseur, mets le clignotant et utilise la <strong>bande de décélération</strong>.</li>
  <li>Sortie manquée ? Tu <strong>continues jusqu'à la sortie suivante</strong>.</li>
</ul>
<h3>Ce qui est interdit sur l'autoroute</h3>
<ul>
  <li>faire <strong>marche arrière</strong> ou <strong>demi-tour</strong> ;</li>
  <li>utiliser les <strong>raccordements transversaux</strong> (passages dans le terre-plein central) ;</li>
  <li>s'<strong>arrêter ou stationner</strong> ailleurs qu'aux endroits prévus (aires, parkings) ;</li>
  <li>rouler sur la <strong>bande d'arrêt d'urgence</strong> (sauf panne ou urgence) ;</li>
  <li>se faire <strong>remorquer avec une attache de fortune</strong> (corde, câble) : il faut une dépanneuse.</li>
</ul>
<h3>Les bandes</h3>
{{photo:autorouteBandes|Sur l’autoroute, tu roules sur la bande de droite ; les autres servent à dépasser.}}
<p>Tu roules sur la <strong>bande de droite</strong>. Les autres bandes servent à dépasser. Quand la circulation est dense, tu peux rouler en files. Sur une autoroute d'au moins 3 bandes, les camions de plus de 3,5 t ne peuvent utiliser que les deux bandes de droite.</p>
<h3>En cas de panne</h3>
<ol>
  <li>Mets-toi le plus à droite possible, de préférence sur la bande d'arrêt d'urgence.</li>
  <li>Allume les <strong>feux de détresse</strong>.</li>
  <li>Enfile la <strong>veste fluo</strong> avant de sortir de la voiture.</li>
  <li>Place le <strong>triangle de danger à au moins 100 m</strong> derrière la voiture, visible à 50 m.</li>
  <li>Mettez-vous en sécurité, <strong>derrière la glissière</strong>.</li>
  <li>Appelle les secours : la <strong>borne d'appel</strong> donne ta position exacte (en Wallonie, il y en a une tous les 2 km). Tu peux l'utiliser aussi pour une simple panne.</li>
</ol>
<div class="attention">Il est interdit de <strong>traverser l'autoroute à pied</strong>, même pour aider des blessés de l'autre côté.</div>
<div class="retenir"><h4>À retenir</h4>Max 120, min 70. Pas de marche arrière, pas de demi-tour, pas de remorquage de fortune. Panne : détresse, veste fluo, triangle à 100 m.</div>
`,
  quiz: [
    { q: 'Sur autoroute, la vitesse maximale pour une voiture est', a: ['110 km/h', '120 km/h', '130 km/h'], c: 1, img: { signs: ['F5'] }, e: '120 km/h.' },
    { q: 'J\'ai raté ma sortie d\'autoroute', a: ['Je recule sur la bande d\'arrêt d\'urgence', 'Je fais demi-tour par un raccordement transversal', 'Je continue jusqu\'à la sortie suivante'], c: 2, g: true, img: { photo: 'autorouteNuit' }, e: 'Marche arrière et demi-tour sont interdits sur l\'autoroute.' },
    { q: 'Panne sur autoroute. Je place le triangle de danger à au moins', a: ['30 m', '50 m', '100 m'], c: 2, img: { photo: 'triangle' }, e: '100 m sur autoroute (30 m ailleurs, même sur une route pour automobiles), visible à 50 m.' },
    { q: 'Un cyclomoteur peut rouler sur l\'autoroute', a: ['Oui, sur la bande d\'arrêt d\'urgence', 'Non'], c: 1, img: { signs: ['F5'] }, e: 'Les cyclomoteurs sont interdits sur l\'autoroute.' },
    { q: 'Je m\'insère sur l\'autoroute depuis la bande d\'accélération', a: ['J\'ai priorité', 'Je dois céder le passage'], c: 1, g: true, img: { photo: 'insertion' }, e: 'S\'insérer est une manœuvre : tu laisses passer les véhicules qui sont déjà sur l\'autoroute.' },
    { q: 'Je peux utiliser la borne d\'appel d\'urgence pour une simple panne', a: ['Oui', 'Non'], c: 0, img: { photo: 'triangle' }, e: 'Oui, la borne sert aussi à appeler un dépanneur.' }
  ]
},
{
  id: 'a5-route-auto', part: 'A', num: 5, title: 'La route pour automobiles',
  summary: 'Une route réservée aux véhicules à moteur, avec ses propres règles.',
  html: `
<div class="sign-row">{{signcap:F9|Route pour automobiles}}{{signcap:F11|Fin}}</div>
<p>La route pour automobiles ressemble à l'autoroute pour l'<strong>accès</strong>, mais elle peut avoir des <strong>carrefours</strong> (avec feux ou panneaux de priorité) et elle n'a pas toujours de terre-plein central.</p>
<h3>Les mêmes règles que l'autoroute</h3>
<ul>
  <li>Accès réservé aux <strong>véhicules à moteur</strong> (pas de piétons, vélos, cyclomoteurs, tracteurs...).</li>
  <li>Interdit : <strong>arrêt et stationnement</strong> en dehors des endroits signalés, <strong>marche arrière</strong>, <strong>demi-tour</strong>, raccordements transversaux, <strong>remorquage de fortune</strong>.</li>
  <li>Panne : veste fluo obligatoire quand tu sors du véhicule. Le triangle se place à au moins <strong>30 m</strong> (les 100 m ne sont obligatoires que sur l'autoroute).</li>
</ul>
<h3>Les différences</h3>
<table class="tbl">
<tr><th></th><th>Autoroute</th><th>Route pour automobiles</th></tr>
<tr><td>Vitesse max</td><td>120 km/h</td><td>Comme une route normale : 90 km/h en Wallonie, 70 km/h en Flandre ; 120 km/h si au moins 2×2 bandes séparées par un terre-plein</td></tr>
<tr><td>Vitesse min</td><td>70 km/h</td><td><strong>Pas de vitesse minimale</strong></td></tr>
<tr><td>Carrefours</td><td>Non (échangeurs)</td><td>Possible</td></tr>
<tr><td>Bornes d'appel</td><td>Oui</td><td>Pas obligatoires</td></tr>
<tr><td>Triangle en cas de panne</td><td>100 m au moins</td><td>30 m au moins</td></tr>
</table>
<div class="retenir"><h4>À retenir</h4>Route pour automobiles : accès comme l'autoroute, vitesse comme une route normale, <strong>pas de minimum de 70 km/h</strong>.</div>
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
  summary: 'Agglomération, zone 30, zone résidentielle, zone piétonne, site spécial franchissable...',
  html: `
<h3>L'agglomération</h3>
{{photo:agglo|Entrée d’agglomération au Rœulx (Hainaut) : à partir de ce panneau, 50 km/h maximum, sauf autre signal. Le B17 au-dessus annonce la priorité de droite.}}
<div class="sign-row">{{signcap:F1|Début}}{{signcap:F3|Fin}}</div>
<p>Le panneau blanc avec le nom de la localité indique le <strong>début de l'agglomération</strong>. Vitesse maximale : <strong>50 km/h</strong>. En <strong>Région de Bruxelles-Capitale</strong>, la vitesse par défaut est <strong>30 km/h</strong> (50 ou 70 km/h seulement sur les axes signalés).</p>
<div class="info">Attention : un panneau <strong>orange ou à fond coloré</strong> avec le nom d'une commune indique seulement la <strong>limite de la commune</strong>, pas une agglomération. La vitesse ne change pas.</div>
<h3>La zone 30 et les abords d'école</h3>
<div class="sign-row">{{signcap:F4a|Début de zone 30}}{{signcap:F4b|Fin de zone 30}}{{signcap:A23|Enfants}}</div>
<p>Dans une <strong>zone 30</strong>, la limite de 30 km/h vaut dans <strong>toute la zone</strong>, jusqu'au panneau de fin de zone (même après les carrefours). Aux <strong>abords des écoles</strong>, une zone 30 est souvent signalée ; elle peut ne valoir qu'à certaines heures (panneau additionnel ou panneau à message variable).</p>
<h3>La zone résidentielle et la zone de rencontre</h3>
<div class="sign-row">{{signcap:F12a|Début}}{{signcap:F12b|Fin}}</div>
<ul>
  <li>Vitesse maximale : <strong>20 km/h</strong>.</li>
  <li>Les piétons peuvent utiliser <strong>toute la largeur</strong> de la voie et les <strong>jeux</strong> y sont autorisés.</li>
  <li>Le <strong>stationnement est interdit</strong> sauf aux endroits marqués (lettre P ou marquage).</li>
  <li>Tu ne dois pas mettre en danger ni gêner les piétons ; si nécessaire, tu t'arrêtes.</li>
</ul>
<h3>La zone piétonne</h3>
<div class="sign-row">{{signcap:F103|Zone piétonne}}</div>
<p>Réservée aux piétons. Seuls les véhicules autorisés par un panneau additionnel (livraisons à certaines heures, riverains...) peuvent y entrer, et toujours à <strong>l'allure du pas</strong>.</p>
<h3>Le chemin réservé</h3>
<div class="sign-row">{{signcap:F99a|Chemin réservé}}</div>
<p>Il est réservé aux usagers dessinés sur le panneau (piétons, cyclistes, cavaliers...). Les autres n'y ont pas accès, sauf exceptions indiquées.</p>
<h3>Le site spécial franchissable</h3>
<p>C'est une partie de la chaussée réservée aux <strong>trams et bus</strong>, séparée par des bordures basses ou des marques. Tu peux le <strong>franchir</strong> (le traverser pour tourner, par exemple) mais pas <strong>rouler dessus</strong> dans le sens de la longueur. Les feux à barres blanches sont réservés aux trams et bus.</p>
<h3>Les ralentisseurs</h3>
<div class="sign-row">{{signcap:A14|Annonce}}{{signcap:F87|Ralentisseur}}</div>
<p>Le panneau A14 annonce un ou plusieurs dispositifs surélevés. On ne peut ni s'arrêter ni stationner <strong>sur</strong> un ralentisseur.</p>
<div class="retenir"><h4>À retenir</h4>Agglomération 50 (Bruxelles 30). Zone 30 : jusqu'à la fin de la zone. Zone résidentielle : 20 km/h. Zone piétonne : allure du pas.</div>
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
