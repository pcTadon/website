/* Cours – Parties G (où circuler), H (arrêt et stationnement) et I (divers) */
window.COURSE.push(
{
  id: 'g23-interdits', part: 'G', num: 23, title: 'Les sens interdits et les interdictions d\'accès',
  summary: 'Les panneaux ronds bordés de rouge : où ils valent et pour qui.',
  html: `
<p>Les <strong>panneaux d'interdiction</strong> sont <strong>ronds, bordés de rouge</strong>. Ils valent pour toi s'ils sont placés à ta <strong>droite</strong> ou au-dessus de la chaussée (un panneau à gauche ne fait que répéter celui de droite). Ils valent en général <strong>jusqu'au prochain carrefour</strong>.</p>
<div class="sign-grid">
  <div>{{sign:C1}}<p><strong>C1 – Sens interdit</strong> pour tout conducteur. Souvent avec un panneau additionnel « excepté cyclistes » (sens unique limité).</p></div>
  <div>{{sign:C3}}<p><strong>C3 – Accès interdit</strong> dans les deux sens à tout conducteur (sauf exceptions sur panneau additionnel, ex. « excepté circulation locale »).</p></div>
  <div>{{sign:C5}}<p><strong>C5</strong> – Interdit aux véhicules à moteur (sauf deux-roues sans side-car).</p></div>
  <div>{{sign:C7}}<p><strong>C7</strong> – Interdit aux motos.</p></div>
  <div>{{sign:C9}}<p><strong>C9</strong> – Interdit aux cyclomoteurs.</p></div>
  <div>{{sign:C11}}<p><strong>C11</strong> – Interdit aux cyclistes.</p></div>
  <div>{{sign:C19}}<p><strong>C19</strong> – Interdit aux piétons.</p></div>
  <div>{{sign:C21:5,5}}<p><strong>C21</strong> – Interdit si la <strong>masse en charge</strong> dépasse la valeur indiquée.</p></div>
  <div>{{sign:C23}}<p><strong>C23</strong> – Interdit aux véhicules de transport de choses (plus de 3,5 t de MMA ou la valeur indiquée).</p></div>
  <div>{{sign:C25:10}}<p><strong>C25</strong> – Longueur maximale.</p></div>
  <div>{{sign:C27:2}}<p><strong>C27</strong> – Largeur maximale (chargement compris).</p></div>
  <div>{{sign:C29:3,5}}<p><strong>C29</strong> – Hauteur maximale (chargement compris).</p></div>
  <div>{{sign:C31a}}<p><strong>C31</strong> – Interdiction de tourner à gauche (ou à droite) au prochain carrefour.</p></div>
  <div>{{sign:C33}}<p><strong>C33</strong> – Interdiction de faire demi-tour.</p></div>
  <div>{{sign:C46}}<p><strong>C46</strong> – Fin de toutes les interdictions signalées (vitesse, dépassement...).</p></div>
</div>
<h3>Les panneaux additionnels</h3>
<ul>
  <li>« <strong>100 m</strong> » : l'interdiction commence à environ 100 m.</li>
  <li>Un dessin ou un texte (ex. « excepté bus ») : l'interdiction ne vaut pas pour ces usagers.</li>
  <li>Une flèche vers une sortie : l'interdiction ne vaut que pour cette sortie.</li>
</ul>
<div class="sign-row">{{signcap:F19|Sens unique}}</div>
<p>Le panneau carré bleu avec une flèche blanche indique une <strong>voie à sens unique</strong> : ce n'est pas une obligation, c'est une information.</p>
<div class="retenir"><h4>À retenir</h4>Rond à bord rouge = interdiction. Valable s'il est à droite, jusqu'au prochain carrefour. C1 = sens interdit ; C3 = accès interdit dans les deux sens.</div>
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
  summary: 'Les panneaux ronds bleus et les flèches de présélection.',
  html: `
<p>Les <strong>panneaux d'obligation</strong> sont <strong>ronds à fond bleu</strong>.</p>
<div class="sign-grid">
  <div>{{sign:D1a}}<p><strong>Tout droit obligatoire</strong>.</p></div>
  <div>{{sign:D1b}}<p><strong>Flèche coudée</strong> : obligation de tourner (à droite) <strong>au carrefour</strong>.</p></div>
  <div>{{sign:D1c}}<p>Obligation de tourner à gauche au carrefour.</p></div>
  <div>{{sign:D3}}<p><strong>D3</strong> – Tout droit <strong>ou</strong> à droite : tu choisis une des directions indiquées.</p></div>
  <div>{{sign:D1d}}<p><strong>Flèche oblique</strong> : passer à droite de l'obstacle (ce n'est pas une obligation de tourner).</p></div>
  <div>{{sign:D3a}}<p><strong>D3</strong> – Tout droit <strong>ou</strong> à gauche, au choix.</p></div>
  <div>{{sign:D5}}<p><strong>Rond-point</strong> : on tourne dans le sens des flèches.</p></div>
  <div>{{sign:D7}}<p>Piste cyclable obligatoire pour les cyclistes.</p></div>
</div>
<h3>Où le panneau est-il valable ?</h3>
<ul>
  <li>Un panneau d'obligation placé à droite (ou rappelé à gauche) vaut au <strong>carrefour</strong> qui suit.</li>
  <li>Un panneau d'obligation placé <strong>après</strong> le carrefour, à la sortie, n'oblige qu'à suivre ce sens à cet endroit.</li>
</ul>
<h3>Les bandes avec flèches</h3>
<p>Quand les bandes sont marquées de <strong>flèches de sélection</strong> et séparées par une ligne continue, tu dois suivre la direction de la flèche de ta bande. Choisis ta bande <strong>à temps</strong>.</p>
{{photo:ligneContinue|Bandes séparées par une ligne continue et marquées d’une flèche : choisis ta bande à temps.}}
<div class="retenir"><h4>À retenir</h4>Rond bleu = obligation. Flèche coudée = tourner au carrefour. Flèche oblique = passer à côté d'un obstacle.</div>
`,
  quiz: [
    { q: 'Ce panneau m\'oblige à', a: ['Tourner à droite au carrefour', 'Passer à droite de l\'obstacle'], c: 1, img: { signs: ['D1d'] }, e: 'Flèche oblique : passer du côté indiqué.' },
    { q: 'Ce panneau m\'oblige à', a: ['Tourner à droite au carrefour', 'Rouler sur une voie à sens unique'], c: 0, img: { signs: ['D1b'] }, e: 'Flèche coudée : tourner au carrefour.' },
    { q: 'Avec ce panneau, au carrefour, je peux tourner à gauche', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['D3'] }, e: 'D3 : seulement tout droit ou à droite.' },
    { q: 'Je suis dans la bande de gauche marquée d\'une flèche vers la gauche. Au carrefour, je', a: ['Peux aller tout droit', 'Dois tourner à gauche'], c: 1, img: { photo: 'carrefourVillage' }, e: 'Une fois dans une bande fléchée, tu dois suivre la flèche.' }
  ]
},
{
  id: 'h25-stationnement1', part: 'H', num: 25, title: 'Arrêt et stationnement : les principes',
  summary: 'Différence entre arrêt et stationnement, où et comment ranger son véhicule.',
  html: `
<h3>Arrêt ou stationnement ?</h3>
<table class="tbl">
<tr><th>Arrêt</th><th>Stationnement</th></tr>
<tr><td>Le temps nécessaire pour <strong>faire monter ou descendre des personnes</strong> ou <strong>charger ou décharger des choses</strong>.</td><td>Tout ce qui dure <strong>plus longtemps</strong> que cela : attendre quelqu'un, consulter une carte, faire une course...</td></tr>
</table>
<p>S'immobiliser à cause de la circulation (feu rouge, embouteillage) ou d'une panne n'est ni un arrêt ni un stationnement.</p>
<h3>Où ranger mon véhicule ?</h3>
<ol>
  <li>D'abord sur l'<strong>accotement</strong> ou la <strong>bande de stationnement</strong> :
    <ul><li><strong>en agglomération</strong> : seulement sur un accotement <strong>de plain-pied</strong> ;</li>
    <li><strong>hors agglomération</strong> : sur <strong>tout accotement</strong> (de plain-pied ou en saillie).</li></ul>
    S'il n'y a pas de trottoir, laisse au moins <strong>1,5 m</strong> de passage pour les piétons.
  </li>
  <li>Sinon, <strong>sur la chaussée</strong>, le plus près possible du bord, <strong>à droite</strong> dans le sens de ta marche, en une seule file.</li>
  <li>Sur une <strong>chaussée à sens unique</strong>, tu peux te ranger <strong>à droite ou à gauche</strong>.</li>
</ol>
<ul>
  <li>Le stationnement en <strong>double file</strong> est interdit.</li>
  <li>Laisse au moins <strong>1 m</strong> devant et derrière ta voiture entre deux voitures stationnées.</li>
  <li>Sur une chaussée étroite, laisse au moins <strong>3 m</strong> de chaussée libre.</li>
</ul>
<h3>Quitter son véhicule</h3>
<ul>
  <li>Coupe le moteur, serre le frein à main, emporte la clé et les documents de bord.</li>
  <li>N'ouvre la portière que si tu ne mets personne en danger (cyclistes !). Ouvre-la avec la main la plus éloignée de la portière : tu tournes naturellement la tête.</li>
  <li>Pour rejoindre le trottoir, passe par l'<strong>arrière</strong> du véhicule, face à la circulation.</li>
  <li>Une <strong>remorque</strong> ou un véhicule hors d'état de rouler ne peut pas rester stationné sur la voie publique plus de <strong>24 heures</strong>.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Arrêt = embarquer / débarquer. Le reste = stationnement. Accotement d'abord (en agglomération : de plain-pied seulement), sinon à droite sur la chaussée.</div>
`,
  quiz: [
    { q: 'Je m\'immobilise 5 minutes pour consulter une carte. C\'est', a: ['Un arrêt', 'Un stationnement'], c: 1, img: { photo: 'carrefourVillage' }, e: 'Il n\'y a ni embarquement ni débarquement : c\'est un stationnement.' },
    { q: 'Je dépose un passager. C\'est', a: ['Un arrêt', 'Un stationnement'], c: 0, img: { photo: 'carrefourVillage' }, e: 'Faire descendre une personne = arrêt.' },
    { q: 'En agglomération, je peux stationner sur un accotement en saillie', a: ['Oui', 'Non'], c: 1, img: { photo: 'carrefourVillage' }, e: 'En agglomération : seulement de plain-pied (sauf signalisation).' },
    { q: 'Sur une chaussée à double sens, je peux stationner à gauche', a: ['Oui', 'Non'], c: 1, img: { photo: 'carrefourVillage' }, e: 'Toujours à droite, sauf sur une chaussée à sens unique.' },
    { q: 'Sur une chaussée à sens unique, je peux stationner à gauche', a: ['Oui', 'Non'], c: 0, img: { photo: 'carrefourVillage' }, e: 'Sur une chaussée à sens unique : à droite ou à gauche.' },
    { q: 'Je stationne sur une chaussée étroite. Je dois laisser une largeur libre d\'au moins', a: ['2 m', '3 m', '5 m'], c: 1, img: { photo: 'carrefourVillage' }, e: 'Au moins 3 m.' }
  ]
},
{
  id: 'h26-stationnement2', part: 'H', num: 26, title: 'Arrêt et stationnement : les interdictions',
  summary: 'Là où on ne peut ni s\'arrêter ni stationner, et là où seul le stationnement est interdit.',
  html: `
<h3>Arrêt ET stationnement interdits</h3>
<ul>
  <li>sur les <strong>trottoirs</strong> et les <strong>pistes cyclables</strong> (sauf signalisation contraire) ;</li>
  <li>sur les <strong>passages pour piétons et cyclistes</strong> et sur la chaussée à moins de <strong>5 m avant</strong> ceux-ci ;</li>
  <li>dans un carrefour et à moins de <strong>5 m</strong> du bord de la chaussée transversale ;</li>
  <li>à moins de <strong>20 m avant un feu</strong> de signalisation (sauf si ton véhicule ne dépasse pas 1,65 m et que le bas du feu est à 2 m de haut au moins) ;</li>
  <li>sur les <strong>passages à niveau</strong>, dans les <strong>tunnels</strong>, sous les ponts (sauf signalisation) ;</li>
  <li>sur un <strong>ralentisseur</strong> (dispositif surélevé), sur les marques en damier, les zones hachurées et les îlots ;</li>
  <li>sur les rails de tram s'il gêne le tram ;</li>
  <li>près du sommet d'une côte et dans un virage, quand la visibilité est insuffisante ;</li>
  <li>sur l'autoroute et la route pour automobiles (hors des endroits prévus) ;</li>
  <li>à moins de 5 m de part et d'autre de la fin d'une piste cyclable ;</li>
  <li>partout où le véhicule est dangereux ou gêne les autres.</li>
</ul>
<h3>Seul le STATIONNEMENT est interdit (l'arrêt est permis)</h3>
<ul>
  <li>à moins de <strong>15 m</strong> de part et d'autre d'un <strong>arrêt de bus ou de tram</strong> ;</li>
  <li>devant les <strong>entrées carrossables</strong> et les garages (sauf pour le propriétaire, si sa plaque y est affichée) ;</li>
  <li>là où il resterait moins de <strong>3 m</strong> de chaussée libre ;</li>
  <li>en face d'un véhicule déjà arrêté, si cela empêche deux autres véhicules de se croiser ;</li>
  <li>sur la chaussée d'une <strong>voie prioritaire hors agglomération</strong> ;</li>
  <li>sur une chaussée <strong>divisée en bandes de circulation</strong> (sauf signalisation) ;</li>
  <li>le long d'une <strong>ligne jaune discontinue</strong> tracée sur la bordure ;</li>
  <li>sur les emplacements réservés aux <strong>personnes handicapées</strong> (sans la carte spéciale).</li>
</ul>
<div class="info">Une <strong>ligne blanche</strong> peinte sur la bordure du trottoir sert seulement à la rendre plus visible : elle n'interdit rien.</div>
<h3>Les panneaux</h3>
<div class="sign-row">{{signcap:E1|Stationnement interdit}}{{signcap:E3|Arrêt et stationnement interdits}}{{signcap:Mup|Début}}{{signcap:Mdown|Fin}}</div>
<ul>
  <li>Ils valent <strong>du côté où ils sont placés</strong>, à partir du panneau jusqu'au prochain carrefour (sauf panneau additionnel).</li>
  <li>Une flèche vers le haut sous le panneau = début de l'interdiction ; vers le bas = fin ; dans les deux sens = de part et d'autre.</li>
</ul>
<h3>Le stationnement alterné semi-mensuel</h3>
<div class="sign-row">{{signcap:E5|Interdit du 1 au 15}}{{signcap:E7|Interdit du 16 à la fin du mois}}</div>
<p>Du 1<sup>er</sup> au 15, on stationne du côté des numéros impairs (le panneau E5 est de l'autre côté) ; du 16 à la fin du mois, de l'autre côté. Le <strong>dernier jour</strong> de la période, on change de côté <strong>entre 19 h 30 et 20 h</strong>.</p>
<div class="info"><strong>Changement prévu :</strong> le nouveau Code de la voie publique (entrée en vigueur reportée au 1<sup>er</sup> juin 2027) supprime le stationnement alterné semi-mensuel. Il reste en vigueur jusque-là.</div>
<div class="retenir"><h4>À retenir</h4>Passage piéton : 5 m avant. Carrefour : 5 m. Feu : 20 m avant. Arrêt de bus ou tram : pas de stationnement à moins de 15 m.</div>
`,
  quiz: [
    { q: 'Je peux m\'arrêter pour déposer un passager à 3 m avant un passage pour piétons', a: ['Oui', 'Non'], c: 1, g: true, img: { photo: 'zebra' }, e: 'Ni arrêt ni stationnement à moins de 5 m avant le passage.' },
    { q: 'Je peux m\'arrêter à 10 m d\'un arrêt de bus pour déposer quelqu\'un', a: ['Oui', 'Non'], c: 0, img: { photo: 'bus' }, e: 'Seul le stationnement est interdit à moins de 15 m.' },
    { q: 'Ce panneau interdit', a: ['Le stationnement seulement', 'L\'arrêt et le stationnement'], c: 1, img: { signs: ['E3'] }, e: 'E3 : arrêt et stationnement interdits.' },
    { q: 'Une ligne jaune discontinue est peinte sur la bordure du trottoir. Elle interdit', a: ['Le stationnement', 'L\'arrêt et le stationnement', 'Rien'], c: 0, img: { photo: 'carrefourVillage' }, e: 'Ligne jaune discontinue = stationnement interdit (l\'arrêt reste permis).' },
    { q: 'Le 15 du mois à 21 h, avec le stationnement alterné, je stationne', a: ['Du côté du 1 au 15', 'Du côté du 16 à la fin du mois'], c: 1, img: { signs: ['E11'] }, e: 'Le dernier jour (le 15), on change de côté entre 19 h 30 et 20 h. À 21 h, on est déjà du côté de la seconde quinzaine.' },
    { q: 'Le panneau de stationnement interdit est valable', a: ['Des deux côtés de la rue', 'Du côté où il est placé'], c: 1, img: { signs: ['E1'] }, e: 'Du côté où il est placé, jusqu\'au prochain carrefour.' },
    { q: 'Je peux stationner sur la chaussée d\'une voie prioritaire hors agglomération', a: ['Oui', 'Non'], c: 1, img: { signs: ['B9'] }, e: 'Interdit sur la chaussée ; l\'accotement est permis.' }
  ]
},
{
  id: 'h27-stationnement3', part: 'H', num: 27, title: 'Zone bleue, disque et stationnement payant',
  summary: 'Le disque de stationnement, les horodateurs et les emplacements réservés.',
  html: `
<h3>La zone bleue (stationnement à durée limitée)</h3>
<div class="media-pair">{{signcap:E9disc|Zone à disque}}{{photo:disque|Le disque de stationnement belge.}}</div>
<ul>
  <li>Le disque est obligatoire les <strong>jours ouvrables</strong> (du lundi au samedi, sauf jours fériés), de <strong>9 h à 18 h</strong>, sauf indication contraire.</li>
  <li>Durée maximale : <strong>2 heures</strong> (sauf autre durée indiquée).</li>
  <li>Place le disque bien visible derrière le pare-brise, la flèche sur le trait qui suit ton <strong>heure d'arrivée</strong>.</li>
  <li>Il est interdit de changer l'heure du disque sans déplacer la voiture.</li>
  <li>Les riverains peuvent être dispensés avec une <strong>carte de riverain</strong> si un panneau additionnel le prévoit.</li>
</ul>
<h3>Le stationnement payant</h3>
<p>Paie au <strong>parcmètre</strong> ou à l'<strong>horodateur</strong> (ou par application, si c'est prévu). Si l'appareil est <strong>en panne</strong>, utilise ton <strong>disque de stationnement</strong>.</p>
<h3>Les emplacements réservés</h3>
<div class="sign-row">{{signcap:E9a|Parking}}{{signcap:E9b|Voitures, motos...}}{{signcap:E9handi|Personnes handicapées}}</div>
<ul>
  <li>Le panneau <strong>P</strong> indique un endroit où le stationnement est autorisé.</li>
  <li>Avec un dessin ou un texte, il est <strong>réservé</strong> à certains véhicules ou usagers (voitures, camions, véhicules électriques, personnes handicapées...).</li>
  <li>Une flèche ou une distance sur un panneau additionnel précise où l'autorisation s'applique.</li>
</ul>
<div class="retenir"><h4>À retenir</h4>Zone bleue : jours ouvrables, 9 h-18 h, 2 heures. Horodateur en panne = disque.</div>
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
    { q: 'L\'analyse d\'haleine indique 0,30 mg/l. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'alcootest' }, e: 'Depuis le 1er juillet 2026 : 12 heures.' },
    { q: 'Le test de drogue est positif. Je ne peux plus conduire pendant', a: ['3 heures', '6 heures', '12 heures'], c: 2, img: { photo: 'police' }, e: '12 heures (et retrait immédiat possible).' },
    { q: 'Boire du café fait baisser le taux d\'alcool', a: ['Vrai', 'Faux'], c: 1, img: { photo: 'alcootest' }, e: 'Seul le temps élimine l\'alcool.' },
    { q: 'L\'alcool rend le temps de réaction', a: ['Plus court', 'Plus long'], c: 1, img: { photo: 'alcootest' }, e: 'Les réflexes diminuent : le temps de réaction augmente.' },
    { q: 'Refuser le test d\'haleine', a: ['N\'est pas puni', 'Est puni comme un résultat positif'], c: 1, img: { photo: 'alcootest' }, e: 'Le refus est sanctionné comme un résultat positif.' }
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
    { q: 'Incendie dans un tunnel. Je', a: ['Reste dans la voiture fenêtres fermées', 'Quitte la voiture en laissant la clé sur le contact', 'Fais demi-tour'], c: 1, img: { photo: 'ambulance' }, e: 'Laisse la clé pour les secours et rejoins une issue de secours.' }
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
    { q: 'En hiver, avant de partir, je', a: ['Fais chauffer le moteur 5 minutes', 'Démarre tout de suite en roulant calmement', 'Accélère à vide pour chauffer plus vite'], c: 1, img: { photo: 'hero' }, e: 'Faire chauffer à l\'arrêt consomme inutilement.' },
    { q: 'Avec un moteur essence, pour rouler économiquement, je passe le rapport supérieur vers', a: ['1 500 tr/min', '2 500 tr/min', '4 000 tr/min'], c: 1, img: { photo: 'carrefourVillage' }, e: 'Vers 2 500 tr/min (2 000 pour un diesel).' },
    { q: 'Pour un trajet de 500 m, je choisis de préférence', a: ['La marche', 'La voiture'], c: 0, img: { photo: 'pisteCyclable' }, e: 'À pied pour moins d\'1 km.' },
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
    { q: 'L\'ABS', a: ['Raccourcit toujours la distance de freinage', 'Empêche les roues de se bloquer', 'Évite de reculer en côte'], c: 1, img: { photo: 'pneu' }, e: 'Il empêche le blocage des roues pour garder la direction.' },
    { q: 'Aquaplanage. Je', a: ['Freine fort', 'Débraye et ne freine pas', 'Accélère'], c: 1, img: { photo: 'pneu' }, e: 'Débrayer et tenir le volant droit.' },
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
    { q: 'Combien y a-t-il de degrés d\'infractions ?', a: ['3', '4', '5'], c: 1, img: { photo: 'police' }, e: '4 degrés.' },
    { q: 'Qui décide du retrait immédiat du permis ?', a: ['Le policier seul', 'Un magistrat (procureur du Roi)', 'La commune'], c: 1, img: { photo: 'police' }, e: 'Le policier l\'exécute, mais c\'est le magistrat qui décide.' },
    { q: 'Une déchéance du droit de conduire est prononcée par', a: ['Le juge', 'La police', 'L\'assurance'], c: 0, img: { photo: 'police' }, e: 'Par le juge, de 8 jours à 5 ans.' },
    { q: 'Tenir son GSM en main au volant est une infraction du', a: ['1er degré', '2e degré', '3e degré'], c: 2, img: { photo: 'gsm' }, e: 'Infraction du 3e degré.' }
  ]
}
);
