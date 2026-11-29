# Relecture : Les IA qui agissent (`/modules/ia-agir/`)

- Page : `src/pages/modules/ia-agir.astro`
- Animations : `src/components/animations/agir/Ligne.astro`, `Freinage.astro` (calculs : `src/lib/agir.ts`)
- Dossier de sources : `docs/sources/ia-agir.md`
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« état au 25 novembre 2026 » pour les robotaxis et les armes autonomes) → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />`, `verifie="2026-11-29"`, « état au 29 novembre 2026 ».
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Percevoir, décider, agir », 🟢 et 🟡 : boucle capteurs, calcul, moteurs ; le retard fait osciller, la mollesse fait arriver trop tard. Source : modèle de l'animation (`src/lib/agir.ts`). → Vérifié (simulation refaite, voir A1) : rien à changer.
- [ ] **F2** · étape « Percevoir, décider, agir », 🔴 : correcteur proportionnel ; les vrais robots ajoutent d'autres termes. Source : code `suivre` (cap = −gain × écart mesuré, borné à ±1,2 rad). → Vérifié : rien à changer.
- [ ] **F3** · étape « Percevoir, décider, agir », histoire : « robot », du tchèque *robota*, « travail forcé », 1920, *R.U.R.* de Karel Čapek. Source : Larousse (dossier [9]). → Vérifié : rien à changer.
- [ ] **F4** · étape « Percevoir, décider, agir », histoire : Elmer et Elsie, 1948-1949, Burden Neurological Institute de Bristol, « tortues », suivent la lumière, contournent les obstacles. Source : Université de Bristol, 2008 (dossier [1]). → Vérifié : rien à changer.
- [ ] **F5** · étape « Percevoir, décider, agir », histoire : Shakey (SRI, 1966-1972), présenté par l'IEEE comme le premier robot mobile « intelligent » ; A* mis au point en 1968. Source : IEEE Milestones ; `ia-chercher.md` § 2. → Vérifié : « premier » attribué à l'IEEE, entre guillemets ; rien à changer.
- [ ] **F6** · étape « Voir n'est pas comprendre », 🟡 : six niveaux SAE de 0 à 5 ; jusqu'au niveau 2, aide ; à partir du niveau 3, le système conduit dans certaines conditions. Source : SAE J3016_202104 (résumé seulement). → Vérifié (conforme au résumé ; norme non lue) : rien à changer.
- [ ] **F7** · étape « Voir n'est pas comprendre », 🟡 : prototype en essai avec une conductrice de sécurité ; surveiller une machine qui marche presque toujours est difficile. Source : NTSB HAR-19/03 (« automation complacency »). → Vérifié : rien à changer.
- [ ] **F8** · étape « Voir n'est pas comprendre », 🔴 : détection à 5,6 s ; véhicule, objet inconnu, cycliste ; trajectoire oubliée à chaque changement ; pas de piéton hors passage prévu. Source : NTSB (dossier). → Vérifié (rapport relu le 29/11/2026) : rien à changer.
- [ ] **F9** · étape « Voir n'est pas comprendre », 🔴 : « il attendait une seconde avant de freiner en urgence, sans prévenir l'opératrice ». Source : NTSB, § 1.5 (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F10** · étape « Voir n'est pas comprendre », histoire : 18 mars 2018, Tempe, femme de 49 ans poussant son vélo hors passage, de nuit ; cause probable et facteurs contributifs du NTSB ; substances. Source : NTSB (dossier [3]). → Vérifié : cause probable complète (opératrice et entreprise), victime non nommée ; rien à changer.
- [ ] **F11** · étape « Voir n'est pas comprendre », mythes : le système avait « vu » la piétonne plus de cinq secondes à l'avance ; sa conception l'empêchait de freiner à fond à temps. Source : NTSB. → Vérifié : rien à changer.
- [ ] **F12** · étape « Plus sûrs que nous ? », 🟡 : étude de *Traffic Injury Prevention* (2025), 56,7 millions de miles, 96 % de moins aux intersections, aucun type d'accident où Waymo ferait pire ; six auteur·rices de Waymo, kilométrage fourni par l'entreprise. Source : Kusano et al. 2025 (résumé, Crossref). → Vérifié : rien à changer.
- [ ] **F13** · étape « Plus sûrs que nous ? », 🟡 : fin 2025, bus scolaires (Texas, Géorgie), enquête de la NHTSA, rappel logiciel, sans blessé. Source : NPR/OPB, 6 décembre 2025 (dossier [5]). → Vérifié : rien à changer.
- [ ] **F14** · étape « Plus sûrs que nous ? », 🟡 : en novembre 2026, la NHTSA enquête sur l'efficacité du rappel, la plupart des cas étant survenus après la correction. Source : Reuters via Stock Analysis ; KXAN (absentes du dossier, voir V3). → Vérifié (Reuters via Stock Analysis, lu le 29/11/2026 : requête de la NHTSA du 6 novembre 2026, 2 895 robotaxis, « calls into question the effectiveness of the recall remedy », la plupart des incidents après le 17 novembre 2025) : rien à changer ; dossier complété.
- [ ] **F15** · étape « Plus sûrs que nous ? », 🔴 : « kilomètres équivalents », références locales à partir des accidents déclarés à la police. Source : Kusano et al. (résumé). → Vérifié : rien à changer.
- [ ] **F16** · étape « Plus sûrs que nous ? », histoire : citations de Waymo (M. Peña) et de la NHTSA. Source : NPR/OPB. → Vérifié : rien à changer.
- [ ] **F17** · étape « Des machines qui tirent ? », 🟢 : « Certaines armes peuvent déjà choisir et frapper une cible sans intervention humaine. » Source : aucune (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F18** · étape « Des machines qui tirent ? », 🟡 : définition du CICR ; position de mai 2021 (interdire les systèmes imprévisibles et ceux qui visent des humains, encadrer les autres). Source : CICR, 12 mai 2021. → Vérifié (page relue le 29/11/2026) : rien à changer.
- [ ] **F19** · étape « Des machines qui tirent ? », 🟡 : résolution de décembre 2023 (152-4-11) ; décembre 2025, 164-6-7 (dont États-Unis, Russie, Israël). Source : fiche ONU (résumé seulement) ; UN Project. → Vérifié (HRW, 3 janvier 2024, lu le 29/11/2026 : « On December 22, 2023, 152 countries voted in favor », 4 contre, 11 abstentions ; la fiche de l'ONU reste en 403) : HRW ajouté comme seconde source.
- [ ] **F20** · étape « Des machines qui tirent ? », 🟡 : novembre 2026, conférence de la CCW à Genève : pas de négociations, deux ans pour préparer un texte, nature contraignante non décidée ; ONU : « avancée importante » ; CICR : « une occasion manquée ». Source : transcription ONU ; AP via Daily News Egypt ; MENAFN (absentes du dossier). → Corrigé le 29/11/2026 : faits vérifiés (AP via Daily News Egypt et MENAFN lus le 29/11/2026 : proposition de sept États d'ouvrir des négociations rejetée, processus de deux ans, forme à recommander ; Izumi Nakamitsu : « significant achievement ») ; la citation du CICR est « While an opportunity has been missed, the imperative to act remains » : traduite en entier (voir V4).
- [ ] **F21** · étape « Des machines qui tirent ? », 🔴 : le règlement européen sur l'IA ne s'applique pas aux usages militaires. Source : règlement (UE) 2024/1689, considérant 24 (dossier). → Vérifié : rien à changer.
- [ ] **F22** · étape « Des machines qui tirent ? », mythes : le débat occupe l'ONU depuis plusieurs années. Source : résolutions 2023 et 2025 ; CCW. → Vérifié : rien à changer.
- [ ] **F23** · bilan : cinq questions. Source : faits ci-dessus. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Voir n'est pas comprendre », 🔴, et repli de `Freinage` : le rapport du NTSB (§ 1.5, relu le 29/11/2026) dit que la « suppression d'action » retenait le freinage pendant 1 s, sans alerte à l'opératrice ; puis, comme éviter le choc demandait plus que 0,71 g, le système « did not engage emergency braking, but instead sounded an auditory alert to the vehicle operator as it initiated a plan to gradually slow the vehicle ». La page (« il attendait une seconde avant de freiner en urgence ») et le repli (« il attend encore une seconde avant d'agir ») laissent croire qu'il a fini par freiner fort. Le scénario « 0,2 s, 0,71 g » de l'animation est donc une hypothèse plus favorable que la réalité. → Corrigé le 29/11/2026 : 🔴 « il retenait le freinage d'urgence pendant une seconde, sans prévenir l'opératrice ; ensuite, puisqu'un freinage à 0,71 g ne suffisait plus, il s'est contenté d'une alerte sonore et d'un ralentissement progressif » ; repli et note de l'animation alignés (« même en freinant alors à 0,71 g… ; en réalité, il n'a pas freiné fort »).
- [ ] **V2** · étape « Des machines qui tirent ? », 🟢 : « Certaines armes peuvent déjà choisir et frapper une cible sans intervention humaine » : aucune source ; le dossier demande de ne pas affirmer qu'elles sont déjà utilisées sans source primaire. Le CICR parle seulement de « the speed of development in autonomous weapon systems' technology and use » (lu le 29/11/2026). → Corrigé le 29/11/2026 : « Des armes capables de choisir et de frapper une cible sans intervention humaine se développent vite, selon la Croix-Rouge. »
- [ ] **V3** · dossier : les faits de novembre 2026 (NHTSA, CCW) et leurs sources (Reuters, KXAN, transcription ONU, AP, MENAFN) ne figurent pas dans `docs/sources/ia-agir.md`. → Corrigé le 29/11/2026 : section « Vérifications du 29 novembre 2026 » ajoutée au dossier, avec les sources lues ce jour (KXAN et transcription ONU non rouvertes, signalées).
- [ ] **V4** · étape « Des machines qui tirent ? », 🟡 : « le CICR “une occasion manquée” » : guillemets sur une citation raccourcie. → Corrigé le 29/11/2026 : « le CICR estime qu'“une occasion a été manquée”, mais que “l'impératif d'agir demeure” ».

## 3. Simplifications à valider

- [ ] **S1** · animation `Ligne` : modèle inventé (vitesse constante, cap borné, retard de 0 à 0,8 s) ; dit tel quel dans la note. → Vérifié : rien à changer.
- [ ] **S2** · animation `Freinage` : vitesse constante jusqu'au freinage, décélération constante. La note le dit et donne la vitesse d'impact réelle (39 mph). → Vérifié : rien à changer (voir V1 pour la note).
- [ ] **S3** · étape « Voir n'est pas comprendre », 🟡 : niveaux SAE résumés en deux phrases (le niveau 3 demande encore une personne prête à reprendre la main). → Vérifié : acceptable ; rien à changer.

## 4. Animations

- [ ] **A1** · `Ligne` (étape 0) : deux curseurs (gain 0,4 à 8, retard 0 à 8 pas de 0,1 s), trajectoire sur 160 pas. Simulation refaite : gain 2 sans retard → ligne rejointe au pas 14 sans dépassement ; gain 0,4 → rejointe au pas 57 (« trop molle ») ; gain 8 et retard 0,3 s → oscillation de 0,26 conservée (« zigzague sans fin »). Les quatre légendes correspondent aux cas. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A2** · `Freinage` (étape 1) : V0 = 44 mph = 19,7 m/s (71 km/h) ; distance d'arrêt 21,4 m à 0,92 g (freiner au plus tard 1,09 s avant), 27,8 m à 0,71 g ; freiner à 0,2 s à 0,71 g → choc à 65,6 km/h (« environ 66 ») ; à 1,2 s à 0,71 g → 27 km/h. Calculs conformes au dossier. À regarder : V1. → Corrigé le 29/11/2026 : repli et note (V1).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-agir': '<date>'` dans `src/data/relecture.ts`.
