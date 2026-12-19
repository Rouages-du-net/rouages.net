# Relecture : Page d'accueil (`/`)

- Page : `src/pages/index.astro` (cartes : tableau `sections`)
- Composants / animations : `src/components/Accueil.astro` (promesse, trois « portes », scène SVG décorative : un paquet qui voyage trois fois, rouages qui tournent au clic, clin d'œil caché de `src/scripts/clins.ts`) ; `src/components/Cartes.astro` (grille de cartes)
- Dossier de sources : aucun dossier propre ; chaque carte résume un module ou une rubrique, à comparer avec sa page et sa grille (`docs/relecture/<slug>.md`, `institutions.md`, `vrai-ou-faux.md`, `page-ia.md`, `page-recommandation.md`, `page-intelligence-collective.md`, `page-penser-la-technique.md`) ; jeux : `docs/sources/jeux.md` et `src/data/jeux.ts`
- Date de vérification affichée : aucune (pas de `<MiseAJour>` ni de `<Sources>` sur l'accueil)
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

L'accueil n'est pas un module : pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### En-tête (`Accueil.astro`)

- [ ] **F1** · promesse : « Ici, on démonte la machine rouage par rouage, avec les vraies commandes, les vraies sources, et des animations à manipuler » · source : ensemble des modules (commandes Linux et réseau réelles, blocs `<Sources>`) → à vérifier
- [ ] **F2** · porte « Je découvre — du clic à la page » → `/modules/entree-a-la-page/` · source : module *De l'Entrée à la page* → à vérifier
- [ ] **F3** · porte « Je prépare un cours — IP, Linux, binaire… » → ancre `#g-les-bases-techniques` de l'accueil · source : groupe « Les bases techniques » (voir V3) → à vérifier
- [ ] **F4** · porte « L'IA m'intrigue — sans magie » → `/ia/` · source : page d'entrée *L'IA* → à vérifier

### Comment ça marche — Les bases techniques

- [ ] **F5** · intro du groupe : « Les notions à maîtriser avant le reste, avec des exercices pour les cours » · source : les six modules (seul *Sous-réseaux* a une étape « Exercices corrigés » ; tous ont le « Teste-toi » de trois questions) → à vérifier (voir V4)
- [ ] **F6** · *L'ordinateur* : « Du transistor au programme, pas à pas » · source : `ordinateur.astro` ; grille `ordinateur.md` → à vérifier
- [ ] **F7** · *Binaire, octal, hexadécimal* : « Compter par paquets, faire tourner des roues, passer d'une base à l'autre » · source : `bases.astro` ; grille `bases.md` → à vérifier
- [ ] **F8** · *Adresses IP et masques* : « IPv4 en binaire, IPv6 en hexadécimal, et les masques sous leurs trois formes : /24, 255.255.255.0, 11111111… » · source : `adresses-ip.astro` ; grille `adresses-ip.md` → à vérifier
- [ ] **F9** · *Découper en sous-réseaux* : « Parts égales, plan d'adressage à la bonne taille (VLSM), exercices corrigés, et IPv6 » · source : `sous-reseaux.astro` ; grille `sous-reseaux.md` → à vérifier
- [ ] **F10** · *Client et serveur* : « Qui demande, qui répond : ports, URL et fichiers, HTTP et HTTPS, FTP, FTPS et SFTP » · source : `client-serveur.astro` ; grille `client-serveur.md` → à vérifier
- [ ] **F11** · *Linux : fichiers, droits, SSH* : « L'arborescence et ses dossiers, chemins, comptes et groupes, droits rwx (ls -l, 750, chmod), root et sudo, SSH et rebonds par un bastion » · source : `linux.astro` ; grille `linux.md` → à vérifier

### Comment ça marche — Internet au quotidien

- [ ] **F12** · *De l'Entrée à la page* : « Ce qui se passe quand on tape une adresse : DNS, TLS, BGP, câbles, serveurs » · source : `entree-a-la-page.astro` ; grille `entree-a-la-page.md` → à vérifier
- [ ] **F13** · *Se protéger* : « Mots de passe et phrases de passe, double authentification, arnaques, chiffrement d'al-Kindi à Signal, mises à jour et sauvegardes » · source : `se-proteger.astro` (al-Kindi, vers 850, analyse des fréquences) ; grille `se-proteger.md` → à vérifier (voir V6)
- [ ] **F14** · *La matérialité* : « Câbles sous-marins, centres de données, électricité, eau, métaux, déchets : ce que pèse vraiment le numérique » · source : `materialite.astro` ; grille `materialite.md` → à vérifier
- [ ] **F15** · *Le dark net* : « Ce que c'est vraiment, comment Tor fonctionne, qui l'utilise et pourquoi » · source : `dark-net.astro` ; grille `dark-net.md` → à vérifier

### Comment ça marche — Intelligence artificielle

- [ ] **F16** · *L'IA* : « Ce qu'on appelle intelligence artificielle, comment une machine apprend, et ce que font vraiment les IA qui écrivent, voient, classent ou cherchent » · source : `/ia/` ; grille `page-ia.md` → à vérifier
- [ ] **F17** · *Recommander* : « Des bibliothécaires aux IA : qui choisit ce qu'on te conseille, et comment. Notes, PageRank, filtrage collaboratif » · source : `/recommandation/` ; grille `page-recommandation.md` → à vérifier
- [ ] **F18** · *L'intelligence collective* : « Quand un groupe en sait plus que chacun de ses membres, et quand il se trompe ensemble. Avec ou sans IA » · source : `/intelligence-collective/` ; grille `page-intelligence-collective.md` → à vérifier
- [ ] **F19** · *Penser la technique* : « Expériences de pensée sur l'IA et la technique : des objectifs mal posés aux machines qui pensent. À manipuler, objections comprises » · source : `/penser-la-technique/` ; grille `page-penser-la-technique.md` → à vérifier

### Qui décide

- [ ] **F20** · *Les institutions* : « Fiches de l'IETF, l'ICANN, du W3C, des registres, de l'UIT, de la CNIL, de l'Arcom… et carte de qui finance, nomme ou contrôle qui » · source : `src/data/institutions.ts` (`FICHES`, `LIENS`) ; grille `institutions.md` → à vérifier
- [ ] **F21** · *Gouvernance technique* : « IETF, W3C, ICANN, registres régionaux, serveurs racine, ONU : qui écrit les règles du réseau, et comment ? » · source : `gouvernance-technique.astro` ; grille `gouvernance-technique.md` → à vérifier
- [ ] **F22** · *États et régulation* : « RGPD, DSA, AI Act, neutralité du net, blocages et coupures d'internet » · source : `etats-regulation.astro` ; grille `etats-regulation.md` → à vérifier
- [ ] **F23** · *Entreprises et économie* : « Qui paie les câbles, le cloud, une pub vendue aux enchères en 120 ms, d'où vient l'argent de Google, Meta et Amazon, monopoles et régulateurs » · source : `economie.astro`, étape « Une pub en 120 ms » ; grille `economie.md` → à vérifier (voir V5)
- [ ] **F24** · *Savoirs* : « Qui paie la recherche et sa lecture, l'accès ouvert, le savoir vu du Sud, Sci-Hub, les bibliothèques de l'ombre et l'IA » · source : `savoirs.astro` ; grille `savoirs.md` → à vérifier

### Histoires

- [ ] **F25** · *L'informatique* : « Une histoire mondiale, avec celles et ceux qu'on a oubliés » · source : `histoire-informatique.astro` ; grille `histoire-informatique.md` → à vérifier
- [ ] **F26** · *Internet* : « De CYCLADES et ARPANET au web et au Minitel » · source : `histoire-internet.astro` ; grille `histoire-internet.md` → à vérifier
- [ ] **F27** · *L'IA* : « Des automates d'Alexandrie à ChatGPT, de Moscou à Johannesburg » · source : `histoire-ia.astro` (Héron d'Alexandrie ; Moscou, Johannesburg) ; grille `histoire-ia.md` → à vérifier

### Idées reçues et jeux

- [ ] **F28** · *Vrai ou faux ?* : trois idées citées (« Le dark net, c'est 90 % d'internet », « l'IA comprend ce qu'elle dit », « la navigation privée rend anonyme ») et « Seize idées reçues vérifiées, sources à l'appui » · source : `src/data/vrai-ou-faux.ts` (16 fiches au 18 décembre 2026) ; grille `vrai-ou-faux.md` → à vérifier (compte codé en dur, voir V2)
- [ ] **F29** · *Quêtes de Sysadmin* : « Cinq histoires pour apprendre la ligne de commande et l'administration système Linux, directement dans le navigateur » · source : `src/pages/jeux/quetes-de-sysadmin/index.astro` (« Cinq histoires indépendantes ») ; dépôt du jeu (projet frère) → à vérifier
- [ ] **F30** · *Jeux pour apprendre* : « Près de 70 jeux classés par thème (ligne de commande, programmation, réseaux, sécurité, IA, désinformation…), avec ce qu'il faut savoir avant de jouer » · source : `src/data/jeux.ts` (73 jeux dans 11 thèmes au 18 décembre 2026, compte affiché par `/jeux/`) → à vérifier (voir V1)

## 2. Points de vigilance

- [ ] **V1** · « Près de 70 jeux » : `src/data/jeux.ts` en compte 73 (somme de `THEMES[].jeux`, le nombre que la page `/jeux/` affiche). « Près de 70 » se dit d'un nombre un peu inférieur à 70. → À trancher : écrire « Plus de 70 jeux », ou calculer le nombre à la compilation comme le fait `/jeux/`. → Corrigé le 18/12/2026 : « Plus de 70 jeux », calculé à la compilation depuis `src/data/jeux.ts` (dizaine inférieure).
- [ ] **V2** · Comptes codés en dur sur l'accueil (« Seize idées reçues », « Cinq histoires ») : justes au 18 décembre 2026, mais ils ne suivent pas les données. → À trancher : les calculer (`FICHES.length`) ou garder et y penser à chaque ajout. → Corrigé le 18/12/2026 : le nombre d’idées reçues est calculé (`FICHES.length`) ; « Cinq histoires » (Quêtes de Sysadmin, projet séparé) reste écrit à la main.
- [ ] **V3** · La porte « Je prépare un cours » mène au groupe « Les bases techniques » de l'accueil, alors que le **Coin des profs** (`/profs/`, durées, programmes, questions) n'est lié que dans le pied de page commun à toutes les pages. → À trancher : faire pointer la porte vers `/profs/` (ou ajouter une carte « Coin des profs »). → Corrigé le 18/12/2026 : la porte mène à `/profs/` (« Durées, programmes, questions »).
- [ ] **V4** · « avec des exercices pour les cours » (groupe *Les bases techniques*) : seul *Sous-réseaux* a des exercices corrigés ; les autres ont le « Teste-toi » de fin de module (trois questions), commun à tous les modules. Formulation à garder ?
- [ ] **V5** · « une pub vendue aux enchères en 120 ms » : dans le module, 120 ms est la durée de l'exemple animé (la fiche prof dit « 120 ms dans l'exemple ») ; la carte la présente comme un fait. Vérifier que le module source bien un ordre de grandeur de ce type.
- [ ] **V6** · « chiffrement d'al-Kindi à Signal » : al-Kindi est connu pour le plus ancien traité connu de **cryptanalyse** (casser un chiffre par les fréquences), pas pour un chiffrement ; le module le dit bien. Formulation de la carte acceptable (« histoire du chiffrement ») ?
- [ ] **V7** · Le groupe « Intelligence artificielle » contient *L'intelligence collective* (foules, communs, délibération) et *Penser la technique* (surveillance, regards non occidentaux), qui ne parlent pas que d'IA. Titre du groupe à garder ?
- [ ] **V8** · Pas de date de vérification ni de sources sur l'accueil : normal pour une page de navigation, à confirmer (`docs/SOURCES.md` demande les sources « pour chaque page » qui publie des faits ; l'accueil n'en publie que par résumé).
- [ ] **V9** · Couverture : les 45 modules sont joignables depuis l'accueil, directement ou par une page d'entrée (`/ia/`, `/recommandation/`, `/intelligence-collective/`, `/penser-la-technique/`) ; vérifié dans le dépôt le 18 décembre 2026. À revérifier à chaque nouveau module.

## 3. Simplifications à valider

- [ ] **S1** · Chaque carte résume un module en une ou deux phrases, en listant des mots-clés ; vérifier qu'aucune n'annonce un contenu absent du module.
- [ ] **S2** · *Internet* : « De CYCLADES et ARPANET au web et au Minitel » ne suit pas l'ordre chronologique (Minitel 1980, web 1989-1991) ; c'est une liste, pas une frise.

## 4. Animations / interactions

- [ ] **A1** · Scène SVG de l'en-tête (`aria-hidden="true"`, décorative, son contenu est dit par la promesse) : le paquet parcourt le fil trois fois (`repeatCount="3"`, pas de boucle infinie), puis s'arrête. Avec `prefers-reduced-motion: reduce`, le paquet est masqué (`display: none`) et les rouages ne tournent pas au clic (`emballer` sort tout de suite). Vérifier les deux.
- [ ] **A2** · Clin d'œil : trois clics sur la scène (ou sur le logo depuis l'accueil) font tourner les rouages et affichent un secret (`SECRET_RFC`, `src/scripts/clins.ts`). La scène n'est pas atteignable au clavier : acceptable pour un bonus décoratif ? Vérifier que le secret affiché est juste : « Le 1ᵉʳ avril 1998, la RFC 2324 décrit un protocole pour piloter des cafetières… « 418 I'm a teapot » » (RFC 2324, à ouvrir).
- [ ] **A3** · Cartes : toute la carte est cliquable (pseudo-élément du lien de titre), le focus clavier est rendu par l'ombre de la carte (`:focus-within`), le lien a `outline: none`. Vérifier que le focus reste visible dans les deux thèmes et que les badges « ▶ Ouvrir » ne sont pas lus comme des liens séparés.
- [ ] **A4** · Sans JavaScript : tout le contenu est statique ; seuls l'animation au clic et le clin d'œil disparaissent. Vérifier à 375 px (portes en colonne, scène SVG, cartes) et l'absence d'erreur console.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts` : l'accueil n'a pas de bandeau « en construction »).
