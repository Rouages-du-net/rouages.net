// Données des animations du module « Le logiciel libre et les communs
// numériques » : les quatre libertés appliquées à cinq situations, l'exercice
// « Que puis-je faire avec ce code ? » selon la licence, et deux piles de
// dépendances (xz en 2024, left-pad en 2016). Les réponses suivent les textes
// des licences et les sources citées dans docs/sources/libre.md ; elles sont
// vérifiées par tests/unit/libre.test.ts.

/** Les quatre libertés de la définition du logiciel libre (FSF), numérotées de 0 à 3 comme elle le fait. */
export const LIBERTES = [
  { n: 0, nom: 'Utiliser', detail: 'faire tourner le programme comme tu veux, pour n’importe quel usage' },
  { n: 1, nom: 'Étudier et adapter', detail: 'comprendre comment il marche et le modifier, ce qui suppose d’avoir le code source' },
  { n: 2, nom: 'Redistribuer', detail: 'donner ou vendre des copies à d’autres' },
  { n: 3, nom: 'Partager tes modifications', detail: 'distribuer tes versions modifiées, pour que tout le monde en profite' },
] as const;

export interface SituationLibertes {
  cle: string;
  titre: string;
  /** Pour chaque liberté 0 à 3 : accordée ou non, et pourquoi. */
  libertes: { oui: boolean; pourquoi: string }[];
  verdict: string;
}

export const SITUATIONS_LIBERTES: SituationLibertes[] = [
  {
    cle: 'appli-gratuite',
    titre: 'Une appli gratuite, au code fermé',
    libertes: [
      { oui: true, pourquoi: 'Tu peux t’en servir, dans les limites de ses conditions d’utilisation.' },
      { oui: false, pourquoi: 'Tu ne reçois que le programme binaire : pas de code source à lire ni à modifier.' },
      { oui: false, pourquoi: 'Seul l’éditeur a le droit de la distribuer.' },
      { oui: false, pourquoi: 'Sans code source ni autorisation, impossible.' },
    ],
    verdict: 'Gratuite, mais pas libre : le prix ne dit rien des libertés.',
  },
  {
    cle: 'sans-licence',
    titre: 'Un code publié sur une forge, sans aucune licence',
    libertes: [
      { oui: false, pourquoi: 'Sans licence, le droit d’auteur s’applique en entier : personne ne t’a donné la permission de t’en servir.' },
      { oui: false, pourquoi: 'Tu peux lire le code, mais pas le modifier pour t’en servir.' },
      { oui: false, pourquoi: 'Le copier ailleurs que sur la forge demande l’accord de l’auteur·rice.' },
      { oui: false, pourquoi: 'Même chose pour une version modifiée.' },
    ],
    verdict: 'Code visible, mais pas libre : voir le code ne donne aucun droit sans licence.',
  },
  {
    cle: 'non-commercial',
    titre: 'Un code ouvert, « gratuit sauf pour un usage commercial »',
    libertes: [
      { oui: false, pourquoi: 'Interdire un usage (commercial, militaire…) retire la liberté d’utiliser pour n’importe quel usage.' },
      { oui: true, pourquoi: 'Le code est fourni et modifiable.' },
      { oui: true, pourquoi: 'Redistribution permise, mais pas pour un usage commercial.' },
      { oui: true, pourquoi: 'Versions modifiées permises, avec la même restriction.' },
    ],
    verdict: 'Pas libre, ni « open source » au sens de l’OSI : c’était la licence de Lua 1.1, que ses auteurs ont abandonnée.',
  },
  {
    cle: 'mit',
    titre: 'Un logiciel sous licence MIT',
    libertes: [
      { oui: true, pourquoi: 'La licence permet de l’utiliser « sans restriction ».' },
      { oui: true, pourquoi: 'Le code est fourni ; le modifier est permis.' },
      { oui: true, pourquoi: 'Copier, distribuer, vendre : permis, en gardant la mention de l’auteur et de la licence.' },
      { oui: true, pourquoi: 'Permis, y compris dans un logiciel fermé.' },
    ],
    verdict: 'Libre, avec une licence permissive : très peu d’obligations.',
  },
  {
    cle: 'gpl-vendu',
    titre: 'Un logiciel sous GPL, vendu 30 € sur une clé USB',
    libertes: [
      { oui: true, pourquoi: 'Tu en fais ce que tu veux une fois acheté.' },
      { oui: true, pourquoi: 'Le vendeur doit te fournir le code source.' },
      { oui: true, pourquoi: 'Tu peux le donner, ou le revendre à ton tour.' },
      { oui: true, pourquoi: 'Permis, à condition que ta version reste sous GPL, avec son code.' },
    ],
    verdict: 'Libre, et payant : la GPL autorise à faire payer les copies.',
  },
];

/** Réponse à une action : permise, permise sous condition, ou interdite. */
export type Reponse = 'oui' | 'condition' | 'non';
export const NOMS_REPONSES: Record<Reponse, string> = { oui: 'Oui', condition: 'Oui, à condition…', non: 'Non' };

