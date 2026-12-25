# Feuille de route

Principe : **sortir un module phare complet avant d'élargir.**

## Phase 0 — Fondations

- [x] Vision, liste des personnes, choix techniques
- [x] Squelette du site (Astro, statique) déployable sur cPanel
- [x] Charte graphique : palette, typographie, style d'illustration des « rouages » ([`CHARTE.md`](CHARTE.md))
- [x] Charte des sources et composant d'encart sources/date
- [x] Composants de base : bloc à niveaux 🟢🟡🔴 (`Niveaux`, `SelecteurNiveau`), terme de glossaire (`Terme`), étape (`Etape`)
- [x] Déploiement automatique vers cPanel (FTP) configuré

## Phase 1 — Module phare : « De l'Entrée à la page »

- [x] Scénario pas-à-pas (brouillon) : [`scenarios/entree-a-la-page.md`](scenarios/entree-a-la-page.md)
- [x] Vérification et sourçage des faits techniques du scénario
- [x] Relecture technique et grand public de la page et des animations (relecture assistée : 8 erreurs et 22 imprécisions techniques corrigées, 7 corrections et 19 améliorations de clarté, 13 termes ajoutés au glossaire)
- [x] Page du module avec frise des étapes et curseur de niveau : `/modules/entree-a-la-page/`
- [x] Animation « Les pots de peinture » (étape 4, échange de clés)
- [x] Animation « La question qui rebondit » (étape 1, DNS : trois situations)
- [x] Animation « Le voyage des paquets » (étape 5 : routes de secours, coupures, TTL et traceroute)
- [x] Animations des six autres scènes : barre d'adresse, box et NAT, poignée de main TCP, serveur et hôtes virtuels, compteur de requêtes (mesure en direct), affichage
- [x] Variante « serveur lointain » du voyage des paquets, par câble sous-marin (délai minimal sourcé)
- [x] Encarts « Qui décide ? » à chaque étape (ICANN, IETF, opérateurs…)
- [x] Encarts « Histoire » à chaque étape (CYCLADES, Feinler, Perlman…)
- [x] Glossaire : 34 premiers termes, page `/glossaire/`
- [x] Outils de relecture (24/12/2026) : ordre de priorité et temps estimé par module dans [`relecture/README.md`](relecture/README.md) (`npm run relecture:etat`), version à annoter aux paragraphes numérotés (`npm run relecture:texte`), page interne d'avancement `/relecture/`
- [ ] Relecture humaine finale (technique et grand public), une fois le site en ligne sur rouages.net
- [ ] Relever le dernier exemple réel : le certificat vu d'un navigateur (émetteur, dates ; impossible depuis le conteneur, dont le proxy présente son propre certificat). *Fait : `dig`, `curl -I`, protocole HTTP/2, `traceroute` (relevés du 24/11, des 25-26/11 et du 22/12/2026 ; `traceroute` relevé par l'équipe les 22 et 24 décembre 2026, voir [`sources/entree-a-la-page.md`](sources/entree-a-la-page.md))*
- [ ] **Lancement public** (liste de contrôle : [`LANCEMENT.md`](LANCEMENT.md))

## Phase 2 — Comment marche un ordinateur

- [x] Scénario en 8 étapes (`docs/scenarios/ordinateur.md`) et dossier de sources
- [x] Binaire et octet, transistor, portes logiques, additionneur
- [x] Mémoire (verrou et mémoire vive), horloge
- [x] Mini-processeur 4 bits pas-à-pas, programmable
- [x] Du langage humain aux bits (mini-processeur et RISC-V)
- [x] Glossaire : 8 termes ajoutés (bit, transistor, porte logique, processeur…)
- [ ] Relecture humaine finale

## Phase 3 — Qui décide (cartographie des acteurs)

