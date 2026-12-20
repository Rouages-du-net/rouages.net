// Fiches « Vrai ou faux ? » : chaque fiche part d'une idée reçue, dit ce qui
// est vrai et ce qui est faux, et renvoie au module qui explique le mécanisme.
// Faits repris des dossiers de docs/sources/ (indiqués dans `dossier`), sans
// ajout non sourcé. Ton bienveillant : on ne se moque pas de celles et ceux
// qui y croient (voir docs/VISION.md, § 4).
import type { Source } from '../components/Sources.astro';

export type Verdict = 'faux' | 'nuance' | 'debat';

export interface Fiche {
  slug: string;
  idee: string;
  verdict: Verdict;
  enBref: string;
  vrai: string[];
  faux: string[];
  pourquoi: string; // pourquoi l'idée est si répandue
  module?: { titre: string; lien: string };
  aVenir?: string; // module prévu mais pas encore publié
  dossier: string;
  verifie: string;
  evolutif?: string | boolean; // sujet qui bouge vite : transmis à <MiseAJour evolutif>
  sources: Source[];
}

export const LIBELLES: Record<Verdict, string> = {
  faux: 'Faux',
  nuance: 'C’est plus compliqué',
  debat: 'En débat',
};

export const FICHES: Fiche[] = [
  {
    slug: 'dark-net-90-pour-cent',
    idee: 'Le dark net, c’est 90 % d’internet.',
    verdict: 'faux',
    enBref:
      'Le chiffre vient d’une estimation de 2001 qui parlait de tout autre chose : les bases de données du « web profond », pas les sites cachés. Le dark web, lui, n’est qu’une toute petite partie du web.',
    vrai: [
      'Une grande partie du web échappe aux moteurs de recherche : ta messagerie, ton compte en banque, l’intranet de ton école, des bases de données. C’est le « web profond » (deep web).',
      'En 2001, Michael K. Bergman estimait ce web profond public 400 à 550 fois plus grand que le web de surface, d’après des mesures de mars 2000.',
    ],
    faux: [
      'Le « dark web » n’est pas le web profond. Ce sont les sites qu’on n’atteint que par des réseaux d’anonymisation comme Tor : les adresses en .onion.',
      'Bergman comptait des bases de données dynamiques (catalogues, archives), pas des sites cachés : Tor n’existait pas encore. Son chiffre a ensuite été plaqué sur le dark web, avec l’image de l’iceberg.',
      'En 2015, selon une estimation encore préliminaire du Tor Project, les services .onion ne pesaient qu’environ 3,4 % du trafic des utilisateur·rices de Tor. Le reste servait à aller sur le web ordinaire.',
    ],
    pourquoi:
      'L’image de l’iceberg frappe, et « web profond » et « dark web » sonnent presque pareil. Un vrai chiffre a simplement changé de sens en passant de main en main.',
    module: { titre: 'Le dark net, sans fantasme', lien: '/modules/dark-net/' },
    dossier: 'dark-net.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'M. K. Bergman', titre: 'White Paper: The Deep Web: Surfacing Hidden Value (Journal of Electronic Publishing 7-1)', url: 'https://doi.org/10.3998/3336451.0007.104', type: 'primaire', annee: 2001, langue: 'en' },
      { auteur: 'Liste EAS-info (Yale)', titre: 'The Deep Web (reprise des conclusions de Bergman)', url: 'https://mailman.yale.edu/pipermail/eas-info/2001/000234.html', archive: 'https://web.archive.org/web/20260427111217/https://mailman.yale.edu/pipermail/eas-info/2001/000234.html', type: 'site', annee: 2001, langue: 'en' },
      { auteur: 'The Tor Project', titre: 'Some statistics about onions (données préliminaires)', url: 'https://blog.torproject.org/some-statistics-about-onions/', archive: 'https://web.archive.org/web/20261020221745/https://blog.torproject.org/some-statistics-about-onions/', type: 'primaire', annee: 2015, langue: 'en' },
    ],
  },
  {
    slug: 'tor-illegal',
    idee: 'Utiliser Tor, c’est illégal.',
    verdict: 'faux',
    enBref:
      'En France, utiliser des outils de chiffrement est libre, Tor compris. Ce qui est puni, ce sont les actes commis avec, et la loi alourdit alors la peine. Ailleurs, certains États bloquent Tor.',
    vrai: [
      'Tor mène aussi à des marchés illégaux, que la police démantèle : AlphaBay et Hansa ont été fermés en 2017.',
      'Le chiffrement n’excuse rien. S’il a servi à préparer ou commettre un crime ou un délit, la peine est alourdie (article 132-79 du Code pénal). Et refuser de donner aux enquêteur·rices la clé de déchiffrement d’un appareil qui a pu servir à une infraction peut être un délit. En pratique, l’aggravation n’est pas appliquée systématiquement, note un avocat général de la Cour de cassation (2022).',
      'En décembre 2015, Le Monde révèle une note interne du ministère de l’Intérieur qui reprend des demandes de policiers, dont celle d’« interdire et bloquer » Tor.',
      'Ailleurs, des États bloquent Tor. État au 5 décembre 2026 : en Russie, des fournisseurs d’accès le bloquent depuis décembre 2021, et le site du Tor Project y est officiellement bloqué.',
    ],
    faux: [
      'La loi pour la confiance dans l’économie numérique (2004) le dit en toutes lettres : « L’utilisation des moyens de cryptologie est libre ». Seuls les fournir, les importer ou les exporter demande une déclaration ou une autorisation, que traite l’ANSSI.',
      'La piste de 2015 n’a pas été retenue : le Premier ministre, Manuel Valls, s’est dit défavorable à une interdiction.',
    ],
    pourquoi:
      'On entend surtout parler de Tor dans des affaires criminelles. Ses usages ordinaires font moins de bruit : protéger sa vie privée, contourner la censure, protéger les sources d’un·e journaliste.',
    module: { titre: 'Le dark net, sans fantasme', lien: '/modules/dark-net/' },
    dossier: 'dark-net.md',
    verifie: '2026-12-05',
    evolutif: 'lois et blocages',
    sources: [
      { auteur: 'Légifrance', titre: 'Loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique, article 30', url: 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006421577', archive: 'https://web.archive.org/web/20250225121946/https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006421577', type: 'primaire', annee: 2004 },
      { auteur: 'M. Valat, avocat général (Cour de cassation)', titre: 'Avis, assemblée plénière, pourvoi n° 21-83.146 (arrêt n° 659 du 7 novembre 2022)', url: 'https://www.droit-technologie.org/wp-content/uploads/2022/11/avis-avocat-general-3.pdf', archive: 'https://web.archive.org/web/20260916193301/https://droit-technologie.org/wp-content/uploads/2022/11/avis-avocat-general-3.pdf', type: 'primaire', annee: 2022 },
      { auteur: 'The Tor Project', titre: 'Billet sur la censure de Tor en Russie (7 décembre 2021, mis à jour)', url: 'https://blog.torproject.org/tor-censorship-in-russia/', archive: 'https://web.archive.org/web/20261117180719/https://blog.torproject.org/tor-censorship-in-russia/', type: 'primaire', annee: 2021, langue: 'en' },
      { auteur: 'ANSSI', titre: 'Crypto, le webdoc – Chapitre III : Sécurité, secret et légalité', url: 'https://cyber.gouv.fr/crypto-le-webdoc/chapitre-iii-s%C3%A9curit%C3%A9-secret-et-l%C3%A9galit%C3%A9/', archive: 'https://web.archive.org/web/20260617163936/https://cyber.gouv.fr/crypto-le-webdoc/chapitre-iii-s%C3%A9curit%C3%A9-secret-et-l%C3%A9galit%C3%A9/', type: 'primaire' },
      { auteur: 'M. Rees (Next INpact)', titre: '« L’interdiction du Wi-Fi public n’est pas une piste » assure Manuel Valls', url: 'https://next.ink/15998/97646-l-interdiction-wi-fi-public-n-est-pas-piste-assure-manuel-valls/', archive: 'https://web.archive.org/web/20260518161808/https://next.ink/15998/97646-l-interdiction-wi-fi-public-n-est-pas-piste-assure-manuel-valls/', type: 'presse', annee: 2015 },
      { auteur: 'C. Baraniuk (BBC News)', titre: 'AlphaBay and Hansa dark web markets shut down', url: 'https://www.bbc.com/news/technology-40670010', archive: 'https://web.archive.org/web/20261018033318/https://www.bbc.com/news/technology-40670010', type: 'presse', annee: 2017, langue: 'en' },
    ],
  },
  {
    slug: 'internet-attaque-nucleaire',
    idee: 'Internet a été créé pour résister à une attaque nucléaire.',
    verdict: 'nuance',
    enBref:
      'ARPANET, l’ancêtre d’internet, visait d’abord à partager des ordinateurs rares entre chercheur·ses. L’idée d’un réseau qui survit à une attaque vient d’une autre étude, celle de Paul Baran.',
    vrai: [
      'Entre 1960 et 1964, Paul Baran, chercheur à la RAND, imagine un réseau « distribué », sans centre, qui continue de fonctionner même si une partie de ses nœuds est détruite. Ses travaux ont influencé la commutation de paquets.',
      'ARPANET était financé par le ministère américain de la Défense, qui s’intéressait à la robustesse. Stephen Lukasik, directeur de l’ARPA de 1970 à 1975, a raconté avoir lui-même relié ces réseaux à un commandement nucléaire capable de survivre à une attaque.',
    ],
    faux: [
      'Les concepteurs d’internet écrivent que la rumeur est née de l’étude de la RAND, et tranchent : « This was never true of the ARPANET » (ça n’a jamais été vrai d’ARPANET).',
      'Bob Taylor, qui lance le projet en 1966, le présente comme un moyen de relier des communautés de chercheur·ses et de partager des ressources rares. Rares, vraiment : selon Charles Herzfeld, alors à l’ARPA, il n’y avait qu’une centaine de grands ordinateurs dans tout le pays.',
    ],
    pourquoi:
      'Deux histoires se sont mélangées. Celle de Baran, qui pensait vraiment à la guerre nucléaire. Et celle d’ARPANET, financé par l’armée mais pensé par des chercheur·ses pour partager des ordinateurs.',
    module: { titre: 'Histoire d’internet', lien: '/modules/histoire-internet/#reseau' },
    dossier: 'internet.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'P. Baran', titre: 'On Distributed Communications (RAND RM-3420)', url: 'https://www.rand.org/pubs/research_memoranda/RM3420.html', archive: 'https://web.archive.org/web/20261124062651/https://www.rand.org/pubs/research_memoranda/RM3420.html', type: 'primaire', annee: 1964, langue: 'en' },
      { auteur: 'B. Leiner, V. Cerf, R. Kahn et al.', titre: 'A Brief History of the Internet', url: 'https://www.internetsociety.org/internet/history-internet/brief-history-internet/', archive: 'https://web.archive.org/web/20261218060113/https://www.internetsociety.org/internet/history-internet/brief-history-internet/', type: 'primaire', annee: 1997, langue: 'en' },
      { auteur: 'J. Pelkey', titre: 'Interview of Robert W. “Bob” Taylor (Computer History Museum)', url: 'https://archive.computerhistory.org/resources/access/text/2017/12/102738691-05-01-acc.pdf', archive: 'https://web.archive.org/web/20260309022642/https://archive.computerhistory.org/resources/access/text/2017/12/102738691-05-01-acc.pdf', type: 'primaire', annee: 1988, langue: 'en' },
      { auteur: 'S. J. Lukasik (CircleID)', titre: 'Unpublished Autobiographical Essay of Steve Lukasik on His Accomplishments at ARPA', url: 'https://circleid.com/posts/20191006_unpublished_autobiographical_essay_of_steve_lukasik_at_arpa', archive: 'https://web.archive.org/web/20230424121029/https://circleid.com/posts/20191006_unpublished_autobiographical_essay_of_steve_lukasik_at_arpa/', type: 'primaire', annee: 2019, langue: 'en' },
      { auteur: 'DARPA', titre: 'Defense Advanced Research Projects Agency 1958-2018 (liste des directeurs)', url: 'https://www.darpa.mil/sites/default/files/attachment/2025-02/magazine-darpa-60th-anniversary.pdf', archive: 'https://web.archive.org/web/20261206024451/https://www.darpa.mil/sites/default/files/attachment/2025-02/magazine-darpa-60th-anniversary.pdf', type: 'primaire', annee: 2018, langue: 'en' },
      { auteur: 'N. Shachtman (Wired, repris par l’Internet Hall of Fame)', titre: 'How Pacific Island Missile Tests Helped Launch the Internet', url: 'https://www.internethalloffame.org/2012/08/27/how-pacific-island-missile-tests-helped-launch-internet/', archive: 'https://web.archive.org/web/20260308040037/https://www.internethalloffame.org/2012/08/27/how-pacific-island-missile-tests-helped-launch-internet/', type: 'presse', annee: 2012, langue: 'en' },
      { auteur: 'RAND', titre: 'Paul Baran and the Origins of the Internet', url: 'https://www.rand.org/pubs/articles/2018/paul-baran-and-the-origins-of-the-internet.html', archive: 'https://web.archive.org/web/20261118082527/https://www.rand.org/pubs/articles/2018/paul-baran-and-the-origins-of-the-internet.html', type: 'site', annee: 2018, langue: 'en' },
    ],
  },
  {
    slug: 'hedy-lamarr-wifi',
    idee: 'Le Wi-Fi, c’est Hedy Lamarr.',
    verdict: 'nuance',
    enBref:
      'L’actrice a bien coinventé, avec le compositeur George Antheil, un système de saut de fréquence breveté en 1942. Une contribution précoce à toute une famille de techniques radio. Pas l’invention du Wi-Fi.',
    vrai: [
      'Le brevet américain 2 292 387, « Secret Communication System », est déposé en 1941 par Hedy Kiesler Markey (son nom légal d’alors) et George Antheil, et délivré le 11 août 1942.',
      'L’idée : guider une torpille par radio en sautant sans cesse d’une fréquence à l’autre, pour que l’ennemi ne puisse pas brouiller le signal. Une bande perforée, comme celle d’un piano mécanique, donne le rythme, sur 88 fréquences.',
      'Le saut de fréquence est utilisé aujourd’hui par le Bluetooth, et la première norme Wi-Fi (1997) proposait une variante à saut de fréquence.',
    ],
    faux: [
      'Le saut de fréquence existait avant elle. Un manuel allemand de radio, celui de Jonathan Zenneck paru en 1908, y consacre déjà une section, et les historien·nes de l’étalement de spectre situent son brevet parmi plusieurs travaux antérieurs ou parallèles.',
      'Le National Inventors Hall of Fame, qui l’a intronisée en 2014, parle d’un développement important pour les communications sans fil, sans évoquer le Wi-Fi.',
    ],
    pourquoi:
      'Son histoire est belle, et elle a longtemps été oubliée : une star de cinéma qui dépose un brevet. Reconnaître ce brevet est juste. En faire la mère du Wi-Fi efface les autres pionnier·es, et George Antheil avec.',
    module: { titre: 'Histoire de l’informatique', lien: '/modules/histoire-informatique/#frise' },
    dossier: 'informatique.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'H. K. Markey, G. Antheil', titre: 'Secret communication system, brevet US 2 292 387', url: 'https://patents.google.com/patent/US2292387A/en', archive: 'https://web.archive.org/web/20261121015356/https://patents.google.com/patent/US2292387A/en', type: 'primaire', annee: 1942, langue: 'en' },
      { auteur: 'National Inventors Hall of Fame', titre: 'Hedy Lamarr — Frequency Hopping Communication System', url: 'https://www.invent.org/inductees/hedy-lamarr', archive: 'https://web.archive.org/web/20261120073909/https://www.invent.org/inductees/hedy-lamarr', type: 'site', langue: 'en' },
      { auteur: 'Bluetooth SIG', titre: 'Bluetooth Technology Overview', url: 'https://www.bluetooth.com/learn-about-bluetooth/tech-overview/', archive: 'https://web.archive.org/web/20261101001524/https://www.bluetooth.com/learn-about-bluetooth/tech-overview/', type: 'primaire', langue: 'en' },
      { auteur: 'IEEE Standards Association', titre: 'IEEE 802.11-1997', url: 'https://standards.ieee.org/ieee/802.11/1163/', archive: 'https://web.archive.org/web/20261115113524/https://standards.ieee.org/ieee/802.11/1163/', type: 'primaire', annee: 1997, langue: 'en' },
      { auteur: 'eeNews Europe', titre: 'A short history of spread spectrum', url: 'https://www.eenewseurope.com/en/a-short-history-of-spread-spectrum', archive: 'https://web.archive.org/web/20251115151141/https://www.eenewseurope.com/en/a-short-history-of-spread-spectrum/', type: 'presse', annee: 2012, langue: 'en' },
    ],
  },
  {
    slug: 'premier-bug-papillon',
    idee: 'Le premier bug informatique était un papillon de nuit.',
    verdict: 'faux',
    enBref:
      'En 1947, un papillon de nuit coincé dans un relais a bien fini collé dans un cahier de bord, avec une blague : « premier cas réel de bug trouvé ». Si c’est drôle, c’est justement parce que le mot « bug » existait déjà.',
    vrai: [
      'Le 9 septembre 1947, à Harvard, l’équipe de l’ordinateur Mark II retire un papillon de nuit d’un relais et le colle dans son cahier, avec la mention « First actual case of bug being found ».',
      'Grace Hopper, programmeuse dans l’équipe, a rendu l’anecdote célèbre dans ses conférences.',
    ],
    faux: [
      'Thomas Edison emploie déjà « bugs » au sens de petites pannes dans une lettre de 1878 ; en 1889, un journal parle d’un « bug » dans son phonographe.',
      'Ce n’est pas Grace Hopper qui a trouvé l’insecte ni écrit la note, et elle n’a pas inventé le mot.',
    ],
    pourquoi:
      'L’histoire est drôle, facile à raconter, et Grace Hopper la racontait elle-même. Mais relis la note : elle prouve que le mot circulait déjà chez les ingénieur·es.',
    module: { titre: 'Histoire de l’informatique', lien: '/modules/histoire-informatique/#programmer' },
    dossier: 'informatique.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'Computer History Museum', titre: 'This Day in History — September 9', url: 'https://www.computerhistory.org/tdih/September/09/', type: 'site', langue: 'en' },
      { auteur: 'F. R. Shapiro', titre: 'Etymology of the Computer Bug: History and Folklore (American Speech 62-4)', url: 'https://gwern.net/doc/cs/hardware/1987-shapiro.pdf', type: 'recherche', annee: 1987, langue: 'en' },
      { auteur: 'Computerworld', titre: 'Did Grace Hopper really invent the term “bug”… ?', url: 'https://www.computerworld.com/article/1537941', archive: 'https://web.archive.org/web/20240724101457/https://www.computerworld.com/article/1537941', type: 'presse', annee: 2011, langue: 'en' },
    ],
  },
  {
    slug: 'ia-comprend',
    idee: 'L’IA comprend ce qu’elle dit. (Ou : l’IA n’est qu’un perroquet.)',
    verdict: 'debat',
    enBref:
      'Les deux phrases sont défendues par des chercheur·ses sérieux·ses. Ce qui est sûr : ces modèles écrivent des textes très convaincants, et personne n’a de définition de « comprendre » qui mette tout le monde d’accord.',
    vrai: [
      'En 2021, Emily M. Bender, Timnit Gebru et leurs collègues décrivent les modèles de langage comme des « perroquets stochastiques » : ils assemblent des formes de langage selon des probabilités, sans référence au sens.',
      'D’autres jugent que ces modèles montrent des formes générales d’intelligence ; en 2023, des chercheur·ses de Microsoft voient dans une version de GPT-4 une « version précoce, encore incomplète » d’intelligence générale.',
      'Dans un test de Turing publié en 2026 (prépublication en 2025), GPT-4.5, à qui l’on demandait de jouer un personnage humain, est jugé humain dans 73 % des cas : plus souvent que les vrai·es humain·es.',
    ],
    faux: [
      'Être pris pour un humain ne prouve pas qu’on comprend : c’est tout le sens de l’expérience de pensée de la « chambre chinoise » de John Searle (1980). Les auteurs du test de 2026 le disent aussi : leur test mesure surtout la ressemblance avec un humain.',
      'À l’inverse, dire « ce n’est qu’un perroquet » ne clôt pas le débat. Dès 1980, des philosophes répondaient à Searle que le système entier pourrait comprendre, même si aucune de ses pièces ne comprend. État au 5 décembre 2026 : la question reste ouverte.',
    ],
    pourquoi:
      'On prête spontanément une intention à ce qui parle comme nous. Et « comprendre » ou « penser » n’ont jamais eu de définition simple, même pour les humains.',
    module: { titre: 'Une machine peut-elle penser ?', lien: '/modules/machine-pense/' },
    dossier: 'penser-la-technique.md',
    verifie: '2026-12-05',
    evolutif: 'recherche en cours',
    sources: [
      { auteur: 'E. M. Bender, T. Gebru et al.', titre: 'On the Dangers of Stochastic Parrots: Can Language Models Be Too Big? (FAccT ’21)', url: 'https://s10251.pcdn.co/pdf/2021-bender-parrots.pdf', archive: 'https://web.archive.org/web/20261123090330/https://s10251.pcdn.co/pdf/2021-bender-parrots.pdf', type: 'recherche', annee: 2021, langue: 'en' },
      { auteur: 'S. Bubeck et al.', titre: 'Sparks of Artificial General Intelligence: Early experiments with GPT-4', url: 'https://arxiv.org/abs/2303.12712', archive: 'https://web.archive.org/web/20261123125315/https://arxiv.org/abs/2303.12712', type: 'recherche', annee: 2023, langue: 'en' },
      { auteur: 'C. R. Jones, B. K. Bergen', titre: 'Test de Turing à trois joueurs (arXiv 2503.23674), résumé', url: 'https://arxiv.org/abs/2503.23674', archive: 'https://web.archive.org/web/20261121071328/https://arxiv.org/abs/2503.23674', type: 'recherche', annee: 2025, langue: 'en' },
      { auteur: 'UC San Diego Today', titre: 'AI Can Seem More Human Than Real Humans in a Classic Turing Test, Study Finds (étude publiée dans PNAS)', url: 'https://today.ucsd.edu/story/ai-can-seem-more-human-than-real-humans-in-a-classic-turing-test-study-finds', archive: 'https://web.archive.org/web/20260904230242/https://today.ucsd.edu/story/ai-can-seem-more-human-than-real-humans-in-a-classic-turing-test-study-finds', type: 'site', annee: 2026, langue: 'en' },
      { auteur: 'Stanford Encyclopedia of Philosophy', titre: 'The Chinese Room Argument', url: 'https://plato.stanford.edu/entries/chinese-room/', type: 'recherche', annee: 2024, langue: 'en' },
    ],
  },
  {
    slug: 'rien-a-cacher',
    idee: 'Je n’ai rien à cacher, donc la surveillance ne me concerne pas.',
    verdict: 'nuance',
    enBref:
      'L’argument suppose que la vie privée ne sert qu’à cacher des actes illégaux. Or des données sans ton nom suffisent souvent à te retrouver, et des informations anodines en disent long.',
    vrai: [
      'Tu n’as sans doute commis aucune infraction : c’est le cas de la plupart des gens.',
    ],
    faux: [
      'Le juriste Daniel Solove (2007) montre que l’argument repose sur une idée trop étroite de la vie privée : il suppose qu’il n’y a de menace que si l’État découvre une activité illégale.',
      'Trois informations suffisent souvent : code postal, sexe et date de naissance. D’après le recensement américain de 1990, Latanya Sweeney a calculé que 87 % de la population était probablement seule à avoir sa combinaison.',
      'Les métadonnées de tes appels (qui tu appelles, quand), même sans le contenu, révèlent des informations sensibles. Dans une étude de 2016, une suite d’appels à un service de cardiologie et à une pharmacie trahissait un problème cardiaque.',
    ],
    pourquoi:
      'L’argument est intuitif et rassurant. Il oublie une chose : ce qu’on peut déduire de toi ne dépend pas seulement de ce que tu juges secret.',
    module: { titre: 'Surveillance et vie privée', lien: '/modules/surveillance-vie-privee/' },
    dossier: 'penser-la-technique.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'D. J. Solove', titre: '“I’ve Got Nothing to Hide” and Other Misunderstandings of Privacy (San Diego Law Review 44)', url: 'https://scholarship.law.gwu.edu/faculty_publications/158/', archive: 'https://web.archive.org/web/20260921102142/https://scholarship.law.gwu.edu/faculty_publications/158/', type: 'recherche', annee: 2007, langue: 'en' },
      { auteur: 'L. Sweeney', titre: 'Simple Demographics Often Identify People Uniquely (Data Privacy Lab)', url: 'https://dataprivacylab.org/projects/identifiability/', archive: 'https://web.archive.org/web/20261105063241/https://dataprivacylab.org/projects/identifiability/', type: 'recherche', annee: 2000, langue: 'en' },
      { auteur: 'J. Mayer, P. Mutchler, J. C. Mitchell', titre: 'Evaluating the privacy properties of telephone metadata (PNAS 113-20)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4878528/', archive: 'https://web.archive.org/web/20261004140814/https://pmc.ncbi.nlm.nih.gov/articles/PMC4878528/', type: 'recherche', annee: 2016, langue: 'en' },
    ],
  },
  {
    slug: 'gutenberg-imprimerie',
    idee: 'Gutenberg a inventé l’imprimerie.',
    verdict: 'faux',
    enBref:
      'Ni l’imprimerie ni les caractères mobiles ne sont nés avec lui. La Chine imprimait des livres dès le IXᵉ siècle, et le plus ancien livre conservé imprimé en caractères de métal, le Jikji, vient de Corée : 78 ans avant la Bible de Gutenberg.',
    vrai: [
      'Gutenberg a bien mis au point son propre système de caractères mobiles. Il reste associé à l’essor de l’imprimé en Europe, et sa Bible est un livre célèbre.',
    ],
    faux: [
      'L’impression elle-même est bien plus ancienne. Le plus ancien livre imprimé daté qu’on connaisse, le Sutra du Diamant, sort en Chine en 868, imprimé avec des planches de bois gravées. Il est aujourd’hui à la British Library.',
      'Les caractères mobiles aussi : au XIᵉ siècle, le savant chinois Shen Kuo décrit ceux que Bi Sheng fabriquait en argile.',
      'Le Jikji a été imprimé en 1377 à Cheongju (Corée) avec des caractères mobiles en métal fondu : c’est le plus ancien livre connu imprimé ainsi, 78 ans avant la Bible de Gutenberg.',
      'Il est conservé à la Bibliothèque nationale de France et inscrit au registre Mémoire du monde de l’UNESCO depuis 2001.',
    ],
    pourquoi:
      'L’histoire des techniques a longtemps été racontée depuis l’Europe. Et les « premières fois » attribuées à une seule personne effacent souvent d’autres inventions, faites ailleurs et plus tôt.',
    module: { titre: 'La technique est-elle neutre ?', lien: '/modules/technique-neutre/#mcluhan' },
    dossier: 'penser-la-technique.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'Bibliothèque nationale de France', titre: '« Jikji », a treasure of the world of printing', url: 'https://bnf.fr/en/jikji-treasure-world-printing', archive: 'https://web.archive.org/web/20261003224742/https://www.bnf.fr/en/jikji-treasure-world-printing', type: 'site', langue: 'en' },
      { auteur: 'W. B. Ashworth Jr. (Linda Hall Library)', titre: 'Scientist of the Day — The Diamond Sutra', url: 'https://lindahall.org/about/news/scientist-of-the-day/the-diamond-sutra', archive: 'https://web.archive.org/web/20260613130208/https://www.lindahall.org/about/news/scientist-of-the-day/the-diamond-sutra/', type: 'site', annee: 2023, langue: 'en' },
      { auteur: 'Columbia University, Asia for Educators', titre: 'Song Dynasty China — Technology and experimentation (Shen Gua)', url: 'https://afe.easia.columbia.edu/songdynasty-module/tech-experiment.html', archive: 'https://web.archive.org/web/20261209105719/https://afe.easia.columbia.edu/songdynasty-module/tech-experiment.html', type: 'site', langue: 'en' },
    ],
  },
  {
    slug: 'score-social-chine',
    idee: 'En Chine, chaque citoyen·ne a une note sociale unique qui décide de sa vie.',
    verdict: 'faux',
    enBref:
      'Selon la MIT Technology Review et l’institut MERICS (2022), cette note nationale individuelle n’existe pas. Le « crédit social » chinois vise surtout les entreprises, avec des listes noires. Ce qui ne le rend pas anodin pour autant.',
    vrai: [
      'Un « système de crédit social » existe bien, avec des listes noires. Une personne ou une entreprise inscrite peut voir son nom affiché publiquement, être exclue des marchés publics, voire interdite de quitter le pays.',
      'Quelques villes ont testé des notes individuelles : à Rongcheng, chaque habitant·e recevait en 2013 un score de base de 1 000 points.',
      'La surveillance en Chine est bien réelle, et MERICS souligne que le système n’est pas pour autant anodin.',
    ],
    faux: [
      'Il n’existe pas de note nationale unique pour chaque personne : « such a score simply does not exist » (« un tel score n’existe tout simplement pas », MERICS).',
      'État au 5 décembre 2026 : de nouvelles orientations du Parti et du gouvernement, en mars 2025, renforcent les listes et les sanctions, pour les entreprises comme pour les individus, sans créer de note individuelle nationale.',
      'Le système national est surtout construit autour des entreprises. Les notes individuelles locales ont été revues : Wenzhou les a remplacées par de simples encouragements, et Rongcheng, depuis 2021, ne peut plus que récompenser.',
    ],
    pourquoi:
      'Une note unique pour chaque habitant·e, façon série de science-fiction : l’image frappe. Selon MERICS, à force de regarder ce score imaginaire, on perd de vue les vraies menaces de surveillance.',
    module: { titre: 'Les IA qui surveillent', lien: '/modules/ia-surveiller/#interdits' },
    dossier: 'ia-surveiller.md',
    verifie: '2026-12-05',
    evolutif: 'règles chinoises',
    sources: [
      { auteur: 'Z. Yang (MIT Technology Review)', titre: 'China just announced a new social credit law. Here’s what it means', url: 'https://www.technologyreview.com/2022/11/22/1063605/china-announced-a-new-social-credit-law-what-does-it-mean/', archive: 'https://web.archive.org/web/20261124000521/https://www.technologyreview.com/2022/11/22/1063605/china-announced-a-new-social-credit-law-what-does-it-mean', type: 'presse', annee: 2022, langue: 'en' },
      { auteur: 'V. Brussee (MERICS)', titre: 'China’s social credit score – untangling myth from reality', url: 'https://merics.org/en/short-analysis/chinas-social-credit-score-untangling-myth-reality', archive: 'https://web.archive.org/web/20230424212239/https://merics.org/en/short-analysis/chinas-social-credit-score-untangling-myth-reality', type: 'recherche', annee: 2022, langue: 'en' },
      { auteur: 'G. Interesse (China Briefing)', titre: 'China’s Social Credit System Raises Stakes for Dishonest Businesses', url: 'https://www.china-briefing.com/news/china-social-credit-system-dishonest-consequences-2025/', archive: 'https://web.archive.org/web/20260802093754/https://www.china-briefing.com/news/china-social-credit-system-dishonest-consequences-2025/', type: 'presse', annee: 2025, langue: 'en' },
    ],
  },
  {
    slug: 'correlation-cause',
    idee: 'Si deux choses varient ensemble, c’est que l’une cause l’autre.',
    verdict: 'faux',
    enBref:
      'Une corrélation permet de prédire, pas d’expliquer. Souvent, une troisième cause agit sur les deux. Les IA qui prédisent trouvent des corrélations : à toi de ne pas en faire des causes.',
    vrai: [
      'Une corrélation peut être un indice utile, et parfois la trace d’une vraie cause.',
      'En 2012, le médecin Franz Messerli trouve une corrélation de 0,79 entre la consommation de chocolat de 23 pays et leur nombre de prix Nobel par habitant. Une corrélation très forte, qui ne dit pourtant rien de la cause.',
    ],
    faux: [
      'Messerli rappelle lui-même qu’« une corrélation entre X et Y ne prouve pas une causalité » : X peut causer Y, Y peut causer X, ou une cause commune agir sur les deux.',
      'Pour établir une cause, on compare des groupes tirés au sort : c’est l’essai contrôlé randomisé, dont l’Académie de médecine dit que le niveau de preuve est « le plus élevé ». Il existe aussi des méthodes d’inférence causale.',
    ],
    pourquoi:
      'Ton cerveau cherche des causes partout, et c’est souvent utile. Mais avec beaucoup de données, on trouve toujours des choses qui varient ensemble, par hasard ou à cause d’un troisième facteur caché.',
    module: { titre: 'Les IA qui prédisent', lien: '/modules/ia-predire/#correlation' },
    dossier: 'ia-predire.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'F. H. Messerli', titre: 'Chocolate Consumption, Cognitive Function, and Nobel Laureates (NEJM 367)', url: 'https://doi.org/10.1056/NEJMon1211064', type: 'recherche', annee: 2012, langue: 'en' },
      { auteur: 'P. Jaillon (Académie nationale de médecine)', titre: 'L’essai clinique contrôlé randomisé (Bull. Acad. Natle Méd. 191)', url: 'https://www.academie-medecine.fr/lessai-clinique-controle-randomise/', archive: 'https://web.archive.org/web/20261029200117/https://www.academie-medecine.fr/lessai-clinique-controle-randomise/', type: 'recherche', annee: 2007 },
    ],
  },
  {
    slug: 'navigation-privee-anonyme',
    idee: 'La navigation privée me rend anonyme sur internet.',
    verdict: 'faux',
    enBref:
      'Quand tu fermes la fenêtre, la navigation privée efface ce que ton propre appareil a gardé : historique, cookies, formulaires. Elle ne cache rien aux sites visités, à ton fournisseur d’accès, ni à ton école ou ton employeur sur leur réseau.',
    vrai: [
      'Chrome, Firefox et Safari n’enregistrent pas l’historique d’une session privée et effacent ses cookies à la fermeture. C’est utile sur un ordinateur partagé : la personne suivante ne voit ni tes recherches ni tes comptes restés connectés.',
      'Safari isole chaque onglet privé et y active une protection renforcée contre le pistage ; Chrome bloque par défaut les cookies tiers en navigation privée.',
    ],
    faux: [
      'Ta demande traverse ta box, ton fournisseur d’accès, le réseau de ton école ou de ton employeur, puis arrive au site, avec la même adresse IP qu’en temps normal. Chrome l’écrit lui-même : les sites, ton employeur ou ton fournisseur d’accès peuvent encore voir ton activité.',
      'Même sans cookie, un site peut reconnaître ton navigateur à son « empreinte » : taille d’écran, polices, langue, version. En 2010, 83,6 % des navigateurs testés par l’EFF étaient uniques ; une étude de 2018 sur deux millions d’empreintes trouve 33,6 % d’uniques. Bloquer les cookies n’y change rien, rappelle la CNIL.',
      'En avril 2024, pour clore une action collective américaine, Google a accepté de supprimer des milliards de données collectées pendant des sessions Incognito et de préciser son avertissement : le mode ne change rien à ce que collectent les sites visités.',
    ],
    pourquoi:
      'Le nom (« privé », « Incognito ») et l’icône d’espion le suggèrent, et sur ton écran tout disparaît vraiment. On confond ce que garde son appareil et ce que voit le réseau.',
    module: { titre: 'Surveillance et vie privée', lien: '/modules/surveillance-vie-privee/#unique' },
    dossier: 'vrai-ou-faux.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'Google', titre: 'Naviguer en mode navigation privée (Aide Google Chrome)', url: 'https://support.google.com/chrome/answer/95464?hl=fr', archive: 'https://web.archive.org/web/20260920060345/https://support.google.com/chrome/answer/95464?hl=fr', type: 'primaire' },
      { auteur: 'Apple', titre: 'Naviguer de manière privée dans Safari sur Mac', url: 'https://support.apple.com/fr-fr/guide/safari/ibrw1069/mac', archive: 'https://web.archive.org/web/20261006053144/https://support.apple.com/fr-fr/guide/safari/ibrw1069/mac', type: 'primaire' },
      { auteur: 'CNIL', titre: 'La navigation privée pour limiter les risques de piratage de vos comptes en ligne', url: 'https://www.cnil.fr/fr/la-navigation-privee-pour-limiter-les-risques-de-piratage-de-vos-comptes-en-ligne', archive: 'https://web.archive.org/web/20260514044216/https://www.cnil.fr/fr/la-navigation-privee-pour-limiter-les-risques-de-piratage-de-vos-comptes-en-ligne', type: 'primaire', annee: 2016 },
      { auteur: 'P. Eckersley (EFF)', titre: 'How Unique Is Your Web Browser?', url: 'https://coveryourtracks.eff.org/static/browser-uniqueness.pdf', archive: 'https://web.archive.org/web/20261117214853/https://coveryourtracks.eff.org/static/browser-uniqueness.pdf', type: 'recherche', annee: 2010, langue: 'en' },
      { auteur: 'A. Gómez-Boix, P. Laperdrix, B. Baudry', titre: 'Hiding in the Crowd: an Analysis of the Effectiveness of Browser Fingerprinting at Large Scale (WWW 2018)', url: 'https://doi.org/10.1145/3178876.3186097', type: 'recherche', annee: 2018, langue: 'en' },
      { auteur: 'Brown et al. c. Google LLC', titre: 'Settlement Agreement, n° 4:20-cv-03664-YGR', url: 'https://www.classaction.org/media/brown-et-al-v-google-llc-et-al-settlement-agreement.pdf', archive: 'https://web.archive.org/web/20261117121330/https://www.classaction.org/media/brown-et-al-v-google-llc-et-al-settlement-agreement.pdf', type: 'primaire', annee: 2024, langue: 'en' },
    ],
  },
  {
    slug: 'cloud-dematerialise',
    idee: 'Le cloud, c’est dématérialisé.',
    verdict: 'faux',
    enBref:
      'Le « nuage » est fait d’ordinateurs bien réels, rangés dans des centres de données, reliés par des câbles et branchés sur le réseau électrique. En 2024, ces centres ont consommé environ 415 TWh dans le monde, 1,5 % de l’électricité mondiale, selon l’Agence internationale de l’énergie.',
    vrai: [
      'De ton côté, le service est « ailleurs » : tu ne sais pas sur quelle machine dorment tes photos, souvent copiées dans plusieurs centres. Le mot décrit ce que tu vis, pas l’infrastructure.',
      'Le nuage vient des schémas d’ingénieur·es : un petit dessin pour dire « ici, le réseau », sans en détailler l’intérieur.',
    ],
    faux: [
      'Les centres de données du monde ont consommé environ 415 TWh en 2024. L’AIE prévoit à peu près un doublement d’ici 2030 (environ 945 TWh dans son scénario de base), surtout à cause de l’IA. État au 5 décembre 2026 : en 2026, elle note une hausse de près de 20 % en 2025 et garde à peu près la même trajectoire.',
      'En France, le numérique représente 11 % de la consommation électrique et 4,4 % de l’empreinte carbone (chiffres 2022, ADEME et Arcep). 46 % de cette empreinte vient des centres de données, et plus de la moitié de nos usages sont hébergés à l’étranger.',
      'Les données voyagent par plus de 1,5 million de kilomètres de câbles sous-marins (TeleGeography, 2026). Chez les opérateurs interrogés par l’Arcep, la consommation électrique des centres de données a augmenté de 12 % en 2024.',
    ],
    pourquoi:
      'Tu ne vois jamais ces machines, les services sont gratuits ou presque, et le vocabulaire (« nuage », « virtuel », « en ligne ») efface leur poids.',
    module: { titre: 'La matérialité du numérique', lien: '/modules/materialite/#centres' },
    dossier: 'vrai-ou-faux.md',
    verifie: '2026-12-05',
    evolutif: 'chiffres de l’énergie',
    sources: [
      { auteur: 'Agence internationale de l’énergie', titre: 'Energy and AI in East Asia (reprend les chiffres de Energy and AI, 2025)', url: 'https://iea.blob.core.windows.net/assets/431d7d22-039e-46d3-9832-090a8b4075fc/EnergyandAIinEastAsia.pdf', archive: 'https://web.archive.org/web/20260418051205/https://iea.blob.core.windows.net/assets/431d7d22-039e-46d3-9832-090a8b4075fc/EnergyandAIinEastAsia.pdf', type: 'primaire', annee: 2026, langue: 'en' },
      { auteur: 'Agence internationale de l’énergie (N. Kauf)', titre: 'Key questions on energy and AI (présentation du 11 juin 2026)', url: 'https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf', type: 'primaire', annee: 2026, langue: 'en' },
      { auteur: 'ADEME et Arcep', titre: 'Évaluation de l’impact environnemental du numérique en France, mise à jour (données 2022)', url: 'https://ecoresponsable.numerique.gouv.fr/docs/2024/etude-ademe-impacts-environnementaux-numerique.pdf', archive: 'https://web.archive.org/web/20261022142043/https://ecoresponsable.numerique.gouv.fr/docs/2024/etude-ademe-impacts-environnementaux-numerique.pdf', type: 'primaire', annee: 2025 },
      { auteur: 'Arcep', titre: 'Enquête annuelle « Pour un numérique soutenable », édition 2026', url: 'https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/impact-environnemental/enquete-annuelle-pour-un-numerique-soutenable-edition-2026.html', archive: 'https://web.archive.org/web/20261128080619/https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/impact-environnemental/enquete-annuelle-pour-un-numerique-soutenable-edition-2026.html', type: 'primaire', annee: 2026 },
      { auteur: 'TeleGeography', titre: 'Submarine Cable FAQs', url: 'https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions', archive: 'https://web.archive.org/web/20261130104356/https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions', type: 'site', annee: 2026, langue: 'en' },
      { auteur: 'A. Regalado (MIT Technology Review)', titre: 'Who Coined “Cloud Computing”?', url: 'https://www.technologyreview.com/2011/10/31/257406/who-coined-cloud-computing/', archive: 'https://web.archive.org/web/20261205100628/https://www.technologyreview.com/2011/10/31/257406/who-coined-cloud-computing/', type: 'presse', annee: 2011, langue: 'en' },
    ],
  },
  {
    slug: 'fichier-supprime',
    idee: 'Un fichier supprimé, corbeille vidée, a disparu.',
    verdict: 'nuance',
    enBref:
      'Vider la corbeille efface surtout la référence au fichier. Sur un disque dur, ses données restent en place jusqu’à ce que quelque chose les recouvre, et un logiciel peut souvent les récupérer. Sur un SSD, elles disparaissent souvent vite, mais sans garantie.',
    vrai: [
      'Pour l’usage courant, le fichier n’apparaît plus et sa place est réutilisable.',
      'Sur un SSD, le nettoyage interne de la puce peut détruire très vite des données supprimées : dans une expérience de 2010, elles devenaient en grande partie irrécupérables quelques minutes après un formatage rapide, alors que tout restait récupérable sur un disque dur.',
    ],
    faux: [
      'Un disque garde une sorte de table des matières. Supprimer un fichier efface surtout sa ligne dans cette table : les données restent, marquées « place libre ». Microsoft propose même un outil pour récupérer des fichiers que la corbeille ne peut plus restaurer, et conseille d’utiliser le moins possible l’ordinateur avant d’essayer.',
      'Sur un SSD, ces mécanismes laissent parfois des copies cachées : en 2011, des chercheur·ses de San Diego ont testé les méthodes d’effacement de fichier conçues pour les disques durs, et aucune n’était efficace sur ces disques.',
      'Écraser un fichier « sept fois » n’est plus la règle : le NIST (2025) juge que ces écrasements multiples protègent très peu sur les SSD. Il recommande les commandes d’effacement du fabricant ou l’effacement cryptographique (détruire la clé d’un disque chiffré).',
    ],
    pourquoi:
      'Le fichier disparaît de ton écran, et la corbeille vide donne l’image d’un vrai ramassage. Avant de vendre ou de donner un appareil, la CNIL recommande un effacement sécurisé, avec un logiciel certifié ou la réinitialisation prévue par le fabricant.',
    module: { titre: 'Comment marche un ordinateur (la mémoire)', lien: '/modules/ordinateur/#memoire' },
    dossier: 'vrai-ou-faux.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'NIST', titre: 'SP 800-88 Rev. 2, Guidelines for Media Sanitization', url: 'https://csrc.nist.gov/pubs/sp/800/88/r2/final', archive: 'https://web.archive.org/web/20261113183449/https://csrc.nist.gov/pubs/sp/800/88/r2/final', type: 'primaire', annee: 2025, langue: 'en' },
      { auteur: 'M. Wei, L. M. Grupp, F. E. Spada, S. Swanson (USENIX FAST)', titre: 'Reliably Erasing Data From Flash-Based Solid State Drives', url: 'https://www.usenix.org/legacy/events/fast11/tech/full_papers/Wei.pdf', archive: 'https://web.archive.org/web/20261130104319/https://www.usenix.org/legacy/events/fast11/tech/full_papers/Wei.pdf', type: 'recherche', annee: 2011, langue: 'en' },
      { auteur: 'G. B. Bell, R. Boddington', titre: 'Solid State Drives: The Beginning of the End for Current Practice in Digital Forensic Recovery? (JDFSL 5-3)', url: 'https://commons.erau.edu/jdfsl/vol5/iss3/1/', archive: 'https://web.archive.org/web/20261112020641/https://commons.erau.edu/jdfsl/vol5/iss3/1/', type: 'recherche', annee: 2010, langue: 'en' },
      { auteur: 'CNIL', titre: 'Sécurité : encadrer la maintenance et la fin de vie des matériels et logiciels', url: 'https://www.cnil.fr/fr/securite-encadrer-la-maintenance-et-la-fin-de-vie-des-materiels-et-logiciels', archive: 'https://web.archive.org/web/20260808161513/https://cnil.fr/fr/securite-encadrer-la-maintenance-et-la-fin-de-vie-des-materiels-et-logiciels', type: 'primaire', annee: 2024 },
      { auteur: 'Microsoft', titre: 'Récupération de fichiers Windows', url: 'https://support.microsoft.com/fr-fr/windows/r%C3%A9cup%C3%A9ration-de-fichiers-windows-61f5b28a-f5b8-3cc2-0f8e-a63cb4e1d4c4', type: 'primaire' },
    ],
  },
  {
    slug: 'supprimer-mails',
    idee: 'Supprimer ses vieux mails sauve la planète.',
    verdict: 'nuance',
    enBref:
      'Garder un mail coûte très peu : selon l’ADEME, un gigaoctet conservé un an dans le cloud pèse environ 0,24 g de CO₂e. L’essentiel de l’empreinte du numérique vient de la fabrication des appareils : faire durer ton téléphone compte bien plus que vider ta boîte.',
    vrai: [
      'Stocker n’est pas gratuit : disques, centres de données, électricité. L’ADEME confirme que vider sa boîte de ses mails les plus lourds réduit son impact, mais « dans une faible proportion ».',
      'Les grosses pièces jointes envoyées à beaucoup de monde pèsent plus que de simples messages.',
    ],
    faux: [
      'Fais le calcul avec les facteurs de l’ADEME : vider 10 Go de mails évite environ 2,4 g de CO₂e par an, soit moins de vingt mètres en voiture. Un seul smartphone pèse environ 80 kg de CO₂e, à 99 % pour sa fabrication.',
      'En France, la fabrication des équipements représente 60 % de l’empreinte carbone du numérique, l’usage 40 % (ADEME et Arcep, chiffres 2022).',
      'Le chiffre alarmant qui circule, « 19 g par mail », est souvent attribué à une étude de l’ADEME de 2011 qui supposait des courriels d’un mégaoctet en moyenne, avec pièces jointes. L’ADEME affiche aujourd’hui des valeurs bien plus basses, qui dépendent beaucoup des hypothèses.',
    ],
    pourquoi:
      'C’est un geste simple, à la portée de chacun·e, qui donne l’impression d’agir. Ce qui compte vraiment : garder tes appareils longtemps, les faire réparer, en acheter moins, et préférer le Wi-Fi au réseau mobile.',
    module: { titre: 'La matérialité du numérique', lien: '/modules/materialite/#combien' },
    dossier: 'vrai-ou-faux.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'ADEME', titre: 'Impact CO₂, usage numérique (FAQ : vider sa boîte mail permet-il de réduire son impact numérique ?)', url: 'https://impactco2.fr/outils/usagenumerique', archive: 'https://web.archive.org/web/20260828131912/https://impactco2.fr/outils/usagenumerique', type: 'primaire', annee: 2026 },
      { auteur: 'ADEME', titre: 'Impact CO₂, un an de stockage d’un Go dans le cloud', url: 'https://impactco2.fr/outils/usagenumerique/stockagedonnee', archive: 'https://web.archive.org/web/20260509140847/https://impactco2.fr/outils/usagenumerique/stockagedonnee', type: 'primaire', annee: 2026 },
      { auteur: 'ADEME', titre: 'Impact CO₂, smartphone (étude ADEME-Arcep, mise à jour 2025)', url: 'https://impactco2.fr/outils/numerique/smartphone', archive: 'https://web.archive.org/web/20260807130007/https://impactco2.fr/outils/numerique/smartphone', type: 'primaire', annee: 2025 },
      { auteur: 'ADEME et Arcep', titre: 'Évaluation de l’impact environnemental du numérique en France, mise à jour (données 2022)', url: 'https://ecoresponsable.numerique.gouv.fr/docs/2024/etude-ademe-impacts-environnementaux-numerique.pdf', archive: 'https://web.archive.org/web/20261022142043/https://ecoresponsable.numerique.gouv.fr/docs/2024/etude-ademe-impacts-environnementaux-numerique.pdf', type: 'primaire', annee: 2025 },
      { auteur: 'Enerzine', titre: 'Mail, requête web et clé USB pèsent lourd en CO2 (étude ADEME de 2011)', url: 'https://www.enerzine.com/mail-requete-web-et-cle-usb-pesent-lourds-en-co2-i/13551-2011-07', archive: 'https://web.archive.org/web/20260810083542/https://www.enerzine.com/mail-requete-web-et-cle-usb-pesent-lourds-en-co2-i/13551-2011-07', type: 'presse', annee: 2011 },
    ],
  },
  {
    slug: 'streaming-voiture',
    idee: 'Une heure de vidéo en streaming pollue autant que plusieurs kilomètres en voiture.',
    verdict: 'nuance',
    enBref:
      'Le chiffre le plus cité (une demi-heure de vidéo = 1,6 kg de CO₂, environ 6 km en voiture) venait d’une erreur de conversion, corrigée en 2020. Les estimations sérieuses tournent autour de quelques dizaines de grammes par heure, soit quelques centaines de mètres en voiture, et varient d’un facteur 10 à 30.',
    vrai: [
      'La vidéo est l’usage le plus gourmand en données, et l’ADEME conseille de réduire ces usages.',
      'Une heure de vidéo émet bien quelque chose : 36 g de CO₂ en moyenne mondiale (2019, électricité seule) selon l’Agence internationale de l’énergie, 64 g de CO₂e selon l’ADEME, qui compte aussi la fabrication des appareils. Soit environ 250 à 450 mètres en voiture thermique.',
    ],
    faux: [
      'Le chiffre viral de 2019 venait d’une interview, avec une confusion entre mégaoctets et mégabits : un débit huit fois trop gros. Le Shift Project, dont il venait, l’a reconnu en juin 2020. Corrigé, son modèle donne encore 0,4 kg par heure, bien plus que l’AIE ; il maintient que l’erreur ne change qu’à 1 % ses estimations globales.',
      'Aucun chiffre unique n’est juste pour tout le monde. Une grande télévision consomme environ 100 fois plus qu’un smartphone, la 4K demande environ 10 fois plus de données que la définition standard, et la 4G pèse plus que le Wi-Fi. Dans le modèle de l’AIE, il y a un facteur 32 entre le cas le plus sobre et le plus lourd.',
      'L’électricité change tout : en France, où elle est surtout bas carbone, une demi-heure de vidéo correspond à une dizaine de mètres en voiture selon Carbon Brief.',
    ],
    pourquoi:
      'La comparaison avec la voiture parle à tout le monde, et de nombreux médias l’ont reprise. Ce qui pèse le plus, c’est souvent l’écran lui-même, sa fabrication et sa consommation, plus que les serveurs.',
    module: { titre: 'La matérialité du numérique', lien: '/modules/materialite/#combien' },
    dossier: 'vrai-ou-faux.md',
    verifie: '2026-12-05',
    sources: [
      { auteur: 'The Shift Project', titre: 'Did The Shift Project really overestimate the carbon footprint of online video?', url: 'https://theshiftproject.org/app/uploads/2025/04/2020-06_Did-TSP-overestimate-the-carbon-footprint-of-online-video_EN.pdf', archive: 'https://web.archive.org/web/20260409215828/https://theshiftproject.org/app/uploads/2025/04/2020-06_Did-TSP-overestimate-the-carbon-footprint-of-online-video_EN.pdf', type: 'primaire', annee: 2020, langue: 'en' },
      { auteur: 'Carbon Brief', titre: 'Factcheck: What is the carbon footprint of streaming video on Netflix?', url: 'https://www.carbonbrief.org/factcheck-what-is-the-carbon-footprint-of-streaming-video-on-netflix/', archive: 'https://web.archive.org/web/20261125030149/https://www.carbonbrief.org/factcheck-what-is-the-carbon-footprint-of-streaming-video-on-netflix?', type: 'presse', annee: 2020, langue: 'en' },
      { auteur: 'ADEME', titre: 'Impact CO₂, streaming vidéo', url: 'https://impactco2.fr/outils/usagenumerique/streamingvideo', archive: 'https://web.archive.org/web/20260809191524/https://impactco2.fr/outils/usagenumerique/streamingvideo', type: 'primaire', annee: 2026 },
      { auteur: 'ADEME', titre: 'Impact CO₂, voiture thermique', url: 'https://impactco2.fr/outils/transport/voiturethermique', archive: 'https://web.archive.org/web/20260714224734/https://impactco2.fr/outils/transport/voiturethermique', type: 'primaire', annee: 2025 },
    ],
  },
  {
    slug: 'agbogbloshie',
    idee: 'Agbogbloshie, au Ghana, est la plus grande décharge électronique du monde.',
    verdict: 'faux',
    enBref:
      'C’était une cour de ferraille de moins d’un demi-kilomètre carré, à Accra. On y démontait des voitures, des machines, de l’électroménager, et aussi des ordinateurs. Le site a été rasé en juillet 2021. Les dangers, eux, étaient bien réels.',
    vrai: [
      'Des appareils électroniques y étaient démontés et des câbles brûlés pour en tirer le cuivre, avec de graves risques pour la santé : fumées, plomb, mercure.',
      'Selon l’ONU, 5,1 millions de tonnes de déchets électroniques ont traversé des frontières en 2022, dont 3,3 millions par des circuits non contrôlés, des pays riches vers des pays plus pauvres.',
    ],
    faux: [
      'La zone de démontage faisait moins d’un demi-kilomètre carré ; Guiyu, en Chine, était bien plus vaste, selon les chercheur·ses Maja van der Velden (université d’Oslo) et Martin Oteng-Ababio (université du Ghana).',
      'Le chiffre de « 250 000 tonnes par an à Agbogbloshie » venait d’un rapport de 2011 de la Convention de Bâle qui portait sur cinq pays d’Afrique de l’Ouest réunis.',
      'Le Ghana produit lui-même l’essentiel de ses déchets électroniques. Et le site n’existe plus sous cette forme : le 1er juillet 2021, les autorités du Grand Accra ont rasé la cour, où travaillaient environ 10 000 ferrailleurs. État au 5 décembre 2026 : en janvier 2025, des ferrailleurs recommençaient à s’installer sur le terrain.',
    ],
    pourquoi:
      'Les images de fumées noires saisissent, et le récit « nos déchets finissent en Afrique » est en partie vrai. Mais il efface les personnes qui y travaillaient, et la culture de la réparation et du recyclage que van der Velden et Oteng-Ababio décrivent au Ghana.',
    module: { titre: 'La matérialité du numérique', lien: '/modules/materialite/#apres' },
    dossier: 'materialite.md',
    verifie: '2026-12-05',
    evolutif: 'site en réaménagement',
    sources: [
      { auteur: 'M. van der Velden, M. Oteng-Ababio', titre: 'Six myths about electronic waste in Agbogbloshie, Ghana (Africa Is a Country)', url: 'https://africasacountry.com/2019/03/six-myths-about-electronic-waste-in-agbogbloshie-ghana', archive: 'https://web.archive.org/web/20260712150057/https://africasacountry.com/2019/03/six-myths-about-electronic-waste-in-agbogbloshie-ghana', type: 'recherche', annee: 2019, langue: 'en' },
      { auteur: 'C. P. Baldé et al. (UNITAR, UIT)', titre: 'Rapport mondial sur les déchets d’équipements électriques et électroniques 2024', url: 'https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_FR_28_NOV-web.pdf', archive: 'https://web.archive.org/web/20260920023747/https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_FR_28_NOV-web.pdf', type: 'primaire', annee: 2024 },
      { auteur: 'T. Ngnenbe, J. Bediako Koomson (Daily Graphic)', titre: 'Agbogbloshie reclaimed land under siege', url: 'https://www.graphic.com.gh/news/general-news/ghana-news-agbogbloshie-reclaimed-land-under-siege-scrap-dealers-onion-sellers-occupy-80-acre-land.html', archive: 'https://web.archive.org/web/20250207060215/https://www.graphic.com.gh/news/general-news/ghana-news-agbogbloshie-reclaimed-land-under-siege-scrap-dealers-onion-sellers-occupy-80-acre-land.html', type: 'presse', annee: 2025, langue: 'en' },
    ],
  },
];
