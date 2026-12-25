# Sources : le cloud, l'ordinateur de quelqu'un d'autre

Dossier du module « Le cloud : l'ordinateur de quelqu'un d'autre » (`/modules/cloud/`).
Recherche du 25 décembre 2026 (avec un assistant d'IA). Légende : P = primaire,
R = recherche, S = site institutionnel ou d'entreprise, J = presse ou cabinet
d'avocats. Sauf mention contraire, chaque page a été ouverte et lue. Les pages
qui n'ont pas pu être lues, ou seulement en résumé, sont signalées en fin de dossier.

Le module renvoie, sans les répéter, à `materialite` (énergie et eau des centres
de données), à `economie` (parts de marché, frais de sortie, DMA, SecNumCloud
pour les données publiques sensibles), à `etats-regulation` (RGPD, histoire des
arrêts Schrems) et à `histoire-informatique` (OGAS). La fiche Vrai ou faux
`cloud-dematerialise` traite le mythe « le cloud est dématérialisé ».

## 1. Où va ta photo ? (étape 0)

**Faits clés**

- Apple : « Most iCloud data is first encrypted on the user's device, using
  device-generated iCloud keys, before being uploaded » ; transit en TLS ;
  chiffrement au repos ; par défaut, les clés sont dans des HSM des centres
  d'Apple, ce qui permet la récupération ; 14 catégories chiffrées de bout en
  bout par défaut, 23 avec la protection avancée des données (sauvegarde,
  Photos, Notes…) ; « When processing data stored in a third-party data
  center, these encryption keys are accessed only by Apple software » [1].
  Page datée du 7 décembre 2022, lue le 25 décembre 2026.
- AWS S3 : objets stockés « on multiple devices across a minimum of three
  Availability Zones » (sauf One Zone-IA) ; durabilité visée 99,999999999 % ;
  conçu pour survivre à la perte d'une zone entière ; une zone = « one or more
  discrete data centers with redundant power, networking, and connectivity » ;
  zones « physically separated by a meaningful distance, many kilometers »,
  toutes à moins de 100 km [2] [3].
- Réglages de sauvegarde : iPhone, « Réglages, [ton nom], iCloud, Sauvegarde
  iCloud » [4] ; Android, « Paramètres, Google, Tous les services, Sauvegarde »
  (Services Google selon les versions) [5].
- Programme de SNT (2019), thème « Les données structurées et leur traitement »,
  contenu « Données dans le nuage (cloud) » : « Utiliser un support de stockage
  dans le nuage. Partager des fichiers, paramétrer des modes de synchronisation.
  Identifier les principales causes de la consommation énergétique des centres
  de données » [6].

1. Apple, *iCloud security overview* (Apple Platform Security) —
   https://support.apple.com/guide/security/secacde2d0da/web — P
2. AWS, *Amazon S3 User Guide : Data protection* —
   https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html — P
3. AWS, *AWS Regions and Availability Zones* —
   https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html — P
4. Apple, *Sauvegarder votre iPhone ou iPad avec iCloud* —
   https://support.apple.com/fr-fr/108366 — P
5. Google, *Sauvegarder ou restaurer des données sur votre appareil Android* —
   https://support.google.com/android/answer/2819582?hl=fr — P
6. Ministère de l'Éducation nationale, programme de SNT (2019) —
   https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf — P

## 2. Une machine pour plusieurs (étape 1)

**Faits clés**

- CP/CMS « conceived in 1964 as a second-generation time-sharing system for the
  newly announced IBM System/360 », au centre scientifique de Cambridge ; « In
  1966, CP-40 and CMS both became operational » sur un 360/40 modifié ; CP-67
  pour le 360/67 ; « VM/370 became available in 1972 » ; « continuous
  production use since 1967 » ; objectif : « a virtual machine identical to its
  real counterpart » ; « A virtual machine cannot be compromised by the
  operation of any other virtual machine » ; influence de CTSS [7]. Robert
  Creasy est l'auteur et le chef du projet (le texte de l'article le dit en
  creux ; le rôle de chef de projet vient des métadonnées de recherche, voir
  points ouverts).
- Linux : un namespace « wraps a global system resource in an abstraction that
  makes it appear to the processes within the namespace that they have their
  own isolated instance » ; « One use of namespaces is to implement
  containers » [8] ; cgroups : processus organisés en groupes « whose usage of
  various types of resources can then be limited and monitored » [9].
