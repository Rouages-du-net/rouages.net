# Décisions à prendre sur les grilles de relecture

État au 1ᵉʳ décembre 2026 : 116 lignes « → À trancher » des grilles, regroupées
ici en 105 décisions (D1 à D105 ; les doublons sont fusionnés). Le 5 décembre 2026,
14 points des fiches « Vrai ou faux ? » et institutions s'y ajoutent (D106 à D119).

**Comment répondre.** Chaque point porte un numéro D et une recommandation.
Réponds en bloc, par exemple : « tout OK sauf D12 (non), D40 (autre : …) ».
« OK » veut dire : appliquer la recommandation, puis cocher la case dans la grille.

**État au 20 décembre 2026.** Toutes les recommandations ont été acceptées le
20 décembre 2026 et appliquées, sauf quatre vérifications à faire soi-même dans
un navigateur : **D47** (Légifrance, article L. 132-2), **D49** (avis HHS du
*Surgeon General*), **D55** (Panorama ANSSI 2025 : « recensées » ou « traitées »,
part des TPE, PME et ETI) et **D56** (rôle du tribunal, FTC c. Amazon). Chaque
ligne concernée des grilles porte « → Décidé le 20/12/2026 (Dn) ». Les cases
restent à cocher par la personne qui relit. Les points qui attendent des
documents (section 8) sont listés dans
[`docs/sources/documents-a-fournir.md`](../sources/documents-a-fournir.md).

Les sections vont du plus simple (garder tel quel) au plus délicat. Les points
de la dernière section attendent des documents : on y reviendra quand ils
seront là.

## 1. Formulation prudente à garder

Faits généraux sans source primaire lue, déjà écrits prudemment.