export const ACTIONS = [
  { cle: 'copier', texte: 'Copier le logiciel tel quel et le donner à d’autres' },
  { cle: 'modifier', texte: 'Le modifier pour ton propre usage, sans le donner à personne' },
  { cle: 'vendre', texte: 'Vendre des copies' },
  { cle: 'fermer', texte: 'Distribuer ta version modifiée sans en donner le code source (la « fermer »)' },
  { cle: 'service', texte: 'Faire tourner ta version modifiée sur un site web ouvert au public, sans publier son code' },
] as const;
export type CleAction = (typeof ACTIONS)[number]['cle'];

export interface Licence {
  cle: string;
  nom: string;
  famille: string;
  reponses: Record<CleAction, { r: Reponse; pourquoi: string }>;
}

export const LICENCES: Licence[] = [
  {
    cle: 'mit',
    nom: 'MIT',
    famille: 'permissive',
    reponses: {
      copier: { r: 'condition', pourquoi: 'Permis, à condition de garder la mention de l’auteur et le texte de la licence dans les copies.' },
      modifier: { r: 'oui', pourquoi: 'Permis : la licence autorise à modifier « sans restriction ».' },
      vendre: { r: 'condition', pourquoi: 'Le mot « sell » (vendre) figure dans la licence. Seule condition : garder la mention et la licence.' },
      fermer: { r: 'condition', pourquoi: 'Permis : rien n’oblige à publier ton code. Il faut seulement garder la mention de l’auteur d’origine.' },
      service: { r: 'oui', pourquoi: 'Permis : la licence ne demande rien pour un usage sur un serveur.' },
    },
  },
  {
    cle: 'apache',
    nom: 'Apache 2.0',
    famille: 'permissive',
    reponses: {
      copier: { r: 'condition', pourquoi: 'Permis, en donnant une copie de la licence et en gardant les mentions (fichier NOTICE compris).' },
      modifier: { r: 'oui', pourquoi: 'Permis.' },
      vendre: { r: 'condition', pourquoi: 'Permis, avec les mêmes mentions. La licence donne en plus le droit d’utiliser les brevets des contributeur·rices sur leur code.' },
      fermer: { r: 'condition', pourquoi: 'Permis : tu peux mettre tes modifications sous d’autres conditions. Mais tu dois signaler les fichiers modifiés et garder les mentions d’origine.' },
      service: { r: 'oui', pourquoi: 'Permis.' },
    },
  },
  {
    cle: 'gpl',
    nom: 'GNU GPL v3',
    famille: 'copyleft (avec obligation de réciprocité)',
    reponses: {
      copier: { r: 'condition', pourquoi: 'Permis, à condition de transmettre aussi le code source (ou un moyen de l’obtenir) et la licence.' },
      modifier: { r: 'oui', pourquoi: 'Permis sans condition : les obligations de la GPL ne naissent que quand tu donnes une copie à quelqu’un.' },
      vendre: { r: 'condition', pourquoi: 'Permis : la GPL dit qu’on peut faire payer les copies. Mais l’acheteur·se reçoit le code et les mêmes libertés.' },
      fermer: { r: 'non', pourquoi: 'Interdit : une version modifiée qu’on distribue doit rester entièrement sous GPL, avec son code source. C’est le copyleft.' },
      service: { r: 'oui', pourquoi: 'Permis : selon la GPL v3, faire interagir des gens avec le programme par le réseau, sans leur en donner de copie, n’est pas le « distribuer ».' },
    },
  },
  {
    cle: 'agpl',
    nom: 'GNU AGPL v3',
    famille: 'copyleft (avec obligation de réciprocité)',
    reponses: {
      copier: { r: 'condition', pourquoi: 'Comme la GPL : avec le code source et la licence.' },
      modifier: { r: 'oui', pourquoi: 'Permis, tant que personne d’autre ne l’utilise.' },
      vendre: { r: 'condition', pourquoi: 'Comme la GPL : permis, avec le code et les mêmes libertés.' },
      fermer: { r: 'non', pourquoi: 'Interdit, comme avec la GPL.' },
      service: { r: 'non', pourquoi: 'Interdit : c’est la différence avec la GPL. Son article 13 oblige à proposer le code de ta version modifiée à toutes les personnes qui l’utilisent par le réseau.' },
    },
  },
  {
    cle: 'aucune',
    nom: 'Aucune licence',
    famille: 'tous droits réservés',
    reponses: {
      copier: { r: 'non', pourquoi: 'Sans licence, le droit d’auteur réserve tout à l’auteur·rice. Une forge comme GitHub te laisse voir et copier le dépôt sur la plateforme, pas plus.' },
      modifier: { r: 'non', pourquoi: 'Personne ne t’a donné la permission d’utiliser ni de modifier ce code.' },
      vendre: { r: 'non', pourquoi: 'Interdit.' },
      fermer: { r: 'non', pourquoi: 'Interdit : tu n’as même pas le droit de distribuer une version.' },
      service: { r: 'non', pourquoi: 'Pas de permission d’utiliser, donc pas de service non plus.' },
    },
  },
];

