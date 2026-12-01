/* Le Permis Réussi – vraies photos (Wikimedia Commons, licences libres).
   Chaque photo est créditée sous l'image et sur la page Crédits. */
(function () {
  'use strict';
  var BASE = 'https://upload.wikimedia.org/wikipedia/commons/';
  var LIC = {
    'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.fr',
    'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr',
    'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.fr',
    'CC BY-SA 2.5': 'https://creativecommons.org/licenses/by-sa/2.5/deed.fr',
    'Licence Art Libre': 'https://artlibre.org/licence/lal/',
    'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/deed.fr'
  };
  /* clé : [chemin Commons, largeur, hauteur, auteur, licence, description] */
  var P = {
    hero: ['a/a5/E_40_road_between_Liege_and_german_border.JPG', 2592, 1936, 'Lendert Van Laer', 'CC BY-SA 3.0', 'L’autoroute E40 entre Liège et la frontière allemande, vue depuis le poste de conduite'],
    feuRouge: ['b/b0/Brussels,_Place_Saint-Job,_2008-08-22,_Feu_rouge.jpg', 3264, 2448, 'Sébastien Santoro (Dereckson)', 'CC BY 3.0', 'Feu rouge, place Saint-Job à Bruxelles'],
    feuOrange: ['e/e4/Brussels,_Place_Saint-Job,_2008-08-22,_Feu_orange.jpg', 3264, 2448, 'Sébastien Santoro (Dereckson)', 'CC BY 3.0', 'Feu orange, place Saint-Job à Bruxelles'],
    feuVert: ['a/ac/Brussels,_Place_Saint-Job,_2008-08-22,_Feu_vert.jpg', 3264, 2448, 'Sébastien Santoro (Dereckson)', 'CC BY 3.0', 'Feu vert, place Saint-Job à Bruxelles'],
    flecheVerte: ['d/dd/Brusel,_Kunstlaan,_signalizace.jpg', 3178, 4770, 'Aktron', 'CC BY 3.0', 'Flèches vertes lumineuses, avenue des Arts à Bruxelles'],
    passageNiveau: ['9/94/Gare_d\'Appelterre_-_2019-08-19_-_passage_à_niveau.jpg', 4896, 3672, 'Stratoswift', 'CC BY-SA 4.0', 'Passage à niveau avec croix de Saint-André et barrières levées, à Appelterre'],
    feuxPN: ['6/68/Overweg1.JPG', 1710, 3091, 'Wester', 'CC BY-SA 3.0', 'Feux d’un passage à niveau, fixés sur la croix de Saint-André'],
    zoneHachuree: ['9/92/20100705_liege13.JPG', 3872, 2592, 'Jean Housen', 'CC BY 3.0', 'Zone hachurée sur une voie rapide à Liège'],
    ligneContinue: ['9/93/20101111_liege210_pl_italie.JPG', 3872, 2592, 'Jean Housen', 'CC BY-SA 3.0', 'Ligne blanche continue et flèche de sélection, place d’Italie à Liège'],
    autorouteBandes: ['a/a4/Belgien_Autobahn01_2007-11-21.jpg', 1800, 1200, 'KlausFoehl', 'CC BY-SA 3.0', 'Autoroute belge à plusieurs bandes de circulation'],
    insertion: ['0/0f/WilseleToeritdosering.jpg', 1280, 1024, 'Everlind', 'CC BY-SA 3.0', 'Bretelle d’accès à l’autoroute à Wilsele'],
    tirette: ['9/90/Ritsen_Autosnelweg_A2.jpg', 3900, 2376, 'Maurits90', 'Domaine public', 'Deux bandes qui se rejoignent : chacun son tour (tirette)'],
    pisteCyclable: ['d/d7/Dendermondsesteenweg_towards_Den_Blakken,_Wetteren,_2020.jpg', 6016, 4000, 'DimiTalen', 'CC0', 'Piste cyclable de couleur le long d’une chaussée à Wetteren'],
    bandeBus: ['a/a0/Liege22.JPG', 3264, 2448, 'Mark Ahsmann', 'CC BY-SA 3.0', 'Bande réservée aux bus marquée « BUS », à Liège'],
    zebra: ['c/c3/Westkapelle_bus_zebra_crossing.jpg', 4000, 3000, 'Smiley.toerist', 'CC BY-SA 3.0', 'Passage pour piétons avec îlot, à Westkapelle'],
    zebraVille: ['4/42/Chi-Chi\'s_in_Brussels_-_Sarah_Stierch.jpg', 3648, 2736, 'Sarah Stierch', 'CC BY 4.0', 'Passage pour piétons à Bruxelles'],
    tram: ['2/29/Gent_Melle_tram_eindpunt_21_Hermelijn.jpg', 2592, 1944, 'Smiley.toerist', 'CC BY-SA 3.0', 'Tram et passage pour piétons à Melle, près de Gand'],
    bus: ['0/08/20140810_liege35.JPG', 3872, 2592, 'Jean Housen', 'CC BY-SA 4.0', 'Bus à un arrêt, à Liège'],
    ambulance: ['3/3a/20150117_liege118.JPG', 3872, 2592, 'Jean Housen', 'CC BY-SA 4.0', 'Ambulance en intervention à Liège'],
    rondPoint: ['6/64/Rondpunt_boven_de_N44_te_Aalter_-_2020.jpg', 3648, 2512, 'Spotter2', 'CC BY-SA 4.0', 'Arrivée sur un rond-point à Aalter'],
    stop: ['1/1e/20170721_139_esneux.jpg', 6000, 4000, 'Jean Housen', 'CC BY-SA 4.0', 'Signal STOP et ligne d’arrêt à un carrefour, à Esneux'],
    prioDroite: ['a/ad/20180304_240_verlaine.jpg', 4000, 6000, 'Jean Housen', 'CC BY-SA 4.0', 'Signal B17 avec le panneau additionnel « RAPPEL », à Verlaine'],
    agglo: ['f/fd/Le_Rœulx-BE-panneau_d\'agglomération-02.jpg', 3024, 4032, 'François Goglins', 'CC BY-SA 4.0', 'Entrée d’agglomération au Rœulx, sous le signal B17'],
    carrefourVillage: ['0/08/Abele_(dorp).jpg', 5184, 3456, 'FlandriaIllustrata', 'CC0', 'Rue de village et carrefour, à Abele'],
    agent: ['b/bd/Agent_regelt_het_verkeer_in_de_Rue_du_Faubourg-Saint-Honoré_voor_de_kerk_van_St…,_Bestanddeelnr_254-0289.jpg', 2625, 2608, 'Willem van de Poll (Nationaal Archief)', 'CC0', 'Agent qui règle la circulation, bras tendus (photo d’archives)'],
    disque: ['b/b1/Parkeerschijf.JPG', 1200, 1600, 'Donar Reiskoffer', 'CC BY 3.0', 'Disque de stationnement belge : on y indique l’heure d’arrivée'],
    gsm: ['c/c2/Cell_phone_use_while_driving.jpg', 2032, 1524, 'Ed Brown', 'CC BY-SA 2.5', 'GSM tenu en main pendant la conduite'],
    siegeEnfant: ['9/99/Fotelik.samochodowy.Krystian_-_001.JPG', 3488, 2616, 'Joymaster', 'Domaine public', 'Enfant attaché dans un siège auto adapté'],
    coffreToit: ['1/1c/2010-10-24-berlin-01.jpg', 2113, 1756, 'Ralf Roletschek', 'Licence Art Libre', 'Voiture avec un coffre de toit'],
    antibrouillardArriere: ['f/f9/Rear_fog_light_of_Ford_Focus_Mk_I.jpg', 3888, 2592, 'Frettie', 'CC BY 3.0', 'Feu antibrouillard arrière allumé'],
    antibrouillardAvant: ['e/e4/Front_fog_lights_of_Ford_Focus_Mk_I.jpg', 3888, 2592, 'Frettie', 'CC BY 3.0', 'Phares antibrouillard avant'],
    ceinture: ['3/3f/11-08-05-volkswagen-by-RalfR-11.jpg', 4288, 2848, 'Ralf Roletschek', 'Licence Art Libre', 'Boucle de ceinture de sécurité sur un siège de voiture'],
    radar: ['9/97/Radar-Belgium.jpg', 2304, 3456, 'Pypaertv', 'CC BY-SA 3.0', 'Radar de contrôle de vitesse en Belgique'],
    camion: ['7/71/Scania_T420_truck.jpg', 3264, 2448, 'clemmeke', 'CC BY-SA 3.0', 'Camion sur une route belge'],
    camionDepasse: ['c/c8/Elephant_race_in_Denmark.jpg', 3000, 1787, 'heb', 'CC BY-SA 3.0', 'Un camion en dépasse un autre sur l’autoroute'],
    horodateur: ['2/24/Antwerp_Parking_meter_1.jpg', 1944, 2592, 'Stefn', 'CC BY-SA 3.0', 'Horodateur de stationnement payant à Anvers'],
    alcootest: ['b/b7/Alcosensor3.JPG', 3000, 4000, 'J. Pelkonen', 'CC BY 3.0', 'Appareil de test d’haleine (alcootest)'],
    triangle: ['0/0b/Triangle_de_présignalisation.JPG', 1936, 1288, 'Roulex 45', 'CC BY-SA 3.0', 'Triangle de danger posé sur la route'],
    recharge: ['8/8b/Vehicle_plug-in_charging_station.jpg', 3072, 2304, 'Vollet Philippe', 'CC BY-SA 3.0', 'Voiture électrique branchée à une borne de recharge'],
    pneu: ['9/9b/Tire_tread.jpg', 3456, 2304, 'Interiot', 'CC BY 2.0', 'Sculptures d’un pneu de voiture'],
    embouteillage: ['c/ce/File_de_voitures.jpg', 6000, 4000, 'Bruno Kestemont', 'CC BY-SA 4.0', 'File de voitures en Belgique'],
    zonePietonne: ['6/60/Charleroi_rue_Dampremy.jpg', 5184, 3456, 'Andrzej Otrębski', 'CC BY-SA 4.0', 'Zone piétonne rue de Dampremy à Charleroi'],
    rueCyclable: ['a/a6/Reinpadstraat_in_Genk.jpg', 1254, 732, 'Ifs58', 'CC BY-SA 4.0', 'Rue cyclable à Genk'],
    police: ['f/f0/Police_car_in_Antwerp.jpg', 2156, 1204, 'bert76', 'CC BY-SA 3.0', 'Voiture de police à Anvers'],
    moto: ['f/f0/Yellow_Yamaha_MT-07_(side-view).jpg', 1808, 1431, 'Trougnouf', 'CC BY 4.0', 'Moto'],
    extincteur: ['3/32/Fire_extinguisher_2.jpg', 1936, 2592, 'connortk', 'CC BY-SA 3.0', 'Extincteur'],
    pompiers: ['2/28/20120629_liege04.JPG', 3872, 2592, 'Jean Housen', 'CC BY-SA 3.0', 'Véhicules de pompiers en intervention à Liège'],
    policeVan: ['0/0d/PolicecarKENO.jpg', 2754, 1959, 'JEVS97', 'CC BY-SA 4.0', 'Camionnette de police'],
    policeMinibus: ['e/ef/Politieauto_in_Oostende.JPG', 2288, 1712, 'Vitaly Volkov', 'CC BY 2.5', 'Véhicule de police à Ostende'],
    ring: ['f/f1/A3-Ring-StevensWoluwe.jpg', 1601, 1201, 'Vascer', 'CC BY-SA 3.0', 'Le ring de Bruxelles à Woluwe'],
    ring2: ['9/99/E40E19BruxellesSign.jpg', 1394, 1046, 'MPD01605', 'CC BY-SA 3.0', 'Panneaux de direction sur l’autoroute près de Bruxelles'],
    autorouteNuit: ['9/9f/R0_from_Vlasmarktdreef_(DSC_2354).jpg', 5862, 3943, 'Trougnouf (Benoit Brummer)', 'CC BY 4.0', 'Le ring de Bruxelles (R0) à la tombée de la nuit'],
    carrefour2: ['1/1e/Ichtegem_-_De_Reiger_1.jpg', 2304, 1728, 'LimoWreck', 'CC BY 2.5', 'Carrefour avec passage pour piétons à Ichtegem'],
    carrefour3: ['0/09/Leuven_002.jpg', 1600, 1200, 'Michiel1972', 'CC BY-SA 4.0', 'Carrefour à Louvain'],
    routeCampagne: ['3/31/20130511_palenge09.JPG', 3872, 2592, 'Jean Housen', 'CC BY-SA 3.0', 'Route de campagne à Palenge'],
    carrefourRural: ['f/fa/20151103_nandrin29.jpg', 3872, 2592, 'Jean Housen', 'CC BY-SA 4.0', 'Carrefour sur une route de campagne à Nandrin'],
    rueStationnement: ['0/0c/Rue_Paul_Lancsweert.jpg', 3024, 4032, 'Mgaet', 'CC BY-SA 4.0', 'Rue avec des voitures stationnées'],
    radar2: ['b/bf/Speedcam_exiting_Martelange.jpg', 4000, 2580, 'Hejnjahns', 'CC BY-SA 4.0', 'Radar de vitesse à la sortie de Martelange'],
    embouteillage2: ['5/53/Woerden-Maubeuge_-_panoramio.jpg', 2048, 1536, 'Edo de Roo', 'CC BY 3.0', 'Embouteillage sur l’autoroute']
  };
  var STEPS = [330, 500, 960, 1280, 1920];
  function enc(s) { return encodeURIComponent(s).replace(/[!'()*]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(k, w) {
    var p = P[k]; if (!p) return '';
    var parts = p[0].split('/'), name = parts.pop(), dir = parts.join('/');
    var ok = STEPS.filter(function (s) { return s <= p[1]; }), px = ok[0] || STEPS[0];
    for (var i = 0; i < ok.length; i++) { px = ok[i]; if (ok[i] >= w) break; }
    return BASE + 'thumb/' + dir + '/' + enc(name) + '/' + px + 'px-' + enc(name);
  }
  function srcset(k) {
    var p = P[k]; return STEPS.filter(function (s) { return s <= p[1]; }).map(function (s) { return url(k, s) + ' ' + s + 'w'; }).join(', ');
  }
  function page(k) { var p = P[k]; return p ? 'https://commons.wikimedia.org/wiki/File:' + enc(p[0].split('/').pop()) : ''; }
  function credit(k) {
    var p = P[k]; if (!p) return '';
    var lic = LIC[p[4]] ? '<a href="' + LIC[p[4]] + '" target="_blank" rel="noopener license">' + p[4] + '</a>' : p[4];
    return 'Photo : <a href="' + page(k) + '" target="_blank" rel="noopener">' + esc(p[3]) + '</a>, ' + lic;
  }
  /* img seule (questions, accueil) */
  function img(k, sizes, cls, eager) {
    var p = P[k]; if (!p) return '';
    return '<img class="' + (cls || 'photo-img') + '" src="' + url(k, 960) + '" srcset="' + srcset(k) + '" sizes="' + (sizes || '(max-width: 760px) 100vw, 640px') + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[5]) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  /* figure avec légende + crédit (cours) */
  function figure(k, caption, opt) {
    var p = P[k]; if (!p) return '';
    opt = opt || {};
    var tall = p[2] > p[1] * 1.05;
    return '<figure class="photo' + (tall ? ' tall' : '') + (opt.cls ? ' ' + opt.cls : '') + '">' + img(k, opt.sizes) + '<figcaption>' + (caption ? '<span>' + caption + '</span>' : '') + '<small>' + credit(k) + '</small></figcaption></figure>';
  }
  /* image de question : photo + petit crédit en surimpression */
  function question(k) {
    var p = P[k]; if (!p) return '';
    return '<div class="qphoto' + (p[2] > p[1] * 1.05 ? ' tall' : '') + '">' + img(k, '(max-width: 760px) 100vw, 560px', 'qphoto-img') + '<small class="qcredit">' + credit(k) + '</small></div>';
  }
  window.PHOTOS = { list: P, url: url, img: img, figure: figure, question: question, credit: credit, page: page, has: function (k) { return !!P[k]; }, licenses: LIC };
})();