- **D1** · [client-serveur F4](client-serveur.md) : définition du pair à pair (« chaque machine est client et serveur ») sans source. **Recommandation** : garder ; définition d'usage, sans enjeu.
- **D2** · [client-serveur F30](client-serveur.md) : « un chemin peut déclencher un programme (PHP, Python, Node…) » sans source. **Recommandation** : garder ; fait général vérifiable par tout·e développeur·se.
- **D3** · [client-serveur F38](client-serveur.md), [S9](client-serveur.md) : « un accès SSH ou SFTP voit tout ce que le compte a le droit de lire » sans source, et sans parler de jailshell ni de chroot. **Recommandation** : garder ; la phrase reste juste grâce à « ce que le compte a le droit de lire ».
- **D4** · [client-serveur S7](client-serveur.md) : « `www` est un lien symbolique vers `public_html` » n'est pas dans la doc cPanel lue. **Recommandation** : garder « aussi appelé www », qui est exact sans entrer dans le détail.
- **D5** · [client-serveur A1](client-serveur.md) : ajouter qu'un pare-feu laisserait la demande sans réponse (au lieu de « connexion refusée ») ? **Recommandation** : ne pas l'ajouter ; non sourcé, et la scène montre un serveur arrêté, pas un pare-feu.
- **D6** · [dark-net V1](dark-net.md) : les pics d'utilisateur·rices de Tor ne sont pas expliqués. **Recommandation** : garder ; la page les signale sans les interpréter, c'est ce qu'il faut sans source.
- **D7** · [economie V2](economie.md) : la ligne du bilan « annonceurs, donateur·rices ou argent public » reste générale. **Recommandation** : garder ; l'étape elle-même a été reformulée (Pix comme infrastructure publique).
- **D8** · [economie V5](economie.md) : SecNumCloud, décret n° 2026-272 connu seulement par la presse. **Recommandation** : garder la formulation générale (« certaines données publiques particulièrement sensibles ») ; elle ne dépend d'aucun détail du décret.
- **D9** · [entree-a-la-page F8](entree-a-la-page.md) : cache du navigateur et du système, résolveur « souvent celui du FAI » sans source primaire. **Recommandation** : garder ; « souvent » couvre les cas où la box indique un autre résolveur.
- **D10** · [entree-a-la-page F85](entree-a-la-page.md), [V19](entree-a-la-page.md), [S1](entree-a-la-page.md) : durées des étapes (« ~0 à 200 ms »…) et « environ une seconde » sans source. **Recommandation** : les accepter comme estimations ; la note « ordres de grandeur » le dit déjà.
- **D11** · [ia-entendre F9](ia-entendre.md) : « voix âgées » et « troubles de la parole » sans source dédiée. **Recommandation** : garder ; cohérent avec Koenecke (2020) et formulé comme tendance.
- **D12** · [ia-jouent F20](ia-jouent.md) : « le bluff d'une IA est une stratégie mixte, sans intention de tromper » sans source. **Recommandation** : garder ; c'est une lecture prudente, présentée comme telle.
- **D13** · [ia-predire F10](ia-predire.md) : « comparer à une méthode naïve » sans source. **Recommandation** : garder ; bonne pratique standard (un manuel de prévision serait un plus, pas une nécessité).
- **D14** · [ia-recommander F25](ia-recommander.md) : l'historique YouTube n'a pas de source dans `<Sources>`. **Recommandation** : garder sans source ; c'est une fonction visible dans l'interface.
- **D15** · [linux F19](linux.md) : l'invite `alice@machine:~/cours$` (celle de Debian et Ubuntu) n'est pas sourcée. **Recommandation** : garder ; chacun·e peut la voir dans son terminal.
- **D16** · [linux F29](linux.md) : « UID à partir de 1000 sous Debian, Ubuntu ou Fedora » : seuls login.defs(5) et Ubuntu sont sourcés. **Recommandation** : garder ; c'est la valeur par défaut documentée.
- **D17** · [linux F55](linux.md) : « `su` demande le mot de passe du compte visé » ne s'appuie que sur sudoers(5), indirectement. **Recommandation** : garder ; c'est le comportement par défaut, et sudoers(5) le dit en creux.
- **D18** · [linux F58](linux.md) : « une règle sudoers peut n'autoriser qu'une commande précise » sans citation. **Recommandation** : garder ; c'est le principe même de sudoers(5), déjà en source.
- **D19** · [linux F78](linux.md) : « `scp`, `sftp` et `rsync` profitent aussi de ProxyJump » sans citation. **Recommandation** : garder ; les trois passent par `ssh`, qui lit `~/.ssh/config`.
- **D20** · [linux V9](linux.md) : « même UID = même compte » et `/dev/nvme0n1` restent sans citation. **Recommandation** : garder ; connaissances courantes, le reste de V9 est sourcé.
- **D21** · [linux V21](linux.md) : prénoms d'usage Rudd, Doug, Joe absents de la source (initiales chez Ritchie). **Recommandation** : garder ; ce sont les prénoms sous lesquels ces personnes sont connues.
- **D22** · [linux A3](linux.md) : `/usr/sbin/nologin` sans citation. **Recommandation** : garder ; la ligne `www-data` est vérifiée dans `passwd.master`.
- **D23** · [sagesse-des-foules V2](sagesse-des-foules.md) : la page de presse d'UCL reste illisible ; la date de 1883 pour « eugénisme » n'est pas publiée. **Recommandation** : clore en l'état ; rien de publié n'en dépend.
- **D24** · [savoirs V3](savoirs.md) : « Aucun jugement n'a été rendu à l'issue d'un vrai débat contradictoire » alors qu'on ignore si Sci-Hub s'est défendu en France. **Recommandation** : écrire « Aucun jugement connu… » ; la suite (États-Unis, Inde) est sourcée.
- **D25** · [construire-ensemble F1](construire-ensemble.md) : « beaucoup d'yeux relisent le code » (maxime). **Recommandation** : écrire « beaucoup d'yeux peuvent relire le code » ; la possibilité est vraie, la garantie non.
- **D26** · [regards-ailleurs S2](regards-ailleurs.md) : « les grands jeux de données… prennent les voix et les textes sans demander », généralisation. **Recommandation** : ajouter « souvent » ; c'est vrai pour beaucoup de corpus, pas pour tous.

## 2. Seconde source manquante

Faits surprenants appuyés sur une seule source.

