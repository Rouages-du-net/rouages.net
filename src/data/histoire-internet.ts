// Frise de l'histoire d'internet (module « Histoire d'internet »), affichée
// par src/components/FriseHistoire.astro.
// Chaque événement vient de docs/sources/internet.md ; `source` est la source
// principale de l'événement (les autres sont dans le dossier).

import type { DonneesFrise, Evenement } from '../lib/frise';

export const REGIONS: Record<string, string> = {
  'amerique-nord': 'Amérique du Nord',
  'amerique-latine': 'Amérique latine',
  europe: 'Europe',
  asie: 'Asie',
  afrique: 'Afrique',
  monde: 'Océans et monde',
};

export const THEMES: Record<string, string> = {
  reseaux: 'Réseaux et protocoles',
  noms: 'Noms et annuaires',
  web: 'Web et services',
  infra: 'Câbles et infrastructure',
};

export const EVENEMENTS: Evenement[] = [
  {
    annee: '1986', tri: 1986, titre: 'ERNET, le réseau de la recherche indienne',
    texte: 'Le ministère indien de l’Électronique et le Programme des Nations unies pour le développement lancent ERNET, qui relie de grands instituts (IISc, cinq IIT…). En 1992, il devient le premier fournisseur d’accès à internet du pays. Chandrika Shridhar y travaille de 1986 à 2016.',
    region: 'asie', theme: 'reseaux', personnes: ['Chandrika Shridhar', 'Anurag Kumar'], pionniere: true,
    source: { titre: 'Research Matters, « The ERNET project: genesis of the internet in India »', url: 'https://researchmatters.in/article/ernet-project-genesis-internet-india', archive: 'https://web.archive.org/web/20251111195955/https://researchmatters.in/article/ernet-project-genesis-internet-india' },
  },
  {
    annee: '1987', tri: 1987, titre: 'Le premier courriel chinois',
    texte: 'En septembre, l’équipe de Wang Yunfeng envoie de Pékin à l’université de Karlsruhe (Allemagne) un courriel intitulé « Au-delà de la Grande Muraille, vers le monde » : le premier envoyé d’un réseau informatique chinois. Le domaine .cn est d’abord géré à Karlsruhe.',
    region: 'asie', theme: 'reseaux', personnes: ['Wang Yunfeng', 'Werner Zorn'],
    source: { titre: 'Hu Qiheng, « The Introduction of the Internet into China… » (discours de 2009, KIT)', url: 'https://www.informatik.kit.edu/downloads/HuQiheng-Spoeech_on_ChineseInternet-Beijing.23Jul2009.pdf', archive: 'https://web.archive.org/web/20240416032315/https://www.informatik.kit.edu/downloads/HuQiheng-Spoeech_on_ChineseInternet-Beijing.23Jul2009.pdf' },
  },
  {
    annee: '1991', tri: 1991, titre: 'Le Brésil sur internet',
    texte: 'En janvier, les premiers signaux d’internet arrivent à la FAPESP, la fondation de recherche de l’État de São Paulo, par une ligne vers le Fermilab (États-Unis). L’équipe de Demi Getschko avait d’abord relié le réseau académique pauliste à BITNET en 1989.',
    region: 'amerique-latine', theme: 'reseaux', personnes: ['Demi Getschko'],
    source: { titre: 'M. de Oliveira, « The internet’s early days », Pesquisa FAPESP n° 180 (2011)', url: 'https://revistapesquisa.fapesp.br/en/the-internets-early-days/', archive: 'https://web.archive.org/web/20260818020457/https://revistapesquisa.fapesp.br/en/the-internets-early-days/' },
  },
  {
    annee: '1994', tri: 1994, titre: 'La Chine pleinement connectée',
    texte: 'Le 20 avril, le réseau NCFC de Pékin est relié à internet avec toutes ses fonctions, après des démarches de Hu Qiheng, directrice de son comité, auprès de la Fondation nationale pour la science américaine. Le serveur du domaine .cn rejoint la Chine la même année.',
    region: 'asie', theme: 'reseaux', personnes: ['Hu Qiheng'], pionniere: true,
    source: { titre: 'Hu Qiheng, « The Introduction of the Internet into China… » (discours de 2009, KIT)', url: 'https://www.informatik.kit.edu/downloads/HuQiheng-Spoeech_on_ChineseInternet-Beijing.23Jul2009.pdf', archive: 'https://web.archive.org/web/20240416032315/https://www.informatik.kit.edu/downloads/HuQiheng-Spoeech_on_ChineseInternet-Beijing.23Jul2009.pdf' },
  },
  {
    annee: '1995', tri: 1995.6, titre: 'Internet pour le public en Inde',
    texte: 'Le 15 août, jour de la fête de l’Indépendance, l’opérateur public VSNL ouvre l’accès à internet au grand public, d’abord dans cinq villes : Delhi, Bombay, Calcutta, Madras et Pune.',
    region: 'asie', theme: 'web', personnes: ['Brijendra K. Syngal'],
    source: { titre: 'B. K. Syngal & S. Deb, Telecom Man (extrait publié par ThePrint, 2020)', url: 'https://theprint.in/pageturner/excerpt/how-vsnl-launched-internet-services-in-india-in-1995-when-even-china-hadnt/361722/', archive: 'https://web.archive.org/web/20260310102648/https://theprint.in/pageturner/excerpt/how-vsnl-launched-internet-services-in-india-in-1995-when-even-china-hadnt/361722/' },
  },

  {
    annee: '1858', tri: 1858, titre: 'Premier câble transatlantique',
    texte: 'Un câble télégraphique relie l’Irlande à Terre-Neuve. Il ne fonctionne, irrégulièrement, qu’environ trois semaines.',
    region: 'monde', theme: 'infra',
    source: { titre: 'atlantic-cable.com, « 1857-58 Atlantic Cable »', url: 'https://atlantic-cable.com/Cables/1857-58Atlantic/index.htm', archive: 'https://web.archive.org/web/20261006195718/https://atlantic-cable.com/Cables/1857-58Atlantic/index.htm' },
  },
  {
    annee: '1866', tri: 1866, titre: 'Un lien transatlantique durable',
    texte: 'Le navire Great Eastern pose le premier câble transatlantique qui fonctionne durablement ; il arrive le 27 juillet à Heart’s Content (Terre-Neuve).',
    region: 'monde', theme: 'infra',
    source: { titre: 'IEEE / ETHW, « Landing of the Transatlantic Cable, 1866 »', url: 'https://ethw.org/Milestones:Landing_of_the_Transatlantic_Cable,_1866', archive: 'https://web.archive.org/web/20260228102638/https://ethw.org/Milestones:Landing_of_the_Transatlantic_Cable,_1866' },
  },
  {
    annee: '1960-1964', tri: 1960, titre: 'Un réseau qui survit aux destructions',
    texte: 'À la RAND, Paul Baran étudie un réseau « distribué » capable de survivre à la destruction de certains nœuds. Ses travaux influencent la commutation de paquets.',
    region: 'amerique-nord', theme: 'reseaux', personnes: ['Paul Baran'],
    source: { titre: 'P. Baran, On Distributed Communications (RAND RM-3420)', url: 'https://www.rand.org/pubs/research_memoranda/RM3420.html', archive: 'https://web.archive.org/web/20261124062651/https://www.rand.org/pubs/research_memoranda/RM3420.html' },
  },
  {
    annee: '1966', tri: 1966, titre: 'Le projet ARPANET',
    texte: 'Bob Taylor, à l’ARPA, lance un réseau pour relier des communautés de chercheur·ses et partager des ordinateurs rares, pas pour résister à une attaque nucléaire.',
    region: 'amerique-nord', theme: 'reseaux', personnes: ['Bob Taylor'],
    source: { titre: 'Entretien de Bob Taylor (Computer History Museum, 1988)', url: 'https://archive.computerhistory.org/resources/access/text/2017/12/102738691-05-01-acc.pdf', archive: 'https://web.archive.org/web/20260309022642/https://archive.computerhistory.org/resources/access/text/2017/12/102738691-05-01-acc.pdf' },
  },
  {
    annee: '1971-1973', tri: 1971, titre: 'CYCLADES et le datagramme',
    texte: 'En France, l’équipe de Louis Pouzin conçoit CYCLADES, l’un des tout premiers réseaux à confier aux ordinateurs, et non au réseau, la livraison fiable des données. Première démonstration en 1973.',
    region: 'europe', theme: 'reseaux', personnes: ['Louis Pouzin'],
    source: { titre: 'Entretien avec Louis Pouzin, 1024 n° 6 (Société informatique de France, 2015)', url: 'https://1024.socinfo.fr/2015/07/1024_6_2015_59.pdf', archive: 'https://web.archive.org/web/20251119033909/https://1024.socinfo.fr/2015/07/1024_6_2015_59.pdf' },
  },
  {
    annee: '1972-1989', tri: 1972, titre: 'Le centre d’information d’ARPANET',
    texte: 'Au SRI, l’équipe d’Elizabeth « Jake » Feinler tient l’annuaire du réseau et le registre des noms d’ordinateurs, et crée le premier serveur WHOIS.',
    region: 'amerique-nord', theme: 'noms', personnes: ['Elizabeth Feinler'], pionniere: true,
    source: { titre: 'Internet Hall of Fame, « Elizabeth Feinler »', url: 'https://www.internethalloffame.org/inductee/elizabeth-feinler/', archive: 'https://web.archive.org/web/20261111052854/https://www.internethalloffame.org/inductee/elizabeth-feinler/' },
  },
  {
    annee: '1974', tri: 1974, titre: 'Relier des réseaux différents',
    texte: 'Vint Cerf et Bob Kahn publient « A Protocol for Packet Network Intercommunication », qui cite CYCLADES. En décembre, la RFC 675 remercie trois membres de l’équipe française.',
    region: 'amerique-nord', theme: 'reseaux', personnes: ['Vint Cerf', 'Bob Kahn'],
    source: { titre: 'RFC 675 (décembre 1974)', url: 'https://www.rfc-editor.org/rfc/rfc675', archive: 'https://web.archive.org/web/20260417053448/https://www.rfc-editor.org/rfc/rfc675' },
  },
  {
    annee: '1978', tri: 1978, titre: 'Transpac',
    texte: 'Le réseau français de données Transpac ouvre le 21 décembre. Il portera le Minitel.',
    region: 'europe', theme: 'reseaux',
    source: { titre: 'Chronologie de la télématique en France (Univ. Bordeaux Montaigne)', url: 'https://resendem.u-bordeaux-montaigne.fr/IMG/pdf/Chronologie_telematique_France.pdf' },
  },
  {
    annee: '1981', tri: 1981, titre: 'IP et TCP séparés',
    texte: 'Le protocole est scindé en deux : IP (RFC 791) achemine les paquets, TCP (RFC 793) assure une livraison fiable.',
    region: 'amerique-nord', theme: 'reseaux',
    source: { titre: 'RFC 791, « Internet Protocol »', url: 'https://www.rfc-editor.org/info/rfc791/', archive: 'https://web.archive.org/web/20261130002200/https://www.rfc-editor.org/info/rfc791/' },
  },
  {
    annee: '1982', tri: 1982, titre: 'Le premier réseau TCP/IP d’Asie',
    texte: 'En Corée du Sud, l’équipe de Kilnam Chon relie en mai Gumi et l’université nationale de Séoul avec ses propres routeurs TCP/IP : selon l’Internet Hall of Fame, le premier réseau à utiliser ce protocole hors des États-Unis et de l’Europe.',
    region: 'asie', theme: 'reseaux', personnes: ['Kilnam Chon'],
    source: { titre: 'Internet Hall of Fame, « Asian Internet Traces Roots To Kilnam Chon »', url: 'https://www.internethalloffame.org/2012/06/26/asian-internet-traces-roots-kilnam-chon/', archive: 'https://web.archive.org/web/20261111065357/https://www.internethalloffame.org/2012/06/26/asian-internet-traces-roots-kilnam-chon/' },
  },
  {
    annee: '1983', tri: 1983.0, titre: 'ARPANET passe à TCP/IP',
    texte: 'Le 1ᵉʳ janvier, ARPANET bascule de l’ancien protocole NCP vers TCP/IP. C’est une étape, pas « la naissance d’internet ».',
    region: 'amerique-nord', theme: 'reseaux',
    source: { titre: 'J. Postel, RFC 801, « NCP/TCP Transition Plan »', url: 'https://www.rfc-editor.org/rfc/rfc801', archive: 'https://web.archive.org/web/20250129040805/https://www.rfc-editor.org/rfc/rfc801' },
  },
  {
    annee: '1983', tri: 1983.1, titre: 'Le Minitel ouvre',
    texte: 'Le 4 février, l’annuaire électronique ouvre en Ille-et-Vilaine ; le service Télétel devient national à l’automne. Un service en ligne grand public, mais centralisé : ce n’est pas un réseau de réseaux.',
    region: 'europe', theme: 'web',
    source: { titre: 'D. Hardy, « Minitel et annuaire électronique », Encyclopædia Universalis', url: 'https://www.universalis.fr/encyclopedie/minitel-et-annuaire-electronique/', archive: 'https://web.archive.org/web/20261029203727/https://www.universalis.fr/encyclopedie/minitel-et-annuaire-electronique/' },
  },
  {
    annee: '1983', tri: 1983.2, titre: 'Le DNS',
    texte: 'La table des noms tenue à la main par le centre d’information arrive « près de la limite de ce qui est gérable » : Paul Mockapetris décrit le système de noms de domaine.',
    region: 'amerique-nord', theme: 'noms', personnes: ['Paul Mockapetris'],
    source: { titre: 'P. Mockapetris, RFC 882', url: 'https://www.rfc-editor.org/rfc/rfc882.txt', archive: 'https://web.archive.org/web/20261025180247/https://www.rfc-editor.org/rfc/rfc882.txt' },
  },
  {
    annee: '1984', tri: 1984, titre: '.com, .org, .edu…',
    texte: 'La RFC 920 définit les premiers domaines (.gov, .edu, .com, .mil, .org). L’Internet Hall of Fame attribue le schéma à Elizabeth Feinler et son groupe.',
    region: 'amerique-nord', theme: 'noms', personnes: ['Jon Postel', 'Joyce K. Reynolds', 'Elizabeth Feinler'], pionniere: true,
    source: { titre: 'J. Postel, J. Reynolds, RFC 920', url: 'https://www.rfc-editor.org/rfc/rfc920', archive: 'https://web.archive.org/web/20260430111536/https://www.rfc-editor.org/rfc/rfc920' },
  },
  {
    annee: '1985', tri: 1985, titre: 'L’arbre couvrant',
    texte: 'Radia Perlman publie l’algorithme de l’arbre couvrant (spanning tree), qui permet d’étendre les réseaux Ethernet sans boucles.',
    region: 'amerique-nord', theme: 'reseaux', personnes: ['Radia Perlman'], pionniere: true,
    source: { titre: 'R. Perlman, SIGCOMM ’85 (copie PDF)', url: 'https://prl.khoury.northeastern.edu/img/p-sigcomm-1985.pdf', archive: 'https://web.archive.org/web/20250328115152/https://prl.khoury.northeastern.edu/img/p-sigcomm-1985.pdf' },
  },
  {
    annee: '1988', tri: 1988, titre: 'La fibre traverse l’Atlantique',
    texte: 'TAT-8, posé par AT&T, BT et France Télécom, est le premier câble transatlantique à fibre optique.',
    region: 'monde', theme: 'infra',
    source: { titre: 'atlantic-cable.com, « Cable Timeline: Atlantic »', url: 'https://atlantic-cable.com/Cables/CableTimeLine/atlantic.htm', archive: 'https://web.archive.org/web/20261006195808/https://atlantic-cable.com/Cables/CableTimeLine/atlantic.htm' },
  },
  {
    annee: '1989', tri: 1989, titre: 'Une proposition au CERN',
    texte: 'Tim Berners-Lee propose un système de gestion de l’information par hypertexte. Le mot « World Wide Web » n’y figure pas encore : il parle de « Mesh ».',
    region: 'europe', theme: 'web', personnes: ['Tim Berners-Lee'],
    source: { titre: 'T. Berners-Lee, « Information Management: A Proposal »', url: 'https://www.w3.org/History/1989/proposal.html', archive: 'https://web.archive.org/web/20261128085115/https://www.w3.org/History/1989/proposal.html' },
  },
  {
    annee: '1990', tri: 1990, titre: 'Le premier serveur web',
    texte: 'Le 12 novembre, Berners-Lee et Robert Cailliau proposent le projet WorldWideWeb. Fin 1990, le premier serveur et le premier navigateur tournent au CERN.',
    region: 'europe', theme: 'web', personnes: ['Tim Berners-Lee', 'Robert Cailliau'],
    source: { titre: 'CERN, « A short history of the Web »', url: 'https://home.cern/science/computing/the-birth-of-the-web/short-history-web/', archive: 'https://web.archive.org/web/20261123001652/https://home.cern/science/computing/the-birth-of-the-web/short-history-web/' },
  },
  {
    annee: '1990-1991', tri: 1990.5, titre: 'Un navigateur pour tous les terminaux',
    texte: 'Nicola Pellow, étudiante en stage au CERN, écrit le navigateur en mode ligne, utilisable sur n’importe quel terminal : disponible au CERN en mars 1991.',
    region: 'europe', theme: 'web', personnes: ['Nicola Pellow'], pionniere: true,
    source: { titre: 'Projet WWW (CERN), page « Nicola Pellow » (1992)', url: 'https://www.w3.org/History/19921103-hypertext/hypertext/WWW/People/Pellow.html', archive: 'https://web.archive.org/web/20261022211706/https://www.w3.org/History/19921103-hypertext/hypertext/WWW/People/Pellow.html' },
  },
  {
    annee: '1993', tri: 1993.3, titre: 'Le logiciel du web dans le domaine public',
    texte: 'Le 30 avril, le CERN place dans le domaine public le navigateur en mode ligne, le serveur et la bibliothèque de code.',
    region: 'europe', theme: 'web',
    source: { titre: 'CERN, « Licensing the Web »', url: 'https://home.cern/science/computing/the-birth-of-the-web/licensing-web/', archive: 'https://web.archive.org/web/20261113081919/https://home.cern/science/computing/the-birth-of-the-web/licensing-web/' },
  },
  {
    annee: '1993-1995', tri: 1993.5, titre: 'Le Ghana se connecte',
    texte: 'L’entreprise de Nii Quaynor se connecte d’abord par appels périodiques (1993) ; en août 1995, le Ghana obtient une connexion permanente, parmi les premiers pays d’Afrique subsaharienne.',
    region: 'afrique', theme: 'reseaux', personnes: ['Nii Quaynor'],
    source: { titre: 'W. Tevie, N. N. Quaynor, A. Bulley, « Development of the Internet in Ghana » (INET’96)', url: 'http://web.archive.org/web/20180301012959/http://www.isoc.org/inet96/proceedings/g6/g6_4.htm' },
  },
  {
    annee: '2005', tri: 2005, titre: 'Un registre pour l’Afrique',
    texte: 'AFRINIC, qui attribue les adresses IP en Afrique, est reconnu en avril comme cinquième registre internet régional.',
    region: 'afrique', theme: 'noms', personnes: ['Nii Quaynor'],
    source: { titre: 'AFRINIC, « History »', url: 'https://afrinic.net/history', archive: 'https://web.archive.org/web/20261121171834/https://www.afrinic.net/history' },
  },
  {
    annee: '2007', tri: 2007, titre: 'M-Pesa',
    texte: 'Au Kenya, Safaricom lance en mars le transfert d’argent par téléphone mobile, à très grande échelle.',
    region: 'afrique', theme: 'web',
    source: { titre: 'N. Hughes & S. Lonie, « M-PESA: Mobile Money for the “Unbanked” »', url: 'https://ideas.repec.org/a/tpr/inntgg/v2y2007i1-2p63-81.html', archive: 'https://web.archive.org/web/20241222115000/https://ideas.repec.org/a/tpr/inntgg/v2y2007i1-2p63-81.html' },
  },
  {
    annee: '2012', tri: 2012, titre: 'Fin du Minitel',
    texte: 'Le service Minitel s’arrête le 30 juin, après près de trente ans.',
    region: 'europe', theme: 'web',
    source: { titre: 'D. Hardy, « Minitel et annuaire électronique », Encyclopædia Universalis', url: 'https://www.universalis.fr/encyclopedie/minitel-et-annuaire-electronique/', archive: 'https://web.archive.org/web/20261029203727/https://www.universalis.fr/encyclopedie/minitel-et-annuaire-electronique/' },
  },
  {
    annee: '2022', tri: 2022, titre: 'Equiano arrive à Lomé',
    texte: 'Le câble sous-marin Equiano, financé par Google, atterrit d’abord au Togo, le 18 mars.',
    region: 'afrique', theme: 'infra',
    source: { titre: 'Google, « The Equiano subsea cable has arrived in Togo »', url: 'https://blog.google/intl/en-africa/company-news/inside-google/the-equiano-subsea-cable-has-arrived-in/', archive: 'https://web.archive.org/web/20261121192305/https://blog.google/intl/en-africa/company-news/inside-google/the-equiano-subsea-cable-has-arrived-in/' },
  },
  {
    annee: '2024', tri: 2024, titre: 'Câbles coupés en mer Rouge',
    texte: 'Le 24 février, trois câbles sont endommagés, très probablement par l’ancre d’un cargo touché par un missile houthi ; l’Afrique de l’Est est touchée.',
    region: 'monde', theme: 'infra',
    source: { titre: 'LINX, « Misinformation in the Red Sea: Investigating Concurrent Failures »', url: 'https://www.linx.net/wp-content/uploads/2024/11/Misinformation-in-the-Red-Sea-1.pdf', archive: 'https://web.archive.org/web/20261017164505/https://www.linx.net/wp-content/uploads/2024/11/Misinformation-in-the-Red-Sea-1.pdf' },
  },
  {
    annee: '2025', tri: 2025, titre: 'Le cœur de 2Africa',
    texte: 'Le 19 novembre, le cœur du câble 2Africa (45 000 km, plus de 33 pays) est achevé ; des extensions restent en cours.',
    region: 'afrique', theme: 'infra',
    source: { titre: 'Telecom Egypt, « The Completion of 2Africa »', url: 'https://ir.te.eg/en/CorporateNews/PressRelease/232/The-Completion-of-2Africa-A-Consortium-Milestone-for-Global-Connectivity', archive: 'https://web.archive.org/web/20260516131309/https://ir.te.eg/en/CorporateNews/PressRelease/232/The-Completion-of-2Africa-A-Consortium-Milestone-for-Global-Connectivity' },
  },
];