- [x] **Gouvernance technique** *(`/modules/gouvernance-technique/`, relecture humaine à faire ; AFRINIC, roulement de clé 2026, FGI à suivre)* — couches et organisations, RFC (parcours, statuts), consensus approximatif et hum, qui participe, chaîne des adresses IP et registres régionaux, racine du DNS (13 identités, ~2 000 instances), modèles multipartite et intergouvernemental. Sources : [`sources/gouvernance-technique.md`](sources/gouvernance-technique.md)
- [x] **États et régulation** *(`/modules/etats-regulation/`, relecture humaine à faire ; omnibus RGPD, recours DPF, Iran et Russie à suivre)* — lois des données dans le monde, RGPD (droits, guichet unique, modèle de demande), DSA et DMA, AI Act et omnibus, neutralité du net, blocages (DNS, IP, SNI, DPI ; qui décide), coupures. Sources : [`sources/etats-regulation.md`](sources/etats-regulation.md)
- [x] Carte interactive des acteurs et des rapports de force *(`/institutions/#carte` : 22 acteurs, 32 liens sourcés — finance, nomme, contrôle, délègue, conseille, membre)*
- [x] Fiches institutions *(`/institutions/` : IETF, ISOC, IANA/PTI, ICANN, RIR, W3C, WHATWG, UIT, FGI, CEPD, CNIL, Arcom, Arcep, ANSSI, Afnic ; relecture humaine à faire). Sources : [`sources/institutions.md`](sources/institutions.md)*

## Phase 3 bis — Outils pour les cours