- **D27** · [gouvernance-technique V6](gouvernance-technique.md) : prix de l'IPv4 (environ 20 dollars) tiré d'une source commerciale. **Recommandation** : garder avec une seule source ; la page dit déjà « selon des courtiers ».
- **D28** · [histoire-informatique V5](histoire-informatique.md) : « Adenike Osofisan devient la première Nigériane docteure en informatique » (un « premier·e X »). **Recommandation** : écrire « l'une des premières » ; la ligne éditoriale se méfie des « premier·e » non recoupés.
- **D29** · [histoire-informatique V6](histoire-informatique.md) : Yamamoto Kinko « forme une grande partie des premier·es programmeur·ses du pays ». **Recommandation** : garder ; conforme aux sources japonaises du Complément 6.
- **D30** · [histoire-internet V3](histoire-internet.md) : les 99 % et 75 % (câbles sous-marins) n'ont qu'une source sectorielle. **Recommandation** : garder, daté ; chercher plus tard TeleGeography ou l'UIT.
- **D31** · [linux F72](linux.md) : le renifleur à l'origine de SSH, raconté seulement par Ylönen (ssh.com). **Recommandation** : garder ; « selon son récit » dit bien la nature de la source.
- **D32** · [dark-net V5](dark-net.md) : Tor « ouvert au public en 2003 », alors que Tor Project dit octobre 2002 et le NRL octobre 2003. **Recommandation** : écrire « en 2002 ou 2003 selon les sources » ; deux sources primaires se contredisent.
- **D33** · [deliberer F8](deliberer.md) : réponse de X (Keith Coleman) au rapport du CCDH lue seulement en résumé. **Recommandation** : garder « selon la presse » ; chercher un article lu qui cite Coleman.
- **D34** · [entree-a-la-page V22](entree-a-la-page.md) : indice de la fibre (n ≈ 1,47) sans seconde source lue. **Recommandation** : garder ; valeur standard, et le calcul reste juste à l'arrondi.
- **D35** · [ia-predire V2](ia-predire.md) : « Mrs K. von Neumann » = Klára von Neumann, sans source qui fasse le lien avec l'article de 1950. **Recommandation** : garder ; deux sources concordent, Dyson (*Turing's Cathedral*, p. 104) en complément si on l'a sous la main.
- **D36** · [ia-texte F12](ia-texte.md) : réseaux sémantiques attribués à l'équipe de Masterman, alors que Richens (même groupe) emploie « semantic net » dès 1956. **Recommandation** : garder ; « l'équipe » inclut Richens.
- **D37** · [objectifs-mal-poses V1](objectifs-mal-poses.md) : rats de Hanoï, deux entretiens du même historien (Michael Vann). **Recommandation** : garder en l'attribuant à Vann ; ajouter son article de 2003 à la liste des documents à fournir.
- **D38** · [savoirs V4](savoirs.md) : ONOS, « 30 éditeurs » (30 ou 32 selon les sources). **Recommandation** : écrire « une trentaine d'éditeurs ».
- **D39** · [technique-neutre V4](technique-neutre.md) : paludisme, « de 100 millions de cas par an à 15 000 », OMS citée par Kranzberg. **Recommandation** : garder ; la page dit « selon l'OMS, citée par Kranzberg ».
- **D40** · [classer-notes F17](classer-notes.md) : avis « achat vérifié » obtenus contre remboursement, sans source. **Recommandation** : garder (« souvent ») ; ouvrir https://papers.ssrn.com/abstract=3330413 (He, Hollenbeck, Proserpio) et l'ajouter s'il le décrit.
- **D41** · [construire-ensemble F20](construire-ensemble.md) : rétablir la critique de l'enquête de 2008 (« moins de 13 % de femmes ») ? **Recommandation** : garder la version actuelle ; rétablir seulement après lecture de l'article de *PLOS ONE* (2013, en accès libre).
- **D42** · [materialite V4](materialite.md) : « des réparateur·rices très qualifié·es » à Accra, Lagos, Nairobi, sans source. **Recommandation** : retirer « très qualifié·es » en attendant ; sourcer ensuite avec la thèse de G. Akese (déjà dans [documents à fournir](../sources/documents-a-fournir.md)).
- **D43** · [ordinateur V10](ordinateur.md) : fin de la course à la fréquence sourcée seulement par Sutter et Fisk. **Recommandation** : ouvrir Hennessy et Patterson, « A New Golden Age for Computer Architecture » (CACM, 2019, en accès libre) et l'ajouter.
- **D44** · [surveillance-vie-privee S3](surveillance-vie-privee.md) : Bentham « a imaginé le panoptique », alors qu'il en attribuait l'idée de départ à son frère Samuel. **Recommandation** : garder pour l'instant ; nuancer après lecture des lettres *Panopticon* (1791, domaine public).
- **D45** · [economie S4](economie.md) : « Rochet et Tirole l'ont formalisé en 2003 » peut se lire comme une attribution unique (Armstrong, Caillaud et Jullien y travaillaient aussi). **Recommandation** : écrire « en publient en 2003 l'une des premières formalisations » ; on ne nomme pas les autres sans source lue.

## 3. À vérifier toi-même dans un navigateur

Textes officiels et sites qui bloquent les robots. Ouvre le lien, confirme la
phrase, et réponds « OK » (ou corrige).

