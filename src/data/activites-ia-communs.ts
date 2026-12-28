// Fiches d'activité de SNT, suite de src/data/activites.ts : modules sur les
// IA (agir, chercher, créer) et sur les communs (construire ensemble, libre,
// savoirs). Mêmes règles : voir l'en-tête de activites.ts.
import { NIVEAU_CURIEUX, type Activite } from './activites-types';

const VERIFIE = '2026-12-28';

export const ACTIVITES_IA_COMMUNS: Activite[] = [
  {
    slug: 'construire-ensemble',
    verifie: VERIFIE,
    programme: ['Contribuer à OpenStreetMap de façon collaborative.'],
    objectif:
      "Expliquer comment des bénévoles dessinent une carte ou écrivent une encyclopédie fiables, organiser un petit travail de cartographie à plusieurs, et dire qui participe vraiment.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: {
      videoprojecteur: true,
      postes: 'un pour deux',
      complement: 'Feuille élève imprimée (une par élève). Une grande feuille quadrillée, ou des feuilles à assembler, pour la carte de la classe.',
    },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Qui a dessiné cette carte ?',
        consignes: [
          'Projeter la carte d’OpenStreetMap autour du lycée. Demander : « Qui l’a dessinée ? Qui corrige les erreurs ? » Noter les réponses.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 16,
        titre: 'La carte de la classe',
        consignes: [
          'Lire d’abord l’étape « Cartographier ensemble », avec son encart « Un peu d’histoire ».',
          'Découper le plan du lycée ou du quartier en carrés, un par binôme. Chaque binôme trace de mémoire les chemins et les bâtiments de son carré, puis relit celui d’un autre.',
          'Assembler les carrés : où les tracés ne se rejoignent-ils pas ? Qui connaissait le mieux chaque endroit ?',
        ],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Et si quelqu’un saccage la page ?',
        consignes: [
          'Par deux : laisser une seule personne qui surveille la page, cliquer sur « Vingt nouvelles dégradations » et lire la durée moyenne de visibilité. Recommencer avec vingt personnes.',
        ],
        labos: ['construire-ensemble-ecrire'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Croiser les avis',
        consignes: [
          'Par deux : passer « Avis par galaxie » de 1 à 5, puis à 15, et compter les croix. Essayer un nombre pair d’avis : que signifient les points d’interrogation ?',
        ],
        labos: ['construire-ensemble-galaxies'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 11,
        titre: 'Qui participe ?',
        consignes: [
          'Lire l’étape « Qui participe ? » et répondre à la question 5. Que manque-t-il sur une carte faite par quelques personnes seulement ?',
          "Revenir aux réponses de l'accroche, puis corriger la feuille élève.",
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Après le séisme de 2010 en Haïti, à quoi a servi la carte tracée par les bénévoles d’OpenStreetMap ? Et d’où vient la connaissance du terrain ?',
        etape: 'cartographier',
        corrige:
          "Elle est devenue la carte de référence des secours. Mais la connaissance du terrain vient des habitant·es : en mars 2010, une équipe est partie à Port-au-Prince former une communauté de cartographes haïtien·nes.",
      },
      {
        q: 'Quelles sont les trois choses à organiser pour que beaucoup de personnes dessinent la même carte ?',
        etape: 'cartographier',
        corrige:
          "Découper la zone en petits carrés, éviter que deux personnes tracent le même carré, et faire relire le travail par des personnes plus expérimentées.",
      },
      {
        q: 'N’importe qui peut saccager une page de Wikipédia. Pourquoi ces dégradations ne restent-elles pas longtemps ?',
        etape: 'ecrire',
        corrige:
          "Il suffit qu'une seule personne voie la dégradation pour l'annuler, et avec beaucoup de monde, quelqu'un la voit presque tout de suite. Annuler coûte un clic, alors que dégrader demande un effort, et l'historique garde toutes les versions.",
      },
      {
        q: 'Chaque volontaire se trompe parfois en classant une galaxie. Pourquoi le résultat devient-il juste quand plusieurs personnes classent la même ? À quelle condition ?',
        etape: 'galaxies',
        corrige:
          "Des personnes différentes font des erreurs différentes, et la majorité tranche juste. La condition : que chacune regarde sans se concerter avec les autres. Les galaxies où les avis se partagent sont à revoir.",
      },
      {
        q: '« Ouvert à tous » veut-il dire « fait par tout le monde » ? Réponds avec un chiffre du module, en disant d’où il vient ou ce qu’il compte.',
        etape: 'qui-participe',
        corrige:
          "Non. Par exemple, environ 13 % des contributeur·rices de Wikipédia se déclarent femmes (enquête de la Wikimedia Foundation, 2022). Ou : sur OpenStreetMap, la plupart des modifications viennent d'environ 0,1 % des comptes. Or qui écrit pèse sur ce qui est écrit.",
      },
    ],
    trace: [
      'Des bénévoles peuvent dessiner une carte en se partageant des images satellites découpées en petits carrés. Il faut organiser le travail et le faire relire, et la connaissance du terrain vient des habitant·es.',
      'N’importe qui peut dégrader un wiki, mais il suffit d’une personne pour réparer, en un clic. Plusieurs avis indépendants corrigent aussi les erreurs de chacun·e.',
      '« Ouvert à tous » ne veut pas dire « fait par tout le monde » : une petite minorité fait l’essentiel de la carte. Qui écrit pèse sur ce qui est écrit, et sur ce qui manque.',
    ],
    prolongements: [
      { texte: 'Des règles pour durer : le lac partagé', lien: '/labos/construire-ensemble-communs/' },
      { texte: 'La licence de ces communs (Le logiciel libre)', lien: '/profs/libre/activite/' },
      { texte: 'Calculer un itinéraire sur une carte (Les IA qui cherchent)', lien: '/profs/ia-chercher/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module explique comment OpenStreetMap se construit, mais n'y fait pas contribuer : la carte de papier prépare ce travail, elle ne le remplace pas. Pour couvrir le point du programme, prévoir une seconde séance de contribution sur le site d'OpenStreetMap.",
  },
  {
    slug: 'libre',
    verifie: VERIFIE,
    programme: ['Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien).'],
    objectif:
      "Citer les quatre libertés d'un logiciel libre, distinguer « libre » et « gratuit », et lire une licence pour savoir ce qu'on a le droit de faire d'un programme ou d'un texte.",
    prerequis: ['Savoir qu’un programme est un texte (le code source) traduit pour la machine.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Gratuit ou libre ?',
        consignes: [
          'Faire citer aux élèves des applications gratuites. Demander : « As-tu le droit de la copier ? De la modifier ? De la revendre ? » Noter les réponses sans les corriger.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Quatre libertés, cinq situations',
        consignes: [
          'Par deux : cliquer sur chacune des cinq situations et noter, pour chaque liberté (0 à 3), oui ou non.',
          'Comparer l’appli gratuite au code fermé et le logiciel vendu 30 € sur une clé USB : lequel est libre ?',
        ],
        labos: ['libre-libertes'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 15,
        titre: 'Ce que dit la licence',
        consignes: [
          'Par deux : choisir « MIT », répondre aux cinq questions, puis lire la correction. Recommencer avec « GNU GPL v3 », puis « Aucune licence ».',
          'Repérer la question dont la réponse change entre MIT et la GPL.',
        ],
        labos: ['libre-licences'],
        questions: [3, 4],
      },
      {
        type: 'manipulation',
        minutes: 6,
        titre: 'Et pour un texte ou une image ?',
        consignes: [
          'Lire, dans l’étape sur les licences, le passage sur Creative Commons. Chercher ensuite la licence des textes de ce site, en bas d’une page.',
        ],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Revenir aux applis de l’accroche',
        consignes: [
          "Reprendre les applications citées : qu'est-ce que leur gratuité dit de leurs libertés ? Rien.",
          'Au tableau, trois colonnes : sans licence, licence permissive, copyleft. Y ranger ce qui est permis. Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Quelles sont les quatre libertés que donne un logiciel libre ?',
        etape: 'libertes',
        corrige:
          "L'utiliser comme on veut ; étudier son fonctionnement et l'adapter ; en redistribuer des copies ; partager ses versions modifiées. S'il en manque une, le logiciel n'est pas libre.",
      },
      {
        q: 'Une appli gratuite est-elle forcément libre ? Un logiciel libre est-il forcément gratuit ? Donne un exemple du labo pour chaque réponse.',
        etape: 'libertes',
        corrige:
          "Non dans les deux cas. L'appli gratuite au code fermé n'est pas libre : on ne peut ni l'étudier, ni la redistribuer, ni la modifier. Le logiciel sous GPL vendu 30 € sur une clé USB est libre et payant. « Libre » parle de liberté, pas de prix.",
      },
      {
        q: 'Tu trouves sur GitHub un code sans aucune licence. As-tu le droit de le reprendre dans ton projet ? Pourquoi ?',
        etape: 'licences',
        corrige:
          "Non. Sans licence, le droit d'auteur s'applique en entier : l'auteur·rice accepte seulement que d'autres voient et copient le dépôt sur la plateforme, pas qu'on l'utilise, le modifie ou le partage ailleurs.",
      },
      {
        q: 'Tu modifies un programme et tu distribues ta version. Peux-tu garder ton code secret s’il était sous licence MIT ? Et sous licence GPL ?',
        etape: 'licences',
        corrige:
          "Avec la licence MIT, permissive, oui, à condition de garder la mention de l'auteur d'origine. Avec la GPL, non : une version modifiée qu'on distribue doit rester libre, avec son code source. C'est le copyleft.",
      },
      {
        q: 'Les textes de ce site sont sous licence CC BY-SA 4.0. Qu’as-tu le droit d’en faire, et à quelles conditions ?',
        etape: 'licences',
        corrige:
          "On peut les copier et les adapter, même pour un usage commercial, à deux conditions : citer la source, et partager ses modifications sous la même licence.",
      },
    ],
    trace: [
      'Un logiciel est libre s’il donne quatre libertés : l’utiliser, l’étudier et l’adapter, le redistribuer, partager ses modifications. Libre ne veut pas dire gratuit.',
      'Le droit d’auteur réserve tout à l’auteur·rice : sans licence, rien n’est permis. La licence est l’autorisation écrite qui dit ce qu’on a le droit de faire.',
      'Les licences permissives (MIT, Apache) laissent presque tout faire ; les licences copyleft (GPL) obligent les versions distribuées à rester libres. Pour les textes et les images, on utilise plutôt les licences Creative Commons.',
    ],
    prolongements: [
      { texte: 'Qui paie ? La petite brique qui tient tout', lien: '/labos/libre-fragile/' },
      { texte: 'Wikipédia et OpenStreetMap, des communs (Construire ensemble)', lien: '/profs/construire-ensemble/activite/' },
      { texte: 'À qui appartient une image faite par une IA ? (Les IA qui créent)', lien: '/profs/ia-creer/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "La séance traite la licence, le droit d'auteur et le droit d'usage, surtout pour les logiciels ; elle ne définit pas la « valeur d'un bien ». La fiche du module cite aussi « Contribuer à OpenStreetMap » : le module n'en donne que la licence (ODbL), ce point est travaillé dans la séance « Construire ensemble ».",
  },
  {
    slug: 'savoirs',
    verifie: VERIFIE,
    programme: ['Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien).'],
    objectif:
      "Dire qui paie un article scientifique, distinguer les façons de le rendre gratuit à lire, et trouver un article payant par des voies légales.",
    prerequis: ['Savoir que l’auteur·rice d’un texte a des droits sur son usage.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'L’article est payant : que faire ?',
        consignes: [
          'Situation : pour un exposé, tu trouves l’article scientifique qu’il te faut, mais le site demande de payer pour le lire. Que fais-tu ? Noter les propositions.',
          'Si un site pirate est cité, garder le nom pour la fin de la séance, sans en donner ni en chercher l’adresse.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Le voyage d’un article',
        consignes: [
          'Par deux : avancer avec « Suivant → » et noter, à chaque étape, qui travaille et qui paie. Surveiller le compteur « Étapes payées avec de l’argent public ».',
        ],
        labos: ['savoirs-voyage'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 9,
        titre: 'Quatre façons de publier',
        consignes: [
          'Par deux : cliquer sur « Abonnement », « Voie verte », « Voie dorée », « Diamant » et remplir un tableau à deux colonnes : qui paie pour lire, qui paie pour publier.',
        ],
        labos: ['savoirs-qui-paie'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 7,
        titre: 'Le droit de déposer',
        consignes: [
          'Au vidéoprojecteur : saisir la date de publication de la question 3, puis changer de domaine et lire la réponse. Décocher ensuite une case : que devient ce droit ?',
        ],
        labos: ['savoirs-deposer'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 9,
        titre: 'Contourner le mur ?',
        consignes: [
          'Lire l’étape « Sci-Hub et Alexandra Elbakyan » : une moitié de la classe relève les arguments des éditeurs, l’autre ceux des défenseur·ses du site.',
          'Rappeler que ce site est illégal en France, et ne pas l’ouvrir.',
        ],
        questions: [4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'Qui paie, et qui peut lire ?',
        consignes: [
          'Confronter les arguments relevés : le module écrit que « les deux peuvent être vrais en même temps ». Laisser la question ouverte.',
          "Revenir à la situation de l'accroche et lister les voies légales. Corriger la feuille élève.",
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'À quels moments du voyage d’un article l’argent public paie-t-il ? Que répondent les éditeurs aux critiques ?',
        etape: 'voyage',
        corrige:
          "Souvent trois fois : la recherche, la relecture faite par des chercheur·ses que paie leur employeur, puis l'abonnement de la bibliothèque. Les éditeurs, très rentables, répondent que leur travail a un coût.",
      },
      {
        q: 'Voie dorée et modèle « diamant » : qui paie pour lire ? Qui paie pour publier ?',
        etape: 'qui-paie',
        corrige:
          "Dans les deux cas, personne ne paie pour lire. Dans la voie dorée, c'est souvent l'autrice, ou son laboratoire, qui paie des frais de publication. Avec le diamant, personne ne paie pour publier : une université, un organisme public ou une société savante porte la revue.",
      },
      {
        q: 'Une chercheuse, financée au moins pour moitié par l’argent public, publie dans une revue le 10 mars 2026. En médecine, quand peut-elle déposer son article en libre accès, au plus tard ? Et en sciences humaines ?',
        etape: 'deposer',
        corrige:
          "En médecine, 6 mois après la publication : le 10 septembre 2026. En sciences humaines et sociales, 12 mois après : le 10 mars 2027. Plus tôt si l'éditeur l'accepte. Il s'agit de la version acceptée de l'article, et c'est un droit, pas une obligation.",
      },
      {
        q: 'Pourquoi Sci-Hub est-il illégal en France ? Que disent les éditeurs ? Que disent les défenseur·ses du site ?',
        etape: 'sci-hub',
        corrige:
          "Il met en ligne des articles payants sans l'accord des éditeurs : c'est de la contrefaçon. Pour les éditeurs, c'est du piratage à grande échelle, qui menace le financement de l'évaluation et de l'édition. Pour ses défenseur·ses, son succès prouve un besoin que le système ne satisfait pas.",
      },
      {
        q: 'Cite trois façons légales de lire un article payant.',
        etape: 'sci-hub',
        corrige:
          "Le chercher dans une archive ouverte (HAL ou arXiv) ; passer par l'accès de sa bibliothèque, universitaire ou municipale ; le demander directement à l'autrice.",
      },
    ],
    trace: [
      'L’argent public paie souvent la recherche, la relecture, puis l’abonnement pour lire l’article. Les éditeurs répondent que leur travail a un coût.',
      'L’accès ouvert rend les articles gratuits à lire, mais pas forcément gratuits à publier. En France, depuis 2016, une recherche financée au moins pour moitié par l’argent public peut être déposée en libre accès, au plus tard 6 ou 12 mois après sa publication.',
      'Diffuser des articles sans l’accord des éditeurs, c’est de la contrefaçon, même si le succès de ces sites montre un besoin réel. Il existe des voies légales : archives ouvertes, bibliothèques, demande à l’autrice.',
    ],
    prolongements: [
      { texte: 'Les biographies de femmes sur Wikipédia', lien: '/labos/savoirs-communs/' },
      { texte: 'Ce qu’une licence permet (Le logiciel libre)', lien: '/profs/libre/activite/' },
      { texte: 'Le savoir vu du Sud', lien: '/modules/savoirs/#sud' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "La séance aborde le droit d'auteur et le droit d'usage par le cas des articles scientifiques, un sujet qui n'est pas au programme lui-même ; les licences sont l'objet de la séance « Le logiciel libre ». Le module ne donne aucune adresse de site illégal : s'en tenir là. La procédure contre Sci-Hub en Inde est toujours en cours (état au 19 décembre 2026).",
  },
  {
    slug: 'ia-agir',
    verifie: VERIFIE,
    programme: [
      'Identifier des algorithmes de contrôle des comportements physiques à travers les données des capteurs, l’IHM et les actions des actionneurs dans des systèmes courants.',
    ],
    objectif:
      "Décrire la boucle « percevoir, décider, agir » d'une machine, montrer l'effet d'un retard, et analyser un accident réel : ce que la machine a perçu, ce qu'elle a décidé, qui surveillait.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Des machines qui agissent toutes seules',
        consignes: [
          'Faire citer des machines qui agissent seules, à la maison ou dans la rue. Pour deux d’entre elles, demander : que mesure-t-elle ? Que décide-t-elle ? Que fait-elle bouger ? Garder ce tableau à trois colonnes.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 14,
        titre: 'Le robot qui suit une ligne',
        consignes: [
          'Par deux : laisser le retard à « aucun » et monter la « Force de la réaction ». Que devient le trajet ?',
          'Garder une réaction « très vive » et passer le « Retard de la perception » à 0,4 s. Chercher ensuite un réglage qui supporte ce retard.',
        ],
        labos: ['ia-agir-boucle'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 14,
        titre: 'Quand fallait-il freiner ?',
        consignes: [
          'Prévenir la classe : il s’agit d’un accident réel, dans lequel une femme est morte en 2018.',
          'Par deux : cliquer sur « Première détection (5,6 s) », « Urgence reconnue (1,2 s) » puis « Après une seconde d’attente (0,2 s) » et lire le résultat.',
          'Choisir ensuite le freinage maximal (0,92 g) et déplacer le curseur : à quel moment freiner suffisait-il encore ? (Au plus tard 1,1 s avant l’impact.)',
        ],
        labos: ['ia-agir-freiner'],
        questions: [3, 4],
      },
      {
        type: 'manipulation',
        minutes: 6,
        titre: 'Plus sûrs que nous ?',
        consignes: ['Lire l’étape « Plus sûrs que nous ? » et relever, pour chaque chiffre, qui l’a produit.'],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 9,
        titre: 'Les questions à poser à une machine',
        consignes: [
          "Reprendre le tableau de l'accroche et y nommer les capteurs, le calcul, les moteurs.",
          'Projeter la liste « Questions à poser à une machine qui agit », à la fin du module, et l’appliquer à l’une des machines citées. Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Quelles sont les trois étapes de la boucle d’un robot ? À quoi servent, dans cette boucle, les capteurs et les moteurs ?',
        etape: 'boucle',
        corrige:
          "Percevoir, décider, agir, puis recommencer. Les capteurs mesurent (percevoir), un calcul décide, les moteurs réagissent (agir). Le robot perçoit alors le résultat de son action.",
      },
      {
        q: 'Avec une réaction très vive et un retard de 0,4 seconde, que fait le robot ? Explique pourquoi.',
        etape: 'boucle',
        corrige:
          "Il zigzague sans fin. Entre la mesure et la réaction, le robot a continué d'avancer : il réagit fort à une information périmée, dépasse la ligne, puis corrige trop tard dans l'autre sens.",
      },
      {
        q: 'À Tempe, en 2018, la voiture d’essai avait-elle détecté la piétonne ? Pourquoi n’a-t-elle pas freiné à temps ?',
        etape: 'freiner',
        corrige:
          "Oui, plus de cinq secondes avant le choc. Mais le système n'a pas compris ce qu'il voyait, et sa conception l'empêchait de freiner fort à temps.",
      },
      {
        q: 'À partir de quel niveau d’automatisation est-ce le système qui conduit ? Pourquoi est-il si difficile, pour un humain, de surveiller une voiture autonome ?',
        etape: 'freiner',
        corrige:
          "À partir du niveau 3 (sur une échelle de 0 à 5), dans certaines conditions ; jusqu'au niveau 2, ce n'est qu'une aide, et la personne au volant conduit et surveille. Surveiller une machine qui marche presque toujours est très difficile : l'attention décroche.",
      },
      {
        q: 'Une étude trouve beaucoup moins d’accidents avec blessés pour les taxis sans conducteur de Waymo. Pourquoi faut-il rester prudent devant ce résultat ?',
        etape: 'robotaxis',
        corrige:
          "Ses six auteur·rices travaillent pour Waymo, et le kilométrage vient de l'entreprise. Les accidents graves restent trop rares pour des conclusions solides, et des problèmes apparaissent sur le terrain (des bus scolaires à l'arrêt dépassés). Il faut des données vérifiées par d'autres.",
      },
    ],
    trace: [
      'Une machine qui agit tourne en boucle : percevoir (les capteurs), décider (un calcul), agir (les moteurs). Si elle réagit trop mollement, elle arrive trop tard ; si elle réagit fort à une information en retard, elle oscille.',
      'Voir n’est pas comprendre : à Tempe, le système avait détecté la piétonne plus de cinq secondes avant le choc, sans la comprendre. Et une personne chargée de surveiller une machine qui marche presque toujours finit par décrocher.',
      'Les chiffres de sécurité viennent surtout des entreprises : il faut des données vérifiées par d’autres et des corrections rapides.',
    ],
    prolongements: [
      { texte: 'Ce que « voit » une machine : une image, des nombres (Les IA qui voient)', lien: '/profs/ia-voir/activite/' },
      { texte: 'Les dilemmes des voitures autonomes (Les choix moraux)', lien: '/modules/choix-moraux/' },
      { texte: 'Des machines qui tirent ? Le débat à l’ONU', lien: '/modules/ia-agir/#armes' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module traite les capteurs, la décision et les moteurs ; l'interface avec l'humain (IHM) n'y apparaît que par la surveillance du conducteur ou de la conductrice, et rien n'est à programmer. Pour l'IHM et les objets connectés, compléter par un autre exemple. L'étape sur les armes autonomes n'est pas utilisée ici : elle se prête mieux à un débat en EMC. Les enquêtes sur les taxis sans conducteur évoluent (état au 29 novembre 2026).",
  },
  {
    slug: 'ia-chercher',
    verifie: VERIFIE,
    programme: ['Représenter un calcul d’itinéraire comme un problème sur un graphe.'],
    objectif:
      "Transformer un plan en graphe, comparer trois façons de chercher un trajet, et expliquer pourquoi on ne peut pas toujours tout essayer.",
    prerequis: ['Aucun : le mot « graphe » est expliqué pendant la séance.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève) et une feuille blanche par binôme.' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Le meilleur trajet, c’est lequel ?',
        consignes: [
          'Demander le meilleur trajet du lycée à un lieu connu. Le plus court ? Le plus rapide ? Le plus calme ? Conclure : « le meilleur » dépend de ce qu’on choisit de compter.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 11,
        titre: 'Dessiner le graphe du quartier',
        consignes: [
          'Par deux, sur papier : placer cinq ou six carrefours entre le lycée et ce lieu, relier ceux qu’une rue relie, écrire sur chaque trait un temps en minutes.',
          'Chercher à la main le trajet le plus rapide. Comment être sûr·e qu’il n’y en a pas de meilleur ?',
        ],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 13,
        titre: 'Laisser chercher la machine',
        consignes: [
          'Au vidéoprojecteur : cliquer sur « ▶ Chercher » dans le premier labo et regarder l’onde s’étendre autour de D.',
          'Par deux, dans le second labo : lancer les trois méthodes et noter, pour chacune, le nombre de carrefours examinés et la durée du trajet. « ⏭ Résultat direct » évite d’attendre.',
        ],
        labos: ['ia-chercher-chemin', 'ia-chercher-astar'],
        questions: [2, 3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Trop de tournées',
        consignes: [
          'Par deux : cliquer sur les huit hameaux dans l’ordre de sa tournée et comparer sa longueur à la meilleure possible. Essayer « Au plus proche », puis « Essayer les 2 520 ».',
          'Lire le tableau du nombre de tournées, de 5 à 30 villes.',
        ],
        labos: ['ia-chercher-tournee'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 9,
        titre: 'Et le GPS, dans tout ça ?',
        consignes: [
          'Répondre ensemble à la question 5, puis corriger la feuille élève.',
          "Revenir à l'accroche avec le tableau « Qui choisit ce qu'on optimise ? » de la fin du module.",
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Quand on transforme une carte en graphe, que deviennent les carrefours ? Les rues ? Que représente le nombre écrit sur chaque rue ?',
        etape: 'chemin',
        corrige:
          "Les carrefours deviennent des nœuds, et les rues des arêtes qui les relient. Le nombre est le coût de la rue, ici un temps en minutes.",
      },
      {
        q: 'Dans quel ordre l’algorithme de Dijkstra examine-t-il les carrefours ? Le trajet trouvé est-il forcément le meilleur ?',
        etape: 'chemin',
        corrige:
          "Des plus proches du départ aux plus lointains, en gardant le meilleur temps connu pour chacun. Quand il atteint l'arrivée, il est sûr d'avoir le meilleur trajet, sans avoir essayé tous les trajets possibles.",
      },
      {
        q: 'Dans le labo, compare Dijkstra, A* et « Foncer vers l’arrivée » : carrefours examinés, durée du trajet. Laquelle choisirais-tu, et pourquoi ?',
        etape: 'astar',
        corrige:
          "Dijkstra : 167 carrefours, 27 minutes. A* : 34 carrefours, 27 minutes. Foncer : 22 carrefours, mais 81 minutes, dans le bouchon. A* est un bon choix : son estimation de ce qui reste lui évite des recherches, et comme elle ne surestime jamais, il trouve toujours le meilleur trajet.",
      },
      {
        q: 'Combien de tournées différentes passent par 8 villes ? Par 10 villes ? Que fait-on quand il y en a trop pour les essayer toutes ?',
        etape: 'tournee',
        corrige:
          "2 520 pour 8 villes, 181 440 pour 10 : le nombre explose. On utilise alors des méthodes approchées, les heuristiques, qui trouvent vite de très bonnes tournées, sans garantir la meilleure.",
      },
      {
        q: '« C’est le GPS qui calcule mon itinéraire. » Vrai ou faux ? Explique.',
        etape: 'astar',
        corrige:
          "Faux. Les satellites GPS ne donnent qu'une position. Le trajet est calculé par un logiciel, sur une carte.",
      },
    ],
    trace: [
      'Pour calculer un itinéraire, on transforme la carte en graphe : des carrefours (les nœuds) reliés par des rues (les arêtes) qui ont chacune un coût, par exemple un temps.',
      'Dijkstra calcule le meilleur temps pour chaque carrefour, des plus proches aux plus lointains, et il est sûr de trouver le meilleur trajet. A* ajoute une estimation de la distance qui reste, pour examiner moins de carrefours.',
      'Pour une tournée, le nombre de possibilités explose avec le nombre de villes : on se contente alors de très bonnes solutions. Et « le meilleur » dépend toujours d’un critère choisi par des humains.',
    ],
    prolongements: [
      { texte: 'S’inspirer des fourmis pour trouver une tournée', lien: '/labos/ia-chercher-fourmis/' },
      { texte: 'Qui dessine la carte ? (Construire ensemble)', lien: '/profs/construire-ensemble/activite/' },
      { texte: 'Un autre graphe : les liens entre les pages (PageRank)', lien: '/profs/pagerank/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le programme demande de représenter l'itinéraire comme un problème sur un graphe : c'est l'objet du dessin sur papier et de l'étape « Le plus court chemin ». A* et la tournée du livreur vont plus loin ; si le temps manque, supprimer la phase « Trop de tournées » et la question 4.",
  },
  {
    slug: 'ia-creer',
    verifie: VERIFIE,
    programme: ['Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien).'],
    objectif:
      "Expliquer comment une IA fabrique une image à partir du bruit, quand elle copie et quand elle produit du nouveau, et présenter les deux questions de droit d'auteur qui en découlent, avec les arguments de chaque partie.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Qui est l’auteur·rice de cette image ?',
        consignes: [
          'Situation : quelqu’un tape « un chat sur un vélo » et une IA fabrique l’image. Qui en est l’auteur·rice : la personne, l’entreprise, les artistes dont les images ont servi, personne ? Voter à main levée et noter le résultat.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Du bruit à la forme',
        consignes: [
          'Par deux : cliquer sur « Noyer les exemples dans le bruit », puis sur « Générer 40 points » avec une mémoire « parfaite ». Combien de points tombent exactement sur un exemple ?',
          'Recommencer avec une mémoire « floue » et comparer.',
        ],
        labos: ['ia-creer-bruit'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Copie ou création ?',
        consignes: [
          'Par deux : choisir une demande, cliquer sur « Générer » avec une mémoire « parfaite », puis « floue ». Comparer chaque fois « Image produite » et « L’exemple le plus proche ».',
        ],
        labos: ['ia-creer-image'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 13,
        titre: 'Ce que dit le droit, ce qui se dispute',
        consignes: [
          'Lire l’étape « À qui appartient l’œuvre ? » et répondre aux questions 3 à 5.',
          'Par deux : choisir une affaire dans le tableau « Quelques affaires » (encart « Qui décide ? ») et dire en une phrase qui s’oppose à qui, et où en est la justice, à quelle date.',
        ],
        questions: [3, 4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Revoter',
        consignes: [
          "Quelques binômes présentent leur affaire. Faire remarquer que les tribunaux ne décident pas toujours dans le même sens, et que beaucoup d'affaires sont en cours.",
          "Reprendre le vote de l'accroche : qui a changé d'avis, et pourquoi ? Corriger la feuille élève.",
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Pour créer une image, de quoi part un modèle de diffusion, et que fait-il ensuite ? Colle-t-il des morceaux d’images ?',
        etape: 'bruit',
        corrige:
          "Il part d'un bruit pur et l'enlève étape par étape, jusqu'à ce qu'une forme apparaisse : il l'a appris en s'entraînant sur des exemples abîmés par du bruit. Il ne colle pas de morceaux, mais il peut retenir certaines images.",
      },
      {
        q: 'Que produit le modèle du labo avec une mémoire parfaite ? Avec une mémoire floue ? Et les vrais modèles, que font-ils ?',
        etape: 'image',
        corrige:
          "Avec une mémoire parfaite, une copie exacte d'un exemple ; avec une mémoire floue, une image nouvelle. Les vrais modèles, entraînés sur des milliards d'images, produisent du nouveau la plupart du temps, mais recopient parfois des images qu'ils ont vues souvent.",
      },
      {
        q: 'À qui appartient une image fabriquée par une IA à partir d’une simple phrase ? Pourquoi ?',
        etape: 'auteur',
        corrige:
          "En général, elle n'a pas d'auteur protégé : la plupart des pays réservent le droit d'auteur aux créations humaines. Mais les œuvres qui ont servi à entraîner l'IA, elles, ont des auteur·rices.",
      },
      {
        q: 'A-t-on le droit d’entraîner une IA sur des œuvres sans l’accord de leurs auteur·rices ? Donne la réponse de chaque camp, puis dis qui tranche.',
        etape: 'auteur',
        corrige:
          "Les artistes, les photographes, les journaux et les maisons de disques disent non. Les entreprises d'IA invoquent des exceptions prévues par la loi. Les tribunaux tranchent au cas par cas, et pas toujours dans le même sens.",
      },
      {
        q: '« Si c’est sur internet, c’est libre de droits. » Vrai ou faux ? Explique.',
        etape: 'auteur',
        corrige:
          "Faux. Une image accessible en ligne a presque toujours un auteur ou une autrice. En Europe, s'en servir pour entraîner une IA n'est permis que dans certaines conditions, et l'auteur·rice peut s'y opposer.",
      },
    ],
    trace: [
      'Un modèle de diffusion apprend à enlever le bruit ajouté à ses exemples. Pour créer, il part d’un bruit pur et l’enlève pas à pas, jusqu’à ce qu’une forme apparaisse.',
      'Un modèle qui se souvient trop bien de ses exemples les recopie ; un modèle qui n’en garde que les régularités produit du nouveau. Les vrais modèles recopient parfois des images vues très souvent.',
      'Dans la plupart des pays, une image faite par une IA à partir d’une simple phrase n’a pas d’auteur protégé, mais les œuvres qui ont servi à l’entraîner en ont un. A-t-on le droit de les utiliser sans accord ? Les tribunaux tranchent au cas par cas.',
    ],
    prolongements: [
      { texte: 'Composer une mélodie, et repérer ce qui est recopié', lien: '/labos/ia-creer-musique/' },
      { texte: 'Peut-on reconnaître une création d’IA ?', lien: '/modules/ia-creer/#bilan' },
      { texte: 'Ce qu’une licence permet (Le logiciel libre)', lien: '/profs/libre/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "La séance traite le droit d'auteur ; la licence est l'objet de la séance « Le logiciel libre », et la « valeur d'un bien » n'est pas définie. Les affaires bougent vite : le tableau donne l'état au 29 novembre 2026 (au 18 décembre pour l'affaire LAION), à vérifier avant la séance. L'encart « Un peu d'histoire » de l'étape « Une image qui sort du bruit » évoque des images d'abus sexuels sur enfants trouvées dans des données d'entraînement : à lire avant de laisser la classe l'ouvrir.",
  },
];
