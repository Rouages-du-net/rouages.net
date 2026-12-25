// Glossaire vivant : chaque terme peut être cité partout avec <Terme id="…">.
// Définitions courtes, niveau 🟢/🟡 ; le détail est dans les modules.

export interface Entree {
  terme: string;
  definition: string;
  voirAussi?: string[];
}

export const GLOSSAIRE: Record<string, Entree> = {
  'adresse-ip': {
    terme: 'Adresse IP',
    definition:
      "Numéro qui identifie un appareil sur internet (plus exactement une de ses connexions au réseau), comme une adresse postale. En IPv4 : quatre nombres (ex. 203.0.113.42) ; en IPv6 : une adresse beaucoup plus longue.",
    voirAussi: ['ipv6', 'nat'],
  },
  ipv6: {
    terme: 'IPv6',
    definition:
      "Version plus récente des adresses IP, assez nombreuses pour donner une adresse à chaque appareil. Elle remplace progressivement IPv4, dont les réserves d'adresses libres sont épuisées.",
  },
  'nom-de-domaine': {
    terme: 'Nom de domaine',
    definition:
      "Nom lisible d'un site, comme rouages.net. Il se loue auprès d'un bureau d'enregistrement et doit être traduit en adresse IP par le DNS.",
    voirAussi: ['dns'],
  },
  dns: {
    terme: 'DNS',
    definition:
      "Domain Name System : l'annuaire décentralisé d'internet, qui traduit les noms de domaine en adresses IP.",
    voirAussi: ['resolveur', 'serveur-racine'],
  },
  resolveur: {
    terme: 'Résolveur DNS',
    definition:
      "Serveur (souvent celui de ton fournisseur d'accès) qui cherche pour toi l'adresse correspondant à un nom, en interrogeant les autres serveurs DNS.",
  },
  'serveur-racine': {
    terme: 'Serveur racine',
    definition:
      "Point de départ du DNS : il sait quels serveurs gèrent chaque extension (.net, .fr…). Il y a 13 identités (nommées de a à m), tenues par 12 organisations et copiées en plus de 2 000 exemplaires (instances) dans le monde.",
    voirAussi: ['anycast'],
  },
  ttl: {
    terme: 'TTL',
    definition:
      "Time To Live, « durée de vie ». Dans le DNS : combien de temps une réponse peut être gardée en mémoire. Dans un paquet IP : combien de routeurs il peut encore traverser.",
  },
  box: {
    terme: 'Box',
    definition:
      "Boîtier fourni par ton fournisseur d'accès, qui relie les appareils de la maison à internet. Elle se raccorde à la ligne (cuivre ou fibre), sert de routeur et de borne Wi-Fi, et fait souvent du NAT.",
  },
  nat: {
    terme: 'NAT',
    definition:
      "Traduction d'adresses : la box (ou l'opérateur) fait partager une même adresse IP publique à plusieurs appareils en réécrivant les adresses des paquets.",
  },
  paquet: {
    terme: 'Paquet',
    definition:
      "Petit morceau de données, avec une adresse de départ et d'arrivée. Tout ce qui circule sur internet est découpé en paquets, qui voyagent indépendamment.",
  },
  routeur: {
    terme: 'Routeur',
    definition:
      "Machine qui reçoit des paquets et choisit vers quel voisin les envoyer pour les rapprocher de leur destination.",
  },
  tcp: {
    terme: 'TCP',
    definition:
      "Transmission Control Protocol : il numérote les données envoyées, vérifie leur arrivée et renvoie celles qui se perdent, pour que les données arrivent complètes et dans l'ordre.",
  },
  udp: {
    terme: 'UDP',
    definition:
      "Protocole de transport simple, sans accusé de réception ni remise en ordre. Plus léger que TCP ; QUIC est construit par-dessus.",
  },
  quic: {
    terme: 'QUIC',
    definition:
      "Protocole de transport récent, chiffré, construit sur UDP. Il fait le travail de TCP et de TLS en économisant un aller-retour ; il porte HTTP/3.",
  },
  tls: {
    terme: 'TLS',
    definition:
      "Transport Layer Security : le protocole qui chiffre la connexion et vérifie l'identité du serveur. C'est le « S » de HTTPS et le cadenas du navigateur.",
    voirAussi: ['certificat'],
  },
  certificat: {
    terme: 'Certificat',
    definition:
      "Attestation signée par une autorité de certification, qui garantit qu'un serveur a le droit de parler au nom d'un nom de domaine. Il ne garantit pas l'honnêteté du site.",
  },
  'diffie-hellman': {
    terme: 'Diffie-Hellman',
    definition:
      "Méthode (1976) qui permet à deux machines de fabriquer une clé secrète commune sans jamais l'envoyer sur le réseau.",
  },
  bgp: {
    terme: 'BGP',
    definition:
      "Border Gateway Protocol : le protocole par lequel les grands réseaux s'annoncent mutuellement quelles adresses ils savent atteindre. Il « tient » internet ensemble.",
  },
  'point-echange': {
    terme: "Point d'échange",
    definition:
      "Lieu (souvent dans un datacenter) où de nombreux réseaux se raccordent pour échanger directement leur trafic. Exemple en France : France-IX.",
  },
  'cable-sous-marin': {
    terme: 'Câble sous-marin',
    definition:
      "Câble à fibres optiques posé au fond des mers. L'immense majorité du trafic intercontinental passe par ces câbles, pas par satellite.",
  },
  http: {
    terme: 'HTTP',
    definition:
      "HyperText Transfer Protocol : la langue dans laquelle le navigateur demande une page (en substance « GET / ») et le serveur répond (« 200 OK »).",
  },
  'code-http': {
    terme: 'Code HTTP',
    definition:
      "Nombre à trois chiffres dans la réponse du serveur : 200 (tout va bien), 404 (introuvable), 500 (erreur du serveur), 503 (service indisponible)…",
  },
  serveur: {
    terme: 'Serveur',
    definition:
      "Programme qui attend des demandes et y répond (serveur web, serveur de courriel…), et par extension l'ordinateur qui le fait tourner, souvent dans un centre de données. N'importe quel ordinateur peut être serveur.",
    voirAussi: ['client', 'port'],
  },
  hebergeur: {
    terme: 'Hébergeur',
    definition:
      "Entreprise qui loue de la place sur ses serveurs pour faire fonctionner des sites. Un même serveur peut héberger de nombreux sites.",
  },
  html: {
    terme: 'HTML',
    definition:
      "Le langage qui décrit la structure d'une page web : titres, paragraphes, liens, images.",
  },
  css: {
    terme: 'CSS',
    definition: "Le langage qui décrit l'apparence d'une page : couleurs, polices, mise en page.",
  },
  dom: {
    terme: 'DOM',
    definition:
      "Document Object Model : l'arbre d'éléments que le navigateur construit à partir du HTML, et que les scripts peuvent modifier.",
  },
  cache: {
    terme: 'Cache',
    definition:
      "Mémoire où l'on garde une copie de ce qu'on a déjà obtenu (une adresse, une image…) pour ne pas avoir à le redemander.",
  },
  cookie: {
    terme: 'Cookie',
    definition:
      "Petite information qu'un site enregistre dans ton navigateur pour se souvenir de toi (connexion, panier, préférences). Les cookies « tiers », posés par d'autres domaines, servent souvent au pistage.",
  },
  ietf: {
    terme: 'IETF',
    definition:
      "Internet Engineering Task Force : communauté ouverte, sans membres ni statut juridique propre, où des ingénieur·es rédigent, par « consensus approximatif », des normes d'internet publiées sous forme de RFC.",
  },
  rfc: {
    terme: 'RFC',
    definition:
      "Request for Comments : les documents numérotés publiés par le RFC Editor, pour la plupart issus de l'IETF. Certains sont des normes (TCP, HTTP…), d'autres des informations ou des expériences.",
  },
  icann: {
    terme: 'ICANN',
    definition:
      "Organisation à but non lucratif qui coordonne les noms de domaine et les adresses IP au niveau mondial ; sa filiale PTI assure la fonction IANA.",
  },
  iana: {
    terme: 'IANA',
    definition:
      "Internet Assigned Numbers Authority : la fonction qui tient les listes mondiales d'internet (racine du DNS, grands blocs d'adresses IP, numéros des protocoles). Née du carnet de Jon Postel dans les années 1970, elle est assurée aujourd'hui par PTI, filiale de l'ICANN.",
    voirAussi: ['icann', 'rir'],
  },
  rir: {
    terme: 'Registre régional (RIR)',
    definition:
      "Organisation qui attribue les adresses IP dans une région du monde : RIPE NCC (Europe, Moyen-Orient), APNIC (Asie-Pacifique), ARIN (Amérique du Nord), LACNIC (Amérique latine et Caraïbes), AFRINIC (Afrique). Les règles y sont écrites par la communauté, par consensus.",
    voirAussi: ['adresse-ip', 'iana'],
  },
  w3c: {
    terme: 'W3C',
    definition:
      "World Wide Web Consortium : organisation fondée en 1994 par Tim Berners-Lee, qui publie des normes du web (CSS, accessibilité WCAG…). Contrairement à l'IETF, elle a des membres, surtout des entreprises et des universités.",
  },
  multipartite: {
    terme: 'Modèle multipartite',
    definition:
      "Façon de gouverner internet où entreprises, communauté technique, société civile et États discutent ensemble, au lieu que les États décident seuls entre eux (modèle intergouvernemental, comme à l'ONU).",
  },
  anycast: {
    terme: 'Anycast',
    definition:
      "Technique où la même adresse IP est annoncée depuis de nombreux endroits : ta requête arrive au serveur le plus proche. Les serveurs racine du DNS l'utilisent.",
    voirAussi: ['serveur-racine', 'bgp'],
  },
  rgpd: {
    terme: 'RGPD',
    definition:
      "Règlement général sur la protection des données : la loi européenne de 2016, appliquée depuis 2018, qui encadre l'usage des données personnelles et donne des droits à chacun·e (accès, effacement, portabilité…).",
  },
  dsa: {
    terme: 'DSA',
    definition:
      "Règlement européen sur les services numériques (2022) : il oblige les plateformes à agir contre les contenus illégaux, à être transparentes, et les plus grandes à évaluer les risques qu'elles créent. Il ne définit pas lui-même ce qui est illégal.",
  },
  'neutralite-du-net': {
    terme: 'Neutralité du net',
    definition:
      "Principe selon lequel un fournisseur d'accès doit traiter tout le trafic de la même façon, sans favoriser, ralentir ou bloquer une appli ou un site selon qui l'envoie. Il est inscrit dans le droit européen depuis 2015.",
    voirAussi: ['fai'],
  },
  vpn: {
    terme: 'VPN',
    definition:
      "Réseau privé virtuel : un tunnel chiffré entre ton appareil et un serveur, qui cache ton trafic à ton fournisseur d'accès et change l'adresse IP vue par les sites. Le fournisseur du VPN, lui, voit tout : ce n'est pas un outil d'anonymat.",
    voirAussi: ['chiffrement'],
  },
  sni: {
    terme: 'SNI',
    definition:
      "Server Name Indication : au début d'une connexion HTTPS, le navigateur indique en clair le nom du site visé, pour que le serveur présente le bon certificat. Ce nom visible permet aussi de filtrer.",
    voirAussi: ['tls', 'https'],
  },
  'double-authentification': {
    terme: 'Double authentification',
    definition:
      "Se connecter avec deux preuves de types différents : quelque chose qu'on sait (un mot de passe), qu'on a (un téléphone, une clé) ou qu'on est (une empreinte). Un mot de passe volé ne suffit plus.",
    voirAussi: ['passkey'],
  },
  passkey: {
    terme: 'Passkey (clé d’accès)',
    definition:
      "Une paire de clés créée par ton appareil pour un site précis : le site ne garde que la clé publique, la clé privée reste chez toi (sur l'appareil, ou dans ton trousseau chiffré si elle est synchronisée entre tes appareils). Comme elle est liée au vrai domaine, un faux site ne peut pas s'en servir.",
  },
  hachage: {
    terme: 'Hachage',
    definition:
      "Calcul qui transforme un texte en une empreinte de taille fixe, sans retour possible. Les sites devraient stocker l'empreinte des mots de passe, jamais les mots de passe eux-mêmes.",
  },
  'chiffrement-bout-en-bout': {
    terme: 'Chiffrement de bout en bout',
    definition:
      "Seuls l'expéditeur et le destinataire ont les clés : le service qui transporte les messages ne peut pas les lire. Il voit en revanche des métadonnées (qui, quand).",
    voirAussi: ['chiffrement'],
  },
  rancongiciel: {
    terme: 'Rançongiciel',
    definition:
      "Logiciel malveillant qui chiffre les fichiers d'un ordinateur ou d'un réseau et réclame une rançon pour les rendre. La meilleure parade : des mises à jour et des sauvegardes débranchées.",
  },
  client: {
    terme: 'Client',
    definition:
      "Le programme qui demande : un navigateur, une appli, un logiciel de transfert de fichiers. Il ouvre la connexion et envoie une requête ; le serveur répond.",
    voirAussi: ['serveur', 'port'],
  },
  url: {
    terme: 'URL',
    definition:
      "Adresse d'une ressource, comme https://cours.example/reseau/ports.html : le protocole (https), le serveur (cours.example), éventuellement le port, puis le chemin de la ressource sur ce serveur.",
    voirAussi: ['nom-de-domaine', 'port'],
  },
  sftp: {
    terme: 'SFTP',
    definition:
      "Protocole de transfert de fichiers qui fonctionne à l'intérieur d'une connexion SSH chiffrée (port 22). Malgré son nom, ce n'est pas une version de FTP ; FTP chiffré par TLS s'appelle FTPS.",
  },
  arcep: {
    terme: 'Arcep',
    definition:
      "Autorité française de régulation des télécommunications. Elle veille notamment à la neutralité du net et attribue aux opérateurs leurs fréquences mobiles ; elle ne bloque pas de sites.",
  },
  arcom: {
    terme: 'Arcom',
    definition:
      "Autorité française de régulation de l'audiovisuel et du numérique. Elle intervient notamment dans certains blocages de sites (piratage, pornographie sans vérification d'âge).",
  },
  'navigateur': {
    terme: 'Navigateur',
    definition:
      "Logiciel qui affiche les pages web (Firefox, Chrome, Safari, Edge…). Il demande les fichiers aux serveurs, puis les assemble pour dessiner la page.",
  },
  'requete': {
    terme: 'Requête',
    definition:
      "Demande envoyée par le navigateur à un serveur, par exemple « donne-moi la page d'accueil ». Une seule page web en déclenche souvent des dizaines (images, styles, scripts…).",
  },
  'datacenter': {
    terme: 'Datacenter',
    definition:
      "Bâtiment rempli de serveurs, avec de quoi les alimenter en électricité, les refroidir et les relier à internet. On dit aussi « centre de données ».",
  },
  'fai': {
    terme: "Fournisseur d'accès (FAI)",
    definition:
      "Entreprise ou association qui te relie à internet, à la maison par la box ou par le réseau mobile.",
  },
  'https': {
    terme: 'HTTPS',
    definition:
      "HTTP protégé par TLS : la conversation entre ton navigateur et le serveur est chiffrée. C'est ce qu'indique le cadenas, qui ne garantit pas pour autant que le site est honnête.",
  },
  'chiffrement': {
    terme: 'Chiffrement',
    definition:
      "Transformation d'un message, à l'aide d'une clé, qui le rend illisible pour qui n'a pas la clé. On dit « chiffrer » (et non « crypter »).",
  },
  'autorite-certification': {
    terme: 'Autorité de certification',
    definition:
      "Organisme qui vérifie qu'un demandeur contrôle bien un nom de domaine, puis signe son certificat. Les navigateurs ont une liste des autorités qu'ils acceptent (ex. Let's Encrypt).",
  },
  'port': {
    terme: 'Port',
    definition:
      "Numéro qui indique à quel programme d'une machine un paquet est destiné, comme le numéro d'appartement après l'adresse de l'immeuble. Le web chiffré utilise le port 443.",
  },
  'octet': {
    terme: 'Octet',
    definition:
      "Unité de base des données : 8 bits, soit un nombre entre 0 et 255. Une lettre simple tient en un octet.",
  },
  'commutateur': {
    terme: 'Commutateur (switch)',
    definition:
      "Appareil qui relie directement plusieurs machines d'un même réseau. Contrairement à un routeur, il ne choisit pas de route à travers internet.",
  },
  'registre': {
    terme: 'Registre',
    definition:
      "Organisme qui gère une extension (.net, .fr…) et tient la liste de tous les noms de domaine qui la portent. Exemple : Verisign pour .net, l'Afnic pour .fr.",
  },
  'script': {
    terme: 'Script',
    definition:
      "Petit programme (en JavaScript) envoyé avec une page web, que le navigateur exécute pour la rendre interactive.",
  },
  'hameconnage': {
    terme: 'Hameçonnage',
    definition:
      "Arnaque qui imite un site ou un message de confiance (banque, administration) pour te faire donner un mot de passe ou des coordonnées bancaires.",
  },
  'bit': {
    terme: 'Bit',
    definition:
      "La plus petite information possible : 0 ou 1. Dans un ordinateur, c'est une tension basse ou haute sur un fil. Huit bits forment un octet.",
    voirAussi: ['octet'],
  },
  'transistor': {
    terme: 'Transistor',
    definition:
      "Minuscule interrupteur commandé par l'électricité, sans pièce mobile. Une puce récente en contient des dizaines de milliards ; combinés, ils forment les portes logiques.",
    voirAussi: ['porte-logique'],
  },
  'porte-logique': {
    terme: 'Porte logique',
    definition:
      "Petit circuit de quelques transistors qui combine des bits selon une règle simple : ET, OU, NON… Toute l'électronique de calcul est faite de portes.",
    voirAussi: ['transistor', 'bit'],
  },
  'processeur': {
    terme: 'Processeur',
    definition:
      "La puce qui exécute les programmes : elle va chercher une instruction en mémoire, la décode, l'exécute, puis passe à la suivante, des milliards de fois par seconde.",
    voirAussi: ['registre-processeur', 'horloge'],
  },
  'registre-processeur': {
    terme: 'Registre (processeur)',
    definition:
      "Petite case de mémoire très rapide, à l'intérieur même du processeur, où il garde les nombres sur lesquels il travaille. À ne pas confondre avec le registre des noms de domaine.",
    voirAussi: ['processeur'],
  },
  'horloge': {
    terme: 'Horloge (fréquence)',
    definition:
      "Signal qui bat la mesure du processeur : à chaque tic, ses circuits avancent d'un pas. Elle se mesure en hertz ; 3 GHz, c'est 3 milliards de tics par seconde.",
    voirAussi: ['processeur'],
  },
  'memoire-vive': {
    terme: 'Mémoire vive (RAM)',
    definition:
      "Mémoire de travail de l'ordinateur, faite de cases numérotées (les adresses). Rapide, mais elle s'efface quand on coupe le courant, contrairement au stockage (disque, mémoire flash).",
  },
  'compilateur': {
    terme: 'Compilateur',
    definition:
      "Programme qui traduit, avant l'exécution, un texte écrit dans un langage lisible (C, Rust…) en instructions pour un processeur précis.",
    voirAussi: ['processeur'],
  },
  'modele-de-langage': {
    terme: 'Modèle de langage',
    definition:
      "Programme qui, pour un début de texte, calcule la probabilité de chaque suite possible. Les grands modèles de langage (LLM) sont ceux qui font tourner les assistants comme ChatGPT, Gemini ou Le Chat.",
    voirAussi: ['token'],
  },
  'token': {
    terme: 'Token',
    definition:
      "Morceau de texte (un mot courant, un bout de mot, un signe) que le modèle de langage manipule sous forme de numéro. Les modèles lisent et écrivent token par token.",
    voirAussi: ['modele-de-langage'],
  },
  'plongement': {
    terme: 'Plongement (embedding)',
    definition:
      "Liste de nombres qui représente un token, comme des coordonnées : des mots de sens proche ont des plongements proches. Ils sont appris, pas choisis à la main.",
    voirAussi: ['token'],
  },
  'neurone-artificiel': {
    terme: 'Neurone artificiel',
    definition:
      "Petite formule : il multiplie chacune de ses entrées par un poids, additionne, puis transforme le résultat. Organisés en couches, des neurones forment un réseau de neurones.",
    voirAussi: ['parametre'],
  },
  'parametre': {
    terme: 'Paramètre',
    definition:
      "Nombre réglé pendant l'apprentissage, comme les poids des neurones. Un grand modèle de langage en compte des milliards.",
    voirAussi: ['neurone-artificiel', 'descente-de-gradient'],
  },
  'descente-de-gradient': {
    terme: 'Descente de gradient',
    definition:
      "Méthode d'apprentissage : on mesure l'erreur du modèle, on calcule dans quel sens elle diminue (la pente), et l'on corrige un peu les paramètres dans ce sens. On recommence, des milliers de fois ou bien plus.",
    voirAussi: ['parametre'],
  },
  'attention': {
    terme: 'Attention',
    definition:
      "Mécanisme qui permet à chaque token de « regarder » les autres tokens du texte et d'y prendre les informations utiles, par exemple pour savoir à qui renvoie « il ».",
    voirAussi: ['transformeur'],
  },
  'transformeur': {
    terme: 'Transformeur (transformer)',
    definition:
      "Architecture de réseau de neurones fondée sur l'attention, publiée en 2017. C'est celle de tous les grands modèles de langage actuels (le T de GPT).",
    voirAussi: ['attention'],
  },
  'temperature': {
    terme: 'Température',
    definition:
      "Réglage de la part de hasard quand le modèle choisit le token suivant : basse, il prend presque toujours le plus probable ; haute, il ose des choix moins probables.",
  },
  'hallucination': {
    terme: 'Hallucination',
    definition:
      "Réponse fausse mais formulée de façon plausible et assurée, produite par un modèle d'IA. Elle découle du fonctionnement même du modèle, qui produit du vraisemblable, pas du vérifié.",
  },
  'apprentissage-automatique': {
    terme: 'Apprentissage automatique (machine learning)',
    definition:
      "Branche de l'IA où la machine n'applique pas des règles écrites à la main : elle les déduit d'exemples. Avec des exemples corrigés (supervisé), sans étiquettes (non supervisé) ou par essais et récompenses (par renforcement).",
    voirAussi: ['parametre'],
  },
  'retropropagation': {
    terme: 'Rétropropagation',
    definition:
      "Méthode qui calcule, pour chaque paramètre d'un réseau de neurones, dans quel sens le corriger pour réduire l'erreur. On part de l'erreur à la sortie et on remonte, couche par couche, vers l'entrée.",
    voirAussi: ['descente-de-gradient', 'neurone-artificiel'],
  },
  'sur-apprentissage': {
    terme: 'Sur-apprentissage (overfitting)',
    definition:
      "Défaut d'un modèle qui a appris ses exemples d'entraînement « par cœur », jusqu'à leurs détails accidentels : il réussit sur eux mais se trompe sur de nouveaux cas. On le repère en le testant sur des exemples mis de côté.",
    voirAussi: ['apprentissage-automatique'],
  },
  'classifieur-bayesien': {
    terme: 'Classifieur bayésien naïf',
    definition:
      "Méthode de classement qui compte, dans des exemples déjà triés, à quelle fréquence chaque indice (un mot, par exemple) apparaît dans chaque catégorie, puis combine ces indices avec la règle de Bayes. « Naïf » parce qu'il fait comme si les indices étaient indépendants les uns des autres.",
    voirAussi: ['apprentissage-automatique', 'faux-positif'],
  },
  'faux-positif': {
    terme: 'Faux positif, faux négatif',
    definition:
      "Les deux erreurs d'un classement oui/non. Faux positif : le système dit « oui » à tort (un vrai courriel classé spam). Faux négatif : il dit « non » à tort (un spam qui passe). Baisser l'une fait souvent monter l'autre.",
    voirAussi: ['classifieur-bayesien'],
  },
  'heuristique': {
    terme: 'Heuristique',
    definition:
      "Règle approximative qui guide une recherche vers les solutions prometteuses, sans tout essayer : par exemple « privilégier les rues qui rapprochent de l'arrivée ». Elle accélère, mais ne garantit pas toujours la meilleure solution.",
    voirAussi: ['algorithme-genetique'],
  },
  'algorithme-genetique': {
    terme: 'Algorithme génétique',
    definition:
      "Méthode d'optimisation inspirée de l'évolution des espèces : une population de solutions est notée, les meilleures se « reproduisent » (croisement) avec un peu de hasard (mutation), et l'on recommence sur de nombreuses générations.",
    voirAussi: ['heuristique'],
  },
  'convolution': {
    terme: 'Convolution',
    definition:
      "Opération qui fait glisser un petit filtre (par exemple 3 × 3 coefficients) sur toute une image : pour chaque pixel, on multiplie ses voisins par les coefficients et l'on additionne. Selon le filtre, on obtient un flou, des bords, des textures. Les réseaux convolutifs apprennent leurs filtres.",
    voirAussi: ['neurone-artificiel'],
  },
  'formant': {
    terme: 'Formant',
    definition:
      "Fréquence que la bouche, la langue et la gorge renforcent quand on parle, comme une caisse de résonance. Les deux premiers formants suffisent presque à reconnaître une voyelle, que la voix soit grave ou aiguë.",
  },
  'modele-de-diffusion': {
    terme: 'Modèle de diffusion',
    definition:
      "Type de modèle qui fabrique des images (ou des sons) en partant d'un bruit au hasard et en l'enlevant pas à pas. Il a appris en faisant l'inverse : deviner l'image d'origine à partir de versions de plus en plus bruitées.",
    voirAussi: ['neurone-artificiel'],
  },
  'filtrage-collaboratif': {
    terme: 'Filtrage collaboratif',
    definition:
      "Méthode de recommandation fondée sur les goûts d'autres personnes : on te propose ce qu'ont aimé celles et ceux qui ont aimé les mêmes choses que toi, sans analyser le contenu lui-même.",
    voirAussi: ['apprentissage-automatique'],
  },
  'bulle-de-filtre': {
    terme: 'Bulle de filtre',
    definition:
      "Expression d'Eli Pariser (2011) : à force de personnaliser ce qu'elles montrent, les plateformes ne nous présenteraient que ce qui nous ressemble. Les recherches discutent de l'ampleur de l'effet et de la part de l'algorithme par rapport à nos propres choix.",
    voirAussi: ['filtrage-collaboratif'],
  },
  'intervalle-de-confiance': {
    terme: 'Intervalle de confiance',
    definition:
      "Fourchette de valeurs plausibles pour une quantité qu'on ne connaît qu'à travers un échantillon (un sondage, des avis). Plus l'échantillon est grand, plus la fourchette est étroite. « À 95 % » veut dire que la méthode tombe juste dans 95 % des cas.",
  },
  'chaine-de-markov': {
    terme: 'Chaîne de Markov',
    definition:
      "Suite d'étapes au hasard où la suivante ne dépend que de l'état présent, pas du chemin parcouru avant : un surfeur qui clique au hasard, un pion sur un plateau. Au bout d'un long moment, la part du temps passée dans chaque état se stabilise.",
  },
  'biais': {
    terme: 'Biais',
    definition:
      "En statistique, une erreur qui va toujours dans le même sens, au lieu de partir au hasard dans tous les sens. Faire la moyenne de beaucoup de mesures efface les erreurs au hasard, mais pas un biais.",
  },
  'logiciel-libre': {
    terme: 'Logiciel libre',
    definition:
      "Logiciel que chacun·e a le droit d'utiliser, d'étudier, de modifier et de redistribuer, modifié ou non. Son code source est donc public. On parle aussi d'« open source », avec une nuance de philosophie.",
    voirAussi: ['open-source', 'copyleft'],
  },
  'code-source': {
    terme: 'Code source',
    definition:
      "Le texte d'un programme, écrit par des humains dans un langage de programmation, avant sa traduction en binaire pour le processeur. C'est la « recette » : sans lui, on peut faire tourner un programme, mais pas vraiment le comprendre ni le modifier.",
    voirAussi: ['compilateur', 'logiciel-libre'],
  },
  'open-source': {
    terme: 'Open source',
    definition:
      "« Code source ouvert » : terme proposé en 1998 pour désigner les logiciels libres en insistant sur la méthode de développement plutôt que sur la liberté. L'Open Source Initiative en tient la définition, en dix critères.",
    voirAussi: ['logiciel-libre'],
  },
  'copyleft': {
    terme: 'Copyleft',
    definition:
      "Clause d'une licence libre qui oblige les versions modifiées qu'on distribue à rester sous la même licence, code source compris. La GNU GPL en est l'exemple le plus connu ; le droit français parle de licence « avec obligation de réciprocité ».",
    voirAussi: ['logiciel-libre'],
  },
  'forge': {
    terme: 'Forge (logicielle)',
    definition:
      "Site qui héberge le code de projets logiciels avec tout son historique, et où l'on propose, discute et accepte des modifications : GitHub, GitLab, Codeberg…",
  },
  'dependance': {
    terme: 'Dépendance (logicielle)',
    definition:
      "Morceau de logiciel écrit par d'autres, dont un programme a besoin pour fonctionner : une bibliothèque, un paquet. Les dépendances ont elles-mêmes des dépendances, et forment une pile parfois très haute.",
  },
  'noyau': {
    terme: "Noyau (d'un système d'exploitation)",
    definition:
      "Le cœur d'un système d'exploitation : le programme qui partage le processeur, la mémoire et les périphériques entre les autres programmes. Linux est un noyau ; un système complet y ajoute de nombreux outils.",
  },
  'communs': {
    terme: 'Communs',
    definition:
      "Ressource partagée par une communauté qui la gère elle-même, avec ses propres règles : un pâturage, une pêcherie, mais aussi une encyclopédie ou une carte libres.",
  },
  'acp': {
    terme: 'Analyse en composantes principales (ACP)',
    definition:
      "Méthode statistique qui résume un grand tableau de nombres en quelques nouvelles colonnes, les directions où les données varient le plus. On peut ainsi dessiner sur une carte à deux dimensions des personnes décrites par des dizaines de votes.",
  },
  'k-moyennes': {
    terme: 'k-moyennes',
    definition:
      "Algorithme qui range des points en k groupes : il place k centres, rattache chaque point au centre le plus proche, déplace chaque centre au milieu de son groupe, et recommence jusqu'à ce que plus rien ne bouge.",
  },
  'annotation': {
    terme: 'Annotation (des données)',
    definition:
      "Travail qui consiste à étiqueter des exemples pour qu'une IA puisse en apprendre : écrire « chat » sous une photo, classer un message comme haineux ou non, comparer deux réponses. Il est souvent fait par des personnes payées à la tâche.",
  },
  'exemple-adverse': {
    terme: 'Exemple adverse',
    definition:
      "Donnée modifiée exprès, souvent de façon presque invisible, pour qu'une IA se trompe avec assurance : une image dont quelques pixels ont bougé, un panneau couvert d'autocollants.",
  },
  'injection-instructions': {
    terme: "Injection d'instructions (prompt injection)",
    definition:
      "Attaque contre un assistant à base de modèle de langage : un texte qu'il lit (page web, e-mail, document) contient des ordres qui s'adressent à lui. Le modèle ne sait pas distinguer sûrement les données des instructions.",
  },
  'empoisonnement': {
    terme: 'Empoisonnement des données',
    definition:
      "Attaque qui glisse des exemples piégés dans les données d'entraînement d'une IA, pour la rendre moins fiable ou y installer une porte dérobée.",
    voirAussi: ['porte-derobee'],
  },
  'porte-derobee': {
    terme: 'Porte dérobée',
    definition:
      "Comportement caché installé dans un logiciel ou une IA : tout semble normal, sauf quand un signal précis, connu de l'attaquant, est présent.",
  },
  'minimax': {
    terme: 'Minimax',
    definition:
      "Méthode pour choisir un coup dans un jeu à deux : on imagine tous les coups et toutes les réponses, en supposant que l'adversaire choisit toujours la réponse la pire pour nous, et on prend le coup dont la pire suite est la meilleure. L'élagage alpha-bêta évite d'examiner les branches inutiles.",
    voirAussi: ['heuristique'],
  },
  'renforcement': {
    terme: 'Apprentissage par renforcement',
    definition:
      "Façon d'apprendre par essais et erreurs : la machine agit, reçoit une récompense ou une pénalité, souvent tard, et renforce peu à peu les actions qui rapportent le plus.",
    voirAussi: ['apprentissage-automatique'],
  },
  'regression-logistique': {
    terme: 'Régression logistique',
    definition:
      "Méthode statistique qui calcule une probabilité à partir d'une somme pondérée de critères : chaque critère a un coefficient, positif ou négatif, qu'on peut lire. Elle sert souvent à calculer des scores de risque.",
    voirAussi: ['apprentissage-automatique'],
  },
  'expression-reguliere': {
    terme: 'Expression régulière',
    definition:
      "Petit langage pour décrire un motif de texte, par exemple « le mot je suis, puis n'importe quoi ». Un programme s'en sert pour reconnaître des phrases et en extraire des morceaux.",
  },
  base: {
    terme: 'Base (de numération)',
    definition:
      "Nombre de chiffres qu'on utilise pour écrire les nombres, et taille des paquets qu'on forme : 10 en décimal (0 à 9), 2 en binaire (0 et 1), 8 en octal, 16 en hexadécimal.",
    voirAussi: ['bit', 'hexadecimal'],
  },
  hexadecimal: {
    terme: 'Hexadécimal',
    definition:
      "Écriture des nombres en base 16, avec les chiffres 0 à 9 puis A à F (A vaut 10, F vaut 15). Un chiffre hexadécimal remplace exactement 4 bits : un octet s'écrit en deux chiffres, de 00 à FF.",
    voirAussi: ['base', 'octet'],
  },
  'masque-reseau': {
    terme: 'Masque de sous-réseau',
    definition:
      "Suite de 32 bits (en IPv4) dont les 1, tous à gauche, indiquent la partie « réseau » d'une adresse IP ; les 0 numérotent les machines. Exemple : 255.255.255.0, soit /24.",
    voirAussi: ['adresse-ip', 'cidr'],
  },
  'adresse-diffusion': {
    terme: 'Adresse de diffusion',
    definition:
      "Dernière adresse d'un réseau IPv4 (tous les bits « machine » à 1) : un paquet envoyé à cette adresse s'adresse à toutes les machines du réseau, et on ne la donne à aucun appareil. Exemple : 192.0.2.255 pour le réseau 192.0.2.0/24.",
    voirAussi: ['masque-reseau', 'adresse-ip'],
  },
  cidr: {
    terme: 'Notation CIDR',
    definition:
      "Façon d'écrire un réseau avec une barre oblique et le nombre de bits du réseau : 192.0.2.0/24 veut dire « les 24 premiers bits désignent le réseau ». Elle vient du routage sans classes (CIDR), qui remplace en 1993 les classes A, B et C.",
    voirAussi: ['masque-reseau', 'adresse-ip'],
  },
  linux: {
    terme: 'Linux',
    definition:
      "Noyau de système d'exploitation lancé en 1991 par Linus Torvalds, sous licence libre (GNU GPL) depuis 1992. Par extension, les systèmes complets bâtis autour (Debian, Ubuntu, Fedora…), appelés distributions. Sur la liste TOP500 de novembre 2026, les 500 plus puissants supercalculateurs du monde l'utilisent.",
    voirAussi: ['noyau', 'logiciel-libre'],
  },
  shell: {
    terme: 'Shell',
    definition:
      "Programme qui lit les commandes tapées dans un terminal et les fait exécuter (bash, zsh…). C'est lui qui affiche l'invite, comme alice@machine:~$, et qui remplace ~ par le dossier personnel.",
  },
  root: {
    terme: 'root',
    definition:
      "Le compte administrateur d'un système Unix ou Linux, de numéro (UID) 0 : il passe outre presque tous les droits des fichiers (pour exécuter un fichier, il lui faut tout de même au moins un x). À ne pas confondre avec la racine « / » de l'arborescence.",
    voirAussi: ['sudo'],
  },
  sudo: {
    terme: 'sudo',
    definition:
      "Commande qui exécute une autre commande en tant que root (ou un autre compte), après avoir vérifié dans /etc/sudoers que la personne y a droit ; en général, elle lui demande aussi son propre mot de passe, pas celui de root. Par défaut, chaque utilisation est journalisée.",
    voirAussi: ['root'],
  },
  ssh: {
    terme: 'SSH',
    definition:
      "Secure Shell : protocole pour ouvrir un terminal sur une machine distante, ou y transférer des fichiers, à travers une connexion chiffrée (port 22). Le serveur et la personne prouvent chacun leur identité, souvent par des clés.",
    voirAussi: ['sftp', 'bastion'],
  },
  'acces-ouvert': {
    terme: 'Accès ouvert (open access)',
    definition:
      "Mise à disposition gratuite des articles scientifiques sur internet, que chacun·e peut lire, télécharger et partager. Deux voies : déposer l'article dans une archive ouverte (voie verte) ou publier dans une revue en accès ouvert (voie dorée, et diamant si personne ne paie).",
    voirAussi: ['evaluation-par-les-pairs', 'prepublication'],
  },
  'evaluation-par-les-pairs': {
    terme: 'Évaluation par les pairs',
    definition:
      "Relecture d'un article par d'autres chercheur·ses du domaine, avant publication, pour en vérifier la méthode et demander des corrections. Elle est en général faite sans rémunération de l'éditeur.",
    voirAussi: ['acces-ouvert'],
  },
  prepublication: {
    terme: 'Prépublication (preprint)',
    definition:
      "Version d'un article mise en ligne par ses auteur·es avant l'évaluation par les pairs, sur un serveur comme arXiv, bioRxiv ou HAL. Rapide et gratuite, mais pas encore relue : à lire avec prudence.",
    voirAussi: ['acces-ouvert', 'evaluation-par-les-pairs'],
  },
  bastion: {
    terme: 'Bastion',
    definition:
      "Machine d'entrée unique et surveillée d'un réseau : pour administrer les serveurs internes, on se connecte d'abord à elle, puis on « rebondit » vers eux (avec SSH : ssh -J).",
    voirAussi: ['ssh'],
  },
  smtp: {
    terme: 'SMTP',
    definition:
      "Simple Mail Transfer Protocol : le protocole qui transporte les e-mails, de ton logiciel à ton serveur d'envoi (port 587), puis de serveur en serveur (port 25). Il ne sert pas à relever son courrier : c'est le rôle d'IMAP ou de POP.",
    voirAussi: ['mx', 'imap'],
  },
  mx: {
    terme: 'Enregistrement MX',
    definition:
      "Fiche du DNS qui indique quels serveurs reçoivent le courrier d'un domaine, chacun avec un nombre de préférence : le plus petit est essayé d'abord, les autres servent de secours.",
    voirAussi: ['dns', 'smtp'],
  },
  starttls: {
    terme: 'STARTTLS',
    definition:
      "Commande qui fait passer une connexion déjà ouverte (SMTP, IMAP…) en chiffrement TLS. Entre serveurs de courrier, elle est souvent « opportuniste » : si l'autre côté ne sait pas faire, ou si un attaquant efface l'offre, le message part en clair.",
    voirAussi: ['tls', 'smtp'],
  },
  spf: {
    terme: 'SPF',
    definition:
      "Sender Policy Framework : un domaine publie dans le DNS la liste des machines autorisées à envoyer du courrier en son nom. Le contrôle porte sur l'adresse de l'enveloppe, pas sur l'expéditeur affiché.",
    voirAussi: ['dkim', 'dmarc'],
  },
  dkim: {
    terme: 'DKIM',
    definition:
      "DomainKeys Identified Mail : le serveur d'envoi signe chaque e-mail avec une clé secrète ; le destinataire vérifie la signature grâce à la clé publique publiée dans le DNS du domaine signataire.",
    voirAussi: ['spf', 'dmarc'],
  },
  dmarc: {
    terme: 'DMARC',
    definition:
      "Règle publiée dans le DNS par le domaine de l'expéditeur affiché : un e-mail n'est accepté comme authentique que si SPF ou DKIM réussit pour ce même domaine. Le domaine indique aussi quoi faire en cas d'échec (rien, quarantaine ou rejet).",
    voirAussi: ['spf', 'dkim'],
  },
  imap: {
    terme: 'IMAP et POP',
    definition:
      "Protocoles pour relever son courrier sur le serveur. IMAP laisse les messages sur le serveur et synchronise tous tes appareils ; POP, plus ancien, les télécharge, souvent en les effaçant du serveur.",
    voirAussi: ['smtp'],
  },
  spam: {
    terme: 'Spam',
    definition:
      "Message non sollicité envoyé en masse : publicité, arnaque, logiciel malveillant. Près de la moitié des e-mails envoyés dans le monde en 2025, selon l'éditeur de sécurité Kaspersky.",
    voirAussi: ['hameconnage', 'faux-positif'],
  },
  compression: {
    terme: 'Compression',
    definition:
      "Écrire la même information avec moins de bits. Sans perte (ZIP, PNG, pages web), on retrouve exactement l'original ; avec perte (JPEG, MP3, vidéo), on jette ce que l'œil ou l'oreille remarquent le moins.",
    voirAussi: ['lz77', 'codage-huffman', 'entropie', 'dct'],
  },
  entropie: {
    terme: 'Entropie (de Shannon)',
    definition:
      "Mesure, en bits par symbole, de l'imprévisibilité d'une source de messages (Claude Shannon, 1948). Aucune compression sans perte ne descend en moyenne sous cette limite.",
    voirAussi: ['compression', 'bit'],
  },
  'codage-huffman': {
    terme: 'Codage de Huffman',
    definition:
      "Méthode (David Huffman, 1952) qui donne des codes binaires courts aux symboles fréquents et longs aux symboles rares, en réunissant toujours les deux plus rares dans un arbre. Aucun code n'est le début d'un autre.",
    voirAussi: ['compression', 'entropie'],
  },
  lz77: {
    terme: 'LZ77, DEFLATE',
    definition:
      "LZ77 (Abraham Lempel et Jacob Ziv, 1977) remplace un morceau déjà écrit par un renvoi « recule de tant, recopie tant ». DEFLATE, le format de ZIP, gzip et PNG, combine LZ77 et le codage de Huffman.",
    voirAussi: ['compression', 'codage-huffman'],
  },
  dct: {
    terme: 'DCT (transformée en cosinus discrète)',
    definition:
      "Calcul qui réécrit un bloc de pixels (8 × 8 en JPEG) comme un mélange de motifs, du plus uni au plus finement rayé. Publiée en 1974 par N. Ahmed, T. Natarajan et K. R. Rao, elle est au cœur du JPEG et de la vidéo.",
    voirAussi: ['compression'],
  },
  codec: {
    terme: 'Codec',
    definition:
      "Contraction de « codeur-décodeur » : logiciel ou circuit qui compresse et décompresse un son ou une vidéo selon une norme (MP3, AAC, H.264…).",
    voirAussi: ['compression'],
  },
  'modele-osi': {
    terme: 'Modèle OSI',
    definition:
      "Modèle de référence qui découpe la communication entre machines en sept couches, de la couche physique (les bits) à la couche application. Normalisé en 1984, révisé en 1994 (ISO/IEC 7498-1, UIT-T X.200). Internet suit un modèle plus simple, à quatre couches (TCP/IP).",
    voirAussi: ['encapsulation', 'tcp'],
  },
  encapsulation: {
    terme: 'Encapsulation',
    definition:
      "Chaque couche du réseau emballe les données de la couche du dessus en y ajoutant son propre en-tête, comme une lettre glissée dans des enveloppes successives. À l'arrivée, chaque couche retire le sien.",
    voirAussi: ['modele-osi', 'trame', 'paquet'],
  },
  'adresse-mac': {
    terme: 'Adresse MAC',
    definition:
      "Adresse de 48 bits d'une carte réseau (Ethernet, Wi-Fi), écrite en hexadécimal (ex. 00:00:5e:00:53:01). Elle sert à passer d'une machine à sa voisine sur le même réseau local ; elle ne traverse pas les routeurs.",
    voirAussi: ['adresse-ip', 'arp', 'trame'],
  },
  trame: {
    terme: 'Trame',
    definition:
      "Unité de données de la couche liaison (couche 2) : un paquet emballé avec les adresses MAC de départ et d'arrivée sur le réseau local et un code de contrôle d'erreur. Chaque routeur en fabrique une nouvelle.",
    voirAussi: ['ethernet', 'adresse-mac', 'encapsulation'],
  },
  ethernet: {
    terme: 'Ethernet',
    definition:
      "Famille de normes (IEEE 802.3) pour les réseaux locaux filaires : les câbles et les signaux (couche 1) et le format des trames avec leurs adresses MAC (couche 2).",
    voirAussi: ['trame', 'adresse-mac', 'commutateur'],
  },
  arp: {
    terme: 'ARP',
    definition:
      "Address Resolution Protocol (RFC 826, 1982) : une machine demande à tout le réseau local « qui a l'adresse IP 192.0.2.1 ? », et la machine concernée répond avec son adresse MAC. En IPv6, NDP joue ce rôle.",
    voirAussi: ['adresse-mac', 'adresse-ip'],
  },
  'onde-radio': {
    terme: 'Onde radio',
    definition:
      "Champ électrique et magnétique qui oscille et se propage à la vitesse de la lumière, sans support matériel. Le Wi-Fi, la 4G, la 5G, le Bluetooth et la radio FM en utilisent, chacun sur ses fréquences.",
    voirAussi: ['frequence', 'modulation'],
  },
  frequence: {
    terme: 'Fréquence',
    definition:
      "Nombre d'oscillations d'une onde par seconde, en hertz (Hz). Le Wi-Fi à 2,4 GHz oscille 2,4 milliards de fois par seconde. Plus la fréquence est haute, plus la longueur d'onde est courte.",
    voirAussi: ['onde-radio', 'anfr'],
  },
  modulation: {
    terme: 'Modulation',
    definition:
      "Façon d'inscrire des données sur une onde en modifiant son amplitude, sa fréquence ou sa phase. La QAM, utilisée par le Wi-Fi et la 4G, règle à la fois l'amplitude et la phase pour porter plusieurs bits par symbole.",
    voirAussi: ['onde-radio', 'bit'],
  },
  wifi: {
    terme: 'Wi-Fi',
    definition:
      "Marque de la Wi-Fi Alliance pour les réseaux locaux sans fil conformes aux normes IEEE 802.11. En France, le Wi-Fi émet dans des bandes libres autour de 2,4, 5 et 6 GHz.",
    voirAussi: ['csma-ca', 'box'],
  },
  'csma-ca': {
    terme: 'CSMA/CA',
    definition:
      "« Écoute du canal avant d'émettre, avec évitement des collisions » : règle d'accès du Wi-Fi. Un appareil vérifie que personne ne parle, attend un délai tiré au hasard, puis émet ; sans accusé de réception, il retente avec un délai plus long.",
    voirAussi: ['wifi', 'paquet'],
  },
  'antenne-relais': {
    terme: 'Antenne-relais',
    definition:
      "Station de base d'un réseau mobile : elle relie par radio les téléphones d'une zone, la cellule, au reste du réseau de l'opérateur. Celles de plus de 5 watts sont autorisées par l'ANFR et figurent sur Cartoradio.",
    voirAussi: ['anfr', 'frequence'],
  },
  anfr: {
    terme: 'ANFR',
    definition:
      "Agence nationale des fréquences : établissement public qui répartit les bandes de fréquences entre leurs utilisateurs en France, autorise les antennes, contrôle l'exposition du public aux ondes et traite les brouillages.",
    voirAussi: ['arcep', 'frequence'],
  },
  cloud: {
    terme: 'Cloud (informatique en nuage)',
    definition:
      "Ordinateurs, stockage et logiciels loués à la demande par le réseau, dans les centres de données d'un fournisseur, et payés à l'usage. Le « nuage » vient des schémas où il représentait le réseau.",
    voirAussi: ['datacenter', 'iaas', 'saas'],
  },
  'machine-virtuelle': {
    terme: 'Machine virtuelle',
    definition:
      "Ordinateur simulé par un logiciel (l'hyperviseur) sur une machine réelle : il a son propre système d'exploitation et croit avoir son processeur, sa mémoire et ses disques. Un serveur en fait tourner plusieurs, isolées les unes des autres.",
    voirAussi: ['hyperviseur', 'conteneur'],
  },
  hyperviseur: {
    terme: 'Hyperviseur',
    definition:
      "Logiciel qui découpe un ordinateur physique en machines virtuelles et répartit entre elles le processeur, la mémoire et les disques, en les empêchant de se voir.",
    voirAussi: ['machine-virtuelle'],
  },
  conteneur: {
    terme: 'Conteneur',
    definition:
      "Groupe de programmes à qui le noyau du système montre une vue à part (fichiers, processus, réseau) et une part limitée des ressources. Plus léger qu'une machine virtuelle, car tous les conteneurs d'une machine partagent le même noyau, mais moins isolé.",
    voirAussi: ['machine-virtuelle', 'noyau'],
  },
  iaas: {
    terme: 'IaaS',
    definition:
      "Infrastructure as a Service : location de machines virtuelles, de stockage et de réseau. Le client installe et gère le système d'exploitation et ses logiciels ; le fournisseur gère le matériel et les bâtiments.",
    voirAussi: ['paas', 'saas', 'cloud'],
  },
  paas: {
    terme: 'PaaS',
    definition:
      "Platform as a Service : plateforme qui fait tourner le code d'un client avec les langages et outils qu'elle propose. Le client ne gère plus que son application et ses données.",
    voirAussi: ['iaas', 'saas'],
  },
  saas: {
    terme: 'SaaS',
    definition:
      "Software as a Service : logiciel prêt à l'emploi, utilisé par le réseau (souvent dans le navigateur), comme une messagerie en ligne. Le fournisseur gère tout ; l'utilisateur ne règle que ses préférences et ses données.",
    voirAussi: ['iaas', 'paas'],
  },
  'zone-disponibilite': {
    terme: 'Zone de disponibilité',
    definition:
      "Chez un fournisseur de cloud, un ou plusieurs centres de données d'une même région, avec leur propre électricité et leur propre réseau, séparés des autres zones de plusieurs kilomètres. Copier ses données dans plusieurs zones protège d'une panne locale.",
    voirAussi: ['datacenter', 'cloud'],
  },
  'cloud-act': {
    terme: 'Cloud Act',
    definition:
      "Loi américaine de 2018 : un fournisseur soumis au droit des États-Unis doit remettre, sur décision de justice, les données qu'il contrôle, même si elles sont stockées à l'étranger. Il peut contester la demande dans certains cas.",
    voirAussi: ['rgpd', 'secnumcloud'],
  },
  secnumcloud: {
    terme: 'SecNumCloud',
    definition:
      "Qualification de sécurité délivrée par l'ANSSI à des offres de cloud. Elle exige notamment un prestataire établi dans l'Union européenne et protégé des lois non européennes qui permettraient d'accéder aux données.",
    voirAussi: ['cloud-act', 'cloud'],
  },
};

export function entree(id: string): Entree {
  const e = GLOSSAIRE[id];
  if (!e) throw new Error(`Terme de glossaire inconnu : ${id}`);
  return e;
}