- **D46** · [apprendre V3](apprendre.md), [ia-surveiller F18](ia-surveiller.md), [ia-entendre V7](ia-entendre.md) : règlement (UE) 2026/1744 (« omnibus numérique »), lu seulement via deux cabinets d'avocats. Ouvre https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:L_202601744 et confirme : (a) publié au JO le 24 juillet 2026 ; (b) obligations de l'annexe III (dont l'emploi) applicables au 2 décembre 2027 au lieu du 2 août 2026 ; (c) marquage de l'article 50 § 2 : délai jusqu'au 2 décembre 2026 pour les systèmes déjà sur le marché. **Recommandation** : si c'est confirmé, mettre le JO en premier dans `<Sources>` des trois modules et garder les notes de cabinets en complément.
- **D47** · **(en attente au 20/12/2026)** [classer-notes V1](classer-notes.md) : peines pour faux avis, lues seulement chez un cabinet d'avocats. Ouvre l'article L. 132-2 du Code de la consommation sur https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069565 et confirme : « 5 ans et 750 000 € (3,75 M€ pour une personne morale) quand la pratique est commise en ligne, depuis la loi n° 2024-420 du 10 mai 2024 ». **Recommandation** : confirmer, puis citer Légifrance ; Vie publique, vu seulement en résumé, donne « 75 000 euros » : le texte de Légifrance départagera.
- **D48** · [choix-moraux V4](choix-moraux.md) : rapport de la commission d'éthique allemande (conduite automatisée, juin 2017), lu via un extrait de Dechert. Cherche « Bericht der Ethik-Kommission Automatisiertes und vernetztes Fahren » sur bmdv.bund.de et confirme les règles citées par la page. **Recommandation** : remplacer le lien Dechert par la version officielle.
- **D49** · **(en attente au 20/12/2026)** [ia-recommander F19](ia-recommander.md) : avis du *Surgeon General* (mai 2023), lu via NPR. Ouvre https://www.hhs.gov/sites/default/files/sg-youth-mental-health-social-media-advisory.pdf et confirme ce que la page lui fait « estimer ». **Recommandation** : ajouter le PDF à `<Sources>` à côté de NPR.
- **D50** · [ia-collective V3](ia-collective.md) : article de TIME lu via un outil de résumé. Ouvre https://time.com/6247678/openai-chatgpt-kenya-workers/ et confirme : « 1,32 à 2 dollars nets de l'heure », « 12,50 dollars » payés par OpenAI à Sama, réponse de Sama « 1,46 à 3,74 dollars », fin du contrat en février 2022. **Recommandation** : confirmer et cocher.
- **D51** · [dark-net S3](dark-net.md) : « son adresse .onion encode l'empreinte de cette clé », vrai seulement pour les anciennes adresses (v2). Ouvre la spécification https://spec.torproject.org/rend-spec/ et confirme qu'une adresse v3 contient la clé publique entière, une somme de contrôle et la version. **Recommandation** : écrire « encode cette clé (dans l'ancienne version, son empreinte) ».
- **D52** · [se-proteger S6](se-proteger.md) : avec ECH, le Wi-Fi ne voit plus le nom du site, mais voit encore l'adresse IP du serveur. Ouvre https://www.rfc-editor.org/rfc/rfc9849.html (section « Security Considerations ») et confirme que l'adresse du serveur reste visible. **Recommandation** : ajouter « et l'adresse du serveur ».
- **D53** · [regards-ailleurs V3](regards-ailleurs.md) : prix Oliver Cromwell Cox 2020 pour *Race After Technology*, appuyé sur la seule page de l'autrice. Cherche « Oliver Cromwell Cox Book Award » sur https://www.asanet.org/ et confirme l'année. **Recommandation** : ajouter la page de l'ASA à `<Sources>`.
- **D54** · [sagesse-des-foules V3](sagesse-des-foules.md) : citations de Galton reprises de Wallis (2014). Ouvre le scan https://pdf.galton.org/essays/1900-1911/galton-1907-vox-populi.pdf et confirme chaque citation de la page. **Recommandation** : citer *Nature* (1907) directement une fois relu.
- **D55** · **(en attente au 20/12/2026)** [se-proteger F32](se-proteger.md) : Panorama de la cybermenace 2025 de l'ANSSI, lu via *Le Monde Informatique*. Cherche-le sur https://cyber.gouv.fr/ et confirme : « 128 rançongiciels en 2025, près de la moitié contre des TPE, PME et ETI ». **Recommandation** : ajouter le Panorama à `<Sources>`.
- **D56** · **(en attente au 20/12/2026)** [economie V4](economie.md) : procès FTC c. Amazon « fin mars 2027 », non vérifié sur le rôle du tribunal. Cherche l'affaire FTC c. Amazon (tribunal fédéral de Seattle, Western District of Washington) sur https://www.courtlistener.com/ et confirme la date du 29 mars 2027. **Recommandation** : garder « fin mars 2027 » avec « état au ».

## 4. Échéances et états datés

Faits qui bougent : la page est juste aujourd'hui, il faudra la revoir.

- **D57** · [etats-regulation V5](etats-regulation.md) : interdictions de l'AI Act « applicables le 2 décembre 2026 ». **Recommandation** : cocher ; la page dit déjà « applicable depuis le 2 décembre 2026 » (exact dès demain).
- **D58** · [pagerank V3](pagerank.md) : Royaume-Uni, « l'obligation s'applique en décembre 2026 ». **Recommandation** : après vérification sur le site de la CMA (avis : https://assets.publishing.service.gov.uk/media/6a312d7acd3a3f24b55a5bff/_Fair_ranking_CR_notice_.pdf), réécrire au passé courant décembre.
- **D59** · [se-proteger V6](se-proteger.md) : « Chat Control », septième trilogue prévu en décembre 2026 ; projet de compromis signalé par MLex (payant). **Recommandation** : garder l'état au 29 novembre ; revoir après le trilogue de décembre.
- **D60** · [materialite V1](materialite.md) : Eagle S (câble Estlink 2), un recours devant la Cour suprême finlandaise a-t-il été admis ? **Recommandation** : vérifier sur https://korkeinoikeus.fi/ (décisions et autorisations de recours), puis redater l'encart.
- **D61** · [materialite F16](materialite.md) : coltan, « état au 6 novembre 2026 » (rapport de l'ONU lu via l'AP) non revérifié. **Recommandation** : garder la date du 6 novembre ; ne pas la changer sans nouvelle lecture.
- **D62** · [ia-surveiller F19](ia-surveiller.md) : mythe du « crédit social » chinois, analyses de 2022 ; la loi annoncée en 2022 a pu évoluer. **Recommandation** : garder ; ajouter « état des analyses de 2022 » et chercher une mise à jour de MERICS plus tard.
- **D63** · [ia-trompe F17](ia-trompe.md) : classement OWASP « (liste de 2025) ». **Recommandation** : garder ; vérifier à la prochaine mise à jour s'il existe une liste plus récente.
- **D64** · [ordinateur V4](ordinateur.md) : contrôles américains à l'exportation, seule la mesure de 2022 est sourcée ; communiqué chinois lu via la presse d'État. **Recommandation** : garder ; la page dit « ces règles changent souvent » et l'encart est daté.
- **D65** · [dark-net V4](dark-net.md) : « En octobre 2026, l'annuaire de SecureDrop ne recensait aucun média français ». **Recommandation** : ouvre https://securedrop.org/directory/, filtre par pays, et redate la phrase (ou corrige si un média français y figure).

## 5. Simplifications à garder ou non

Niveau 🟢, animations, glossaire. Critère : « simplifier, oui ; mentir, jamais ».

- **D66** · [adresses-ip S1](adresses-ip.md) : glossaire `adresse-ip` « Numéro qui identifie une machine » (en réalité, une interface réseau). **Recommandation** : écrire « Numéro qui identifie un appareil (plus exactement une de ses connexions au réseau) » ; juste pour tous les modules qui l'utilisent.
- **D67** · [avant-algorithmes V2](avant-algorithmes.md) : la légende dit qu'une chanson souvent diffusée « finit par se vendre davantage », mais le modèle ne fait monter que la radio. **Recommandation** : ajouter « (ici, seules les radios changent) » ; le lecteur pourrait chercher l'effet dans les chiffres.
- **D68** · [client-serveur S4](client-serveur.md) : aborder la différence URL / URI ? **Recommandation** : non ; utile à personne à ce niveau, les autres parties de l'URL sont déjà en 🟡 et 🔴.
- **D69** · [entree-a-la-page S9](entree-a-la-page.md) : « Personne ne connaît tout le chemin » (BGP connaît le chemin à l'échelle des réseaux). **Recommandation** : ajouter « routeur par routeur » ; deux mots et la phrase devient exacte.
- **D70** · [ia-collective V2](ia-collective.md) : la simulation `Recaptcha` donne 64,8 % / 29,4 % contre 67,87 % / 17,86 % dans l'article. **Recommandation** : laisser ; les taux sont annoncés comme inventés et la légende cite l'article à côté.
- **D71** · [linux S1](linux.md) : la clé USB « apparaît sous /media » (montage automatique par le bureau seulement). **Recommandation** : garder ; le « par exemple » suffit au 🟡.
- **D72** · [linux S2](linux.md) : « Sous Linux, absolument tout est rangé dans cet arbre-là » (pas les interfaces réseau). **Recommandation** : retirer « absolument » ; la phrase reste vraie pour les fichiers, disques et périphériques.
- **D73** · [linux S4](linux.md) : le serveur web « tourne sous `www-data` » (le processus principal démarre en root). **Recommandation** : garder ; « en principe » et « sous Debian et Ubuntu » suffisent au 🟢.
- **D74** · [linux S6](linux.md) : le modèle propriétaire / groupe / autres omet ACL, SELinux, AppArmor… **Recommandation** : ajouter une phrase 🔴 « D'autres mécanismes existent (ACL, SELinux, AppArmor) » ; cela évite de présenter le modèle comme complet.
- **D75** · [linux S7](linux.md) : « un dossier en 700 protège tout ce qu'il contient » (sauf contre root, les liens physiques, les fichiers déjà ouverts). **Recommandation** : ajouter « (sauf contre root) » ; les deux autres cas sont trop pointus pour la page.
- **D76** · [linux S8](linux.md) : ordre présenté « mot de passe, puis sudoers » (sudo lit en réalité d'abord la règle). **Recommandation** : garder ; c'est l'ordre que voit l'utilisateur·rice, et le glossaire est corrigé.
- **D77** · [linux S13](linux.md) : l'animation `Terminal` ajoute « / » aux dossiers et affiche `./ ../`. **Recommandation** : garder ; la légende explique que les vrais terminaux utilisent la couleur.
- **D78** · [linux S14](linux.md) : `id` abrégé dans `QuiPeut`, qui compare des noms et pas des UID. **Recommandation** : garder ; ajouter les GID compliquerait l'animation pour peu de gain.
- **D79** · [linux S15](linux.md) : « échange de type Diffie-Hellman », alors qu'OpenSSH récent utilise un échange hybride post-quantique. **Recommandation** : garder ; « de type Diffie-Hellman » reste exact pour la partie X25519.
- **D80** · [linux S17](linux.md) : étiquettes du gestionnaire de fichiers inspirées de GNOME, non sourcées. **Recommandation** : garder ; illustration générique.
- **D81** · [linux A5](linux.md) : `QuiPeut` ne modélise pas les droits des dossiers `/srv/cours`, `/srv/rendus`, absents de l'arbre des étapes 0 et 1. **Recommandation** : garder ; l'étape 4 🔴 explique le rôle des dossiers.
- **D82** · [linux A8](linux.md) : `Rebonds` ne montre pas la vérification de la clé du bastion. **Recommandation** : garder ; le principe est montré pour web1, le répéter alourdirait.
- **D83** · [materialite S3](materialite.md) : la barre 2035 de `Electricite` (1 200 TWh, édition 2025) côtoie la barre 2030 de l'édition 2026. **Recommandation** : retirer la barre 2035 et garder la fourchette 2026 (700 à 1 700 TWh) dans le texte ; mélanger deux éditions sur un même graphique induit en erreur.
- **D84** · [technique-neutre S2](technique-neutre.md) : les pourcentages de l'animation `Code` sont inventés, et le repli ne le dit pas. **Recommandation** : ajouter « (chiffres inventés) » au repli.

## 6. Choix techniques ou de site

- **D85** · [client-serveur V2](client-serveur.md) : rajouter macOS (`netstat -an | grep LISTEN` ou `lsof -iTCP -sTCP:LISTEN`) ? **Recommandation** : oui si tu peux le tester sur un Mac (une capture suffit comme source) ; sinon laisser Linux et Windows.
- **D86** · [client-serveur V10](client-serveur.md) : ajouter `evolutif` à `<MiseAJour>` pour l'encart SFTP « état au 28 novembre 2026 » ? **Recommandation** : oui ; `docs/relecture/README.md` lie « état au » et marqueur ⏳.
- **D87** · [entree-a-la-page V13](entree-a-la-page.md) : nommer le logiciel serveur réel d'o2switch (OpenLiteSpeed ? nginx ?). **Recommandation** : ne pas le nommer ; le texte actuel est exact, et la presse se contredit.
- **D88** · [entree-a-la-page V24](entree-a-la-page.md) : activer HSTS sur rouages.net ? **Recommandation** : oui, dans le `.htaccess`, d'abord avec un `max-age` court, sans `includeSubDomains` (à cause de `sysadmin.rouages.net`) ni préchargement ; puis mettre à jour la parenthèse « état au » du module.
- **D89** · [entree-a-la-page A2](entree-a-la-page.md), [A5](entree-a-la-page.md) : replis en `.texte-etapes` plutôt qu'`.anim-repli` ; celui de QuestionDns ne reprend que le premier scénario. **Recommandation** : accepter la classe ; compléter le repli de QuestionDns avec les deux autres scénarios (équivalent texte de toute l'animation).
- **D90** · [linux V16](linux.md), [V24](linux.md) : garder OpenSSH 9.5 dans `<Sources>` (Ed25519 utilisé par l'animation) et l'apostrophe droite dans les sorties de terminal ? **Recommandation** : oui aux deux ; contrôle sur une machine en français facultatif.
- **D91** · [linux A1](linux.md) : `/boot/vmlinuz` souvent un lien (non vérifié) ; affichage d'`Arborescence` à 375 px non testé. **Recommandation** : écrire « souvent un lien vers vmlinuz-<version> » et faire passer le test à 375 px par un agent (Playwright), comme l'exige `CLAUDE.md`.
- **D92** · [ordinateur V13](ordinateur.md) : compléter `<Sources>` avec les faits sourcés seulement au dossier (Setun, Boole et Nakashima, Dennard, RISC-V…) ? **Recommandation** : oui ; `docs/SOURCES.md` veut que chaque page affiche ses sources.
- **D93** · [sous-reseaux V2](sous-reseaux.md), [V19](sous-reseaux.md), [A3](sous-reseaux.md) : signaler ailleurs qu'un changement de code renumérote les exercices ? ajouter « VLSM » et « adresse de diffusion » au glossaire ? varier les exercices du repli (deux portent sur /30) ? **Recommandation** : non (la page le dit déjà) ; oui pour « adresse de diffusion » seulement ; oui, changer de numéros.

## 7. Choix éditoriaux

- **D94** · [etats-regulation V4](etats-regulation.md) : « l'Irlande, accusée de lenteur » est présentée sans la réponse de l'autorité irlandaise (DPC). **Recommandation** : garder (l'animation `Guichet` laisse juger sur pièces), puis ajouter une phrase sourcée par le rapport annuel de la DPC.
- **D95** · [gouvernance-technique S4](gouvernance-technique.md) : « New IP » n'est présenté que par les critiques de Huawei. **Recommandation** : garder (« ses critiques y voient… » est honnête) ; ajouter la position de Huawei seulement après lecture de sa présentation à l'UIT (2019).
- **D96** · [surveillance-vie-privee V2](surveillance-vie-privee.md) : la position des défenseur·ses de la surveillance est donnée sans source ; Solove n'est lu qu'en résumé. **Recommandation** : la sourcer par l'exposé des motifs de la loi renseignement de 2015 (Légifrance) et lire le texte intégral de Solove ; garder en attendant.
- **D97** · [deliberer V2](deliberer.md) : la page officielle de suivi de la Convention citoyenne donne deux décomptes différents (100 / 46 / 3 et 108 / 24 / 17) ; une lecture critique (Reporterre, d'après le WWF) n'a été vue qu'en titre. **Recommandation** : s'en tenir à « il en a retenu 146 », sans détail de mise en œuvre, tant que l'écart n'est pas compris ; ne pas publier la critique non lue.
- **D98** · [ia F15](ia.md), [V9](ia.md) : nommer Philippe Roussel (co-auteur de Prolog) et l'apport de Robert Kowalski ? **Recommandation** : oui, après lecture de Colmerauer et Roussel, « The birth of Prolog » (1993) ; la ligne éditoriale démonte les attributions à une seule personne ou équipe.
- **D99** · [regards-ailleurs V2](regards-ailleurs.md) : tous les regards présentés sont critiques, sans débat interne (lectures de l'ubuntu, critiques des cosmotechniques). **Recommandation** : ajouter une phrase rappelant que ces lectures sont discutées dans leurs propres traditions, sans inventer de contradicteur ; une voix critique nommée seulement si elle est lue.

## 8. En attente de documents

À ajouter à l'issue #58 et à [`documents-a-fournir.md`](../sources/documents-a-fournir.md).
En attendant, la page reste telle quelle (réponse attendue : « OK pour attendre »).

- **D100** · [choix-moraux V3](choix-moraux.md) : P. Foot (1967, *Oxford Review*) et J. J. Thomson (1976, *The Monist* ; 1985, *Yale Law Journal*). À confirmer : « deux femmes à l'origine » du dilemme du tramway et le rôle de l'article de 1976.
- **D101** · [choix-moraux V5](choix-moraux.md) : Bigman et Gray, *Nature* 579 (2020), réponse à Moral Machine. Savoir si elle apporte un argument que la page devrait présenter.
- **D102** · [ia-jouent F5](ia-jouent.md) : Campbell, Hoane et Hsu, « Deep Blue », *Artificial Intelligence* (2002). Confirmer si l'évaluation était « réglée à la main » ou en partie automatiquement.
- **D103** · [ia-texte F23](ia-texte.md), [materialite V2](materialite.md) : rapports de l'AIE non lus (*Key Questions on Energy and AI*, avril 2026, déjà listé ; *World Energy Outlook 2026*). Vérifier les TWh de 2025 et 2030 avant de mettre les chiffres à jour.
- **D104** · [sagesse-des-foules S2](sagesse-des-foules.md) : Bikhchandani, Hirshleifer et Welch, *Journal of Political Economy* (1992, JSTOR). Confirmer la règle de départage de l'animation `Cascade`.
- **D105** · [technique-neutre V3](technique-neutre.md) : M. McLuhan, *Understanding Media* (1964) ; R. Williams, *Television: Technology and Cultural Form* (1974). Vérifier les citations sur les originaux.

## 9. Fiches « Vrai ou faux ? » et institutions (ajoutées le 5 décembre 2026)

Points issus de la relecture des fiches ; recommandation par défaut : garder la formulation prudente actuelle, ou vérifier dans un navigateur quand c'est indiqué.

- **D106** · [hedy-lamarr-wifi-F4](vrai-ou-faux.md) : une seule source lue (presse spécialisée) ; Scholtz, Price et Rothman (*American Scientist*, HTTP 503) toujours non lus. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D107** · [correlation-cause-F3](vrai-ou-faux.md) : « méthodes d'inférence causale » reste sans source. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D108** · [tor-illegal-V2](vrai-ou-faux.md) : le texte de l'art. 132-79 n'a pas été lu sur Légifrance (identifiant non trouvé) ; seule la description de l'avocat général l'est. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D109** · [hedy-lamarr-wifi-V1](vrai-ou-faux.md) : seconde source indépendante à trouver (Scholtz 1982 ou Rothman 2019). **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D110** · [rien-a-cacher-V2](vrai-ou-faux.md) : nuance non sourcée ici, non écrite ; la fiche dit bien « recensement américain de 1990 » et « probablement ». **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D111** · [gutenberg-imprimerie-V1](vrai-ou-faux.md) : dates de Bi Sheng (1041-1048 selon des résumés) non vérifiées dans une source ouverte : non écrites. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D112** · [score-social-chine-V1](vrai-ou-faux.md) : texte officiel chinois non lu (China Law Translate en 403) ; une seule source, de presse spécialisée. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D113** · [navigation-privee-anonyme-V1](vrai-ou-faux.md) : toujours non vérifiée le 5/12/2026 (audience prévue en juillet-août 2024 d'après les résultats de recherche ; CourtListener non ouvert). La fiche dit seulement que Google « a accepté », ce qui reste exact. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D114** · [navigation-privee-anonyme-V2](vrai-ou-faux.md) : non rouverte (anti-robot) ; non ajoutée. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D115** · [streaming-voiture-V2](vrai-ou-faux.md) : non marquée (aucun chiffre récent à dater) ; à décider. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D116** · [arcep-V1](institutions.md) : l'encart dit « doivent d'abord l'auditionner » ; à mettre à jour après le vote des commissions et le décret (et avant le 3 janvier 2027). **Recommandation** : rien à décider : je mets l'encart à jour après le vote des commissions et le décret de nomination.
- **D117** · [arcep-V2](institutions.md) : reformulé le 05/12/2026 sans attribuer d'avis (« pose la question des conflits d'intérêts ; l'argument inverse, c'est la connaissance du secteur ») ; garder, sourcer (règlement intérieur de l'Arcep sur les déports) ou retirer. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D118** · [fgi-S1](institutions.md) : intgovforum.org toujours inaccessible (403) le 05/12/2026 ; formulation laissée telle quelle. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
- **D119** · [uit-S1](institutions.md) : non revérifié le 05/12/2026 ; laissé tel quel. **Recommandation** : garder la formulation actuelle (déjà prudente) ; à revoir si une source primaire est lue.
