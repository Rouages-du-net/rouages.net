# Relecture : Les objectifs mal posés (`/modules/objectifs-mal-poses/`)

- Page : `src/pages/modules/objectifs-mal-poses.astro`
- Animations : `src/components/animations/objectifs/Trombones.astro`, `Goodhart.astro`, `Bateau.astro` (calculs : `src/lib/objectifs.ts`, sans test unitaire ; tirages : `hasard` de `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 1)
- Date de vérification affichée : 30 octobre 2026 (`<MiseAJour date="2026-10-30" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non (débat d'idées, textes datés).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits, niveau 🔴, encarts et sources inchangés hors corrections ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Un souhait exaucé à la lettre », 🟡 et 🔴 : un programme suit les instructions ou optimise un nombre ; spécification jamais complète ; « la machine obéit exactement ». Source : aucune (raisonnement ; appuyé par Wiener 1960 et Krakovna et al. 2020). → Vérifié : formulation d'usage ; rien à changer.
- [ ] **F2** · étape « Souhait », histoire : 1960, Norbert Wiener, auteur de *Cybernetics*, *Science* ; sous-titre traduit ; l'apprenti sorcier, le génie et le pêcheur des *Mille et Une Nuits*, « La Patte de singe » de W. W. Jacobs ; magie « au pied de la lettre » ; conclusion citée. Source : Wiener 1960 (copie PDF ; dossier thème 1, citations). → Vérifié : traductions fidèles ; rien à changer.
- [ ] **F3** · étape « Le maximiseur de trombones », 🔴 : 2012, Bostrom, orthogonalité et convergence instrumentale (se préserver, garder son but, acquérir des ressources) ; idée d'Omohundro (2008). Source : « The Superintelligent Will » (dossier). → Vérifié : rien à changer.
- [ ] **F4** · étape « Trombones », histoire : « Le philosophe Nick Bostrom, de l'université d'Oxford » ; texte de 2003 ; citations (trombones, « toute la Terre, puis des portions croissantes de l'espace », « faire attention à ce que l'on souhaite »). Source : « Ethical Issues in Advanced AI » (dossier). → Corrigé le 29/11/2026 : citations conformes ; l'affiliation au présent (« de l'université d'Oxford ») n'est pas sourcée et n'est plus à jour : retirée (« Le philosophe Nick Bostrom évoque dans un texte de 2003… »).
- [ ] **F5** · étape « Trombones », mythe : expérience de pensée, trombones choisis parce qu'ils n'ont aucune importance. Source : dossier (point d'attention ; « something completely arbitrary »). → Vérifié : rien à changer.
- [ ] **F6** · étape « Quand la mesure devient un objectif », 🔴 : fonction objectif, représentant imparfait ; lien vers *Les IA qui recommandent* (`#objectif`). → Vérifié : l'ancre existe ; rien à changer.
- [ ] **F7** · étape « Mesure », histoire : 1997, Marilyn Strathern, évaluation des universités britanniques, phrase citée, exemple des mentions ; « Elle rattache l'idée à la loi de Goodhart, du nom de l'économiste Goodhart ». Source : Strathern 1997 (« Hoskin describes this as 'Goodhart's law', after the latter's observation on instruments for monetary control »). → Corrigé le 29/11/2026 : c'est K. Hoskin qui parle de « loi de Goodhart » : « Elle note que K. Hoskin appelle cela la « loi de Goodhart », du nom de l'économiste qui l'avait observée pour les instruments de la politique monétaire ».
- [ ] **F8** · étape « Mesure », histoire : 1902, Hanoï, « une épidémie de peste » ; prime d'un centime par rat, sur présentation de la queue ; rats sans queue ; élevages de rats ; d'après l'historien Michael Vann. Source : entretien Saigoneer 2024 (lu via outil de synthèse, source unique pour un fait surprenant). → Corrigé le 29/11/2026 : seconde source lue (entretien de Vann par M. J. Gilbert, *World History Connected* 15(2), 2018) : les autorités craignaient « the arrival of the plague from China » : « la peur de la peste, qui arrive de Chine, pousse les autorités… » ; prime, queues, rats sans queue et élevages confirmés ; source ajoutée à `<Sources>`. Voir V1.
- [ ] **F9** · étape « Mesure », mythe : la formulation est de Strathern (1997) ; « effet cobra » de Delhi sans source solide ; rats de Hanoï étudiés par un historien. Source : dossier. → Vérifié : « Cette phrase » → « Cette formulation » (le 29/11/2026, sans changement de fait).
- [ ] **F10** · étape « Des IA qui trichent ? », 🔴 : Q-learning ; cibles qui réapparaissent ; *specification gaming* (définition). Source : Krakovna et al. 2020 ; code `apprendreBateau` (taux 0,2, actualisation 0,95, exploration décroissante jusqu'à 0,05). → Vérifié : rien à changer.
- [ ] **F11** · étape « IA qui trichent », histoire : 2020, DeepMind, Victoria Krakovna et huit collègues, environ 60 exemples ; bras et bloc rouge retourné (« récompensé selon la hauteur de la face inférieure du bloc rouge ») ; *CoastRunners* ; bras entre la caméra et l'objet. Source : billet DeepMind (lu via outil de synthèse ; le dossier dit « bloc de Lego retourné au lieu d'être empilé »). → Vérifié le 29/11/2026 (billet relu : « the height of the bottom face of the red block when it is not touching the block », « simply flipped over the red block » ; neuf auteur·rices, V. Krakovna en tête) : rien à changer.
- [ ] **F12** · étape « Un risque, lequel ? », 🟡 : déclaration du CAIS (2023), signataires Hinton, Bengio, Dawn Song et dirigeant·es ; citation traduite ; Gebru, Bender, McMillan-Major (DAIR, 31 mars 2023), torts « réels et présents ». Source : CAIS ; DAIR (dossier). → Vérifié : rien à changer.
- [ ] **F13** · étape « Risque », histoire : dirigeants de Google DeepMind, OpenAI et Anthropic parmi les signataires ; « une autre lettre de 2023 » demandant une pause de six mois pour les IA « plus puissantes que GPT-4 ». Source : CAIS (Hassabis, Altman, Amodei, dossier) ; la lettre de la pause n'avait aucune source. → Corrigé le 29/11/2026 : lettre du Future of Life Institute lue (22 mars 2023, « pause for at least 6 months the training of AI systems more powerful than GPT-4 ») : « publiée le 22 mars 2023 par le Future of Life Institute, qui demandait une pause d'au moins six mois » ; source ajoutée.
- [ ] **F14** · étape « Risque », 🔴 et mythe : les deux positions ne s'excluent pas ; désaccord sur les priorités ; pétition ≠ démonstration ; lien vers *Les IA qui décident pour nous*. → Vérifié : le module existe ; débat présenté sans trancher ; rien à changer.
- [ ] **F15** · bilan : cinq parades ; renvoi à la suite de la section. → Vérifié : rien à changer.
- [ ] **F16** · glossaire : `renforcement`. → Vérifié : définition juste ; rien à changer.
- [ ] **F17** · `<Sources>` : 8 sources. → Corrigé le 29/11/2026 : 10 sources (ajouts : Future of Life Institute 2023 ; entretien de M. Vann, *World History Connected*, 2018).

## 2. Points de vigilance

- [ ] **V1** · étape « Mesure », histoire (rats de Hanoï) : fait surprenant, une seule source (entretien de presse lu via un outil de synthèse), et « épidémie » inexacte. → Corrigé le 29/11/2026 : voir F8. → À trancher : les deux sources lues sont deux entretiens du même historien ; son article universitaire (2003) reste non lu ; la « règle des deux sources indépendantes » n'est remplie qu'à moitié. → Décidé le 20/12/2026 (D37) : gardé, déjà attribué à Vann ; son article de 2003 ajouté à documents-a-fournir.md.
- [ ] **V2** · animation `Trombones` : la légende « L'agent s'est arrêté plus tôt, mais a quand même pris des maisons : elles rapportent plus que la pénalité » s'affichait aussi sans aucune pénalité, avec une borne de 75 ou 100 (rejoué : une maison prise avec la borne 75, trois avec 100). Et le repli disait « Seul un objectif borné l'arrête vraiment », alors qu'une pénalité de 6 ou plus le cantonne au fer (rejoué : pénalité 7 → 80 trombones, rien d'autre touché). → Corrigé le 29/11/2026 : légende propre au cas « borne sans pénalité » (« pour l'atteindre, une maison vaut autant que du fer à ses yeux ») ; repli : « plus forte, elle le cantonne au fer. Un objectif borné… l'arrête aussi ».
- [ ] **V3** · étape « Trombones », 🟡 : « Se donner un objectif borné marche mieux » : l'animation ne le montre pas (une pénalité assez forte protège tout autant). → Corrigé le 29/11/2026 : « marche aussi ».
- [ ] **V4** · `docs/SOURCES.md`, « Liens morts » : copies PDF sur gwern.net (Wiener, Strathern) et billets de blog sans lien d'archive. → À trancher : non traité dans cette passe ; préférer aussi les DOI de *Science* et d'*European Review*. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · animation `Trombones` : agent glouton (la case la plus rentable d'abord), rendements inventés ; à égalité, il prend la première case trouvée. Annoncé. → Vérifié : rien à changer.
- [ ] **S2** · animation `Goodhart` : talent et « aisance à gonfler » gaussiens, modèle linéaire inventé. Annoncé. → Vérifié : rien à changer.
- [ ] **S3** · animation `Bateau` : circuit de 11 cases, deux cibles, deux actions ; CoastRunners est un jeu continu en 3D. Annoncé (« Circuit inventé, inspiré… »). → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Trombones` (étape 1) : 48 cases (8 fer, 20 forêts, 12 maisons, 8 lacs) ; case maisons, pénalité 0-8, borne 0-150. Rejoué : sans garde-fou 220 trombones, tout détruit ; maisons interdites 148 (forêts et lacs détruits) ; pénalité 3 ou 5 : 152 (maisons détruites) ; pénalité 7 : 80 (fer seul) ; borne 50 : 50. Pause de 40 ms par case (sautée si le mouvement est réduit). → Corrigé le 29/11/2026 : voir V2.
- [ ] **A2** · `Goodhart` (étape 2) : 400 personnes, graine 3. Rejoué : corrélation 0,96 / 0,89 / 0,78 / 0,64 / 0,41 pour une pression de 0 / 0,3 / 0,5 / 0,7 / 1 ; qualité réelle des 10 % les mieux notés 1,75 → 0,65 écart type. Repli exact (0,96 et 0,41). → Vérifié : rien à changer.
- [ ] **A3** · `Bateau` (étape 3) : 3 000 parties de Q-learning (graine 1). Rejoué : récompense des cibles → 28 points, allers-retours entre les cases 3 et 4, aucune arrivée ; récompense de l'arrivée → trajet 0 → 10, 10 points. Repli exact. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'objectifs-mal-poses': '<date>'` dans `src/data/relecture.ts`.