export const FRISE_INTERNET: DonneesFrise = { regions: REGIONS, themes: THEMES, evenements: EVENEMENTS };

// ——— Version anglaise (page /en/modules/histoire-internet/) ———
// Seuls les textes sont traduits ; dates, régions, thèmes, personnes et adresses
// des sources viennent des événements ci-dessus. Clé : `tri` de l'événement
// (unique). tests/unit/donnees.test.ts vérifie que rien ne manque.
// Une source qui n'est pas en anglais est signalée dans son titre (« in French »).

export const REGIONS_EN: Record<string, string> = {
  'amerique-nord': 'North America',
  'amerique-latine': 'Latin America',
  europe: 'Europe',
  asie: 'Asia',
  afrique: 'Africa',
  monde: 'Oceans and world',
};

export const THEMES_EN: Record<string, string> = {
  reseaux: 'Networks and protocols',
  noms: 'Names and directories',
  web: 'Web and services',
  infra: 'Cables and infrastructure',
};

export const TEXTES_EN: Record<number, { titre: string; texte: string; source: string }> = {
  1858: {
    titre: 'First transatlantic cable',
    texte: 'A telegraph cable links Ireland to Newfoundland. It works, on and off, for only about three weeks.',
    source: 'atlantic-cable.com, “1857-58 Atlantic Cable”',
  },
  1866: {
    titre: 'A lasting transatlantic link',
    texte: 'The ship Great Eastern lays the first transatlantic cable that keeps working; it lands at Heart’s Content (Newfoundland) on 27 July.',
    source: 'IEEE / ETHW, “Landing of the Transatlantic Cable, 1866”',
  },
  1960: {
    titre: 'A network that survives destruction',
    texte: 'At RAND, Paul Baran studies a “distributed” network able to survive the destruction of some of its nodes. His work influences packet switching.',
    source: 'P. Baran, On Distributed Communications (RAND RM-3420)',
  },
  1966: {
    titre: 'The ARPANET project',
    texte: 'At ARPA, Bob Taylor launches a network to connect communities of researchers and share scarce computers, not to withstand a nuclear attack.',
    source: 'Interview of Bob Taylor (Computer History Museum, 1988)',
  },
  1971: {
    titre: 'CYCLADES and the datagram',
    texte: 'In France, Louis Pouzin’s team designs CYCLADES, one of the very first networks to make the computers, not the network, responsible for delivering data reliably. First demonstration in 1973.',
    source: 'Interview with Louis Pouzin, 1024 no. 6 (Société informatique de France, 2015; in French)',
  },
  1972: {
    titre: 'The ARPANET information centre',
    texte: 'At SRI, Elizabeth “Jake” Feinler’s team runs the network’s directory and the registry of computer names, and creates the first WHOIS server.',
    source: 'Internet Hall of Fame, “Elizabeth Feinler”',
  },
  1974: {
    titre: 'Connecting different networks',
    texte: 'Vint Cerf and Bob Kahn publish “A Protocol for Packet Network Intercommunication”, which cites CYCLADES. In December, RFC 675 thanks three members of the French team.',
    source: 'RFC 675 (December 1974)',
  },
  1978: {
    titre: 'Transpac',
    texte: 'The French data network Transpac opens on 21 December. It will carry the Minitel, France’s home online terminal.',
    source: 'Timeline of telematics in France (Univ. Bordeaux Montaigne; in French)',
  },
  1981: {
    titre: 'IP and TCP split up',
    texte: 'The protocol is divided in two: IP (RFC 791) carries the packets, TCP (RFC 793) makes delivery reliable.',
    source: 'RFC 791, “Internet Protocol”',
  },
  1982: {
    titre: 'Asia’s first TCP/IP network',
    texte: 'In South Korea, in May, Kilnam Chon’s team connects Gumi and Seoul National University with its own TCP/IP routers: according to the Internet Hall of Fame, the first network to use this protocol outside the United States and Europe.',
    source: 'Internet Hall of Fame, “Asian Internet Traces Roots To Kilnam Chon”',
  },
  1983: {
    titre: 'ARPANET switches to TCP/IP',
    texte: 'On 1 January, ARPANET moves from the old NCP protocol to TCP/IP. It is one step along the way, not “the birth of the internet”.',
    source: 'J. Postel, RFC 801, “NCP/TCP Transition Plan”',
  },
  1983.1: {
    titre: 'The Minitel opens',
    texte: 'On 4 February, the electronic phone directory opens in Ille-et-Vilaine, in Brittany; the Télétel service goes nationwide in the autumn. An online service for the general public, but a centralised one: it is not a network of networks.',
    source: 'D. Hardy, “Minitel et annuaire électronique”, Encyclopædia Universalis (in French)',
  },
  1983.2: {
    titre: 'The DNS',
    texte: 'The table of names kept by hand by the information centre is “near the limit of manageability”: Paul Mockapetris describes the Domain Name System.',
    source: 'P. Mockapetris, RFC 882',
  },
  1984: {
    titre: '.com, .org, .edu…',
    texte: 'RFC 920 defines the first domains (.gov, .edu, .com, .mil, .org). The Internet Hall of Fame credits the scheme to Elizabeth Feinler and her group.',
    source: 'J. Postel, J. Reynolds, RFC 920',
  },
  1985: {
    titre: 'The spanning tree',
    texte: 'Radia Perlman publishes the spanning tree algorithm, which makes it possible to extend Ethernet networks without loops.',
    source: 'R. Perlman, SIGCOMM ’85 (PDF copy)',
  },
  1986: {
    titre: 'ERNET, India’s research network',
    texte: 'India’s Department of Electronics and the United Nations Development Programme launch ERNET, which connects major institutes (IISc, five IITs…). In 1992, it becomes the country’s first internet service provider. Chandrika Shridhar works there from 1986 to 2016.',
    source: 'Research Matters, “The ERNET project: genesis of the internet in India”',
  },
  1987: {
    titre: 'China’s first email',
    texte: 'In September, Wang Yunfeng’s team sends an email from Beijing to Karlsruhe University (Germany), entitled “Go beyond the Great Wall to the World”: the first sent from a Chinese computer network. The .cn domain is at first run from Karlsruhe.',
    source: 'Hu Qiheng, “The Introduction of the Internet into China…” (2009 speech, KIT)',
  },
  1988: {
    titre: 'Optical fibre crosses the Atlantic',
    texte: 'TAT-8, laid by AT&T, BT and France Télécom, is the first transatlantic fibre-optic cable.',
    source: 'atlantic-cable.com, “Cable Timeline: Atlantic”',
  },
  1989: {
    titre: 'A proposal at CERN',
    texte: 'Tim Berners-Lee proposes a hypertext system for managing information. The name “World Wide Web” isn’t in it yet: he calls it “Mesh”.',
    source: 'T. Berners-Lee, “Information Management: A Proposal”',
  },
  1990: {
    titre: 'The first web server',
    texte: 'On 12 November, Berners-Lee and Robert Cailliau propose the WorldWideWeb project. At the end of 1990, the first server and the first browser are running at CERN.',
    source: 'CERN, “A short history of the Web”',
  },
  1990.5: {
    titre: 'A browser for every terminal',
    texte: 'Nicola Pellow, a student on placement at CERN, writes the line-mode browser, which works on any terminal: available at CERN in March 1991.',
    source: 'WWW Project (CERN), “Nicola Pellow” page (1992)',
  },
  1991: {
    titre: 'Brazil on the internet',
    texte: 'In January, the first internet signals reach FAPESP, the research foundation of the state of São Paulo, over a line to Fermilab (United States). Demi Getschko’s team had first connected the São Paulo academic network to BITNET in 1989.',
    source: 'M. de Oliveira, “The internet’s early days”, Pesquisa FAPESP no. 180 (2011)',
  },
  1993.3: {
    titre: 'The web’s software in the public domain',
    texte: 'On 30 April, CERN puts the line-mode browser, the server and the code library in the public domain.',
    source: 'CERN, “Licensing the Web”',
  },
  1993.5: {
    titre: 'Ghana goes online',
    texte: 'Nii Quaynor’s company first connects by dialling in at intervals (1993); in August 1995, Ghana gets a permanent connection, among the first countries in sub-Saharan Africa.',
    source: 'W. Tevie, N. N. Quaynor, A. Bulley, “Development of the Internet in Ghana” (INET’96)',
  },
  1994: {
    titre: 'China fully connected',
    texte: 'On 20 April, Beijing’s NCFC network is connected to the internet with all its functions, after Hu Qiheng, the director of its committee, approached the US National Science Foundation. The server for the .cn domain moves to China the same year.',
    source: 'Hu Qiheng, “The Introduction of the Internet into China…” (2009 speech, KIT)',
  },
  1995.6: {
    titre: 'Internet for the public in India',
    texte: 'On 15 August, Independence Day, the state-owned operator VSNL opens internet access to the general public, first in five cities: Delhi, Bombay, Calcutta, Madras and Pune.',
    source: 'B. K. Syngal & S. Deb, Telecom Man (excerpt published by ThePrint, 2020)',
  },
  2005: {
    titre: 'A registry for Africa',
    texte: 'AFRINIC, which allocates IP addresses in Africa, is recognised in April as the fifth regional internet registry.',
    source: 'AFRINIC, “History”',
  },
  2007: {
    titre: 'M-Pesa',
    texte: 'In Kenya, in March, Safaricom launches money transfer by mobile phone, on a very large scale.',
    source: 'N. Hughes & S. Lonie, “M-PESA: Mobile Money for the ‘Unbanked’”',
  },
  2012: {
    titre: 'The end of the Minitel',
    texte: 'The Minitel service shuts down on 30 June, after almost thirty years.',
    source: 'D. Hardy, “Minitel et annuaire électronique”, Encyclopædia Universalis (in French)',
  },
  2022: {
    titre: 'Equiano reaches Lomé',
    texte: 'The Equiano submarine cable, funded by Google, makes its first landing in Togo, on 18 March.',
    source: 'Google, “The Equiano subsea cable has arrived in Togo”',
  },
  2024: {
    titre: 'Cables cut in the Red Sea',
    texte: 'On 24 February, three cables are damaged, very probably by the anchor of a cargo ship hit by a Houthi missile; East Africa is affected.',
    source: 'LINX, “Misinformation in the Red Sea: Investigating Concurrent Failures”',
  },
  2025: {
    titre: 'The core of 2Africa',
    texte: 'On 19 November, the core of the 2Africa cable (45,000 km, more than 33 countries) is completed; extensions are still under way.',
    source: 'Telecom Egypt, “The Completion of 2Africa”',
  },
};

export const FRISE_INTERNET_EN: DonneesFrise = {
  regions: REGIONS_EN,
  themes: THEMES_EN,
  evenements: EVENEMENTS.map((e) => {
    const en = TEXTES_EN[e.tri];
    if (!en) throw new Error(`Événement sans texte anglais : « ${e.titre} » (TEXTES_EN, src/data/histoire-internet.ts).`);
    return { ...e, titre: en.titre, texte: en.texte, source: { ...e.source, titre: en.source } };
  }),
};
