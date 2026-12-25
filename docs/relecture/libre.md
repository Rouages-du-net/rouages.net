# Relecture : Le logiciel libre et les communs numériques (`/modules/libre/`)

- Page : `src/pages/modules/libre.astro`
- Animations : `src/components/animations/libre/Libertes.astro`, `Licences.astro`, `Pile.astro` (données dans `src/lib/libre.ts`, vérifiées par `tests/unit/libre.test.ts`)
- Dossier de sources : `docs/sources/libre.md`
- Date de vérification affichée : 25 décembre 2026 (`<MiseAJour date="2026-12-25" evolutif="changements de licence, financements publics, définition de l'IA open source" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« état au 25 décembre 2026 » : Sovereign Tech Agency et NLnet, bourses d'Outreachy ; chiffres datés du 25 décembre 2026 : SILL, Software Heritage, `package-lock.json`, signatures des lettres de 2021)
- Préparée le 25 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`
- Termes ajoutés au glossaire : `code-source`, `open-source`, `copyleft`, `forge`, `dependance` (`src/data/glossaire.ts`) ; termes réutilisés : `compilateur`, `logiciel-libre`, `communs`
- Questions « Teste-toi » : `src/data/profs.ts`, fiche `libre`

## 1. Faits à vérifier

- [ ] **F1** · étape « Le code source », 🔴 : OSD, critère 2 (« forme préférée », code obscurci et formes intermédiaires exclus) ; GPL v3, définition de la « source correspondante ». Source : dossier, étape 0 [lu].
- [ ] **F2** · étape « Le code source », histoire : SHARE (1955), logiciels non facturés par les constructeurs, dégroupage d'IBM en 1969 (« du jour au lendemain »). Source : Computer History Museum (dossier [lu] ; une source secondaire date l'annonce de 1968).
- [ ] **F3** · étape « Le code source », histoire : lettre de Bill Gates du 3 février 1976, Altair BASIC, citation traduite. Source : transcription DigiBarn [lu].
- [ ] **F4** · étape « Quatre libertés », 🟢 et animation : les quatre libertés, numérotées de 0 à 3, reformulées. Source : définition de la FSF **[non lu : gnu.org indisponible le 25 décembre 2026]**, corroborée par la GPL v3 et deux pages de fsf.org [lu]. → relire gnu.org/philosophy/free-sw.fr.html.
- [ ] **F5** · étape « Quatre libertés », 🟡 : FSF fondée en 1985 par Stallman ; « politique et éthique » ; 3 février 1998, Netscape, Christine Peterson (Foresight Institute) ; OSI fondée en 1998 (Raymond, Perens). Source : fsf.org, opensource.org, Opensource.com [lu].
- [ ] **F6** · étape « Quatre libertés », 🔴 : dix critères, DFSG de Bruce Perens adoptées par Debian en 1997, exemple de la recherche génétique ; « philosophique et politique » (OSI). Source : OSD et histoire de l'OSI [lu].
- [ ] **F7** · étape « Quatre libertés », mythes : GPL « charge for them if you wish », OSD critère 1 ; vente de support (Marquess). Source : dossier [lu].
- [ ] **F8** · étape « Les licences », 🟢 🟡 🔴 et animation : réponses de l'exercice (MIT, Apache 2.0, GPL v3, AGPL v3, aucune licence) ; « convey », § 2 de la GPL, § 13 de l'AGPL, licence de brevets d'Apache. Source : textes des licences sur opensource.org et apache.org [lu].
- [ ] **F9** · étape « Les licences », 🟡 et 🔴 : « avec obligation de réciprocité » et liste des licences de l'article D323-2-1 du CRPA. Source : Légifrance [lu].
- [ ] **F10** · étape « Les licences », 🟡 : CC BY-SA 4.0 (usage commercial, attribution, mêmes conditions) ; Creative Commons déconseille ses licences pour le logiciel ; ce site : textes CC BY-SA 4.0, code MIT. Source : creativecommons.org [lu] ; `LICENSE`, `a-propos.astro`.
- [ ] **F11** · étape « Les licences », vérifie toi-même : 379 paquets dans `package-lock.json`, dont 299 sous MIT (comptage du 25 décembre 2026, commit 891943d) ; `about:license` dans Firefox (non sourcé). → recompter si les dépendances ont changé ; ouvrir `about:license`.
- [ ] **F12** · étape « Les licences », mythes : sans licence, pas de permission ; GitHub permet seulement de voir et « forker ». Source : choosealicense.com [lu].
- [ ] **F13** · étape « Comment se fabrique », 🟢 : GitHub, rachat annoncé par Microsoft le 4 juin 2018 ; plus de 180 millions de développeur·ses en 2025. Source : Microsoft ; Octoverse 2025 [lu].
- [ ] **F14** · étape « Comment se fabrique », 🟡 : Guido van Rossum, 12 juillet 2018 (« vacances permanentes », pas de successeur) ; conseil de cinq personnes élu par les développeur·ses principaux (PEP 13) ; responsable de Debian élu pour un an ; contrat social de 1997, « 100 % libre ». Source : dossier, étape 3 [lu].
- [ ] **F15** · étape « Comment se fabrique », 🔴 : environ 2 000 développeur·ses par cycle, fenêtre d'environ deux semaines, chaîne de confiance, « day jobs » ; Git créé en 2005 par la communauté du noyau, en particulier Torvalds. Source : documentation du noyau [lu] ; Pro Git [lu].
- [ ] **F16** · étape « Comment se fabrique », histoire : excuses de Linus Torvalds le 16 septembre 2018 et ajout d'un code de conduite annoncé dans le même message ; Outreachy, trois mois, 7 000 dollars, public visé (état au 25 décembre 2026). Source : LKML [lu] ; outreachy.org [lu].
- [ ] **F17** · étape « Qui paie ? », 🟡 : Heartbleed (erreur introduite en décembre 2011, diffusée le 14 mars 2012, corrigée le 7 avril 2014 ; Apache et nginx > 66 % des sites actifs ; clés privées) ; Steve Marquess, 12 avril 2014 (environ 2 000 dollars par an, « au moins six » personnes à plein temps, « pas une seule », le « mystère »). Source : heartbleed.com, NVD, blog de Marquess [lu].
- [ ] **F18** · étape « Qui paie ? », animation `Pile` (xz) : sshd → libsystemd → liblzma (patch des distributions pour systemd) ; « projet de loisir non rémunéré » (Collin, 2022) ; versions 5.6.0 et 5.6.1 publiées par « Jia Tan » ; Freund, 29 mars 2024, une demi-seconde, Debian sid. Source : Freund, Collin, Tukaani [lu].
- [ ] **F19** · étape « Qui paie ? », 🔴 : CVE-2024-3094, note 10 sur 10 ; déclencheur dans les archives publiées, charge dans des fichiers de test déguisés. Source : NVD (API) [lu] ; Freund [lu].
- [ ] **F20** · étape « Qui paie ? », animation `Pile` (left-pad) : 273 paquets retirés (kik et 272 autres), 22 mars 2016 vers 14 h 30 (heure du Pacifique), centaines d'échecs par minute, copie en dix minutes, ancienne version republiée, panne de 2 h 30, changements annoncés. Source : blog de npm [lu].
- [ ] **F21** · étape « Qui paie ? », 🔴 : Sovereign Tech Fund lancé en octobre 2022 ; Sovereign Tech Agency, filiale de SPRIND, financée par le ministère fédéral du Numérique ; Let's Encrypt, KDE, Mastodon ; seuil de 50 000 € ; NLnet (EUnet 1982, microsubventions, NGI Zero rattaché à la Commission européenne) (état au 25 décembre 2026). Source : sovereign.tech, nlnet.nl [lu].
- [ ] **F22** · étape « Qui paie ? », qui décide : citations de la Sovereign Tech Agency (« de plus en plus fragile », « beaucoup plus de gens utilisent… ») ; légende de xkcd n° 2347, traduite. Source : sovereign.tech [lu] ; image de xkcd regardée [lu].
- [ ] **F23** · étape « Au-delà du code », 🟡 : Wikipédia sous CC BY-SA 4.0 (usage commercial permis) ; OpenStreetMap sous ODbL ; Licence ouverte. Source : Wikimedia, OSM, CRPA D323-2-1 [lu].
- [ ] **F24** · étape « Au-delà du code », 🟡 et 🔴 : loi du 7 octobre 2016 ; codes sources dans l'article L300-2 du CRPA ; article 16 (« encouragent ») ; SILL établi par des agents publics volontaires, 672 entrées le 25 décembre 2026 ; pôle Open Source et Communs numériques depuis septembre 2024, circulaire du 27 avril 2021. Source : Légifrance [lu] ; data.gouv.fr [résumé] ; API du SILL et code.gouv.fr [lu].
- [ ] **F25** · étape « Au-delà du code », 🔴 : Software Heritage soutenue par l'UNESCO et l'Inria, cofondée par Roberto Di Cosmo ; plus de 32 milliards de fichiers, 6,5 milliards de modifications, 468 millions de dépôts (25 décembre 2026). Source : softwareheritage.org [lu et résumé] ; API des compteurs [lu].
- [ ] **F26** · étape « Les débats », 🟡 : MongoDB et SSPL (16 octobre 2018, citation « capter toute la valeur… sans rien rendre », non approuvée par l'OSI) ; Elastic (14 janvier 2021 ; AWS selon S. Banon en 2024) ; HashiCorp, Terraform, MPL 2.0 → BSL (2023) ; Redis, deux licences « source disponible » (20 mars 2024) ; OpenTofu (20 septembre 2023) et Valkey (28 mars 2024, Amazon, Google, Oracle) à la Linux Foundation ; AGPL ajoutée par Elastic (29 août 2024) et Redis (1er mai 2025) ; « ça a marché », confusion « (presque) » dissipée. Source : dossier, étape 6 [lu] ; HashiCorp lu seulement à travers la Linux Foundation.
- [ ] **F27** · étape « Les débats », 🔴 : OSAID 1.0 (octobre 2024 : utiliser, étudier, modifier, partager ; code, paramètres, « information sur les données ») ; justification de l'OSI (santé, vie privée, savoirs autochtones) ; FSF, 22 octobre 2024 (données d'entraînement brutes exigées). Source : opensource.org, fsf.org [lu].
- [ ] **F28** · étape « Les débats », qui décide : « avec assez d'yeux, tous les bugs sont superficiels » (Raymond, « loi de Linus ») ; Heartbleed restée deux ans ; Freund a lu le code et les scripts. Source : catb.org [lu] ; heartbleed.com ; Freund [lu].
- [ ] **F29** · étape « Qui a fait le libre ? », 🟡 : Lua (1993, PUC-Rio, Petrobras, trois auteurs, licence non commerciale qui « n'a pas marché », Lua 2.1 libre en 1995) ; Ruby (Matsumoto, 1995, norme JIS en 2011) ; Sahana (Sri Lanka, tsunami de 2004, « secours » en cinghalais) ; Inde, 5,2 millions de nouveaux comptes GitHub en 2025, Brésil et Indonésie. Source : lua.org [lu] ; ruby-lang.org [lu] ; Impress Watch [lu] ; Sahana [lu] ; Octoverse [lu].
- [ ] **F30** · étape « Qui a fait le libre ? », 🔴 : démission de Stallman (MIT et FSF, 16 septembre 2019 ; « malentendus » et « déformations ») ; lien avec ses messages sur Minsky ; lettre ouverte du 23 mars 2021 (accusations, demandes, signataires) et lettre de soutien ; FSF, 12 avril 2021 ; excuses de Stallman ; environ 3 000 et 6 876 signatures (25 décembre 2026). Source : fsf.org, stallman.org, les deux lettres [lu].

## 2. Points de vigilance

- [ ] **V1** · gnu.org était indisponible pendant toute la recherche : relire la définition du logiciel libre (libertés 0 à 3) et, si possible, « Pourquoi l'open source passe à côté du problème que soulève le logiciel libre », pour vérifier la formulation « la FSF continue de présenter le logiciel libre comme un choix éthique ». → à relire
- [ ] **V2** · étape « Qui a fait le libre ? » : sujet contesté. Le lien entre la démission de 2019 et les messages sur Minsky ne repose que sur le texte de Stallman de 2021 ; ajouter une seconde source indépendante (presse de 2019) ou reformuler. Vérifier l'équilibre : accusations de la lettre ouverte rapportées comme telles (« elle l'accuse »), position de la contre-lettre, réponse de la FSF et de Stallman ; aucun détail personnel (santé, vie privée) repris. → à relire
- [ ] **V3** · étape « Qui paie ? », animation : « Les distributions reviennent à une version saine » ne s'appuie que sur une observation (Ubuntu 24.04.5 : `5.6.1+really5.4.5`) ; citer un avis de sécurité (Debian, CISA). → à vérifier
- [ ] **V4** · étape « Au-delà du code » : le lien entre la loi de 2016 et les mots « codes sources » de l'article L300-2 est déduit de la date d'entrée en vigueur (9 octobre 2016) ; l'article 2 de la loi n'a pas été ouvert. → à vérifier
- [ ] **V5** · étape « Les licences », 🔴 : « Les CeCILL, rédigées pour le droit français » : cecill.info non ouvert. → à vérifier
- [ ] **V6** · étape « Les débats » : HashiCorp connu seulement par le communiqué de la Linux Foundation (partie opposée, qui a lancé la fourche) ; lire le billet d'HashiCorp (répondait 429). → à relire
- [ ] **V7** · étape « Le code source », histoire : 1969 (Computer History Museum) contre 1968 (annonce, selon une autre source) pour le dégroupage d'IBM. → à trancher
- [ ] **V8** · fiche profs : le point de NSI 1re « Identifier les fonctions d'un système d'exploitation » est rattaché pour son commentaire officiel (« Les différences entre systèmes d'exploitation libres et propriétaires sont évoquées ») ; le module ne traite pas les fonctions d'un système d'exploitation. Garder ou retirer. → à trancher
- [ ] **V9** · aucune capture d'archive (`archive`) pour les sources du module : lancer `python3 scripts/sources/archiver.py`. → à faire

## 3. Simplifications à valider

- [ ] **S1** · étape « Le code source », 🟢 : la recette et le gâteau. À valider.
- [ ] **S2** · étape « Quatre libertés », 🟡 : « L'anglais *free* […] semble parler de prix » pour « les nouveaux venus et les entreprises » (d'après Peterson) ; « deux associations privées américaines » (FSF et OSI). À valider.
- [ ] **S3** · animation `Libertes` : situations génériques (« appli gratuite au code fermé », « code sans licence ») ; pour l'appli gratuite, liberté 0 « oui, dans les limites des conditions d'utilisation ». À valider.
- [ ] **S4** · animation `Licences` : réponses simplifiées en trois cases (« Oui », « Oui, à condition… », « Non ») ; pour MIT, « modifier pour soi » = oui (la mention doit rester dans les copies) ; pour « aucune licence », exceptions légales (citation, interopérabilité) passées sous silence. À valider.
- [ ] **S5** · étape « Qui paie ? », 🟢 : « Tout le monde s'en sert, peu de gens les financent » : formulation d'ensemble, appuyée par la Sovereign Tech Agency et Marquess. À valider.
- [ ] **S6** · animation `Pile` (left-pad) : couches intermédiaires génériques (« des paquets qui en dépendent », « des outils de construction », « des milliers de projets ») ; le blog de npm parle de « many thousands of projects ». À valider.
- [ ] **S7** · étape « Les débats », qui décide : « Les logiciels fermés ont aussi leurs failles, et seuls leurs éditeurs peuvent les corriger » : raisonnement, sans source dédiée (WannaCry est traité dans *Se protéger*). À valider.
- [ ] **S8** · glossaire : définitions de `code-source`, `open-source`, `copyleft`, `forge`, `dependance`. À valider.

## 4. Animations

- [ ] **A1** · `Libertes` (étape 1) : cinq situations × quatre libertés, verdict « libre » seulement si les quatre sont accordées (test unitaire). Repli : les cinq situations en listes. À valider.
- [ ] **A2** · `Licences` (étape 2) : cinq licences × cinq actions, réponse puis correction, sans score ; boutons « Voir toutes les réponses » et « Effacer ». Repli : toutes les réponses en listes. À valider.
- [ ] **A3** · `Pile` (étape 4) : deux histoires (xz : six étapes ; left-pad : cinq étapes), brique du bas normale, seule, piégée, retirée puis réparée ; couches au-dessus « exposées » ou « en panne ». Repli : couches et étapes en texte. À valider.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'libre': '<date>'` dans `src/data/relecture.ts`.
