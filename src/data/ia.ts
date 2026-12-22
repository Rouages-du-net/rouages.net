// Données du module « L'IA, c'est quoi ? », partagées avec ses labos
// (src/pages/labos/). Faits sourcés : voir docs/sources/ia-intro.md.

export const IA_OU_PAS = [
  { nom: 'Une calculatrice', icone: '🧮', verdict: 'non', explication: 'Elle applique des règles de calcul fixes, sans rien apprendre ni rien déduire de neuf.' },
  { nom: 'Un thermostat programmable', icone: '🌡️', verdict: 'non', explication: 'Il suit une consigne écrite à l’avance : « au-dessous de 19 °C, chauffer ».' },
  { nom: 'Un tableur', icone: '📊', verdict: 'non', explication: 'Il calcule exactement ce que ses formules lui disent de calculer.' },
  { nom: 'Le calcul d’itinéraire du GPS', icone: '🗺️', verdict: 'debat', explication: 'Chercher le plus court chemin a longtemps été un problème d’IA ; maintenant que ça marche, on parle plutôt d’« algorithme ». C’est l’« effet IA ».' },
  { nom: 'Un programme d’échecs', icone: '♟️', verdict: 'debat', explication: 'Battre un champion était un grand défi de l’IA. Les programmes classiques explorent des millions de coups avec des règles écrites à la main ; les plus récents apprennent en jouant.' },
  { nom: 'Le correcteur orthographique', icone: '✍️', verdict: 'debat', explication: 'Les plus simples comparent les mots à un dictionnaire ; d’autres utilisent des modèles appris sur d’immenses quantités de textes.' },
  { nom: 'Le filtre anti-spam', icone: '📧', verdict: 'oui', explication: 'Il apprend, à partir de messages déjà classés, à reconnaître les indésirables, et s’adapte quand tu en signales.' },
  { nom: 'Le déverrouillage par le visage', icone: '🙂', verdict: 'oui', explication: 'Un réseau de neurones, entraîné sur d’immenses quantités d’images de visages (plus d’un milliard chez Apple), compare le tien à celui qu’il a enregistré.' },
  { nom: 'Les vidéos qu’on te recommande', icone: '📺', verdict: 'oui', explication: 'Un système apprend de tes clics, et de ceux de millions d’autres personnes, ce qui retiendra ton attention.' },
  { nom: 'Un assistant comme ChatGPT', icone: '💬', verdict: 'oui', explication: 'Un grand modèle de langage, entraîné sur d’immenses quantités de textes.' },
] as const;

export const JALONS_IA = [
  { annee: '1956', saison: 'printemps', titre: 'Le nom « intelligence artificielle ».', texte: 'Un atelier d’été au Dartmouth College (États-Unis), proposé l’année précédente, lance le domaine sous ce nom.' },
  { annee: '1956', saison: 'printemps', titre: 'Les k-moyennes.', texte: 'En Pologne, Hugo Steinhaus propose, dans un article en français, une méthode pour découper un ensemble en groupes.' },
  { annee: '1958', saison: 'printemps', titre: 'Le perceptron.', texte: 'Frank Rosenblatt présente l’un des premiers réseaux de neurones qui apprennent.' },
  { annee: '1959', saison: 'printemps', titre: 'Un programme qui apprend les dames.', texte: 'Chez IBM, Arthur Samuel montre qu’un ordinateur peut apprendre à mieux jouer que la personne qui l’a programmé.' },
  { annee: '1961', saison: 'printemps', titre: 'MENACE.', texte: 'Au Royaume-Uni, Donald Michie fait apprendre le morpion à des boîtes d’allumettes.' },
  { annee: '1965', saison: 'printemps', titre: 'DENDRAL.', texte: 'À Stanford, un programme aide les chimistes à trouver la structure de molécules : c’est le début des systèmes experts.' },
  { annee: '1966', saison: 'printemps', titre: 'ELIZA.', texte: 'Joseph Weizenbaum montre qu’un programme simple peut donner l’illusion de comprendre.' },
  { annee: '1973', saison: 'hiver', titre: 'Le rapport Lighthill.', texte: 'Au Royaume-Uni, le mathématicien James Lighthill conclut qu’« aucune partie du domaine » n’a eu l’impact promis : les crédits britanniques chutent.' },
  { annee: '1980', saison: 'printemps', titre: 'Les systèmes experts en entreprise.', texte: 'Chez Digital Equipment, XCON configure les commandes d’ordinateurs avec des centaines, puis des milliers de règles.' },
  { annee: '1982', saison: 'printemps', titre: 'La « cinquième génération ».', texte: 'Le Japon lance un grand programme national d’ordinateurs pour l’IA, dirigé par Kazuhiro Fuchi.' },
  { annee: 'fin des années 1980', saison: 'hiver', titre: 'Le reflux.', texte: 'Après le boom des systèmes experts, les promesses non tenues font baisser les financements ; des entreprises ferment.' },
  { annee: '1997', saison: 'printemps', titre: 'Deep Blue bat Kasparov.', texte: 'Le 11 mai, l’ordinateur d’IBM gagne son match revanche contre le champion du monde d’échecs, 3,5 à 2,5.' },
  { annee: '2012', saison: 'printemps', titre: 'AlexNet.', texte: 'Un réseau de neurones profond gagne le concours de reconnaissance d’images ImageNet avec 15,3 % d’erreur, contre 26,2 % pour le deuxième.' },
  { annee: '2016', saison: 'printemps', titre: 'AlphaGo bat Lee Sedol.', texte: 'À Séoul, le programme de DeepMind bat 4 à 1 l’un des meilleurs joueurs de go au monde.' },
  { annee: '2022', saison: 'printemps', titre: 'ChatGPT.', texte: 'Le 30 novembre, OpenAI ouvre gratuitement au public son assistant conversationnel.' },
] as const;