- Docker : « Every VM boots its own complete operating system, including its
  own kernel » ; un conteneur « is still a process, so every container on a
  machine shares that machine's kernel » ; démarre « in about a second » ;
  « a VM's isolation is stronger » ; « Cloud servers are usually VMs that run
  many containers each » [10].
- AWS Lambda, annoncé le 13 novembre 2014 : « runs your code in response to
  events » ; « Billing is metered in increments of 100 milliseconds » [11].

7. R. J. Creasy, « The Origin of the VM/370 Time-sharing System », *IBM Journal
   of Research and Development* 25-5, septembre 1981, p. 483-490 (copie d'un
   cours de l'université du Massachusetts) —
   https://lass.cs.umass.edu/~shenoy/courses/fall07/papers/vm370.pdf — P
8. *namespaces(7)* — https://man7.org/linux/man-pages/man7/namespaces.7.html — P
9. *cgroups(7)* — https://man7.org/linux/man-pages/man7/cgroups.7.html — P
10. Docker, *What is a container?* —
    https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/ — P
11. AWS, *Introducing AWS Lambda* (13 novembre 2014) —
    https://aws.amazon.com/about-aws/whats-new/2014/11/13/introducing-aws-lambda/ — P

## 3. IaaS, PaaS, SaaS (étape 2)

**Faits clés**

- NIST SP 800-145 (P. Mell, T. Grance, septembre 2011) : définition ; cinq
  caractéristiques (on-demand self-service, broad network access, resource
  pooling, rapid elasticity, measured service ; note : « Typically this is
  done on a pay-per-use or charge-per-use basis ») ; trois modèles de service ;
  quatre modèles de déploiement (privé, communautaire, public, hybride) [12].
  - SaaS : le client ne gère pas l'infrastructure « or even individual
    application capabilities, with the possible exception of limited
    user-specific application configuration settings ».
  - PaaS : il ne gère pas « network, servers, operating systems, or storage,
    but has control over the deployed applications and possibly configuration
    settings for the application-hosting environment ».
  - IaaS : il « has control over operating systems, storage, and deployed
    applications ; and possibly limited control of select networking components
    (e.g., host firewalls) ».
- Responsabilité partagée (AWS) : le fournisseur « operates, manages and
  controls the components from the host operating system and virtualization
  layer down to the physical security of the facilities » [13].
- Grille de l'exercice (`src/lib/cloud.ts`, `MODELES`) : déduite du NIST ; la
  ligne « données » (toujours au client) vient du modèle de responsabilité
  partagée, pas du NIST. Voir la grille de relecture.

12. NIST, SP 800-145 —
    https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf — P
13. AWS, *Shared Responsibility Model* —
    https://aws.amazon.com/compliance/shared-responsibility-model/ — P

## 4. Élasticité (étape 3)

**Faits clés**

- EC2, annoncé en bêta le 24 août 2006 : « reduces the time required to obtain
  and boot new server instances to minutes » ; « pay only for capacity that
  you actually use » [14]. S3, annoncé le 14 mars 2006 [15].
- Frais de sortie « potentiellement déconnectés des coûts » (Autorité de la
  concurrence, 2023) : repris du module `economie` et de son dossier, non relu ici.
- Animation : journée fictive (24 valeurs dans `CHARGE`), 1 serveur pour 1 000
  personnes, marge de 20 %, réaction avec une heure de retard (pas de temps
  d'une heure pour la lisibilité). Bilans calculés et testés : 4 fixes = 96 h,
  2 h saturées, 15,3 % non servi ; 10 fixes = 240 h ; automatique = 79 h, 1 h
  saturée, 11,7 % ; pic prévu = 88 h, 0 h.

14. AWS, *Announcing Amazon EC2 - beta* (24 août 2006) —
    https://aws.amazon.com/about-aws/whats-new/2006/08/24/announcing-amazon-elastic-compute-cloud-amazon-ec2---beta/ — P
15. Amazon, *Amazon Web Services Launches S3* (14 mars 2006) —
    https://press.aboutamazon.com/2006/3/amazon-web-services-launches — P

## 5. Pannes (étape 4)

**Faits clés**

- 28 février 2017, S3 us-east-1 : à 9 h 37 (heure du Pacifique), une commande
  d'un « established playbook » avec une entrée mal saisie retire trop de
  serveurs ; sous-systèmes index et placement à redémarrer ; GET, LIST, DELETE
  rétablis à 13 h 18, PUT à 13 h 54 (environ 4 h 15) ; EC2, EBS, Lambda touchés ;
  le tableau de bord d'état dépendait de S3 [16].
- 19-20 octobre 2025, us-east-1 : « latent race condition in the DynamoDB DNS
  management system that resulted in an incorrect empty DNS record » pour
  `dynamodb.us-east-1.amazonaws.com` ; DNS Enactor redondant dans trois zones ;
  impact DynamoDB de 23 h 48 à 2 h 40 (2 h 52) ; NLB jusqu'à 14 h 09 ; lancements
  EC2 en échec de 2 h 25 à 10 h 36, connectivité rétablie à 13 h 50 ; les
  tables globales répondaient dans les autres régions [17].
- 10 mars 2021, OVH Strasbourg : feu au rez-de-chaussée de SBG2 (salle énergie,
  batteries et onduleur), propagation à SBG1 (4 salles sur 12) et à
  l'inter-bâtiment avec SBG3 ; maîtrisé vers 10 h ; aucune victime ; « interrompu
  pour un nombre important de clients, dont des clients institutionnels » ;
  salles énergie sans extinction automatique ; causes précises non établies
  (expertise judiciaire) [18].
- Tribunal de commerce de Lille Métropole, 26 janvier 2023 : manquement à
  l'option de sauvegarde « physiquement isolé » (VPS) ; clause limitative
  (1 800 €) et force majeure écartées ; faute lourde et manquements anti-incendie
  non retenus ; 93 000 € de dommages-intérêts [19]. Autres montants cités par la
  presse (94 102 €, 101 102 €) : d'après des résumés de recherche, non lus.

16. AWS, *Summary of the Amazon S3 Service Disruption* — https://aws.amazon.com/message/41926/ — P
17. AWS, *Summary of the Amazon DynamoDB Service Disruption* — https://aws.amazon.com/message/101925/ — P
18. BEA-RI, *Rapport d'enquête sur l'incendie […] OVH […] Strasbourg* (2022) —
    https://www.igedd.developpement-durable.gouv.fr/IMG/pdf/rapport_ovh_67_vdif_cle01cf13.pdf — P
19. Seban et associés, commentaire du jugement du 26 janvier 2023 —
    https://www.seban-associes.avocat.fr/incendie-dun-datacenter-et-pertes-de-donnees-condamnation-de-la-societe-ohv-pour-manquement-contractuel-a-loption-de-sauvegarde-des-donnees-dans-une-infrastructure-isolee-du-serveu/?idLAJ=115093 — J

## 6. Droit (étape 5)

**Faits clés**

- Parts de marché, troisième trimestre 2026 (Synergy) : Amazon 26 %, Microsoft
  19 %, Google 16 % ; marché de 167,7 milliards de dollars, publié le
  30 octobre 2026 [20] (même source que le module `economie`).
- 18 U.S.C. § 2713 (Pub. L. 115-141, div. V, § 103(a)(1), 23 mars 2018) : « regardless
  of whether such communication, record, or other information is located within
  or outside of the United States » [21] ; texte de la division V [22] ;
  § 2703(h)(2) : motion to quash si le client n'est pas « United States person »
  et risque de violer la loi d'un « qualifying foreign government » (pays ayant
  un accord exécutif) [23].
- Livre blanc du DOJ (avril 2019) : la loi « did not change the existing high
  standards » ; mandat approuvé « by an independent judge », « probable
  cause » ; « Indiscriminate or bulk data collection is not permitted » [24].
- Schrems I (C-362/14, 6 octobre 2015) et Schrems II (C-311/18, 16 juillet
  2020 : programmes de surveillance non limités au strict nécessaire, médiateur
  sans indépendance ni pouvoir contraignant ; clauses types valides) [25] [26].
- Cadre UE–États-Unis : décision du 10 juillet 2023 ; décret du 7 octobre 2022,
  DPRC ; Tribunal, 3 septembre 2025, T-553/23, recours rejeté [27] ; pourvoi
  du 31 octobre 2025 [28], numéro C-703/25 P (d'après les résumés de recherche
  et la référence JO C/2025/6610, non lue : voir points ouverts).
- PCLOB : trois membres démocrates révoqués le 27 janvier 2025, perte du
  quorum ; rôle dans le cadre (revue annuelle, DPRC) [29].
- SecNumCloud 3.2 (8 mars 2022), § 19.6 : siège dans l'UE ; capital et droits
  de vote détenus au plus à 24 % individuellement et 39 % collectivement par
  des entités extra-européennes ; pas de veto ; sous-traitant extra-européen
  sans « possibilité technique d'obtenir les données » ; autonomie
  d'exploitation [30].
- Sénat, commission d'enquête sur la commande publique, 10 juin 2025 : « Non, je
  ne peux pas le garantir, mais, encore une fois, cela ne s'est encore jamais
  produit » ; processus décrit (résister aux demandes infondées, réorienter
  vers le client, notifier) ; Microsoft dit ne pas avoir coupé « physiquement »
  les accès de la CPI [31].
- S3NS (Thales et Google), qualification SecNumCloud 3.2 annoncée le
  19 décembre 2025 pour Premi3ns (IaaS, CaaS, PaaS) ; « Google n'a pas de droit
  de vote au conseil d'administration » (présidente de S3NS) [32].
- ANSSI (billet du directeur général du 6 janvier 2026, cité par Localtis) :
  « SecNumCloud protège contre ce risque » ; une offre hybride « est sans doute
  plus exposée » à la dépendance technologique ; critiques de « ceux qui voient
  ce label comme un moyen de favoriser les offres cloud “souveraines” » [33].
- Bleu (Orange, Capgemini, technologie Microsoft) : visait le premier semestre
  2026, puis « la fin d'année » (Next, 9 octobre 2026) [34]. État au
  25 décembre 2026 non vérifié dans le catalogue de l'ANSSI.

20. Synergy Research / TechInsights, *Global Cloud Market Reaches $167.7 Billion in Q3* — https://www.techinsights.com/node/61958 — S
21. LII, 18 U.S.C. § 2713 — https://www.law.cornell.edu/uscode/text/18/2713 — P
22. CLOUD Act, division V (PDF publié par le DOJ) — https://www.justice.gov/criminal/media/999391/dl?inline — P
23. LII, 18 U.S.C. § 2703 — https://www.law.cornell.edu/uscode/text/18/2703 — P
24. DOJ, *Promoting Public Safety, Privacy, and the Rule of Law Around the World* (avril 2019) —
    https://www.justice.gov/opa/press-release/file/1153446/download — P
25. CJUE, communiqué 117/15 — https://curia.europa.eu/jcms/upload/docs/application/pdf/2015-10/cp150117fr.pdf — P
26. CJUE, communiqué 91/20 — https://curia.europa.eu/jcms/upload/docs/application/pdf/2020-07/cp200091fr.pdf — P
27. Tribunal de l'UE, communiqué 106/25 — https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-09/cp250106fr.pdf — P
28. WilmerHale, *European Court of Justice to Review Challenge to EU-U.S. Data Privacy Framework* (1er décembre 2025) —
    https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20251201-european-court-of-justice-to-review-challenge-to-eu-us-data-privacy-framework — J
29. CDT, *What the PCLOB Firings Mean for the EU-US Data Privacy Framework* (février 2025) —
    https://cdt.org/insights/what-the-pclob-firings-mean-for-the-eu-us-data-privacy-framework/ — S
30. ANSSI, référentiel SecNumCloud 3.2 — https://cyber.gouv.fr/sites/default/files/document/secnumcloud-referentiel-exigences-v3.2.pdf — P
31. Sénat, compte rendu du 10 juin 2025 — https://www.senat.fr/compte-rendu-commissions/20250609/ce_commande_publique.html — P
32. Le Monde informatique, 19 décembre 2025 —
    https://www.lemondeinformatique.fr/actualites/lire-s3ns-obtient-la-qualification-secnumcloud-pour-premi3ns-98860.html — J
33. Banque des Territoires (Localtis), 13 janvier 2026 —
    https://www.banquedesterritoires.fr/souverainete-numerique-lanssi-defend-la-solidite-du-label-secnumcloud — J
34. Next, 9 octobre 2026 — https://next.ink/260765/secnumcloud-bleu-vise-desormais-une-qualification-pour-la-fin-dannee/ — J

## 7. Histoire (étape 6)

**Faits clés**

- CTSS : « Fernando Corbató and two of his MIT Computer Center staff members,
  Robert Daley and Marjorie Merwin, starting working on the design […] in the
  spring of 1961. The system was first demonstrated in November of 1961 » ;
  les remerciements parlent de « Marjorie Daggett » [35].
- McCarthy, centenaire du MIT (1961) : « Computing may someday be organized as a
  public utility just as the telephone system is a public utility » (cité par
  Garfinkel) [36].
- « Cloud computing » : agenda de Sean O'Sullivan (NetCentric), 29 octobre
  1996, et document Compaq du 14 novembre 1996 ; ni George Favaloro ni
  O'Sullivan ne peuvent prouver la paternité ; le nuage des schémas
  représentait le réseau [37].
- OVH : fondé en 1999 par Octave Klaba, étudiant à l'ICAM de Lille, famille
  émigrée de Pologne ; siège et premiers centres à Roubaix [38] ; chiffres
  2026 : 46 centres de données sur 4 continents, 1,7 million de clients,
  1,145 milliard d'euros de revenus [39].
- Alibaba Cloud : « world's fourth largest and Asia Pacific's largest
  Infrastructure-as-a-Service (IaaS) provider » et « China's largest provider of
  public cloud services » (présentation d'Alibaba Group, non datée) [40]. Année
  de création (2009) non confirmée sur une page lue : non publiée.
- Viktor Glouchkov et OGAS : renvoi au module `histoire-informatique` (étape
  « choix »), sans répéter de détail.

35. IEEE Computer Society, *The Compatible Time Sharing System (1961–1973)* (2011) —
    https://history.computer.org/pubs/2011-06-ctss.pdf — R
36. S. Garfinkel, « The Cloud Imperative », *MIT Technology Review*, 3 octobre 2011 —
    https://www.technologyreview.com/2011/10/03/190237/the-cloud-imperative/ — J
37. A. Regalado, « Who Coined “Cloud Computing”? », *MIT Technology Review*, 31 octobre 2011 —
    https://www.technologyreview.com/2011/10/31/257406/who-coined-cloud-computing/ — J
38. OVHcloud, *Notre histoire* — https://corporate.ovhcloud.com/fr/company/history/ — S
39. OVHcloud, page d'accueil institutionnelle — https://corporate.ovhcloud.com/fr/ — S
40. Alibaba Group, présentation d'Alibaba Cloud —
    https://www.alibabagroup.com/about-alibaba-businesses-1747835448811585536 — S

## 8. Vérifie toi-même

- `rouages.net` → `109.234.166.10` (résolution DNS faite le 25 décembre 2026 par
  DNS sur HTTPS) ; RDAP du RIPE NCC : plage 109.234.164.0-109.234.167.255,
  nom `O2SWITCH`, pays `FR` [41]. Le contact technique de la plage est une
  personne nommée : ne pas le publier.
- `whois` sur une adresse RIPE affiche `netname` et `country` (champs RIPE).

41. RIPE NCC, RDAP — https://rdap.db.ripe.net/ip/109.234.166.10 — P

## Points ouverts et lectures partielles

- **WebFetch (résumé par un modèle)** : MIT Technology Review (Garfinkel,
  Regalado), Seban et associés, WilmerHale, CDT, Alibaba Group ont été lus via
  un outil qui résume la page ; les citations reprises ont été vérifiées dans
  ce résumé, pas dans le texte brut.
- **Pourvoi C-703/25 P** : le numéro et l'absence d'arrêt au 25 décembre 2026
  viennent de résumés de recherche (blogs juridiques de 2026) ; le registre de
  la CJUE et l'avis au JO (C/2025/6610) n'ont pas pu être lus (page vide ou
  bloquée). Une ordonnance du 4 juin 2026 admettant Microsoft comme partie
  intervenante est citée par DataGuidance, page non lue.
- **Questions parlementaires européennes** sur le PCLOB (P-10-2025-000941,
  E-10-2025-000540) : bloquées (403).
- **cyber.gouv.fr** (catalogue des offres qualifiées) : page rendue en
  JavaScript, non lue ; les qualifications de S3NS et l'état de Bleu viennent
  de la presse.
- **Popek et Goldberg (1974)** : page de l'ACM bloquée, non citée.
- **McCarthy** : la citation vient d'un article de 2011 ; le texte de la
  conférence de 1961 (publié dans *Management and the Computer of the Future*,
  1962) n'a pas été lu ; un document du DTIC (AD0609296) l'évoque, non lu
  (téléchargement refusé).
- **Marjorie Merwin / Daggett** : le module écrit « Marjorie Merwin (plus tard
  Daggett) » d'après les deux noms utilisés par la brochure ; le lien (nom
  d'épouse) est une déduction à confirmer.
- **Jugements OVH** : un second jugement (Bluepad, mars 2023) et un arrêt de la
  cour d'appel de Douai sont mentionnés par des résumés de recherche, non lus ;
  le module ne cite que le jugement du 26 janvier 2023 (première instance).
- Wikipédia : aucun renvoi ajouté (aucun article labellisé vérifié sur le sujet).
