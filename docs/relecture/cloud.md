# Relecture : Le cloud : l'ordinateur de quelqu'un d'autre (`/modules/cloud/`)

- Page : `src/pages/modules/cloud.astro`
- Animations : `src/components/animations/cloud/Voyage.astro`, `Partage.astro`, `QuiGere.astro`, `Elasticite.astro` (données et calculs : `src/lib/cloud.ts`, testés par `tests/unit/cloud.test.ts` ; parcours dans `tests/navigateur/interactions.spec.ts`)
- Dossier de sources : `docs/sources/cloud.md`
- Date de vérification affichée : 25 décembre 2026 (`<MiseAJour date="2026-12-25" evolutif=… />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (parts de marché, cadre de transfert UE–États-Unis, qualifications SecNumCloud) ; « état au 25 décembre 2026 » à l'étape 0 (🟡, protection avancée d'Apple), à l'étape 5 (🔴 et « Qui décide ? ») et dans « Vérifie toi-même » de l'étape 5.
- Préparée le 25 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`

## 1. Faits à vérifier

- [ ] **F1** · étape « Où va ta photo ? », 🟡 : chiffrement sur l'appareil avant l'envoi, TLS, clés gardées par Apple par défaut, 14 catégories de bout en bout, 23 avec la protection avancée (photos, sauvegardes) ; centres de données de prestataires. Source : Apple Platform Security, « iCloud security overview ».
- [ ] **F2** · étape « Où va ta photo ? », 🔴 : région, zones de disponibilité (alimentation et réseau propres), « plusieurs kilomètres », moins de 100 km ; S3 : au moins trois zones sauf One Zone, 99,999999999 %, perte d'une zone. Sources : AWS (S3, régions et zones).
- [ ] **F3** · étape « Où va ta photo ? », « Vérifie toi-même » : chemins des réglages iPhone et Android. Sources : aides Apple et Google.
- [ ] **F4** · étape « Une machine pour plusieurs », 🔴 : namespaces, cgroups ; comparaison VM et conteneur (noyau propre, isolement plus fort) ; Lambda annoncé le 13 novembre 2014, tranches de 100 ms à l'époque. Sources : pages de manuel Linux ; Docker ; AWS.
- [ ] **F5** · étape « Une machine pour plusieurs », histoire : CP/CMS conçu en 1964 au centre scientifique d'IBM à Cambridge, CP-40 opérationnel en 1966 sur un 360/40 modifié, CP-67, production depuis 1967, VM/370 en 1972 ; « identique à son modèle réel » ; « l'équipe de Robert Creasy ». Source : Creasy 1981. Voir V5.
- [ ] **F6** · étape « IaaS, PaaS, SaaS », 🔴 : NIST SP 800-145 (septembre 2011), cinq caractéristiques, contrôle du client par modèle, quatre déploiements ; citation AWS sur la responsabilité partagée. Sources : NIST ; AWS.
- [ ] **F7** · étape « Payer à l'usage », 🔴 : EC2 en août 2006, « en quelques minutes », payer la capacité utilisée ; frais de sortie (Autorité de la concurrence, 2023, repris du module `economie`). Sources : AWS ; module `economie`.
- [ ] **F8** · étape « Quand une région tombe », 🟡 : panne S3 du 28 février 2017 (paramètre mal saisi, sous-systèmes index et placement, environ quatre heures, tableau de bord dépendant de S3). Source : rapport AWS.
- [ ] **F9** · étape « Quand une région tombe », 🟡 : incendie de SBG2 le 10 mars 2021 (salle énergie, batteries et onduleurs, SBG1 en partie, aucune victime, clients institutionnels). Source : rapport du BEA-RI.
- [ ] **F10** · étape « Quand une région tombe », 🔴 : incident DynamoDB des 19-20 octobre 2025 (situation de concurrence, enregistrement DNS vide, près de trois heures, EC2 et NLB jusqu'en début d'après-midi, tables globales lisibles ailleurs). Source : rapport AWS.
- [ ] **F11** · étape « Quand une région tombe », « Qui décide ? » : jugement du tribunal de commerce de Lille Métropole du 26 janvier 2023 (sauvegarde « physiquement isolée », environ 93 000 €, clause limitative écartée, pas de faute anti-incendie retenue) ; enseignements du BEA-RI ; réponse d'OVHcloud. Sources : Seban et associés ; BEA-RI. Voir V3.
- [ ] **F12** · étape « Quelle loi s'applique ? », 🟡 : parts de marché du troisième trimestre 2026 (26, 19, 16 %) ; Cloud Act (« possède, garde ou contrôle », « aux États-Unis ou en dehors ») ; Schrems 2015 et 2020. Sources : Synergy ; 18 U.S.C. § 2713 ; CJUE.
- [ ] **F13** · étape « Quelle loi s'applique ? », 🔴 : titre V de la loi du 23 mars 2018, § 2713 ; contestation (§ 2703 h) ; position du DOJ (juge, cause probable, pas de collecte de masse) ; distinction pénal et renseignement (voir V4) ; Schrems I et II (numéros, dates, motifs) ; cadre du 10 juillet 2023, décret de 2022, DPRC ; Tribunal le 3 septembre 2025 ; pourvoi C-703/25 P pendant. Sources : LII ; DOJ ; CJUE ; Tribunal ; WilmerHale. Voir V1.
- [ ] **F14** · étape « Quelle loi s'applique ? », 🔴 : SecNumCloud 3.2 du 8 mars 2022, § 19.6 (siège UE, 24 % et 39 %, « pas la possibilité technique »). Source : référentiel de l'ANSSI.
- [ ] **F15** · étape « Quelle loi s'applique ? », « Qui décide ? » : audition de Microsoft France au Sénat le 10 juin 2025 (réponse et citation exactes, processus décrit) ; S3NS qualifiée en décembre 2025 ; Bleu en octobre 2026 ; position du directeur général de l'ANSSI ; critiques ; PCLOB (janvier 2025, trois membres sur cinq). Sources : Sénat ; Le Monde informatique ; Next ; Localtis ; CDT. Voir V2.
- [ ] **F16** · étape « Quelle loi s'applique ? », « Vérifie toi-même » : `dig +short rouages.net` → 109.234.166.10 ; `whois` : `netname` O2SWITCH, `country` FR. Source : RDAP du RIPE NCC. Voir V6.
- [ ] **F17** · étape « D'où vient le cloud ? », 🟡 : CTSS (Corbató, Merwin, Daley, printemps 1961, démonstration en novembre 1961) ; citation de McCarthy ; Glouchkov (renvoi) ; « cloud computing » en 1996 (Compaq, NetCentric), nuage des schémas. Sources : brochure IEEE CS ; Garfinkel ; Regalado ; module `histoire-informatique`. Voir V5.
- [ ] **F18** · étape « D'où vient le cloud ? », 🔴 : S3 le 14 mars 2006, EC2 en bêta le 24 août 2006 ; Alibaba Cloud (présentation par Alibaba Group) ; OVH (1999, Octave Klaba, Lille, famille venue de Pologne, 46 centres, 1,7 million de clients en 2026). Sources : Amazon ; AWS ; Alibaba Group ; OVHcloud.
- [ ] **F19** · glossaire : nouveaux termes `cloud`, `machine-virtuelle`, `hyperviseur`, `conteneur`, `iaas`, `paas`, `saas`, `zone-disponibilite`, `cloud-act`, `secnumcloud` ; termes réutilisés : `datacenter`, `chiffrement`, `tls`, `noyau`, `dns`, `rgpd`.
- [ ] **F20** · `src/data/profs.ts` : fiche « cloud » (1 h 30, SNT et BTS SIO ; deux intitulés du thème « Les données structurées et leur traitement » recopiés du programme de 2019 ; un intitulé du bloc 1 du BTS SIO repris d'une autre fiche) et trois questions « Teste-toi » (photo, partager, droit). Voir V7.
- [ ] **F21** · parcours « Préparer un cours de SNT » : nouvelle halte « cloud », étape « photo », dans le thème « Les données structurées et leur traitement ».

## 2. Points de vigilance

- [ ] **V1** · Pourvoi C-703/25 P : le numéro et l'absence d'arrêt au 25 décembre 2026 viennent de résumés de recherche (blogs juridiques) ; le registre de la CJUE n'a pas pu être lu. À vérifier sur curia.europa.eu avant validation, et à mettre à jour si la Cour a statué.
- [ ] **V2** · Bleu : « visait en octobre 2026 une qualification pour la fin de l'année ». Vérifier dans le catalogue de l'ANSSI si la qualification a été obtenue en décembre 2026. L'équilibre de l'encart « Qui décide ? » (Microsoft, ANSSI, offres hybrides, critiques) est à relire.
- [ ] **V3** · Jugement OVH : source secondaire (cabinet d'avocats) ; d'autres montants et un second jugement (Bluepad) circulent, et un arrêt d'appel (Douai) est évoqué sans avoir été lu. Le module précise « en première instance » ; vérifier la suite (appel) et corriger l'encart si elle l'a infirmée.
- [ ] **V4** · « Le Cloud Act vise les enquêtes pénales ; les arrêts Schrems portaient sur le renseignement » : déduit des textes lus (livre blanc du DOJ, communiqué 91/20 sur les « programmes de surveillance »). La première version citait la section 702 du FISA, retirée faute de source lue ; l'arrêt C-311/18 lui-même pourrait être ajouté.
- [ ] **V5** · Histoire : « l'équipe de Robert Creasy » (Creasy est l'auteur de l'article ; son rôle de chef de projet vient de métadonnées) ; « Marjorie Merwin (plus tard Daggett) » est une déduction à partir des deux noms de la brochure ; la citation de McCarthy vient d'un article de 2011, pas du texte de 1961.
- [ ] **V6** · Hébergeur de rouages.net : exemple qui peut vieillir (changement d'hébergeur). Le résultat de `whois` peut varier selon l'outil ; vérifier sur une vraie machine.
- [ ] **V7** · BTS SIO : l'intitulé « Mettre à disposition des utilisateurs un service informatique » est repris d'une autre fiche, pas relu dans le référentiel ; le lien avec le module (choisir un modèle IaaS, PaaS ou SaaS, prévoir les sauvegardes) est une interprétation.
- [ ] **V8** · Apple « certaines données sont stockées dans des centres de données de prestataires » : la page lue parle de « third-party data center » sans nommer de prestataire ; ne pas en nommer.
- [ ] **V9** · Parts de marché : reprises du module `economie` (même source). Si l'un est mis à jour, mettre à jour l'autre.

## 3. Simplifications à valider

- [ ] **S1** · Animation `Voyage` : une région à trois zones ; trois copies (modèle de S3 Standard, pas de tous les services) ; 3 Mo pour une photo ; la photo est montrée chiffrée avant l'envoi alors que la protection dépend du service et du réglage.
- [ ] **S2** · Animation `Partage` : trois machines virtuelles et six conteneurs ; « démarre en une seconde environ » (Docker) ; « serverless » montré comme des fonctions sur les machines du fournisseur, sans détail (machines virtuelles légères, isolement) ; l'exemple de la boulangerie et de la mairie est inventé.
- [ ] **S3** · Exercice `QuiGere` : neuf couches et deux réponses possibles par couche ; en réalité, certaines couches sont partagées (réseau en IaaS, réglages en SaaS) : les nuances sont dans les notes de correction. La ligne « données » toujours au client vient du modèle de responsabilité partagée, pas du NIST.
- [ ] **S4** · Animation `Elasticite` : journée inventée, un serveur pour 1 000 personnes, pas d'une heure, réaction avec une heure de retard (en réalité, quelques minutes), marge de 20 % ; aucun prix réel. Le 🟡 le dit (« exemple inventé »).
- [ ] **S5** · Étape 0, 🟢 : « elle en fait plusieurs copies dans des bâtiments différents » : vrai pour les grands services de stockage, pas garanti pour tout service.
- [ ] **S6** · Étape 2, 🟢 : la comparaison terrain nu, appartement meublé, chambre d'hôtel.

## 4. Animations

- [ ] **A1** · `Voyage` (étape 0) : 6 étapes (photo, chiffrement, réseau, trois copies, zone détruite, région coupée), texte « lisible ou non ». Repli : liste des 6 étapes.
- [ ] **A2** · `Partage` (étape 1) : 5 étapes (un client, machines virtuelles, partagé et isolé, conteneurs, serverless), avec « partagé » et « isolé » à chaque étape. Repli : les 5 étapes avec leurs deux lignes.
- [ ] **A3** · `QuiGere` (étape 2) : 4 modèles, 9 couches, boutons radio, correction couche par couche avec des notes, sans score. Repli : tableau de correction complet.
- [ ] **A4** · `Elasticite` (étape 3) : serveurs fixes (curseur de 1 à 12), automatique, automatique avec pic prévu ; barres de la demande, ligne des serveurs, heures saturées ; bilans 96, 240, 79, 88 heures. Repli : bilans de quatre stratégies.
- [ ] **A5** · Aucune animation ne boucle ni n'a de mouvement continu.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'cloud': '<date>'` dans `src/data/relecture.ts`.
