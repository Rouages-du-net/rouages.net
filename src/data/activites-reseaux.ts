// Fiches d'activité de SNT, suite de src/data/activites.ts : modules sur les
// réseaux et les données (cloud, compression, courriel, ondes). Mêmes règles :
// voir l'en-tête de activites.ts.
import { NIVEAU_CURIEUX, type Activite } from './activites-types';

const VERIFIE = '2026-12-28';

export const ACTIVITES_RESEAUX: Activite[] = [
  {
    slug: 'cloud',
    verifie: VERIFIE,
    programme: [
      'Utiliser un support de stockage dans le nuage.',
      'Partager des fichiers, paramétrer des modes de synchronisation.',
    ],
    objectif:
      "Dire où va une photo « sauvegardée dans le cloud », ce que ses copies protègent ou non, et de quoi on reste responsable : ses données, leur synchronisation et leurs réglages de partage.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Tu perds ton téléphone ce soir',
        consignes: [
          'Demander : « Si tu perds ton téléphone ce soir, qu’est-ce que tu perds avec lui ? Et ce que tu retrouves, où était-ce rangé ? » Noter les réponses.',
          'Ne demander à personne de montrer ses photos ni ses comptes.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 13,
        titre: 'Le voyage d’une photo',
        consignes: [
          'Par deux : avancer avec « Suivant → » et noter où se trouve la photo à chaque étape.',
          "S'arrêter à l'étape 5 (l'incendie d'une zone) et à l'étape 6 (la région injoignable) : dans quel cas la photo reste-t-elle visible ? Est-elle perdue ?",
        ],
        labos: ['cloud-photo'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Ce qui est synchronisé, et vers qui',
        consignes: [
          "Ouvrir l'encart « Vérifie toi-même » de l'étape « Où va ta photo ? » et repérer le chemin des réglages de sauvegarde, sur iPhone et sur Android.",
          'Regarder ces réglages sur un téléphone si le règlement du lycée le permet, sinon à la maison.',
        ],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Qui gère quoi ?',
        consignes: [
          'Par deux : choisir « IaaS », cocher « Toi » ou « Fournisseur » pour chaque couche, puis cliquer sur « Corriger ». Recommencer avec « SaaS ».',
          'Repérer la seule ligne qui reste à « Toi » en SaaS.',
        ],
        labos: ['cloud-modeles'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 12,
        titre: 'Une copie, est-ce une sauvegarde ?',
        consignes: [
          "Lire ensemble le récit de l'incendie de Strasbourg (étape « Quand une région tombe ») et répondre à la question 5.",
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
        q: 'Le service garde une copie de ta photo dans trois zones d’une région. Contre quoi ces copies la protègent-elles ? Contre quoi ne la protègent-elles pas ?',
        etape: 'photo',
        corrige:
          "Contre la perte d'un bâtiment, par exemple dans un incendie : il reste deux copies, et le service en refait une troisième. Pas contre une panne de toute la région, comme une erreur de logiciel : les copies sont intactes, mais personne ne peut les lire tant que la région ne répond plus.",
      },
      {
        q: 'La photo est chiffrée avant de partir. Pourquoi faut-il encore demander : « Qui garde la clé ? » Prends l’exemple d’Apple.',
        etape: 'photo',
        corrige:
          "Parce que celui qui a la clé peut lire la photo. Dans le réglage par défaut, Apple la garde, ce qui lui permet d'aider à tout récupérer. Avec la « protection avancée des données », optionnelle, les photos sont chiffrées de bout en bout : même Apple ne peut plus les lire (état au 25 décembre 2026).",
      },
      {
        q: 'Dans les réglages de sauvegarde d’un téléphone, quelles sont les deux choses à regarder ? Que t’apprennent-elles ?',
        etape: 'photo',
        corrige:
          "Ce qui est synchronisé (photos, messages, contacts) et vers quel compte. Le compte indique quelle entreprise garde la copie.",
      },
      {
        q: 'Ta messagerie en ligne est un SaaS : le fournisseur gère presque tout. Qu’est-ce qui reste sous ta responsabilité ? Donne un exemple.',
        etape: 'modeles',
        corrige:
          "Tes données : ce que tu y mets et avec qui tu les partages. Par exemple, un dossier partagé « avec toute personne disposant du lien » reste ton choix, pas celui du fournisseur.",
      },
      {
        q: 'Le 10 mars 2021, un incendie détruit un bâtiment d’OVHcloud à Strasbourg. Pourquoi certains clients perdent-ils aussi leurs données ? Où doit donc se trouver une vraie sauvegarde ?',
        etape: 'pannes',
        corrige:
          "Parce que leur sauvegarde était dans le même site que leur serveur. Une vraie sauvegarde est ailleurs, dans un autre lieu que l'original.",
      },
    ],
    trace: [
      'Mettre une photo « dans le cloud », c’est en confier une copie chiffrée à une entreprise, qui la range dans ses centres de données, en plusieurs exemplaires dans des bâtiments séparés. Ce qui compte : qui garde la clé, et où sont les copies.',
      'Plus le service est complet (IaaS, PaaS, SaaS), moins on a de choses à gérer. Mais dans tous les cas, on reste responsable de ses données et de leurs réglages de partage.',
      'Les copies dans plusieurs zones protègent contre un incendie, pas contre une erreur qui touche toute une région : une vraie sauvegarde est ailleurs.',
    ],
    prolongements: [
      { texte: 'Quelle loi s’applique aux données stockées dans le cloud ?', lien: '/modules/cloud/#droit' },
      { texte: 'Payer à l’usage, encaisser les pics', lien: '/labos/cloud-elasticite/' },
      { texte: 'Ce que consomment les centres de données (La matérialité du numérique)', lien: '/profs/materialite/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module explique le stockage, la synchronisation et le partage ; il ne fait pas manipuler un espace de stockage. Pour couvrir les deux points du programme, prolonger la séance dans l'espace utilisé par l'établissement : déposer un fichier, le partager, régler la synchronisation. La virtualisation et les modèles IaaS et PaaS dépassent le programme de seconde.",
  },
  {
    slug: 'compression',
    verifie: VERIFIE,
    programme: ['Identifier les étapes de la construction de l’image finale.'],
    objectif:
      "Distinguer la compression sans perte et avec perte, expliquer pourquoi on ne peut pas tout compresser, et dire ce que JPEG jette quand il enregistre une photo.",
    prerequis: ['Savoir qu’une image est une grille de pixels et qu’un octet vaut 8 bits.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 6,
        titre: 'Où sont passés les mégaoctets ?',
        consignes: [
          'Faire calculer au tableau le poids brut d’une photo de 12 millions de pixels, à 3 octets par pixel : 36 mégaoctets. Une photo envoyée en pèse quelques-uns : où sont passés les autres ?',
          'Projeter le labo, choisir « Une photo de 12 mégapixels » et comparer les deux barres.',
        ],
        labos: ['compression-pourquoi'],
      },
      {
        type: 'manipulation',
        minutes: 13,
        titre: 'Sans perte : traquer ce qui se répète',
        consignes: [
          'Par deux : coder « Ligne de fax », puis « Mot ordinaire », en cliquant sur « Aller à la fin ⏭ ». Comparer les tailles avant et après.',
          'Dans le second labo, avancer avec « Suivant ▶ » sur « Virelangue » jusqu’à la première référence, puis essayer « Tic tac ».',
        ],
        labos: ['compression-repetitions', 'compression-dictionnaire'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 7,
        titre: 'Peut-on tout compresser ?',
        consignes: [
          'Au vidéoprojecteur : garder « 3 bits », compter les messages, puis les messages plus courts, et avancer jusqu’au message qui reste sans case.',
        ],
        labos: ['compression-limite'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Avec perte : abîmer une image exprès',
        consignes: [
          'Par deux : descendre le curseur « Qualité JPEG » de 100 à moins de 20. Lire la taille du fichier et le nombre de coefficients gardés dans le bloc encadré.',
          'Noter à partir de quelle qualité les carrés et les bavures deviennent visibles : les réponses varient d’une personne à l’autre.',
        ],
        labos: ['compression-perte'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Quel format pour quel usage ?',
        consignes: [
          'Classer au tableau : ZIP, PNG, JPEG, MP3, vidéo. Sans perte ou avec perte ?',
          "Revenir à la question de l'accroche, puis corriger la feuille élève.",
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
        q: 'Code « AAAAAAAA », puis « banane », avec le codage par plages (le nombre, puis le caractère). Que remarques-tu ?',
        etape: 'repetitions',
        corrige:
          "« AAAAAAAA » devient « 8A » : 2 cases au lieu de 8. « banane » devient « 1b1a1n1a1n1e » : 12 cases au lieu de 6, deux fois plus long. La méthode marche quand les répétitions se suivent ; sinon, elle allonge le texte.",
      },
      {
        q: 'La méthode LZ77 n’a besoin d’aucun dictionnaire préparé à l’avance. Où trouve-t-elle les morceaux à réutiliser ? Par quoi les remplace-t-elle ?',
        etape: 'dictionnaire',
        corrige:
          "Dans le texte déjà lu : c'est lui, le dictionnaire. Elle remplace un morceau déjà écrit par un renvoi en arrière : « recule de tant, recopie tant de caractères ».",
      },
      {
        q: 'Il y a 8 messages de 3 bits. Combien y a-t-il de messages plus courts ? Pourquoi aucune méthode sans perte ne peut-elle donc tout raccourcir ?',
        etape: 'limite',
        corrige:
          "Il y en a 7, en comptant le message vide. Chaque message doit avoir son propre message court, sinon on ne saurait pas lequel retrouver : au moins un des 8 ne peut pas rétrécir. Il y a toujours plus de messages longs que de messages courts.",
      },
      {
        q: 'Que fait JPEG de chaque carré de 8 × 8 pixels ? À quel moment perd-il de l’information ?',
        etape: 'perte',
        corrige:
          "Il réécrit les 64 pixels comme un mélange de 64 motifs, du plus uni au plus finement rayé. Puis il divise chaque coefficient par un nombre, plus grand pour les motifs fins, et l'arrondit : la plupart deviennent zéro. C'est l'arrondi, et lui seul, qui perd de l'information, pour toujours.",
      },
      {
        q: 'Quel format choisir pour une capture d’écran ? Pour une photo ? Pourquoi garder un original de la photo ?',
        etape: 'quotidien',
        corrige:
          "PNG (sans perte) pour une capture d'écran, un schéma ou un logo ; JPEG (avec perte) pour une photo. Il faut garder un original parce que ce qui a été arrondi est perdu, et que chaque nouvel enregistrement avec perte ajoute ses propres approximations.",
      },
    ],
    trace: [
      'Compresser, c’est écrire la même information avec moins de bits. Sans perte (ZIP, PNG), on retrouve exactement l’original ; avec perte (JPEG, MP3, vidéo), on obtient une copie que l’œil ou l’oreille jugent presque identique.',
      'Sans perte, on ne gagne que sur ce qui se répète ou revient souvent. Aucune méthode ne peut tout raccourcir, et un fichier déjà compressé ne rétrécit plus.',
      'JPEG réécrit chaque carré de 8 × 8 pixels en motifs, puis arrondit grossièrement les motifs fins, que l’œil remarque le moins. Ce qui est arrondi est perdu pour toujours.',
    ],
    prolongements: [
      { texte: 'Séance suivante : une image, ce sont des nombres (Les IA qui voient)', lien: '/profs/ia-voir/activite/' },
      { texte: 'Des codes courts pour les lettres fréquentes : l’arbre de Huffman', lien: '/labos/compression-huffman/' },
      { texte: 'Le son et la vidéo : n’envoyer que ce qui change', lien: '/labos/compression-son-video/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module ne traite qu'une étape de la construction de l'image finale, la compression : ni le capteur, ni les traitements que l'appareil applique avant d'enregistrer. LZ77 et l'argument des messages trop nombreux dépassent le programme de seconde. Dans le labo JPEG, c'est le navigateur qui compresse : la taille affichée peut changer un peu d'un navigateur à l'autre.",
  },
  {
    slug: 'courriel',
    verifie: VERIFIE,
    programme: ['Sur des exemples réels, retrouver une adresse IP à partir d’une adresse symbolique et inversement.'],
    objectif:
      "Suivre un e-mail de l'expéditeur au destinataire, expliquer comment le DNS donne l'adresse IP du serveur qui le reçoit, et dire pourquoi l'expéditeur affiché peut être faux.",
    prerequis: ['Savoir que le DNS traduit un nom en adresse IP (séance « De l’Entrée à la page »).', NIVEAU_CURIEUX],
    materiel: {
      videoprojecteur: true,
      postes: 'un pour deux',
      complement: 'Feuille élève imprimée (une par élève). Facultatif : un terminal sur le poste de l’enseignant·e.',
    },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Que se passe-t-il quand on clique sur « Envoyer » ?',
        consignes: [
          'Écrire au tableau sam@example.net. Demander : « Quelle partie de l’adresse dit où livrer le message ? Le message va-t-il directement chez Sam ? » Noter les hypothèses.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'L’enveloppe et la lettre',
        consignes: [
          'Au vidéoprojecteur : avancer avec « Suivant → » dans la conversation entre le logiciel d’Alex (C:) et son serveur (S:).',
          'Faire repérer le passage au chiffrement avant le mot de passe, puis l’enveloppe (étape 5) et la lettre (étape 6).',
        ],
        labos: ['courriel-envoyer'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Du nom à l’adresse IP',
        consignes: [
          'Par deux : suivre « Tout va bien » et noter chaque question posée au DNS, avec sa réponse. Recommencer avec « mx1 en panne ».',
          'Si un terminal est disponible, projeter la commande de l’encart « Vérifie toi-même » (dig MX gmail.com +short, ou nslookup -type=mx gmail.com sous Windows) : un exemple réel.',
        ],
        labos: ['courriel-mx'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Refaire le trajet',
        consignes: [
          'Par deux : avancer jusqu’à la dernière étape, puis lire les deux lignes Received: et leurs heures.',
        ],
        labos: ['courriel-transport'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Le message vient-il vraiment de ta banque ?',
        consignes: [
          'Par deux : suivre « Message authentique », puis « Usurpation ». Comparer les quatre contrôles : lesquels changent ?',
        ],
        labos: ['courriel-preuves'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'Qui peut lire le message ?',
        consignes: [
          'Dessiner au tableau le trajet : Alex, son serveur, le serveur de Sam, Sam. À chaque point, demander qui peut lire le message (étape « Qui peut lire tes e-mails ? »).',
          'Corriger la feuille élève.',
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 6,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Un e-mail a une enveloppe et une lettre. Laquelle les serveurs lisent-ils pour l’acheminer ? D’où vient l’expéditeur que ta messagerie affiche ?',
        etape: 'envoyer',
        corrige:
          "Les serveurs ne lisent que l'enveloppe (l'adresse de retour et le destinataire). L'expéditeur affiché vient de la lettre, de son en-tête From: ; les deux peuvent donc différer.",
      },
      {
        q: 'Le serveur d’Alex doit livrer un message à sam@example.net. Écris, dans l’ordre, ce qu’il demande au DNS et ce qu’il obtient, jusqu’à l’adresse IP.',
        etape: 'mx',
        corrige:
          "Il lit le domaine après le @, example.net, et demande au DNS ses enregistrements MX. Réponse : mx1.example.net (préférence 10) et mx2.example.net (20) ; le plus petit nombre passe en premier. Il demande alors l'adresse IP de mx1.example.net et obtient 198.51.100.25.",
      },
      {
        q: 'Dans quel ordre faut-il lire les lignes Received: pour refaire le trajet du message ? Pourquoi ?',
        etape: 'transport',
        corrige:
          "De bas en haut : chaque serveur ajoute sa ligne au-dessus des autres, donc la plus basse est la plus ancienne. Dans l'exemple, smtp.example.org reçoit le message à 09:14:02, puis mx1.example.net à 09:14:04.",
      },
      {
        q: 'Scénario « Usurpation » : le message affiche l’adresse d’une banque et réussit les contrôles SPF et DKIM. Comment est-ce possible ? Que vérifie DMARC en plus ?',
        etape: 'preuves',
        corrige:
          "L'escroc envoie depuis son propre domaine, avec sa propre signature : les deux contrôles réussissent, mais pour pirate.example. DMARC vérifie qu'au moins une des deux preuves correspond au domaine affiché dans le From:. Ici, aucune ne correspond à banque.example : échec.",
      },
      {
        q: 'La connexion avec ta messagerie est chiffrée (il y a un cadenas). Ton fournisseur peut-il quand même lire tes e-mails ? Que faudrait-il pour l’empêcher ?',
        etape: 'qui-lit',
        corrige:
          "Oui : le chiffrement TLS protège chaque trajet, mais chaque serveur déchiffre le message et peut le lire. Il faudrait un chiffrement de bout en bout (PGP, S/MIME), rare parce qu'il est difficile à utiliser ; et même alors, l'expéditeur et le destinataire restent visibles.",
      },
    ],
    trace: [
      'Un e-mail va du logiciel de l’expéditeur à son serveur d’envoi, puis au serveur du destinataire. L’enveloppe sert à l’acheminer ; l’expéditeur affiché vient de la lettre.',
      'Pour livrer, le serveur lit le domaine après le @ et demande au DNS ses enregistrements MX : la liste des serveurs de réception, par ordre de préférence. Il demande ensuite l’adresse IP du serveur choisi.',
      'SPF, DKIM et DMARC vérifient que le domaine affiché n’est pas usurpé, pas que le message dit vrai. Et le chiffrement protège chaque trajet, mais les serveurs peuvent lire le message.',
    ],
    prolongements: [
      { texte: 'Piège ou pas piège ? Reconnaître un message d’hameçonnage (Se protéger)', lien: '/profs/se-proteger/activite/' },
      { texte: 'Qui a inventé l’e-mail ?', lien: '/modules/courriel/#histoire' },
      { texte: 'Comment un nom devient une adresse (De l’Entrée à la page)', lien: '/profs/entree-a-la-page/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module va du nom à l'adresse IP ; il ne traite pas la recherche inverse, de l'adresse au nom, que demande aussi le point du programme. SPF, DKIM et DMARC dépassent le programme de seconde : l'essentiel, pour les élèves, est que l'expéditeur affiché ne prouve rien à lui seul.",
  },
  {
    slug: 'ondes',
    verifie: VERIFIE,
    programme: [
      'Caractériser quelques types de réseaux physiques : obsolètes ou actuels, rapides ou lents, filaires ou non.',
      'Régler les paramètres de confidentialité d’un téléphone pour partager ou non sa position.',
    ],
    objectif:
      "Comparer le Wi-Fi et le réseau mobile (portée, débit, partage), expliquer pourquoi l'opérateur connaît la position approximative d'un téléphone, et savoir régler ce que les applications en reçoivent.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Combien de réseaux sans fil dans ta poche ?',
        consignes: [
          'Faire lister les réseaux sans fil qu’utilise un téléphone. Pour chacun : porte-t-il loin ? Est-il rapide ? Qui l’utilise en même temps que toi ? Noter les réponses dans un tableau.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 9,
        titre: 'Des ondes longues, des ondes courtes',
        consignes: [
          'Par deux : choisir « Radio FM (100 MHz) », puis « Wi-Fi 2,4 GHz », « Wi-Fi 5 GHz » et « 5G, bande 26 GHz ». Relever à chaque fois la longueur d’onde et l’affaiblissement à 100 m.',
        ],
        labos: ['ondes-onde'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Partager l’air',
        consignes: [
          'Placer les deux réseaux sur le même canal, puis sur les canaux 1 et 3, puis 1 et 6 : quel est le pire cas ?',
          'Dans le second labo, aller jusqu’au bilan avec 2 appareils, puis avec 8, et comparer la part du temps de parole de chacun.',
        ],
        labos: ['ondes-canaux', 'ondes-ecouter'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 7,
        titre: 'D’une antenne à l’autre',
        consignes: [
          'Au vidéoprojecteur : cliquer sur « Avancer de 500 m ▶ » et faire annoncer par la classe le moment où le téléphone va changer d’antenne.',
        ],
        labos: ['ondes-cellules'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 9,
        titre: 'Ce que le téléphone dit de ta position',
        consignes: [
          "Lire l'étape « Ce que le réseau sait de ta position » et son encart « Vérifie toi-même ».",
          'Ouvrir les réglages de localisation d’un téléphone si le règlement du lycée le permet, sinon à la maison. Ne demander à personne de montrer son historique de positions.',
        ],
        questions: [4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'Compléter le tableau',
        consignes: [
          "Reprendre le tableau de l'accroche et le corriger : portée, débit, partage.",
          'Distinguer ce que sait l’opérateur (la cellule) et ce que reçoivent les applications (la position précise, si on l’autorise). Corriger la feuille élève.',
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
        q: 'Quand la fréquence d’une onde radio monte, que deviennent sa longueur d’onde et sa portée ? Compare le Wi-Fi à 2,4 GHz et le Wi-Fi à 5 GHz.',
        etape: 'onde',
        corrige:
          "La longueur d'onde diminue, le signal s'affaiblit plus vite avec la distance et traverse moins bien les obstacles : la portée baisse. C'est pourquoi le Wi-Fi à 5 GHz porte moins loin que celui à 2,4 GHz.",
      },
      {
        q: 'Pourquoi le Wi-Fi ralentit-il quand beaucoup d’appareils l’utilisent en même temps ?',
        etape: 'ecouter',
        corrige:
          "Les appareils d'un même canal écoutent avant de parler et attendent leur tour : le temps de parole se partage. Avec dix appareils actifs, chacun n'en a qu'environ un dixième. Il y a aussi des collisions, après lesquelles il faut recommencer.",
      },
      {
        q: 'Un opérateur mobile utilise des fréquences basses (700 MHz) et des fréquences plus hautes (3,5 GHz). À quoi servent les unes et les autres ?',
        etape: 'cellules',
        corrige:
          "Les basses portent loin : elles couvrent les campagnes et pénètrent les bâtiments. Les hautes apportent le débit, avec des canaux plus larges qui transportent plus de données, mais le signal porte moins loin.",
      },
      {
        q: 'Tu coupes le GPS. Ton opérateur sait-il encore où tu te trouves ? Qu’est-ce qui coupe vraiment cette connexion ?',
        etape: 'position',
        corrige:
          "Oui, à peu près : tant que le téléphone est allumé et connecté au réseau mobile, l'opérateur sait à quelle antenne il est accroché, donc dans quelle cellule. Le mode avion coupe cette connexion.",
      },
      {
        q: 'Comment ton téléphone se localise-t-il plus précisément que l’opérateur ? Que peux-tu régler pour chaque application ?',
        etape: 'position',
        corrige:
          "Il utilise le GPS et les bornes Wi-Fi voisines, et partage cette position avec les applications autorisées. Dans les réglages de localisation, on voit quelles applications y ont accès, et si c'est « toujours » ou « seulement pendant l'utilisation ».",
      },
    ],
    trace: [
      'Une onde radio se propage à la vitesse de la lumière. Plus sa fréquence est haute, plus elle est courte et plus le signal s’affaiblit vite : basses fréquences pour la portée, hautes fréquences pour le débit.',
      'Les appareils qui partagent un canal Wi-Fi écoutent avant de parler et se partagent le temps de parole. Le réseau mobile, lui, découpe le territoire en cellules et fait passer le téléphone d’une antenne à l’autre.',
      'L’opérateur connaît la cellule du téléphone, donc sa position approximative, GPS coupé ou non ; la loi limite l’usage de ces données. Pour les applications, c’est à toi de choisir lesquelles reçoivent ta position, et quand.',
    ],
    prolongements: [
      { texte: 'Les câbles, l’autre moitié du réseau (La matérialité du numérique)', lien: '/profs/materialite/activite/' },
      { texte: 'Ce que racontent des données de localisation (Surveillance et vie privée)', lien: '/profs/surveillance-vie-privee/activite/' },
      { texte: 'Mettre des bits sur une onde', lien: '/labos/ondes-modulation/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module ne traite que les réseaux sans fil actuels : pour les réseaux filaires, voir la séance « La matérialité du numérique » ; les réseaux obsolètes sont à ajouter. La santé n'est pas au programme de cette séance, mais la question peut venir. L'étape « Les ondes et la santé » y répond (état au 25 décembre 2026) : exposition mesurée très inférieure aux limites légales, aucun effet établi aux niveaux autorisés, recherches en cours sur les usages intensifs et les nouvelles bandes.",
  },
];