- [x] **Client et serveur** *(`/modules/client-serveur/`, relecture humaine à faire)* — qui demande et qui répond (schéma animé), ports (registre de l'IANA), lire une URL (RFC 3986), de l'URL au fichier (index, 301, 404, « .. »), FTP, FTPS et SFTP (ce que voit l'espion), conversation HTTP (codes, en-tête Host). Sources : [`sources/client-serveur.md`](sources/client-serveur.md)
- [x] **Se protéger** *(`/modules/se-proteger/`, relecture humaine à faire ; Chat Control et post-quantique à suivre)* — phrases de passe (entropie, force brute), fuites et k-anonymat, passkeys, hameçonnage (jeu), histoire du chiffrement (al-Kindi, Enigma, femmes de Bletchley, code talkers), Diffie-Hellman, ce que voit chacun (HTTPS, bout en bout), WannaCry et sauvegarde 3-2-1. Sources : [`sources/se-proteger.md`](sources/se-proteger.md)
- [x] **Compter en binaire, octal et hexadécimal** *(`/modules/bases/`, relecture humaine à faire)* — paquets de jetons, compteur à rouages dans quatre bases, conversions pas à pas, groupes de 3 et 4 bits (droits Unix, couleurs CSS)
- [x] **Adresses IP et masques** *(`/modules/adresses-ip/`, relecture humaine à faire)* — IPv4 en binaire, abréviation IPv6 (RFC 5952), masques en CIDR, décimal et binaire, réseau, diffusion, nombre de machines
- [x] **Découper un réseau en sous-réseaux** *(`/modules/sous-reseaux/`, relecture humaine à faire)* — parts égales (bits empruntés, alignement), plan VLSM pas à pas, exercices corrigés reproductibles (six types), IPv6 : /48, /56 et /64
- [x] **Linux : fichiers, droits, comptes et SSH** *(`/modules/linux/`, relecture humaine à faire)* — arborescence (FHS, hier(7)), chemins absolus et relatifs (terminal simulé), /etc/passwd et groupes, droits rwx sous toutes leurs écritures (ls -l, octal, binaire, chmod symbolique), qui peut faire quoi (une seule classe appliquée, root), sudo pas à pas, SSH (clés, known_hosts, authorized_keys), rebonds par un bastion (à la main ou ProxyJump). Sources : [`sources/linux.md`](sources/linux.md)
- Sources : [`sources/bases-ip.md`](sources/bases-ip.md)
- [x] **Labos** *(`/labos/`, depuis le 22/12/2026)* — chaque animation des modules seule sur sa page (`/labos/<module>-<ancre>/`), avec la consigne « À observer » de son étape, un bouton « Plein écran » pour le vidéoprojecteur et un lien vers l'étape ; liés depuis le Coin des profs, chaque fiche prof et le pied de page. Données et routes générées depuis les modules par `scripts/labos/generer.mjs` (une route par module, pour que chaque labo ne charge que le CSS de son module) ; `tests/unit/labos.test.ts` vérifie qu'elles sont à jour et que chaque animation a son labo. Les pages de labo ne sont pas indexées par Pagefind (seul `/labos/` l'est) : elles doubleraient les résultats des modules. Pistes : activités guidées par labo (questions, mini-défis), version imprimable de la consigne
- [x] **Parcours guidés** *(`/parcours/`, 25/12/2026)* — sept suites ordonnées de modules ou d'étapes (internet en une heure, IA sans mystère, se protéger, qui décide, cours de SNT, du transistor à la page web, les couches du réseau), une phrase par halte, durée mesurée au niveau 🟢 sur le site construit (`npm run parcours:temps`, après `npm run build` et à chaque nouveau module) ; bloc « Par où commencer ? » sur l'accueil, lien depuis le Coin des profs, bandeau « halte n sur N » sur un module ouvert depuis un parcours (`?parcours=<id>`, rien n'est stocké). Données : `src/data/parcours.ts` ; à ajouter : le parcours sur les couches du réseau ; version anglaise `/en/paths/`, calculée : un parcours y apparaît dès que tous ses modules sont traduits (`npm run parcours:temps:en`)
- [x] **Quiz « Par où commencer ? »** *(`/par-ou-commencer/`, 25/12/2026)* — cinq questions (motif, trois notions, goût du détail), sans score ni stockage : un ou deux parcours conseillés et un niveau de lecture, appliqué seulement sur clic ; sans JavaScript, tous les parcours avec leur public. Logique : `src/lib/orientation.ts` ; liens depuis l'accueil et `/parcours/`

## Phase 4 — Les histoires

- [x] Composant de frise filtrable (région, thème, pionnières) — `src/components/FriseHistoire.astro`, générique (types dans `src/lib/frise.ts`, données de chaque histoire dans `src/data/`)
- [x] Internet *(`/modules/histoire-internet/`, relecture humaine à faire)*
- [x] Informatique *(`/modules/histoire-informatique/`, relecture humaine à faire)*
- [x] IA *(`/modules/histoire-ia/`, relecture humaine à faire ; AI Act à suivre)*

## Phase 5 — L'IA

Une famille de modules, rangés **par but** (ce que l'IA fait pour nous), avec
un module transversal **par mécanisme** (comment elle le fait). La porte
d'entrée croise les deux dans une carte : chaque module indique ses
mécanismes, chaque mécanisme renvoie vers les buts où il sert.

```mermaid
flowchart TB
  E["L'IA, c'est quoi ?<br/>(porte d'entrée, carte buts × mécanismes)"] --> A["Comment apprend une machine<br/>(transversal)"]
  E --> B1[Les IA qui écrivent] & B2[qui voient] & B3[qui entendent et parlent] & B4[qui créent]
  E --> C1[qui classent] & C2[qui recommandent] & C3[qui prédisent] & C4[qui décident pour nous]
  E --> D1[qui cherchent et optimisent] & D2[qui jouent] & D3[qui agissent] & D4[qui surveillent] & D5[qu'on trompe exprès]
```

### Les IA qui écrivent (`/modules/ia-texte/`)

- [x] Scénario (`docs/scenarios/ia-texte.md`), 7 étapes depuis le déplacement du neurone et de la descente de gradient, et dossier de sources (`docs/sources/ia-mecanismes.md`)
- [x] Mini-modèle dans le navigateur (`src/lib/minilm.ts`) : n-gramme, BPE, softmax et température, perceptron
- [x] Mot suivant, tokens, plongements, neurone, descente de gradient, attention, température, chaîne de fabrication
- [x] Glossaire : 10 termes (token, plongement, attention, transformeur, hallucination…)
- [ ] Relecture humaine finale
- [x] Vérifier sur EUR-Lex la référence du règlement « Omnibus IA » : règlement (UE) 2026/1744 du 8 juillet 2026 (JO du 24.7.2026), obligations à haut risque de l'annexe III au 2 décembre 2027 (voir `docs/sources/ia-classer.md`, § 8)

### Page d'entrée

- [x] Page `/ia/` : introduction, parcours conseillé, modules par but (générés depuis `src/lib/carte-ia.ts`) ; une seule carte « L'IA » sur l'accueil et un lien dans le menu

### À venir (ordre prévu)

- [x] **L'IA, c'est quoi ?** (`/modules/ia/`, relecture humaine à faire) — définitions (et pourquoi elles changent), IA à règles et IA qui apprend, trois façons d'apprendre, carte buts × mécanismes, hivers et printemps de l'IA, idée reçue « tout est de l'IA »
- [x] **Comment apprend une machine** *(transversal, `/modules/apprendre/`, relecture humaine à faire)* — neurone et descente de gradient (déplacés depuis « Les IA qui écrivent »), données d'entraînement et de test, sur-apprentissage, apprentissage supervisé, non supervisé, par renforcement
- [x] **Les IA qui classent** *(`/modules/ia-classer/`, relecture humaine à faire)* — spam, diagnostic, tri de CV : Bayes naïf (un filtre anti-spam qu'on entraîne soi-même), arbres de décision, plus proches voisins
- [x] **Les IA qui cherchent et optimisent** *(`/modules/ia-chercher/`, relecture humaine à faire)* — GPS, tournées, emplois du temps : recherche A* ; IA inspirées de la nature : algorithmes génétiques, colonies de fourmis, essaims
- [x] **Les IA qui voient** *(`/modules/ia-voir/`, relecture humaine à faire)* — images en nombres, convolutions (Fukushima, LeCun), ImageNet, reconnaissance faciale et biais
- [x] **Les IA qui entendent et parlent** *(`/modules/ia-entendre/`, relecture humaine à faire)* — reconnaissance vocale, synthèse de la voix, sous-titres automatiques
- [x] **Les IA qui créent** *(`/modules/ia-creer/`, relecture humaine à faire ; état des procès à mettre à jour)* — images (diffusion : le débruitage), musique ; droit d'auteur
- [x] **Les IA qui recommandent** *(`/modules/ia-recommander/`, relecture humaine à faire ; procédures européennes à suivre)* — fil d'actualité, vidéos, achats : filtrage collaboratif (reprend le module « Les algorithmes du quotidien » prévu dans la vision)
- [x] **Les IA qui prédisent** *(`/modules/ia-predire/`, relecture humaine à faire ; cadre légal de la police prédictive à suivre)* — météo, consommation, police prédictive : séries temporelles, corrélation et causalité
- [x] **Les IA qui décident pour nous** *(`/modules/ia-decident/`, relecture humaine à faire ; recours contre l'algorithme de la CNAF à suivre)* — crédit, aides sociales, justice : boîte noire ou modèle explicable (réseaux bayésiens, arbres, systèmes experts), droit à l'explication, biais
- [x] **Les IA qui jouent** *(`/modules/ia-jouent/`, relecture humaine à faire)* — recherche dans l'arbre des coups (Deep Blue), apprentissage par renforcement (AlphaGo)
- [x] **Les IA qui agissent** *(`/modules/ia-agir/`, relecture humaine à faire ; robotaxis et armes autonomes à suivre)* — robots, voitures autonomes : perception, planification, renforcement
- [x] **Les IA qui surveillent** *(`/modules/ia-surveiller/`, relecture humaine à faire ; cadre légal de la vidéosurveillance algorithmique à suivre)* — détection de fraude, vidéosurveillance algorithmique ; cadre légal
- [x] **Les IA qu'on trompe exprès** *(`/modules/ia-trompe/`, relecture humaine à faire)* — images piégées, attaques par instructions cachées (*prompt injection*), empoisonnement des données

## Phase 5 bis — Recommander (avec ou sans IA)

- [x] Page d'entrée `/recommandation/` et carte sur l'accueil ; dossier de sources [`sources/recommander-sans-ia.md`](sources/recommander-sans-ia.md)
- [x] **Avant les algorithmes** *(`/modules/avant-algorithmes/`, relecture humaine à faire)* — bibliothécaires et classifications (Dewey et ses biais, Ranganathan), Guide Michelin, hit-parades (Billboard, Oricon), payola, clubs de livres
- [x] **Classer par les notes** *(`/modules/classer-notes/`, relecture humaine à faire ; règles sur les faux avis à suivre)* — moyenne trompeuse, borne de Wilson, moyenne bayésienne (IMDb), tri « tendance » (Reddit, Hacker News), avis en J, faux avis et droit
- [x] **PageRank : les liens comme des votes** *(`/modules/pagerank/`, relecture humaine à faire ; procédures de concurrence à suivre)* — surfeur aléatoire, ancêtres (Katz, Pinski et Narin, Garfield, RankDex de Robin Li, HITS), fermes de liens, procédures antitrust (à dater)
- [x] **Les IA qui recommandent** (voir phase 5)

## Phase 5 ter — L'intelligence collective (avec ou sans IA)

- [x] Page d'entrée `/intelligence-collective/` et carte sur l'accueil ; dossier de sources [`sources/intelligence-collective.md`](sources/intelligence-collective.md)
- [x] **La sagesse des foules** *(`/modules/sagesse-des-foules/`, relecture humaine à faire)* — le bœuf de Galton (chiffres corrigés par Wallis), théorème du jury de Condorcet, cascades informationnelles, influence sociale (Lorenz et al.)
- [x] **Construire ensemble** *(`/modules/construire-ensemble/`, relecture humaine à faire)* — GNU et Linux, Wikipédia (écart de genre), OpenStreetMap et Haïti, Galaxy Zoo, Foldit, Ushahidi, Common Voice, Masakhane, Elinor Ostrom
- [x] **Délibérer avec des algorithmes** *(`/modules/deliberer/`, relecture humaine à faire)* — Polis et vTaiwan, Community Notes (algorithme de « pont », études divergentes, à dater), conventions citoyennes, Porto Alegre
- [x] **L'IA, fruit d'une intelligence collective** *(`/modules/ia-collective/`, relecture humaine à faire)* — données du web, reCAPTCHA, annotation et travail invisible, retours humains (RLHF), IA d'aide à la délibération

## Phase 5 quater — Penser la technique (expériences de pensée et philosophie)

Les grandes questions sur l'IA, la technique, les télécommunications et
internet, à partir d'expériences de pensée qu'on manipule : chaque module
propose une animation (un petit monde où l'expérience se joue), puis les
objections et les réponses. Toutes les positions présentées ; attributions
vérifiées (pas de « premier·e » ni d'auteur unique sans source) ; penseuses et
pensées non occidentales mises en avant. Dates et attributions ci-dessous à
vérifier lors de la recherche.

- [x] Page d'entrée `/penser-la-technique/` et carte sur l'accueil ; dossier de sources [`sources/penser-la-technique.md`](sources/penser-la-technique.md)
- [x] **Les objectifs mal posés** *(`/modules/objectifs-mal-poses/`, relecture humaine à faire)* — le roi Midas et l'apprenti sorcier, le maximiseur de trombones (Bostrom), la loi de Goodhart, des cas réels d'IA qui « trichent » sur un objectif mal formulé ; débat sur le risque existentiel face aux torts actuels (toutes les positions). Animation : un optimiseur dans un petit monde, avec un objectif à corriger
- [x] **Une machine peut-elle penser ?** *(`/modules/machine-pense/`, relecture humaine à faire)* — le jeu de l'imitation de Turing (1950) et « l'objection de Lady Lovelace », la chambre chinoise (Searle, 1980), l'effet ELIZA (Weizenbaum), les « perroquets stochastiques » (Bender, Gebru et al., 2021). Animation : une chambre chinoise qui répond avec un livre de règles
- [x] **Les choix moraux** *(`/modules/choix-moraux/`, relecture humaine à faire)* — le dilemme du tramway (Philippa Foot, Judith Jarvis Thomson), Moral Machine et ses limites, le voile d'ignorance (Rawls) appliqué aux algorithmes. Animation : tes choix comparés à ceux de Moral Machine
- [x] **La technique est-elle neutre ?** *(`/modules/technique-neutre/`, relecture humaine à faire ; Collingridge et McLuhan ajoutés en complément)* — lois de Kranzberg, « Les artefacts font-ils de la politique ? » (Winner, et la controverse sur les ponts de Moses), « Code is law » (Lessig) contre la Déclaration d'indépendance du cyberespace (Barlow), dilemme de Collingridge, « Le médium est le message » (McLuhan), paradoxe de Jevons. Animations : Jevons (plus d'efficacité, plus de consommation), Collingridge (trop tôt pour savoir, trop tard pour changer)
- [x] **Surveillance et vie privée** *(`/modules/surveillance-vie-privee/`, relecture humaine à faire)* — le panoptique (Bentham, Foucault), « Je n'ai rien à cacher » et ses réfutations ; lien avec « Les IA qui surveillent »
- [x] **Des regards venus d'ailleurs** *(`/modules/regards-ailleurs/`, relecture humaine à faire)* — éthique ubuntu et IA, « cosmotechnique » (Yuk Hui), protocoles autochtones pour l'IA, critiques de Ruha Benjamin et Kate Crawford

## En parallèle — Jeux et idées reçues

- [x] Terminus : lien vers l'original du MIT
- [x] Terminus : prototype français jouable (`ls`, `cd`, `pwd`, `cat`, `mv`, `ls -a`, Tab, historique)
- [x] Terminus : moteur à chapitres (`src/scripts/terminus/`), scénario `docs/scenarios/terminus.md`
- [x] Terminus : chapitre 1 « L'Éveil » (`ls`, `cd`, `pwd`, `cat`/`less`, `ls -a`, `mv` pour déplacer et renommer)
- [x] Terminus : chapitre 2 « Le Bourg » (`grep`, `touch`, `cp`, `mkdir`, `rm`, jokers `*`)
- [x] Terminus : sauvegarde de la progression dans le navigateur (par chapitre)
- [x] Terminus : chapitre 3 « La Racine » (`ls -l`, `chmod`, `whoami`, `sudo`, permissions) — fin de l'histoire de l'Effaceur
- [x] Terminus : moteur avec tubes `|`, redirections `>` `>>`, guillemets, sortie d'erreur séparée
- [x] Terminus : histoire « Le Datacenter » (`head`, `tail`, `wc`, `cut`, `sort`, `uniq`, `tee`, `ps`, `kill`, `systemctl`)
- [x] Terminus : histoire « Le Paquet perdu » (`ping`, `dig`, `traceroute`, `curl`)
- [x] Terminus : histoire « La Machine à remonter le temps » (`git`)
- [x] Terminus : histoire « Les Archives » (`du`, `df`, `find`, `tar`)
- [x] ~~Terminus : suites possibles~~ — déplacé dans le dépôt de Quêtes de Sysadmin (feuille de route du jeu)
- [x] Idées reçues : 16 fiches « Vrai ou faux ? » *(`/vrai-ou-faux/`, relecture humaine à faire ; ajoutées le 6 novembre 2026 : navigation privée, cloud dématérialisé, fichier supprimé, mails, streaming, Agbogbloshie)*
- [x] Page `/jeux/` : jeux pour apprendre, classés par thème (74 jeux vérifiés les 17, 24 et 25 octobre 2026, filtres « en français », « gratuits », « sans compte ») ; à revérifier régulièrement
- [x] Terminus devient un projet séparé, « Quêtes de Sysadmin » (dépôt `Rouages-du-net/quetes-de-sysadmin`, site sysadmin.rouages.net) ; la page `/jeux/quetes-de-sysadmin/` l'intégrait sans copier son code (depuis le 22/12/2026, elle renvoie vers le site du jeu), `/jeux/terminus/` y redirige, et la progression des joueur·ses est gardée (clé `rouages-terminus`)

## Ensuite

- [x] **Index et recherche des notions** *(`/notions/` et `/recherche/`, avec Pagefind)* : retrouver une notion (« masque », « rétropropagation », « Enigma »…) parmi tous les modules. Pistes : un index généré au build à partir du glossaire, des titres d'étapes et des frises ; une recherche côté navigateur, sans service tiers (par exemple Pagefind, servi par le site lui-même) ; une page « Index » alphabétique lisible sans JavaScript
- [x] **La matérialité du numérique** *(`/modules/materialite/`, relecture humaine à faire ; chiffres à mettre à jour chaque année)* — câbles, centres de données, électricité et eau, métaux, ordres de grandeur et leurs périmètres, déchets
- Sécurité & vie privée
- [x] Le dark net : routage en oignon, `.onion`, usages et limites *(`/modules/dark-net/`, relecture humaine à faire ; chiffres de Tor Metrics à dater à chaque mise à jour)*
- [x] **Savoirs : à qui appartient la connaissance ?** *(`/modules/savoirs/`, relecture humaine à faire ; procédure de Delhi et procès IA à suivre)* — voyage d'un article et qui paie, couleurs de l'accès ouvert, calculateur de l'article 30, SciELO, Redalyc, AmeliCA, AJOL, ONOS, Sci-Hub, bibliothèques de l'ombre et IA, communs et Women in Red. Sources : [`sources/savoirs.md`](sources/savoirs.md)
- [x] **Entreprises et économie du net** *(`/modules/economie/`, relecture humaine à faire ; FTC c. Meta et c. Amazon, désignation du cloud au DMA à suivre)* — qui paie les tuyaux (transit, peering), le cloud, une enchère publicitaire en 120 ms, d'où vient l'argent, gratuité et marchés à deux faces, monopoles et régulateurs, entreprises qui écrivent les normes (QUIC, Manifest V3) et infrastructures publiques (Pix, UPI). Sources : [`sources/economie.md`](sources/economie.md)
- **Assistant de lecture dans le navigateur (expérimental)** — idée vue sur le cours de Valentin Brosseau (cours.brosseau.ovh, script `reformulation/main.js` : reformuler ou résumer une sélection, discuter de la page visible, avec Gemini Nano intégré à Chrome ou WebLLM et Gemma 2 2B / Qwen3 1,7B). Réserves : petits modèles qui inventent (incompatible avec « tout est sourcé » si la réponse n'est pas encadrée), poids de 1 à 2 Go servis par un tiers (Hugging Face, CDN) ou à héberger nous-mêmes, WebGPU absent de nombreux appareils d'élèves. Plan proposé : (1) « question au cours » sans IA générative : passages retrouvés (Pagefind, puis petit modèle d'*embeddings* hébergé par le site) avec leurs liens ; (2) option « Reformuler ce passage » avec l'IA intégrée au navigateur quand elle existe, réponse affichée à côté du texte d'origine et signalée comme telle ; (3) démonstration de recherche augmentée (RAG) dans « Les IA qui écrivent »
- **Version anglaise** *(commencée le 22 décembre 2026 : `/en/`, module pilote `/en/modules/entree-a-la-page/`, `/en/glossary/`, `/en/search/` ; deuxième module le 24 décembre 2026 : `/en/modules/ordinateur/`, avec ses huit animations et le mini-processeur bilingues ; méthode dans [`TRADUCTION.md`](TRADUCTION.md))* — suite : relecture des deux traductions par une personne anglophone, puis traduire d'autres modules (Client et serveur, Adresses IP, Le dark net…), un par un, avec leurs animations
