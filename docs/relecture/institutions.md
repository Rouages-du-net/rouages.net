# Relecture : Qui décide : les institutions d'internet (`/institutions/` et `/institutions/<slug>/`)

- Pages : `src/pages/institutions/index.astro`, `src/pages/institutions/[slug].astro`
- Animation : `src/components/animations/institutions/Carte.astro` (données : `src/data/institutions.ts`, fiches `FICHES`, acteurs `AUTRES`, liens `LIENS`)
- Dossier de sources : `docs/sources/institutions.md` (et, pour les faits repris, `docs/sources/gouvernance-technique.md` et `docs/sources/etats-regulation.md`)
- Date de vérification affichée : 24 novembre 2026 (`VERIFIE = '2026-11-24'`, utilisée par `<MiseAJour>` et par `verifie` de `<Sources>` sur toutes les pages) ; évolutif : oui pour les fiches qui ont un encart `etat` et pour la page d'index → Corrigé le 05/12/2026 : `VERIFIE = '2026-12-05'` ; toutes les fiches revérifiées ; chaque encart `etat` commence par « État au 5 décembre 2026 ».
- Préparée le 5 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Cohérence : les modules *Gouvernance technique* et *États et régulation* (revus le 29 novembre 2026) n'ont pas été modifiés ; les chiffres repris (nombre de RFC, UIT, AFRINIC, FGI) suivent leur état du 29 novembre.
- Ton : repris le 5 décembre 2026 (chapô de l'index, encarts « état au », pouvoirs du CEPD, débats de l'IETF ; faits et sources inchangés)

## 1. Faits à vérifier

### ietf — Internet Engineering Task Force