/** Une couche de la pile : du bas (la petite brique) vers le haut. */
export interface Couche { cle: string; nom: string; role: string }
export interface EtapePile { texte: string; /** Couches mises en avant. */ actives: string[]; /** État de la brique du bas. */ brique: 'normale' | 'seule' | 'piegee' | 'retiree' | 'reparee'; /** Les couches au-dessus sont touchées. */ touche: boolean }
export interface Pile { cle: string; titre: string; couches: Couche[]; etapes: EtapePile[] }

export const PILES: Pile[] = [
  {
    cle: 'xz',
    titre: 'xz, 2024 : une porte dérobée',
    couches: [
      { cle: 'liblzma', nom: 'liblzma (xz)', role: 'compresse et décompresse des données' },
      { cle: 'libsystemd', nom: 'libsystemd', role: 'permet à un programme de parler au gestionnaire de services systemd' },
      { cle: 'sshd', nom: 'sshd (OpenSSH)', role: 'le serveur qui accepte les connexions à distance' },
      { cle: 'serveur', nom: 'Des serveurs Linux', role: 'que leurs administrateur·rices gèrent à distance' },
    ],
    etapes: [
      { texte: 'Tout en haut, des serveurs Linux. On s’y connecte à distance avec SSH : le programme sshd attend les connexions.', actives: ['serveur', 'sshd'], brique: 'normale', touche: false },
      { texte: 'OpenSSH n’utilise pas la bibliothèque de compression liblzma. Mais Debian et d’autres distributions le modifient pour qu’il prévienne systemd quand il est prêt : il charge alors libsystemd.', actives: ['sshd', 'libsystemd'], brique: 'normale', touche: false },
      { texte: 'Et libsystemd dépend de liblzma, la bibliothèque du projet xz. Une petite brique, tout en bas, que personne ne voit.', actives: ['libsystemd', 'liblzma'], brique: 'normale', touche: false },
      { texte: 'Cette brique, son mainteneur Lasse Collin la tient presque seul depuis des années : « un projet de loisir non rémunéré », écrit-il en 2022. Un contributeur nommé « Jia Tan » propose son aide, et gagne sa confiance.', actives: ['liblzma'], brique: 'seule', touche: false },
      { texte: 'Février-mars 2024 : les versions 5.6.0 et 5.6.1, publiées par « Jia Tan », contiennent une porte dérobée cachée. Par la chaîne des dépendances, elle atteint sshd : toute la pile est compromise.', actives: ['liblzma', 'libsystemd', 'sshd', 'serveur'], brique: 'piegee', touche: true },
      { texte: '29 mars 2024 : l’ingénieur Andres Freund remarque qu’une connexion SSH prend une demi-seconde de trop sur une version de test de Debian. Il remonte la piste et donne l’alerte. Les distributions reviennent à une version saine.', actives: ['liblzma'], brique: 'reparee', touche: false },
    ],
  },
  {
    cle: 'left-pad',
    titre: 'left-pad, 2016 : une brique retirée',
    couches: [
      { cle: 'left-pad', nom: 'left-pad', role: 'ajoute des caractères au début d’un texte (« remplir à gauche »)' },
      { cle: 'dependants', nom: 'Des paquets qui en dépendent', role: 'directement, ou par d’autres paquets' },
      { cle: 'outils', nom: 'Des outils de construction', role: 'qui assemblent les sites et les applications' },
      { cle: 'projets', nom: 'Des milliers de projets', role: 'sites et applications en JavaScript' },
    ],
    etapes: [
      { texte: 'En JavaScript, les projets réutilisent des milliers de petits paquets, téléchargés depuis le registre npm à chaque construction.', actives: ['projets', 'outils'], brique: 'normale', touche: false },
      { texte: 'Tout en bas, left-pad : une petite fonction qui ajoute des caractères au début d’un texte. Des paquets en dépendent, et d’autres dépendent de ceux-là.', actives: ['dependants', 'left-pad'], brique: 'normale', touche: false },
      { texte: 'Mars 2016 : à la suite d’un conflit sur le nom d’un autre de ses paquets, son auteur retire ses 273 paquets du registre, left-pad compris.', actives: ['left-pad'], brique: 'retiree', touche: false },
      { texte: 'Le mardi 22 mars, vers 14 h 30 (heure du Pacifique), npm observe des centaines d’échecs par minute : chaque projet qui dépend de left-pad, même de loin, ne se construit plus.', actives: ['left-pad', 'dependants', 'outils', 'projets'], brique: 'retiree', touche: true },
      { texte: 'Comme left-pad est libre, un autre développeur en republie une copie en dix minutes, puis npm remet en ligne l’ancienne version : la panne a duré deux heures et demie. npm annonce ensuite des changements pour limiter le retrait des paquets dont d’autres dépendent.', actives: ['left-pad'], brique: 'reparee', touche: false },
    ],
  },
];
