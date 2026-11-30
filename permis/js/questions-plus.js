/* Le Permis Réussi – questions d’entraînement supplémentaires, rangées par leçon.
   Questions originales écrites d’après les cours (code de la route belge, novembre 2026).
   Format : { q, a: [réponses], c: index de la bonne réponse, g: faute grave, img, e: explication } */
(function () {
  var ME = '#1f6feb', RED = '#e23b3b', GRN = '#21a35a', YEL = '#f2b705';
  var X = ['N', 'E', 'S', 'W'];
  window.QPLUS = {
    'intro-permis': [
      { q: 'Le document de réussite de l’examen théorique est valable', a: ['1 an', '3 ans', '10 ans'], c: 1, e: 'La réussite de l’examen théorique reste valable 3 ans.' },
      { q: 'J’ai fait une faute grave et 3 petites erreurs à l’examen théorique. Mon score est', a: ['42/50 : réussi', '41/50 : réussi', '40/50 : échoué'], c: 0, e: '50 − 5 (faute grave) − 3 (erreurs) = 42/50. Il faut 41/50 : c’est réussi.' },
      { q: 'Avec un permis provisoire, je peux conduire en France pendant les vacances', a: ['Oui, avec mon guide', 'Non, le permis provisoire ne vaut qu’en Belgique'], c: 1, e: 'Le permis provisoire permet de rouler partout en Belgique, aussi sur l’autoroute, mais pas à l’étranger.' },
      { q: 'Lors d’un contrôle, une photocopie de mon permis de conduire suffit', a: ['Oui', 'Non'], c: 1, e: 'Tu dois avoir sur toi l’original de ton permis de conduire et ta carte d’identité.' },
      { q: 'Quel document dois-je avoir dans la voiture ?', a: ['Le certificat d’immatriculation', 'La facture d’achat de la voiture', 'Le carnet d’entretien'], c: 0, e: 'À bord : permis, carte d’identité, certificat d’immatriculation, attestation d’assurance, et selon le cas les certificats de contrôle technique et de conformité.' },
      { q: 'Un médecin me déclare inapte à conduire. Je remets mon permis à la commune dans', a: ['Les 4 jours ouvrables', 'Le mois qui suit', 'L’année qui suit'], c: 0, e: 'Une personne déclarée inapte ne peut plus conduire et remet son permis à la commune dans les 4 jours ouvrables.' },
      { q: 'Depuis le 1er janvier 2026, la théorie et la pratique du permis doivent être suivies', a: ['Dans la même région', 'Dans deux régions différentes', 'Où je veux, sans règle'], c: 0, e: 'Depuis le 1er janvier 2026, la théorie et la pratique doivent être suivies dans la même région.' }
    ],
    'intro-vehicules': [
      { q: 'Une trottinette électrique (25 km/h maximum) suit en général les règles', a: ['Des piétons', 'Des cyclistes', 'Des motocyclistes'], c: 1, e: 'Les engins de déplacement motorisés (trottinette, monoroue…) suivent en général les règles des cyclistes.' },
      { q: 'Avec le permis B, je peux conduire un minibus de 12 places assises (conducteur compris)', a: ['Oui', 'Non'], c: 1, e: 'Le permis B autorise au maximum 8 passagers en plus du conducteur. Au-delà, il faut un permis D1 ou D.' },
      { q: 'Le permis B donne aussi le droit de conduire un cyclomoteur', a: ['Oui', 'Non'], c: 0, e: 'Le permis B donne le droit de conduire un cyclomoteur (catégorie AM).' },
      { q: 'Le conducteur d’un speed pedelec (vélo électrique jusqu’à 45 km/h) doit', a: ['Porter un casque, et le vélo a une plaque', 'Respecter seulement les règles des cyclistes, sans casque'], c: 0, e: 'Le speed pedelec est un cyclomoteur (classe P) : casque et plaque obligatoires.' },
      { q: 'Une camionnette est un véhicule destiné à transporter', a: ['Des personnes, plus de 8 passagers', 'Des choses, avec une MMA de 3,5 t au maximum'], c: 1, e: 'La camionnette transporte des choses et sa MMA ne dépasse pas 3,5 t : le permis B suffit.' }
    ],
    'a1-chaussee': [
      { q: 'Le trottoir est réservé', a: ['Aux piétons', 'Aux piétons et aux voitures en stationnement', 'Aux cyclistes rapides'], c: 0, e: 'Le trottoir est la partie de la voie publique réservée aux piétons, en général surélevée et revêtue.' },
      { q: 'Un carrefour, c’est', a: ['L’endroit où deux voies publiques ou plus se rejoignent', 'Uniquement un endroit avec des feux'], c: 0, e: 'Un carrefour est l’endroit où deux voies publiques ou plus se rejoignent, avec ou sans feux.' },
      { q: 'Sur une chaussée normale, je peux m’écarter du bord droit pour', a: ['Dépasser ou me placer pour tourner à gauche', 'Rouler au milieu quand la route est libre'], c: 0, e: 'Tu restes près du bord droit. Tu t’en écartes seulement pour dépasser, te placer pour tourner à gauche, éviter un obstacle ou rouler en files dans un trafic dense.' },
      { q: 'La lettre N sur ce panneau indique', a: ['Une route nationale', 'Une route vers le nord', 'Une nouvelle route'], c: 0, img: { signs: ['F23:N4'] }, e: 'A = autoroute, E = route européenne, N = route nationale.' },
      { q: '« Dépasser » un autre usager, c’est', a: ['Passer devant un usager qui roule dans le même sens', 'Rencontrer un usager qui vient en sens inverse'], c: 0, e: 'Dépasser = passer devant un usager qui roule dans le même sens. Croiser = le rencontrer en sens inverse.' }
    ],
    'a2-bandes': [
      { q: 'En agglomération, avec deux bandes dans mon sens, je peux', a: ['Prendre la bande la plus adaptée à ma destination', 'Rouler uniquement sur la bande de droite'], c: 0, e: 'En agglomération, avec au moins deux bandes dans ton sens, tu peux prendre la bande la plus adaptée à ta destination.' },
      { q: 'Trafic dense, on roule en files. Je change de file pour gagner une place', a: ['C’est permis', 'C’est interdit'], c: 1, e: 'Quand on roule en files, il est interdit de changer de file pour gagner une place.' },
      { q: 'La circulation est fluide et ma bande se termine dans 200 m. Pour passer sur l’autre bande', a: ['Je cède le passage aux véhicules qui y roulent', 'Je roule jusqu’au bout : la tirette me donne la priorité'], c: 0, g: true, e: 'La tirette ne s’applique que lorsque la circulation est fortement ralentie. En trafic fluide, changer de bande est une manœuvre : tu cèdes le passage.' },
      { q: 'Une bande est marquée « BUS ». Avec ma voiture', a: ['Je ne roule pas dessus, mais je l’emprunte juste avant le carrefour pour tourner', 'Je peux rouler dessus si elle est vide'], c: 0, img: { signs: ['F17'] }, e: 'La bande bus est réservée aux bus (et aux usagers indiqués). Tu peux la franchir, et pour tourner tu l’empruntes à proximité immédiate du carrefour.' },
      { q: 'Ligne double : la ligne de mon côté est discontinue. Je peux la franchir', a: ['Oui', 'Non'], c: 0, e: 'Avec une ligne double, tu suis la ligne qui est de ton côté : discontinue de ton côté, tu peux franchir.' },
      { q: 'Pendant des travaux, des lignes orange sont peintes sur la route', a: ['Elles remplacent les marques blanches', 'Elles n’ont aucune valeur'], c: 0, e: 'Les marques orange remplacent les marques blanches pendant la durée des travaux.' }
    ],
    'a3-cyclistes': [
      { q: 'Je peux traverser une piste cyclable pour entrer dans une propriété', a: ['Oui, en cédant le passage aux cyclistes', 'Non, jamais'], c: 0, e: 'Tu peux traverser la piste cyclable pour entrer dans une propriété, en sortir ou tourner, en cédant le passage aux cyclistes qui l’utilisent.' },
      { q: 'Un enfant de 8 ans roule à vélo sur le trottoir', a: ['C’est permis', 'C’est interdit'], c: 0, e: 'Les enfants de moins de 10 ans peuvent rouler à vélo sur le trottoir.' },
      { q: 'Je peux stationner à 3 m avant un passage pour cyclistes', a: ['Oui', 'Non'], c: 1, e: 'Arrêt et stationnement sont interdits sur le passage pour cyclistes et à moins de 5 m avant celui-ci.' },
      { q: 'Sous un sens interdit, un panneau additionnel indique « excepté cyclistes ». Cela signifie', a: ['Que des cyclistes peuvent arriver en face : je dois m’attendre à les croiser', 'Que les cyclistes ne peuvent pas entrer'], c: 0, e: 'C’est un sens unique limité : les cyclistes peuvent rouler dans les deux sens.' },
      { q: 'Hors agglomération, deux cyclistes roulent de front sur une route étroite. Une voiture arrive derrière eux. Ils doivent', a: ['Se mettre en file', 'Continuer de front'], c: 0, e: 'Les cyclistes peuvent rouler à deux de front. Hors agglomération, ils se mettent en file quand un véhicule arrive par derrière et que la route est trop étroite.' }
    ],
    'a4-autoroute': [
      { q: 'Sur autoroute, quand la circulation est fluide, je roule', a: ['Sur la bande de droite', 'Sur la bande du milieu', 'Sur la bande de mon choix'], c: 0, e: 'Tu roules sur la bande de droite ; les autres bandes servent à dépasser.' },
      { q: 'J’ai raté ma sortie. Je fais marche arrière sur la bande d’arrêt d’urgence', a: ['C’est permis si je suis prudent', 'C’est interdit'], c: 1, g: true, e: 'Marche arrière et demi-tour sont interdits sur l’autoroute. Tu continues jusqu’à la sortie suivante.' },
      { q: 'La vitesse minimale de 70 km/h sur autoroute s’applique', a: ['Toujours, même dans un embouteillage', 'Quand les conditions le permettent'], c: 1, e: 'La vitesse minimale de 70 km/h vaut si les conditions le permettent : pas dans un embouteillage ni dans le brouillard.' },
      { q: 'Ma voiture est en panne sur l’autoroute. Avant de sortir, je', a: ['Mets la veste fluo', 'Sors le plus vite possible sans rien'], c: 0, e: 'Sur l’autoroute, la veste fluo est obligatoire quand tu sors du véhicule en panne.' },
      { q: 'Sur une autoroute à 3 bandes, un camion de 12 t peut rouler sur la bande de gauche', a: ['Oui', 'Non, il ne peut utiliser que les deux bandes de droite'], c: 1, e: 'Sur une autoroute d’au moins 3 bandes, les camions de plus de 3,5 t ne peuvent utiliser que les deux bandes de droite.' }
    ],
    'a5-route-auto': [
      { q: 'Panne sur une route pour automobiles. Je place le triangle de danger à au moins', a: ['30 m', '100 m', '10 m'], c: 0, e: 'Sur une route pour automobiles, le triangle se place à au moins 30 m. Les 100 m ne sont obligatoires que sur l’autoroute.' },
      { q: 'Une route pour automobiles peut avoir des carrefours avec des feux', a: ['Oui', 'Non'], c: 0, img: { signs: ['F9'] }, e: 'Contrairement à l’autoroute, la route pour automobiles peut avoir des carrefours, réglés par des feux ou des panneaux de priorité.' },
      { q: 'En Wallonie, sur une route pour automobiles à une bande dans chaque sens, sans terre-plein, la vitesse maximale est', a: ['90 km/h', '120 km/h', '70 km/h'], c: 0, g: true, e: 'Sur une route pour automobiles, la vitesse est celle d’une route normale : 90 km/h en Wallonie (120 km/h seulement avec 2×2 bandes séparées par un terre-plein).' }
    ],
    'a6-endroits': [
      { q: 'Un panneau à fond orange porte le nom d’une commune. Ma vitesse', a: ['Passe à 50 km/h', 'Ne change pas : c’est seulement la limite de la commune'], c: 1, e: 'Seul le panneau blanc avec le nom de la localité indique une agglomération. Le panneau coloré indique la limite de la commune.' },
      { q: 'Dans une zone résidentielle, des enfants jouent sur la chaussée. Je', a: ['Klaxonne pour qu’ils s’écartent', 'Ne les mets pas en danger et je m’arrête si nécessaire'], c: 1, g: true, img: { signs: ['F12a'] }, e: 'Dans une zone résidentielle, les jeux sont autorisés sur toute la largeur de la voie. Tu roules à 20 km/h maximum et tu t’arrêtes si nécessaire.' },
      { q: 'Je peux rouler dans le sens de la longueur sur un site spécial franchissable réservé aux trams et aux bus', a: ['Oui', 'Non, je peux seulement le traverser'], c: 1, e: 'Le site spécial franchissable peut être traversé (pour tourner, par exemple), mais pas emprunté dans le sens de la longueur.' },
      { q: 'Je peux stationner sur un ralentisseur', a: ['Oui', 'Non'], c: 1, img: { signs: ['A14'] }, e: 'L’arrêt et le stationnement sont interdits sur un dispositif surélevé.' },
      { q: 'Ce panneau indique un chemin réservé. Avec ma voiture', a: ['Je peux emprunter ce chemin', 'Je ne peux pas l’emprunter'], c: 1, img: { signs: ['F99a'] }, e: 'Le chemin réservé est réservé aux usagers dessinés sur le panneau (piétons, cyclistes, cavaliers…).' }
    ],
    'b7-pietons': [
      { q: 'Une personne avec une canne blanche veut traverser. Je', a: ['La laisse traverser', 'Continue, j’ai la priorité'], c: 0, g: true, e: 'Une personne avec une canne blanche ou un chien guide doit pouvoir traverser : tu la laisses passer.' },
      { q: 'J’approche d’un passage pour piétons sans feux. Je peux dépasser la voiture devant moi', a: ['Oui, si je suis prudent', 'Non'], c: 1, g: true, e: 'Il est interdit de dépasser un véhicule à 4 roues ou plus à l’approche d’un passage pour piétons qui n’est pas réglé par des feux ou un agent.' },
      { q: 'Le trottoir est en travaux et des piétons marchent sur la chaussée. Je', a: ['Les respecte et ne les mets pas en danger', 'Klaxonne pour qu’ils se rangent'], c: 0, g: true, e: 'Quand le trottoir est impraticable, les piétons peuvent marcher sur la chaussée : tu dois les respecter et ne pas les mettre en danger.' },
      { q: 'Un enfant joue au bord de la chaussée. Je', a: ['Redouble de prudence et suis prêt à m’arrêter', 'Klaxonne et garde ma vitesse'], c: 0, e: 'Près des enfants et des personnes âgées, redouble de prudence et sois prêt à t’arrêter.' },
      { q: 'Je tourne à gauche. Un piéton traverse la rue dans laquelle j’entre, sans passage marqué. Je', a: ['Le laisse passer', 'Passe avant lui : il n’y a pas de passage pour piétons'], c: 0, g: true, img: { scene: { arms: X, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }], people: [{ x: 110, y: 186, r: 0 }] } }, e: 'Quand tu tournes, tu laisses passer les piétons qui traversent la chaussée dans laquelle tu entres, même sans passage marqué.' }
    ],
    'b8-conducteurs': [
      { q: 'Sur un long trajet, pour lutter contre la fatigue, je fais une pause', a: ['Toutes les 2 heures', 'Toutes les 5 heures', 'Seulement quand j’ai sommeil'], c: 0, e: 'La fatigue allonge le temps de réaction : fais une pause toutes les 2 heures.' },
      { q: 'Je peux utiliser mon GSM tenu en main quand ma voiture est en stationnement', a: ['Oui', 'Non'], c: 0, e: 'Le GSM en main est permis seulement quand le véhicule est à l’arrêt réglementaire ou en stationnement.' },
      { q: 'Un médicament porte un pictogramme en forme de triangle. Cela signifie', a: ['Qu’il peut diminuer ma capacité à conduire : je lis la notice', 'Qu’il n’a aucun effet sur la conduite'], c: 0, e: 'Le triangle avertit d’un effet possible sur la conduite (somnolence…). Lis la notice avant de prendre le volant.' },
      { q: 'Un cavalier peut circuler seul à partir de', a: ['10 ans', '14 ans', '18 ans'], c: 1, e: 'Un cavalier doit avoir au moins 14 ans pour circuler seul.' },
      { q: 'À l’arrêt, j’accélère au point mort pour faire du bruit', a: ['C’est permis', 'C’est interdit'], c: 1, e: 'Il est interdit de faire tourner le moteur inutilement à l’arrêt.' }
    ],
    'c9-mma': [
      { q: 'La MMA de mon véhicule est indiquée', a: ['Sur le certificat d’immatriculation', 'Sur les pneus', 'Sur mon permis de conduire'], c: 0, e: 'La masse maximale autorisée est fixée et indiquée sur le certificat d’immatriculation.' },
      { q: 'Ce panneau interdit l’accès', a: ['Aux véhicules dont la masse en charge dépasse 5,5 t', 'Aux véhicules de plus de 5,5 m de long'], c: 0, img: { signs: ['C21:5,5'] }, e: 'Le C21 vise la masse en charge, c’est-à-dire le poids réel du véhicule au moment où il passe.' },
      { q: 'Ma camionnette a une MMA de 3 500 kg. Je la charge jusqu’à 3 800 kg', a: ['C’est permis si je roule lentement', 'C’est interdit'], c: 1, e: 'La masse en charge ne peut jamais dépasser la MMA.' },
      { q: 'Avec la formation complémentaire (code 96), l’ensemble voiture + remorque peut atteindre', a: ['3 500 kg', '4 250 kg', '7 500 kg'], c: 1, e: 'Avec le code 96, l’ensemble voiture + remorque peut aller jusqu’à 4 250 kg de MMA.' }
    ],
    'c10-chargement': [
      { q: 'Mon chargement dépasse l’arrière de 80 cm. Je dois mettre le panneau à bandes rouges et blanches', a: ['Oui', 'Non, c’est obligatoire seulement au-delà d’1 m'], c: 1, e: 'Le panneau carré de 50 cm à bandes rouges et blanches est obligatoire quand le chargement dépasse l’arrière de plus d’1 m.' },
      { q: 'Le conducteur qui fait une marche arrière doit garder sa ceinture', a: ['Oui', 'Non, il en est dispensé'], c: 1, e: 'Le conducteur qui effectue une marche arrière est dispensé de la ceinture.' },
      { q: 'Un enfant peut utiliser la ceinture normale, sans siège ni rehausseur, à partir de', a: ['1,20 m', '1,35 m', '1,50 m'], c: 1, e: 'En dessous d’1,35 m, l’enfant doit être attaché dans un système de retenue adapté.' },
      { q: 'Avant de démarrer, je règle dans l’ordre', a: ['Le siège, les rétroviseurs, puis la ceinture', 'La ceinture, les rétroviseurs, puis le siège'], c: 0, e: 'Règle d’abord le siège, puis les rétroviseurs, puis attache ta ceinture.' },
      { q: 'Le haut de l’appuie-tête doit être', a: ['Au niveau du sommet du crâne', 'Au niveau de la nuque', 'Le plus bas possible'], c: 0, e: 'Le haut de l’appuie-tête se place au niveau du sommet du crâne, le plus près possible de la tête.' },
      { q: 'Mon chargement tombe sur la route et je ne peux pas l’enlever tout de suite. Je', a: ['Le signale avec le triangle de danger', 'Continue ma route'], c: 0, e: 'Un chargement tombé qui ne peut pas être enlevé tout de suite doit être signalé avec le triangle de danger.' }
    ],
    'c11-feux': [
      { q: 'Brouillard : je vois à 150 m. J’utilise', a: ['Les feux de croisement', 'Les feux de route', 'Le feu de brouillard arrière'], c: 0, e: 'Visibilité sous 200 m : feux de croisement. Le feu de brouillard arrière n’est permis qu’en dessous de 100 m (ou par forte pluie).' },
      { q: 'En plein jour, par beau temps, je peux rouler avec les feux de croisement', a: ['Oui', 'Non'], c: 0, e: 'Les feux de croisement sont autorisés aussi en plein jour.' },
      { q: 'Mon clignotant bat beaucoup plus vite que d’habitude. Cela signifie', a: ['Qu’une ampoule est grillée', 'Que tout est normal'], c: 0, e: 'Si une ampoule est grillée, le clignotant bat plus vite : fais-la remplacer.' },
      { q: 'La nuit, hors agglomération, je veux prévenir le conducteur devant moi que je vais le dépasser. J’utilise', a: ['Un appel de phares bref', 'Un long coup de klaxon'], c: 0, e: 'De jour hors agglomération, un coup de klaxon est permis. La nuit, utilise plutôt un appel de phares bref.' },
      { q: 'La nuit, je stationne sur une route non éclairée hors agglomération. J’allume', a: ['Les feux de position', 'Aucun feu', 'Les feux de route'], c: 0, e: 'La nuit, sur une route sans éclairage, un véhicule à l’arrêt ou en stationnement doit avoir ses feux de position.' },
      { q: 'Sur autoroute, un bouchon apparaît et je dois freiner fort. Je peux allumer', a: ['Les feux de détresse pour prévenir ceux qui me suivent', 'Les feux de brouillard avant'], c: 0, e: 'Les feux de détresse servent aussi à signaler un freinage brusque ou un fort ralentissement.' }
    ],
    'd12-vitesse': [
      { q: 'En Wallonie, sur une route à 2×2 bandes séparées par un terre-plein central, la vitesse maximale est', a: ['90 km/h', '120 km/h', '70 km/h'], c: 1, g: true, e: 'Sur une route d’au moins 2×2 bandes séparées par un terre-plein, la vitesse maximale est de 120 km/h (sauf panneau).' },
      { q: 'Je viens de passer ce panneau, en Wallonie, sans autre limitation. Ma vitesse maximale est', a: ['30 km/h', '50 km/h', '70 km/h'], c: 1, g: true, img: { signs: ['F1'] }, e: 'En agglomération, la vitesse maximale est 50 km/h (30 km/h par défaut en Région de Bruxelles-Capitale).' },
      { q: 'Un panneau C43 « 70 » est placé au-dessus du panneau d’agglomération. Il vaut', a: ['Pour toute l’agglomération', 'Jusqu’au prochain carrefour seulement'], c: 0, e: 'Placé au-dessus du panneau d’agglomération, le C43 vaut pour toute l’agglomération.' },
      { q: 'Ce panneau signifie', a: ['Fin de toutes les interdictions locales signalées', 'Fin de la limitation à 70 km/h uniquement'], c: 0, img: { signs: ['C46'] }, e: 'Le C46 met fin à toutes les interdictions signalées (vitesse, dépassement…).' },
      { q: 'Il pleut fort et la visibilité est mauvaise. La vitesse maximale est de 90 km/h. Je', a: ['Peux rouler à 90 km/h', 'Adapte ma vitesse et roule moins vite'], c: 1, g: true, e: 'La vitesse maximale n’est pas une vitesse à atteindre : adapte-la à la visibilité, à la météo et à la circulation.' },
      { q: 'Je roule à 55 km/h dans une zone 30. Je risque un retrait immédiat du permis', a: ['Oui', 'Non'], c: 0, e: 'En zone 30, aux abords d’école ou en agglomération, un excès de plus de 20 km/h peut entraîner un retrait immédiat.' }
    ],
    'd13-arret': [
      { q: 'À 70 km/h sur route sèche, ma distance d’arrêt est d’environ', a: ['40 m', '70 m', '108 m'], c: 1, e: 'Réaction : 7 × 3 = 21 m. Freinage : 7 × 7 = 49 m. Arrêt : 21 + 49 = 70 m.' },
      { q: 'À 90 km/h, pendant une seconde de réaction, je parcours environ', a: ['15 m', '27 m', '50 m'], c: 1, e: 'Distance de réaction : (90 ÷ 10) × 3 = 27 m.' },
      { q: 'Sur route mouillée, ma distance d’arrêt', a: ['Est plus longue', 'Ne change pas', 'Est plus courte'], c: 0, e: 'Sur route mouillée, la distance d’arrêt augmente : prends environ la moitié de marge en plus.' },
      { q: 'Je suis fatigué. Mon temps de réaction', a: ['Augmente', 'Diminue', 'Ne change pas'], c: 0, e: 'Fatigue, alcool, drogues, médicaments et distractions allongent le temps de réaction.' },
      { q: 'Pour vérifier ma distance de sécurité, je compte au moins', a: ['2 secondes', 'Une demi-seconde', '10 secondes'], c: 0, e: 'Garde au moins 2 secondes d’écart : quand la voiture devant passe un point fixe, compte « mille et un, mille et deux ».' }
    ],
    'e14-croisement': [
      { q: 'La nuit, je croise un cycliste. J’utilise', a: ['Les feux de croisement', 'Les feux de route'], c: 0, e: 'La nuit, tu passes en feux de croisement pour croiser tout usager.' },
      { q: 'Deux voitures face à face tournent à gauche au même carrefour, sans marquage. Elles se croisent', a: ['Par la droite : chacune passe derrière l’autre', 'Par la gauche : elles passent l’une devant l’autre'], c: 0, e: 'En Belgique, deux véhicules qui tournent à gauche face à face se croisent par la droite, en tournant autour du centre du carrefour.' },
      { q: 'Des voitures sont garées de mon côté. Une voiture de police arrive en face, sans sirène. Qui passe d’abord ?', a: ['La police, car l’obstacle est de mon côté', 'Moi, car la police n’a pas de sirène'], c: 0, g: true, e: 'Celui qui a l’obstacle de son côté cède le passage à celui qui vient en face. Sans sirène, la police n’a pas de priorité particulière, mais la règle de l’obstacle s’applique.' }
    ],
    'e15-depasser': [
      { q: 'Avant de dépasser, je vérifie que la voiture qui me suit n’a pas déjà commencé à me dépasser', a: ['Oui', 'Non, ce n’est pas utile'], c: 0, e: 'Avant de dépasser, vérifie que personne derrière toi n’a déjà commencé à te dépasser.' },
      { q: 'Le conducteur devant moi a mis son clignotant gauche pour tourner. Je peux le dépasser par la gauche', a: ['Oui', 'Non'], c: 1, g: true, e: 'Tu ne dépasses pas par la gauche un conducteur qui a annoncé qu’il tournait à gauche. S’il s’est placé à gauche, tu le dépasses par la droite.' },
      { q: 'Pour dépasser plus vite, je peux dépasser la vitesse maximale pendant quelques secondes', a: ['Oui', 'Non, jamais'], c: 1, g: true, e: 'Tu ne peux dépasser que si tu peux le faire rapidement sans dépasser la vitesse maximale.' },
      { q: 'Après avoir dépassé, je reviens à droite', a: ['En coupant la route du véhicule dépassé', 'Avec le clignotant droit, sans gêner le véhicule dépassé'], c: 1, e: 'Mets ton clignotant droit et reviens à droite sans couper la route de celui que tu as dépassé.' },
      { q: 'Les rails du tram sont du côté droit de la chaussée. Je dépasse le tram', a: ['Par la gauche, prudemment', 'Par la droite, en montant sur le trottoir'], c: 0, e: 'Le tram se dépasse par la droite. Si les rails sont à droite ou si c’est impossible, tu peux le dépasser par la gauche, prudemment.' }
    ],
    'e16-interdit': [
      { q: 'Virage sans visibilité, route sans bandes de circulation. Je peux dépasser un tracteur', a: ['Oui', 'Non'], c: 1, g: true, img: { signs: ['A1a'] }, e: 'Dans un virage sans visibilité suffisante, il est interdit de dépasser un véhicule à plus de deux roues.' },
      { q: 'Route à double sens : la voiture devant moi dépasse un camion. Je les dépasse tous les deux en même temps', a: ['C’est permis', 'C’est interdit'], c: 1, g: true, e: 'Sur une route à double sens, il est interdit de « tripler » : dépasser une voiture qui est elle-même en train de dépasser une autre voiture.' },
      { q: 'La voiture devant moi dépasse un cycliste. Je peux la dépasser', a: ['Oui, si la route est libre et que je ne franchis pas de ligne continue', 'Non, jamais'], c: 0, e: 'Tu peux dépasser une voiture qui dépasse un deux-roues, si toutes les conditions d’un dépassement sont réunies.' },
      { q: 'Ce panneau est valable', a: ['Jusqu’au prochain carrefour ou jusqu’au panneau de fin', 'Sur 100 m seulement'], c: 0, img: { signs: ['C35'] }, e: 'L’interdiction de dépasser vaut jusqu’au prochain carrefour ou jusqu’au panneau C37.' },
      { q: 'J’approche d’un passage à niveau avec barrières. Je peux dépasser une voiture', a: ['Oui, si c’est sans danger et sans franchir de ligne continue', 'Non, jamais'], c: 0, e: 'L’interdiction concerne les passages à niveau sans barrières. Avec barrières, le dépassement reste permis s’il est sans danger.' }
    ],
    'f17-agents': [
      { q: 'Un agent balance une lampe rouge dans ma direction. Je', a: ['M’arrête', 'Passe prudemment'], c: 0, g: true, e: 'Un agent qui balance une lampe rouge vers toi t’ordonne de t’arrêter.' },
      { q: 'Le feu est rouge, mais l’agent me fait signe d’avancer. Je', a: ['Avance', 'Attends le feu vert'], c: 0, g: true, e: 'Les injonctions des agents priment sur les feux, les panneaux, les marques et les règles de priorité.' },
      { q: 'Un patrouilleur scolaire arrête la circulation pour faire traverser des enfants. Je', a: ['M’arrête', 'Continue : ce n’est pas un policier'], c: 0, g: true, e: 'Les patrouilleurs scolaires sont des agents qualifiés dans les limites de leur mission : tu dois obéir.' },
      { q: 'Un agent me demande de déplacer ma voiture, pourtant bien stationnée, pour une manifestation. Je', a: ['Dois la déplacer', 'Peux refuser'], c: 0, e: 'Un agent peut demander de déplacer un véhicule même bien stationné. Si tu refuses, il peut le faire déplacer.' }
    ],
    'f18-feux': [
      { q: 'Ce feu clignote et il n’y a aucun panneau de priorité. Je dois céder le passage', a: ['Aux conducteurs qui viennent de droite', 'À personne : je passe'], c: 0, g: true, img: { light: 'L-orangecl' }, e: 'Orange clignotant : tu passes avec prudence et tu appliques les panneaux de priorité ou, sans panneau, la priorité de droite.' },
      { q: 'Au-dessus de ma bande, une croix rouge est allumée. Je', a: ['N’emprunte pas cette bande', 'Peux y rouler prudemment'], c: 0, g: true, e: 'Croix rouge au-dessus d’une bande : la bande est interdite.' },
      { q: 'Une flèche orange clignotante vers la droite est allumée. Je peux tourner à droite', a: ['Oui, en cédant le passage aux piétons et cyclistes qui traversent', 'Non, j’attends le vert'], c: 0, e: 'Flèche orange clignotante : tu peux passer dans cette direction en cédant le passage aux piétons et cyclistes qui traversent.' },
      { q: 'Le feu est vert. Je tourne à gauche et la voiture A arrive en face, tout droit. Je', a: ['La laisse passer', 'Passe d’abord : j’ai le vert'], c: 0, g: true, img: { scene: { arms: X, lights: { S: 'vert' }, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }, { arm: 'N', color: RED, label: 'A', move: 'straight' }] } }, e: 'Le feu vert ne donne pas une priorité absolue : en tournant à gauche, tu laisses passer ceux qui viennent en face.' },
      { q: 'Ce feu à barre blanche horizontale concerne', a: ['Les trams et les bus', 'Les voitures', 'Les cyclistes'], c: 0, img: { light: 'L-tram' }, e: 'Les feux à barres et points blancs sont réservés aux trams et aux bus : tu ne les suis pas.' }
    ],
    'f19-panneaux': [
      { q: 'Ce panneau signifie', a: ['Voie prioritaire : j’ai la priorité aux carrefours jusqu’au panneau de fin', 'Priorité au prochain carrefour seulement'], c: 0, img: { signs: ['B9'] }, e: 'Le B9 donne la priorité à tous les carrefours jusqu’au panneau de fin de voie prioritaire (B11).' },
      { q: 'Au carrefour annoncé par ce panneau', a: ['Je cède le passage aux conducteurs venant de droite', 'J’ai la priorité'], c: 0, g: true, img: { signs: ['B17'] }, e: 'Le B17 annonce un carrefour où s’applique la priorité de droite.' },
      { q: 'Des triangles blancs sont peints devant moi au carrefour. Je', a: ['Cède le passage et je ne m’arrête que si nécessaire', 'M’arrête toujours complètement'], c: 0, img: { scene: { arms: X, marks: { S: 'teeth' }, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous' }] } }, e: 'Les dents de requin ont la même valeur que le B1 : céder le passage, sans arrêt obligatoire.' },
      { q: 'Un tracteur agricole avec un gyrophare orange arrive. Il est prioritaire', a: ['Oui', 'Non'], c: 1, e: 'Les tracteurs ne sont jamais prioritaires. Seuls les véhicules de police, de pompiers et les ambulances le sont, avec la sirène.' },
      { q: 'Sur une voie prioritaire, je quitte le tracé de la priorité indiqué sur le panneau additionnel. Les conducteurs qui suivent ce tracé', a: ['Ont la priorité sur moi', 'Doivent me céder le passage'], c: 0, g: true, e: 'Si tu quittes le tracé de la voie prioritaire, tu n’as plus la priorité sur ceux qui le suivent.' },
      { q: 'Pour sortir d’un rond-point, je mets', a: ['Le clignotant droit', 'Le clignotant gauche', 'Aucun clignotant'], c: 0, e: 'Pour sortir d’un rond-point, mets ton clignotant droit et laisse passer les cyclistes et piétons.' }
    ],
    'f20-droite': [
      { q: 'Carrefour sans signalisation. Le cycliste A arrive de ma droite. Je', a: ['Lui cède le passage', 'Passe : les cyclistes n’ont pas la priorité'], c: 0, g: true, img: { scene: { arms: X, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'E', kind: 'bike', color: RED, label: 'A' }] } }, e: 'La priorité de droite s’applique quel que soit le type de véhicule : cycliste, bus, cavalier…' },
      { q: 'Je sors en marche arrière de mon garage. Je cède le passage', a: ['À tous les usagers', 'Seulement à ceux qui viennent de droite'], c: 0, g: true, e: 'Sortir d’un garage ou faire une marche arrière est une manœuvre : tu cèdes le passage à tous les autres usagers.' },
      { q: 'Une voiture fait demi-tour devant moi. Qui a la priorité ?', a: ['Moi', 'Elle'], c: 0, e: 'Faire demi-tour est une manœuvre : celui qui la fait cède le passage à tous les autres usagers.' },
      { q: 'Je sors d’un chemin de terre et j’arrive sur une route asphaltée. La voiture A vient de ma gauche. Qui passe en premier ?', a: ['La voiture A', 'Moi, car elle vient de gauche'], c: 0, g: true, img: { scene: { arms: X, dirt: ['S'], vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'W', color: RED, label: 'A', move: 'straight' }] } }, e: 'Celui qui sort d’un chemin de terre doit céder le passage à tous les usagers de la route revêtue.' },
      { q: 'Même quand j’ai la priorité, j’approche d’un carrefour', a: ['Prudemment, prêt à réagir', 'Le plus vite possible'], c: 0, e: 'Quelqu’un peut ne pas respecter ta priorité : approche chaque carrefour avec prudence.' },
      { q: 'Carrefour sans feux ni panneaux. Un tram arrive de ma gauche. Qui a la priorité ?', a: ['Le tram', 'Moi, car il vient de gauche'], c: 0, g: true, img: { scene: { arms: X, tram: 'EW', vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'straight' }, { arm: 'W', kind: 'tram', label: 'Tram' }] } }, e: 'Le tram, véhicule sur rails, a toujours la priorité, sauf si un feu ou un agent l’arrête.' }
    ],
    'f21-tourner': [
      { q: 'Je tourne à gauche. Un cyclomotoriste arrive en face et va tout droit. Je', a: ['Le laisse passer', 'Passe avant lui : il roule moins vite'], c: 0, g: true, img: { scene: { arms: X, vehicles: [{ arm: 'S', me: true, color: ME, label: 'Vous', move: 'left', blink: 'left' }, { arm: 'N', kind: 'moto', color: RED, label: 'A', move: 'straight' }] } }, e: 'En tournant à gauche, tu laisses passer ceux qui viennent en face et vont tout droit ou à droite.' },
      { q: 'Route à double sens avec des rails de tram au milieu. Pour tourner à gauche, je me place', a: ['Près de l’axe de la chaussée, même sur les rails', 'Le plus à droite possible'], c: 0, e: 'Pour tourner à gauche sur une route à double sens, serre vers l’axe de la chaussée, même s’il y a des rails de tram.' },
      { q: 'J’ai dépassé la ligne continue dans une bande marquée d’une flèche tout droit, alors que je voulais tourner à droite. Je', a: ['Continue tout droit', 'Tourne quand même à droite'], c: 0, g: true, e: 'Une fois la ligne continue franchie, tu dois suivre la flèche de ta bande. Choisis ta bande à temps.' },
      { q: 'Pour tourner à droite, je me place', a: ['Le plus à droite possible', 'Au milieu de la chaussée'], c: 0, e: 'Pour tourner à droite, serre le plus possible à droite.' }
    ],
    'f22-tram': [
      { q: 'Les barrières du passage à niveau commencent à descendre. Je', a: ['M’arrête', 'Accélère pour passer avant la fermeture'], c: 0, g: true, img: { signs: ['A41'] }, e: 'Il est interdit de s’engager quand les barrières sont en mouvement, quand les feux rouges clignotent ou quand la sonnerie retentit.' },
      { q: 'Après le passage à niveau, la circulation est bloquée. Je', a: ['Ne m’engage pas sur les rails', 'M’engage et j’attends sur les rails'], c: 0, g: true, e: 'Ne t’engage jamais si tu n’es pas sûr de pouvoir dégager le passage à niveau.' },
      { q: 'Ma voiture est bloquée sur les rails d’un passage à niveau. Je', a: ['Fais sortir tout le monde et préviens immédiatement', 'Reste dans la voiture en attendant de l’aide'], c: 0, e: 'Fais sortir tout le monde et préviens immédiatement (numéro sur le boîtier près du passage, ou 112).' },
      { q: 'Le tram est à l’arrêt et des passagers descendent sur la chaussée. Je', a: ['Ralentis et m’arrête si nécessaire pour les laisser passer', 'Les dépasse rapidement par la gauche'], c: 0, g: true, e: 'Quand des passagers descendent du tram sur la chaussée, tu dois ralentir et t’arrêter si nécessaire.' },
      { q: 'Je peux stationner à 20 m d’un arrêt de tram', a: ['Oui', 'Non'], c: 0, e: 'Le stationnement est interdit à moins de 15 m de part et d’autre d’un arrêt de tram ou de bus. À 20 m, c’est permis.' }
    ],
    'g23-interdits': [
      { q: 'Ce panneau interdit l’accès', a: ['Aux véhicules à moteur, sauf aux deux-roues sans side-car', 'À tous les véhicules, vélos compris'], c: 0, img: { signs: ['C5'] }, e: 'Le C5 interdit l’accès aux véhicules à moteur, sauf aux deux-roues sans side-car.' },
      { q: 'Ce panneau m’interdit', a: ['De faire demi-tour', 'De tourner à gauche'], c: 0, img: { signs: ['C33'] }, e: 'Le C33 interdit de faire demi-tour.' },
      { q: 'Sous ce panneau, un panneau additionnel indique « excepté circulation locale ». J’habite dans cette rue. Je', a: ['Peux y entrer', 'Ne peux pas y entrer'], c: 0, img: { signs: ['C3'] }, e: 'L’exception « circulation locale » permet aux riverains et à ceux qui s’y rendent d’entrer.' },
      { q: 'Une flèche vers une sortie sur le panneau additionnel signifie que l’interdiction', a: ['Vaut seulement pour cette sortie', 'Vaut pour toute la route'], c: 0, e: 'Une flèche vers une sortie limite l’interdiction à cette sortie.' }
    ],
    'g24-obligatoire': [
      { q: 'Ce panneau m’oblige à', a: ['Aller tout droit ou tourner à droite', 'Tourner à droite uniquement'], c: 0, img: { signs: ['D1e'] }, e: 'Deux flèches : tu choisis l’une des deux directions indiquées.' },
      { q: 'Ce panneau signifie', a: ['Contourner par la droite ou par la gauche, au choix', 'Faire demi-tour'], c: 0, img: { signs: ['D3'] }, e: 'Le D3 oblige à contourner par la droite ou par la gauche, au choix.' },
      { q: 'Avec ce panneau, au carrefour, je', a: ['Dois tourner à gauche', 'Peux aller tout droit'], c: 0, g: true, img: { signs: ['D1c'] }, e: 'Flèche coudée vers la gauche : obligation de tourner à gauche au carrefour.' }
    ],
    'h25-stationnement1': [
      { q: 'Hors agglomération, je peux stationner sur un accotement en saillie', a: ['Oui', 'Non'], c: 0, e: 'Hors agglomération, tu peux stationner sur tout accotement, de plain-pied ou en saillie.' },
      { q: 'Je stationne sur l’accotement et il n’y a pas de trottoir. Je laisse pour les piétons un passage d’au moins', a: ['50 cm', '1 m', '1,5 m'], c: 2, e: 'S’il n’y a pas de trottoir, laisse au moins 1,5 m de passage pour les piétons.' },
      { q: 'Je me gare entre deux voitures. Je laisse devant et derrière moi au moins', a: ['50 cm', '1 m', '2 m'], c: 1, e: 'Laisse au moins 1 m devant et derrière ta voiture entre deux véhicules stationnés.' },
      { q: 'Je quitte ma voiture en stationnement. Je', a: ['Coupe le moteur, serre le frein à main et emporte la clé', 'Laisse la clé sur le contact si je reviens vite'], c: 0, e: 'Coupe le moteur, serre le frein à main, emporte la clé et les documents de bord.' },
      { q: 'Pour ouvrir ma portière côté rue, j’utilise de préférence', a: ['La main la plus éloignée de la portière', 'La main la plus proche de la portière'], c: 0, e: 'Avec la main la plus éloignée, tu tournes naturellement la tête et tu vois les cyclistes qui arrivent.' },
      { q: 'Je suis immobilisé à un feu rouge. C’est', a: ['Un arrêt', 'Un stationnement', 'Ni un arrêt ni un stationnement'], c: 2, e: 'S’immobiliser à cause de la circulation (feu rouge, embouteillage) n’est ni un arrêt ni un stationnement.' }
    ],
    'h26-stationnement2': [
      { q: 'Je stationne devant l’entrée de garage de mon voisin, seulement 5 minutes', a: ['C’est permis', 'C’est interdit'], c: 1, e: 'Le stationnement est interdit devant les entrées carrossables (sauf pour le propriétaire dont la plaque y est affichée).' },
      { q: 'Je conduis une camionnette de 2,20 m de haut. Je peux m’arrêter à 10 m avant un feu de signalisation', a: ['Oui', 'Non'], c: 1, e: 'Arrêt et stationnement sont interdits à moins de 20 m avant un feu. L’exception ne vaut que pour les véhicules de 1,65 m de haut au maximum.' },
      { q: 'Je peux m’arrêter dans un tunnel pour attendre quelqu’un', a: ['Oui', 'Non'], c: 1, e: 'Arrêt et stationnement sont interdits dans les tunnels (sauf signalisation).' },
      { q: 'Une ligne blanche est peinte sur la bordure du trottoir. Elle', a: ['Interdit le stationnement', 'Rend seulement la bordure plus visible'], c: 1, e: 'Une ligne blanche sur la bordure sert seulement à la rendre visible : elle n’interdit rien.' },
      { q: 'Le panneau additionnel avec une flèche vers le bas indique', a: ['La fin de l’interdiction', 'Le début de l’interdiction'], c: 0, img: { signs: ['E1', 'Mdown'] }, e: 'Flèche vers le haut = début, vers le bas = fin, dans les deux sens = de part et d’autre.' },
      { q: 'Sans carte spéciale, je peux stationner 5 minutes sur un emplacement pour personnes handicapées', a: ['Oui', 'Non'], c: 1, e: 'Les emplacements pour personnes handicapées sont réservés aux détenteurs de la carte spéciale.' }
    ],
    'h27-stationnement3': [
      { q: 'En zone bleue, le dimanche, le disque est obligatoire', a: ['Oui', 'Non, sauf indication contraire'], c: 1, e: 'Le disque est obligatoire les jours ouvrables (du lundi au samedi, sauf jours fériés), de 9 h à 18 h, sauf indication contraire.' },
      { q: 'En zone bleue, je peux avancer l’heure de mon disque sans déplacer ma voiture', a: ['Oui', 'Non'], c: 1, e: 'Il est interdit de changer l’heure du disque sans déplacer le véhicule.' },
      { q: 'Ce panneau indique', a: ['Un endroit où le stationnement est autorisé', 'Un parking forcément payant'], c: 0, img: { signs: ['E9a'] }, e: 'Le panneau P indique un endroit où le stationnement est autorisé.' },
      { q: 'Un samedi à 17 h 30, je me gare en zone bleue (règle habituelle). Je mets mon disque', a: ['Oui, il est obligatoire jusqu’à 18 h', 'Non, c’est le week-end'], c: 0, e: 'Le samedi est un jour ouvrable : le disque est obligatoire de 9 h à 18 h.' }
    ],
    'i28-alcool': [
      { q: 'Pour un chauffeur de bus ou de taxi, la limite d’alcool est de', a: ['0,2 g/l de sang', '0,5 g/l de sang', '0,8 g/l de sang'], c: 0, e: 'Conducteurs professionnels : 0,2 g/l de sang (0,09 mg/l d’air expiré).' },
      { q: 'Le test d’haleine affiche « A » (alerte). Ensuite', a: ['On fait une analyse d’haleine', 'Je peux repartir tout de suite'], c: 0, e: 'Résultat A (alerte) ou P (positif) : une analyse d’haleine suit.' },
      { q: 'J’ai bu plusieurs verres hier soir. Ce matin', a: ['Je peux encore être positif', 'Je suis forcément à 0'], c: 0, e: 'Il faut environ 1 à 2 heures par verre standard : tu peux encore être positif le lendemain matin.' },
      { q: 'Le guide d’un conducteur avec permis provisoire peut devoir souffler', a: ['Oui', 'Non'], c: 0, e: 'Le test d’haleine peut être imposé au conducteur et à l’accompagnateur (guide, moniteur).' },
      { q: 'Pour éliminer un verre standard, il faut environ', a: ['10 minutes', '1 à 2 heures', '6 heures'], c: 1, e: 'Le corps élimine environ un verre standard en 1 à 2 heures. Seul le temps fait baisser le taux.' },
      { q: 'L’ivresse, c’est', a: ['Un état où la personne n’a plus le contrôle permanent de ses actes', 'Un taux d’alcool d’au moins 1,5 g/l'], c: 0, e: 'L’ivresse est un état, pas un taux : on peut être ivre avec un taux faible.' }
    ],
    'i29-accident': [
      { q: 'Quel équipement n’est pas obligatoire dans ma voiture ?', a: ['La roue de secours', 'Le triangle de danger', 'L’extincteur'], c: 0, e: 'Triangle, extincteur, trousse de secours et veste fluo sont obligatoires. Roue de secours et cric sont conseillés.' },
      { q: 'Pour savoir si un blessé est conscient, je', a: ['Lui demande de serrer ma main ou d’ouvrir la bouche', 'Le secoue fortement'], c: 0, e: 'Demande-lui de serrer ta main ou d’ouvrir la bouche. Ne le déplace pas, sauf danger immédiat.' },
      { q: 'Un blessé saigne beaucoup au bras. Je', a: ['Comprime la plaie', 'Lui donne à boire'], c: 0, e: 'Comprime une plaie qui saigne. Ne donne ni à boire ni de médicament à un blessé.' },
      { q: 'Je remorque une voiture avec une corde de 4 m. Je dois', a: ['Signaler la corde avec un morceau d’étoffe rouge', 'Ne rien faire de spécial'], c: 0, e: 'Si plus de 3 m séparent les véhicules, l’attache doit être signalée par une étoffe rouge. Maximum 25 km/h.' },
      { q: 'Accrochage sans blessé. La face avant du constat', a: ['Se remplit et se signe ensemble, sans modification ensuite', 'Se remplit chacun chez soi'], c: 0, e: 'La face avant se remplit et se signe ensemble ; la face arrière, chacun chez soi.' },
      { q: 'Embouteillage dans un tunnel. Je', a: ['Allume les feux de détresse et garde de l’espace', 'Fais demi-tour'], c: 0, e: 'Dans un tunnel : feux de croisement, distances, jamais de demi-tour. En embouteillage, feux de détresse et espace devant toi.' },
      { q: 'Après un accident, je pars pour éviter les constatations. C’est', a: ['Un délit de fuite', 'Permis s’il n’y a que des dégâts matériels'], c: 0, e: 'Quitter les lieux pour échapper aux constatations est un délit de fuite : amende, déchéance, prison.' }
    ],
    'i30-eco': [
      { q: 'J’attends un enfant devant l’école pendant 3 minutes. Je', a: ['Coupe le moteur', 'Laisse tourner le moteur'], c: 0, e: 'Coupe le moteur quand tu attends plus d’une minute.' },
      { q: 'Un coffre de toit vide reste monté toute l’année', a: ['Il augmente la consommation', 'Il n’a aucun effet'], c: 0, e: 'Enlève le coffre de toit et la galerie quand tu ne t’en sers pas : ils augmentent la consommation.' },
      { q: 'Une zone de basses émissions (LEZ)', a: ['Interdit l’accès aux véhicules les plus polluants', 'Est une zone limitée à 30 km/h'], c: 0, e: 'Les grandes villes ont des zones de basses émissions où les véhicules les plus polluants sont interdits.' },
      { q: 'Rouler longtemps en 2e vitesse à 50 km/h', a: ['Augmente la consommation et la pollution', 'Économise du carburant'], c: 0, e: 'Rouler dans un rapport trop bas augmente la consommation et la pollution : passe les rapports tôt.' }
    ],
    'i31-technique': [
      { q: 'Dans une longue descente, pour ménager les freins, je', a: ['Garde une vitesse engagée', 'Roule au point mort'], c: 0, e: 'En descente, garde une vitesse engagée pour profiter du frein moteur.' },
      { q: 'Je coupe le contact en roulant dans une longue descente pour économiser', a: ['C’est une bonne idée', 'C’est dangereux : le servofrein et la direction assistée ne fonctionnent plus'], c: 1, g: true, e: 'Le servofrein et la direction assistée fonctionnent avec le moteur en marche : ne coupe jamais le contact en roulant.' },
      { q: 'Au freinage, ma voiture tire d’un côté. Cela indique', a: ['Des freins déséquilibrés', 'Des pneus trop gonflés', 'Un problème de phares'], c: 0, e: 'Si la voiture tire d’un côté au freinage, les freins sont déséquilibrés : fais-les vérifier.' },
      { q: 'Je freine pour un virage', a: ['Avant d’entrer dans le virage', 'Au milieu du virage'], c: 0, e: 'Freine avant le virage, pas dedans, et n’accélère pas dans le virage.' },
      { q: 'L’ESP sert à', a: ['Aider à garder la trajectoire', 'Allumer les phares automatiquement'], c: 0, e: 'L’ESP est un système antidérapage qui aide à garder la trajectoire, par exemple pour éviter un obstacle.' },
      { q: 'Je peux monter un pneu retaillé (rainures recreusées) sur ma voiture', a: ['Oui', 'Non'], c: 1, e: 'Les pneus retaillés sont interdits sur une voiture.' }
    ],
    'i32-infractions': [
      { q: 'Faire demi-tour sur l’autoroute est une infraction du', a: ['2e degré', '3e degré', '4e degré'], c: 2, e: 'Demi-tour ou marche arrière sur l’autoroute, passage à niveau fermé : infractions du 4e degré, les plus graves.' },
      { q: 'Brûler un feu rouge est une infraction du', a: ['1er degré', '3e degré'], c: 1, e: 'Franchir un feu rouge met directement en danger : c’est une infraction du 3e degré.' },
      { q: 'Une déchéance du droit de conduire peut durer', a: ['De 8 jours à 5 ans, ou être définitive', 'Toujours 15 jours'], c: 0, e: 'La déchéance est prononcée par le juge, de 8 jours à 5 ans, ou définitivement.' },
      { q: 'Un retrait immédiat du permis dure en principe', a: ['15 jours', '6 mois', '1 an'], c: 0, e: 'Le retrait immédiat dure en principe 15 jours (prolongeable).' },
      { q: 'La plupart des infractions de stationnement sont du', a: ['1er degré', '4e degré'], c: 0, e: 'Les infractions de stationnement sont en général du 1er degré, sauf stationnement dangereux (2e degré).' }
    ]
  };
})();