- [ ] **ietf-F1** · nature : communauté sans personnalité juridique ni membres ; IETF Administration LLC créée en 2018. Source : RFC 8711 ; GT. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **ietf-F2** · création : janvier 1986, San Diego, 21 participant·es. Source : GT (RFC 4677). → Vérifié (dossier, déjà dans le dépôt) : rien à changer.
- [ ] **ietf-F3** · chaîne de nomination : NomCom tiré au sort ; l'IAB confirme l'IESG, le conseil de l'ISOC confirme l'IAB. Source : RFC 8713 § 3.7.3. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **ietf-F4** · budget 2026 : environ 14 M$ de recettes, dont 4,6 M$ de réunions. Source : billet du budget 2026. → Vérifié (dossier [lu] : 14 007 414 $, 4 551 753 $). Ajout le 05/12/2026 : projet de budget 2027 (10 novembre 2026), 14,4 M$ de recettes et léger déficit (billet lu).
- [ ] **ietf-F5** · financement : ISOC 47,1 M$ de 2024 à 2029 ; subvention de l'ICANN ; don d'ARIN de 1 M$ en 2025. Source : billets IETF. → Corrigé le 05/12/2026 : le projet de budget 2027 indique « ICANN grant revenue ended in 2026 » : « et, jusqu'en 2026, une subvention de l'ICANN ».
- [ ] **ietf-F6** · « environ 8 900 » RFC publiées. Source : GT (ancien comptage). → Corrigé le 05/12/2026 : « près de 9 900 au 28 novembre 2026 », aligné sur le module Gouvernance technique (9 869 RFC dans l'index du 28 novembre 2026, grille GT V1) ; index des RFC ajouté aux sources.
- [ ] **ietf-F7** · pouvoirs : normes volontaires, citation « l'IETF ne contrôle en rien internet, ni même ne le surveille ». Source : RFC 4677. → Vérifié (GT) : rien à changer.
- [ ] **ietf-F8** · personnes : Alissa Cooper (présidente 2017-2021), Lixia Zhang (IAB). Source : GT. → Vérifié (déjà dans le dépôt) : rien à changer.

### isoc — Internet Society

- [ ] **isoc-F1** · conseil de 14 membres élus ou nommés par les sections, les organisations membres et l'IETF ; cooptation. Source : page Board of Trustees. → Corrigé le 05/12/2026 : page relue, les 14 comprennent la PDG, sans droit de vote (« ex officio ») : précisé.
- [ ] **isoc-F2** · pays des administrateur·rices 2025 ; 156 880 membres, 124 sections, 79 organisations (2025). Source : rapport annuel 2025, p. 29. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **isoc-F3** · 66 M$ de recettes en 2025, dont 58 M$ de PIR ; 7,3 M$ à l'IETF ; 7,28 M$ de bourses ; 2 M$ aux forums. Source : rapport annuel 2025, p. 30. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **isoc-F4** · vente de PIR (novembre 2019), refus de l'ICANN le 30 avril 2020 (intérêt public, dette de 360 M$). Source : blog de l'ICANN. → Vérifié (dossier [lu]) : rien à changer (voir isoc-V1).
- [ ] **isoc-F5** · Sally Wentworth, présidente-directrice générale. Source : rapport 2025. → Vérifié le 05/12/2026 (page « Team » de l'ISOC) : rien à changer.

### iana — IANA / PTI

- [ ] **iana-F1** · PTI, société à but non lucratif de droit californien, ICANN unique membre, conseil élu par l'ICANN. Source : statuts de l'ICANN, art. 16. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **iana-F2** · registres tenus par Jon Postel dès 1972 ; PTI créée en 2016. Source : GT. → Vérifié (déjà dans le dépôt) : rien à changer.
- [ ] **iana-F3** · financée par l'ICANN : 11,5 M$ pour 2026-2027. Source : budget de l'ICANN FY27, § 4.7. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **iana-F4** · trois « clients » (noms, RIR, IETF). Source : GT ; RFC 2860. → Vérifié : rien à changer.
- [ ] **iana-F5** · personnes : Joyce K. Reynolds, Elise Gerich. → Vérifié (GT). Ajout le 05/12/2026 : Kim Davies, président de PTI, reconduit le 22 octobre 2026 (résolution 2026.10.22.32, lue) ; résolutions ajoutées aux sources.

### icann — ICANN

- [ ] **icann-F1** · conseil de 16 membres votants (8 NomCom, 2 ASO, 2 ccNSO, 2 GNSO, 1 At-Large, PDG). Source : statuts, art. 7. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **icann-F2** · communauté habilitée ; GAC de 184 membres, avis rejetable à 60 % ; quatre agents de liaison. Source : statuts ; GT. → Vérifié : rien à changer (le nombre de membres du GAC n'est affiché ni sur « About » ni sur « Members » de gac.icann.org le 05/12/2026 ; chiffre de GT conservé).
- [ ] **icann-F3** · budget 2026-2027 : 165 M$, 116,8 M$ de redevances, 3 180 bureaux d'enregistrement ; 2,1 M$ des ccTLD, 0,8 M$ des RIR. Source : budget FY27. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **icann-F4** · état : Tripti Sinha réélue présidente du conseil le 22 octobre 2026 ; Kurtis Lindqvist PDG. Source : résolutions du 22 octobre 2026. → Corrigé le 05/12/2026 : résolutions relues (2026.10.22.23 et .26) ; « État au 5 décembre 2026 » ; Lindqvist « reconduit » (il est réélu chaque année par le conseil).
- [ ] **icann-F5** · refus de couper les extensions russes en 2022. Source : GT (lettre du 2 mars 2022). → Vérifié (déjà dans le dépôt) : rien à changer.

### rir — Les cinq registres régionaux et la NRO

- [ ] **rir-F1** · dates et sièges (RIPE NCC 1992, APNIC 1993 à Tokyo puis Brisbane, ARIN 1997, LACNIC 2002, AFRINIC 2005 ; NRO 2003). Source : GT ; `src/data/gouvernance.ts`. → Vérifié (cohérent avec `RIRS`) : rien à changer.
- [ ] **rir-F2** · NRO : une personne par registre ; rôle de l'ASO, deux sièges au conseil de l'ICANN. Source : nro.net/about ; aso.icann.org. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **rir-F3** · APNIC 34,2 M AUD (2025), réduction de 50 % ; ARIN 21,3 M$ de janvier à août 2026. Source : rapports lus. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **rir-F4** · état AFRINIC (conseil de septembre 2025, PDG désigné, liquidation pendante, ICANN autorisée à intervenir). Source : communiqués AFRINIC ; GT. → Corrigé le 05/12/2026 : liste des actualités d'AFRINIC relue (dernière entrée le 26 novembre 2026), aucune décision nouvelle ; « État au 5 décembre 2026 » ; « en poste au 1ᵉʳ janvier 2027 » (ambigu) devient « qui doit prendre ses fonctions le 1ᵉʳ janvier 2027 ».
- [ ] **rir-F5** · refus du RIPE NCC de retirer des adresses à la Russie (2022). Source : GT. → Vérifié (déjà dans le dépôt) : rien à changer.

### w3c — World Wide Web Consortium

- [ ] **w3c-F1** · organisation à but non lucratif depuis janvier 2023 ; créée en octobre 1994 au MIT. Source : w3.org/consortium ; GT. → Vérifié : rien à changer.
- [ ] **w3c-F2** · conseil : 7 élu·es, 3 nommé·es par les partenaires, jusqu'à 2 coopté·es ; Tim Berners-Lee sans droit de vote. Source : w3.org/governance/board. → Vérifié le 05/12/2026 (page relue) : rien à changer.
- [ ] **w3c-F3** · plus de 330 membres ; une cinquantaine de salarié·es. Source : w3.org/consortium. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **w3c-F4** · état : Léonie Watson préside le conseil ; Dominique Hazaël-Massieux PDG par intérim depuis le 28 mai 2026. → Corrigé le 05/12/2026 : présidence vérifiée (page du groupe Board, « Chair : Léonie Watson ») ; aucune nomination de PDG trouvée ; « État au 5 décembre 2026… aucun·e successeur·e n'a été annoncé·e ».
- [ ] **w3c-F5** · EME (2017), départ de l'EFF, réponse du W3C. Source : lettre de l'EFF ; billet du W3C. → Vérifié (GT) : rien à changer.

### whatwg — WHATWG

- [ ] **whatwg-F1** · fondé en 2004 par des personnes d'Apple, Mozilla et Opera ; comité de pilotage Apple, Google, Microsoft, Mozilla. Source : FAQ du WHATWG. → Vérifié le 05/12/2026 (FAQ relue) : rien à changer.
- [ ] **whatwg-F2** · accord du 28 mai 2019 avec le W3C. Source : MoU. → Vérifié (GT) : rien à changer.
- [ ] **whatwg-F3** · financement « non publié ». → Vérifié (la FAQ ne parle d'aucun financement ; participation gratuite) : rien à changer.

### uit — Union internationale des télécommunications

- [ ] **uit-F1** · 17 mai 1865, Paris, Union télégraphique internationale. Source : UIT, *ITU born in 1865*. → Vérifié (GT) : rien à changer.
- [ ] **uit-F2** · 194 États, plus de 1 000 autres membres ; budget un peu plus de 160 MCHF, 68,4 % payés par les États. Source : *How is ITU funded?* → Vérifié (dossier [lu]) : rien à changer.
- [ ] **uit-F3** · état : réélection de Doreen Bogdan-Martin (12 novembre 2026, 164 voix sur 173), fin de la conférence le 27 novembre. → Corrigé le 05/12/2026 : encart complété avec les élections du 13 novembre (Adel Darwish vice-secrétaire général ; Eric Fournier, Seizo Onoe, Nele Leosk), la clôture (158 États signent les actes finaux) et la prise de fonctions le 15 janvier 2027 ; communiqués de clôture et du vice-secrétaire général lus et ajoutés aux sources.
- [ ] **uit-F4** · CMTI-12 (Dubaï 2012), « New IP » (2019-2020). Source : GT. → Vérifié (déjà dans le dépôt) : rien à changer.

### fgi — Forum sur la gouvernance de l'internet

- [ ] **fgi-F1** · Agenda de Tunis (2005) ; forum permanent par la résolution du 17 décembre 2025 ; plus de 170 forums nationaux et régionaux ; financement durable demandé au secrétaire général. Source : A/RES/80/173 ; Agenda de Tunis. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **fgi-F2** · état : forum 2026 à Nairobi du 14 au 18 décembre. → Corrigé le 05/12/2026 : dates revérifiées (agenda d'EDRi, UNU), « État au 5 décembre 2026 », précision « le premier depuis qu'il est permanent » (UNU) ; sources Indico et EDRi ajoutées.

### cepd — Comité européen de la protection des données

- [ ] **cepd-F1** · organe de l'UE doté de la personnalité juridique ; composition ; Commission sans droit de vote ; secrétariat fourni par le Contrôleur européen. Source : RGPD art. 68, 73, 75. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **cepd-F2** · présidence élue pour cinq ans. → Corrigé le 05/12/2026 : ajout « une présidente, Anu Talus, et deux vice-président·es » (site du CEPD lu ; était en résumé seulement).
- [ ] **cepd-F3** · décisions contraignantes, amende de 1,2 Md€ à Meta. Source : DPC ; ER. → Vérifié : rien à changer (formulation reprise, voir cepd-V1).

### cnil — Commission nationale de l'informatique et des libertés

- [ ] **cnil-F1** · collège de 18 membres (6, 5, 4, 2, 1). Source : rapport annuel 2025, p. 14-15. → Vérifié (page « Statut et organisation » relue) : rien à changer.
- [ ] **cnil-F2** · « une formation restreinte de 5 membres ». → Corrigé le 05/12/2026 : la CNIL écrit « 5 membres et un Président distinct du Président de la CNIL » (loi, art. 9-I : « un président et cinq autres membres ») : « un président et cinq autres membres du collège, sans la présidente de la CNIL » ; page CNIL ajoutée aux sources.
- [ ] **cnil-F3** · Marie-Laure Denis présidente depuis février 2019. → Vérifié (rapport 2025 ; aucune annonce de changement trouvée le 05/12/2026) : rien à changer.
- [ ] **cnil-F4** · 30,2 M€, 303 agents (2025) ; amendes au budget de l'État ; 83 sanctions, 486,8 M€. Source : rapport 2025 ; ER. → Vérifié : rien à changer.

### arcom — Autorité de régulation de la communication audiovisuelle et numérique

- [ ] **arcom-F1** · « autorité indépendante » (qualification non vérifiée au dossier). → Corrigé le 05/12/2026 : « autorité publique indépendante, dotée de la personnalité juridique » (FAQ de l'Arcom, lue).
- [ ] **arcom-F2** · collège de neuf membres nommés par cinq autorités, six ans non renouvelables. Source : Sénat r25-068. → Corrigé le 05/12/2026 : détail des cinq autorités ajouté (FAQ de l'Arcom) ; ajout du président, Martin Ajdari, depuis le 2 février 2025 (FAQ de l'Arcom ; proposition de l'Élysée du 28 novembre 2024).
- [ ] **arcom-F3** · 49,9 M€ et 379 emplois (loi de finances 2025). Source : Sénat. → Vérifié (dossier [lu]) : rien à changer (chiffres 2026 en résumé seulement).
- [ ] **arcom-F4** · rôle de coordinateur pour les services numériques (DSA), écarté faute de lecture. → Corrigé le 05/12/2026 : ajouté à « Ce qu'elle fait » (communiqué de l'Arcom du 22 mai 2024, lu : loi SREN, avec la CNIL et la DGCCRF).

### arcep — Autorité de régulation des communications électroniques, des postes et de la distribution de la presse

- [ ] **arcep-F1** · créée en 1996 ; 7 membres (3 + 4), parité, six ans irrévocables et non renouvelables ; près de 185 agents. Source : DGE ; arcep.fr. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **arcep-F2** · état : mandat de Laure de La Raudière jusqu'au 3 janvier 2027 ; appel à candidatures du 17 juillet 2026. → Corrigé le 05/12/2026 : ajout de la proposition, le 30 novembre 2026, d'Éric Bothorel, député des Côtes-d'Armor, et de la procédure de l'article 13 (deux sources de presse indépendantes : LCP et Journal du Net ; aussi Next) ; « État au 5 décembre 2026 ».

### anssi — Agence nationale de la sécurité des systèmes d'information

- [ ] **anssi-F1** · service à compétence nationale rattaché au SGDSN ; 2009 ; Vincent Strubel ; environ 660 agents ; environ 20 000 entités avec NIS 2. Source : audition du 13 mai 2026. → Vérifié (dossier [lu] ; aucune annonce de changement de direction trouvée le 05/12/2026) : rien à changer.
- [ ] **anssi-F2** · état : loi NIS 2 non promulguée, examen à l'Assemblée le 9 novembre 2026. → Corrigé le 05/12/2026 : dossier législatif de l'Assemblée lu : adoption au Sénat le 12 mars 2025, à l'Assemblée le 17 novembre 2026, commission mixte paritaire convoquée le 24 novembre, pas de promulgation ; « État au 5 décembre 2026 ».

### afnic — Association française pour le nommage Internet en coopération

- [ ] **afnic-F1** · association loi 1901, 1997 ; conseil de 10 membres (5 désignés, 5 élus). Source : afnic.fr. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **afnic-F2** · 24,68 M€ de produits (2025), aucune subvention, 11 % pour l'intérêt général ; plus de 4,3 millions de noms ; huit extensions ultramarines depuis juin 2026. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **afnic-F3** · désignation par arrêté du 20 septembre 2021, convention de 2022 ; QPC 2010-45. → Vérifié (dossier [lu]) : rien à changer.
- [ ] **afnic-F4** · état : consultation (juillet-octobre 2026) sur une prolongation de cinq ans. → Corrigé le 05/12/2026 : « État au 5 décembre 2026 » ; aucune décision publiée trouvée. La page de la DGE se contredit (en-tête : 28 juillet-15 août ; texte : jusqu'au 15 octobre) : formulation « juillet-octobre » conservée, noté au dossier.

## 2. Points de vigilance

### isoc — Internet Society

- [ ] **isoc-V1** · vente du .org : seule la position de l'ICANN est donnée ; la ligne éditoriale demande toutes les parties. → Corrigé le 05/12/2026 : ajout de la position de l'ISOC (billet d'Andrew Sullivan, alors PDG, 1er mai 2020, lu) ; source ajoutée.

### ietf — Internet Engineering Task Force

- [ ] **ietf-V1** · « participation dominée par… la Chine » : la Chine n'est pas dans le dossier, qui parle d'Amérique du Nord, d'Europe et de quelques entreprises. → Corrigé le 05/12/2026 : rattaché à l'enquête 2025 de l'IETF (Europe et Amérique du Nord, plus des trois quarts des réponses), comme le module Gouvernance technique.

### cepd — Comité européen de la protection des données

- [ ] **cepd-V1** · auteur de source « CEPD et CEPD » (le sigle français désigne à la fois le comité et le Contrôleur). → Corrigé le 05/12/2026 : « Comité européen et Contrôleur européen de la protection des données ».

### arcep — Arcep

- [ ] **arcep-V1** · Éric Bothorel est un député de la majorité présidentielle, comme l'était Laure de La Raudière en 2021 ; la procédure n'est pas finie au 5 décembre 2026 (auditions non trouvées). → À trancher : l'encart dit « doivent d'abord l'auditionner » ; à mettre à jour après le vote des commissions et le décret (et avant le 3 janvier 2027). → Décidé le 20/12/2026 (D116) : rien à décider : encart à mettre à jour après le vote des commissions et le décret.
- [ ] **arcep-V2** · débat sur la nomination au collège d'une ancienne dirigeante de SFR : présenté comme « un risque… pour les uns, une garantie… pour les autres », mais aucune critique ni défense publique n'a été trouvée (dossier : critique [non trouvé]). → À trancher : reformulé le 05/12/2026 sans attribuer d'avis (« pose la question des conflits d'intérêts ; l'argument inverse, c'est la connaissance du secteur ») ; garder, sourcer (règlement intérieur de l'Arcep sur les déports) ou retirer. → Décidé le 20/12/2026 (D117) : gardé tel quel (recommandation acceptée).

### afnic — Afnic

- [ ] **afnic-V1** · lien de la carte « Afnic → ICANN (finance) » : la part de l'Afnic n'était pas sourcée (seulement le total des ccTLD). → Corrigé le 05/12/2026 : tableau de l'ICANN des contributions des ccTLD (FY25, lu) : .fr 100 000 $ en 2024-2025 ; texte et URL du lien mis à jour.

### arcom — Arcom

- [ ] **arcom-V1** · coordinateur pour les services numériques : présent au dossier en résumé seulement. → Corrigé le 05/12/2026 : voir arcom-F4.

### anssi — ANSSI

- [ ] **anssi-V1** · date d'adoption au Sénat « mars 2025 ou 2026 » (dossier, point 8). → Corrigé le 05/12/2026 : 12 mars 2025 (dossier législatif de l'Assemblée).

## 3. Simplifications à valider

### fgi — FGI

- [ ] **fgi-S1** · « un comité de personnalités est nommé par le secrétaire général » (Leadership Panel) ; le mode de nomination du groupe consultatif (MAG) n'est pas donné. → À trancher : intgovforum.org toujours inaccessible (403) le 05/12/2026 ; formulation laissée telle quelle. → Décidé le 20/12/2026 (D118) : gardé tel quel (recommandation acceptée).

### uit — UIT

- [ ] **uit-S1** · « certains de ses textes sont des traités » (Règlement des radiocommunications, RTI) : statut juridique non relu dans une source primaire (dossier). → À trancher : non revérifié le 05/12/2026 ; laissé tel quel. → Décidé le 20/12/2026 (D119) : gardé tel quel (recommandation acceptée).

### whatwg — WHATWG

- [ ] **whatwg-S1** · « Le groupe repose sur les éditeurs de navigateurs » (financement « non publié ») : déduction. → Vérifié : formulé comme une absence d'information ; rien à changer.

## 4. Animations

### carte — Carte des rapports de force (`Carte.astro`) et pages

- [ ] **carte-A1** · phrases des liens sur les fiches et sous la carte : « ISOC nomme des membres de IETF », « CNIL est membre de CEPD » (articles et élisions manquants, le verbe est collé au sigle). → Corrigé le 05/12/2026 : forme « A → B (type) : précision » dans `[slug].astro` et dans le détail de la carte, comme dans le repli sans JavaScript ; `verbe` de `TYPES_LIENS` sans préposition ; phrase d'aide « Chaque flèche va de l'acteur qui agit vers celui qui reçoit » sur les fiches.
- [ ] **carte-A2** · « Gouvernements (GAC) → UIT (membre) » : le GAC est le comité des gouvernements à l'ICANN, il n'est pas membre de l'UIT. → Corrigé le 05/12/2026 : l'acteur devient « Les États (et le GAC, leur comité à l'ICANN) », étiquette « États (GAC) ».
- [ ] **carte-A3** · « Président·e, Parlement, gouvernement » nomme les collèges de la CNIL et de l'Arcom, alors que des juridictions (Conseil d'État, Cour de cassation, hautes juridictions) et le CESE, la CADA y désignent aussi des membres. → Corrigé le 05/12/2026 : acteur renommé « Pouvoirs publics français (exécutif, Parlement, juridictions) » ; textes des liens CNIL et Arcom détaillés (FAQ de l'Arcom, page CNIL).
- [ ] **carte-A4** · « ICANN → IETF (finance) : une subvention ». → Corrigé le 05/12/2026 : « qui prend fin en 2026 » (projet de budget 2027 de l'IETF).
- [ ] **carte-A5** · « Navigateurs → W3C (finance) » avec pour source la page générale du W3C. → Corrigé le 05/12/2026 : liste des membres du W3C (Apple, Google, Microsoft, Mozilla y figurent) ; texte « Tous quatre membres, donc cotisants ».
- [ ] **carte-A6** · « État → Afnic : nomme 5 administrateurs sur 10 » : quatre sièges viennent de trois ministères, deux de l'Inria. → Corrigé le 05/12/2026 : « trois ministères et l'Inria désignent 5 administrateurs sur 10 ».
- [ ] **carte-A7** · autres liens (ISOC, PIR, IANA, RIR, registres, WHATWG, ONU, CEPD, Arcep, ANSSI) : montants et sources. → Vérifié (montants identiques aux fiches ; URL ouvertes le 05/12/2026, dont la page « stewardship-implementation » de l'ICANN) : rien à changer.
- [ ] **carte-A8** · repli sans JavaScript (liste des liens par type), clavier (Entrée, Espace), `aria-pressed`, couleurs par variables, pas de boucle. → Vérifié (lecture du code) : rien à changer ; la carte garde `min-width: 640px` dans un cadre à défilement interne à 375 px (à vérifier dans Chromium par l'humain).
- [ ] **carte-A9** · type TypeScript : la propriété `archive` des sources n'était pas déclarée dans `SourceFiche`. → Corrigé le 05/12/2026 : `archive?: string` ajouté (le composant `<Sources>` l'affiche déjà).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Pages validées : ajouter `'institutions': '<date>'` dans `src/data/relecture.ts` (si ces pages passent par le bandeau « en construction »).
