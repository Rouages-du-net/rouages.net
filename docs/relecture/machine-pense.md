# Relecture : Une machine peut-elle penser ? (`/modules/machine-pense/`)

- Page : `src/pages/modules/machine-pense.astro`
- Animations : `src/components/animations/penser/Eliza.astro`, `Chambre.astro`, `Perroquet.astro` (calculs et données : `src/lib/penser.ts`, modèle de langage `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 2)
- Date de vérification affichée : 31 octobre 2026 (`<MiseAJour date="2026-10-31" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (sans « état au ») → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />`, `verifie="2026-11-29"`, « état au 29 novembre 2026 » dans l'encart sur l'étude de 2025 (voir V1).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Le jeu de l'imitation », 🟢 : en 1950, Turing pose la question puis la met de côté, les mots étant trop flous. Source : Turing 1950 (dossier thème 2 [9]). → Vérifié : rien à changer.
- [ ] **F2** · étape « Le jeu de l'imitation », 🟡 : version d'origine homme / femme, puis une machine prend la place de l'un des deux. Source : Turing 1950 (« a man (A), a woman (B), and an interrogator (C) » ; « What will happen when a machine takes the part of A »). → Vérifié : rien à changer.
- [ ] **F3** · étape « Le jeu de l'imitation », 🔴 : prédiction « dans environ cinquante ans », 10⁹ unités de mémoire, 70 % de chances après cinq minutes. Source : Turing 1950 (dossier). → Vérifié : rien à changer.
- [ ] **F4** · étape « Le jeu de l'imitation », 🔴 : 34 957 + 70 764, pause d'environ 30 secondes, réponse 105 621 ; somme exacte 105 721. Source : Turing 1950 ; calcul. → Vérifié (34 957 + 70 764 = 105 721) : rien à changer.
- [ ] **F5** · étape « Le jeu de l'imitation », histoire : article de *Mind* (1950), neuf objections, dont celle de Lovelace (1843) citée en traduction ; réponse de Turing (surprises, machines qui apprennent). Source : Turing 1950 ; Lovelace, note G. → Vérifié : rien à changer.
- [ ] **F6** · étape « Le jeu de l'imitation », histoire : étude de C. R. Jones et B. K. Bergen (2025), GPT-4.5 jugé humain dans 73 % des cas, ELIZA dans 23 % ; « prépublication, pas encore relue par des pairs ». Source : arXiv 2503.23674 (résumé). → Corrigé le 29/11/2026 : voir V1 (publiée depuis dans les PNAS).
- [ ] **F7** · étape « Le jeu de l'imitation », mythes : Turing jugeait la question « trop dénuée de sens pour mériter d'être discutée ». Source : Turing 1950 (« too meaningless to deserve discussion »). → Vérifié : rien à changer.
- [ ] **F8** · étape « L'illusion d'ELIZA », 🟡 : mot-clé, phrase retournée (« je » devient « tu »), phrase à trous, relance. Source : Weizenbaum 1966 ; code `src/lib/penser.ts`. → Vérifié (article de 1966 relu le 29/11/2026) : rien à changer.
- [ ] **F9** · étape « L'illusion d'ELIZA », 🔴 : « Les règles sont essayées dans l'ordre ; la première qui reconnaît la phrase l'emporte. » Source : code du mini-ELIZA ; l'ELIZA de 1966 classe ses mots-clés par rang (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F10** · étape « L'illusion d'ELIZA », 🔴 : le script psychothérapeute choisi parce que l'interlocuteur peut faire mine de ne presque rien savoir du monde. Source : Weizenbaum 1966 (« free to assume the pose of knowing almost nothing of the real world »). → Vérifié (relu le 29/11/2026) : rien à changer.
- [ ] **F11** · étape « L'illusion d'ELIZA », histoire : 1966, citation « certaines personnes ont eu beaucoup de mal à être convaincues qu'ELIZA n'est pas humain » ; « l'un des premiers critiques de l'IA » ; livre de 1976. Source : Weizenbaum 1966 (« Some subjects have been very hard to convince that ELIZA (with its present script) is not human ») ; MIT News 2008 (`ia-mecanismes.md`). → Vérifié pour la citation ; corrigé le 29/11/2026 : « l'un des premiers critiques » (tournure « premier X » non sourcée) remplacé par « un critique de l'IA, venu de l'intérieur ».
- [ ] **F12** · étape « L'illusion d'ELIZA », mythes : « effet ELIZA » postérieur ; Weizenbaum parlait d'une « illusion de compréhension ». Source : Weizenbaum 1966 (« how easy it is to create and maintain the illusion of understanding »). → Vérifié (relu le 29/11/2026) : rien à changer.
- [ ] **F13** · étape « La chambre chinoise », 🟡 : Searle, syntaxe sans sémantique. Source : SEP (révision du 23 octobre 2024). → Vérifié : rien à changer.
- [ ] **F14** · étape « La chambre chinoise », 🔴 : objections du système, du robot, du simulateur de cerveau, des autres esprits ; réponse de Searle à la première. Source : SEP. → Vérifié : rien à changer (voir S3).
- [ ] **F15** · étape « La chambre chinoise », histoire : *Behavioral and Brain Sciences*, 1980, « Minds, Brains and Programs » ; « IA forte » ; SEP révisée en 2024. Source : SEP (page relue le 29/11/2026 : « substantive revision Wed Oct 23, 2024 »). → Vérifié : rien à changer.
- [ ] **F16** · étape « Des perroquets ? », 🟢 : le petit modèle a lu 38 phrases. Source : `CORPUS` de `src/lib/minilm.ts`. → Vérifié (38 lignes) : rien à changer.
- [ ] **F17** · étape « Des perroquets ? », 🔴 : Bender, Gebru, McMillan-Major et une coautrice sous pseudonyme (2021) ; citations traduites. Source : FAccT '21 (dossier [12]). → Vérifié : rien à changer.
- [ ] **F18** · étape « Des perroquets ? », 🔴 : Microsoft Research 2023, version préliminaire de GPT-4, citation « version précoce (encore incomplète)… ». Source : Bubeck et al., arXiv 2303.12712 (résumé). → Vérifié : rien à changer (le dossier signale que Microsoft est partenaire d'OpenAI ; voir V3).
- [ ] **F19** · bilan : tableau des cinq questions. Source : faits ci-dessus. → Corrigé le 29/11/2026 : ligne Turing mise à jour (« selon une étude publiée en 2026 »), voir V1.

## 2. Points de vigilance

- [ ] **V1** · étape « Le jeu de l'imitation », histoire, et bilan : « C'est une prépublication, pas encore relue par des pairs » n'est plus exact. L'étude a été publiée le 19 mai 2026 dans les *Proceedings of the National Academy of Sciences* (vol. 123, n° 21, « Large language models pass a standard three-party Turing test », DOI 10.1073/pnas.2524472123) : métadonnées Crossref vérifiées le 29/11/2026 et communiqué de l'UC San Diego du 19 mai 2026 lu (73 % pour GPT-4.5 avec consigne de personnage, environ 23 % pour ELIZA). → Corrigé le 29/11/2026 : « L'étude, d'abord parue en prépublication, a été publiée en mai 2026 dans les PNAS, une revue à comité de lecture (état au 29 novembre 2026) » ; sources PNAS et UC San Diego ajoutées ; bilan : « selon une étude publiée en 2026 ».
- [ ] **V2** · étape « L'illusion d'ELIZA », 🔴 : la règle « première règle qui reconnaît la phrase » est celle du mini-ELIZA du site. L'ELIZA de 1966 donne à chaque mot-clé un rang (« a RANK or precedence number ») et choisit le mot-clé de plus haut rang de la phrase (article relu le 29/11/2026). → Corrigé le 29/11/2026 : « Ici, les règles sont essayées dans l'ordre… Dans l'ELIZA de 1966, chaque mot-clé avait un rang : le plus élevé de la phrase l'emportait. »
- [ ] **V3** · étape « Des perroquets ? », 🔴 : les auteurs de « Sparks » sont des chercheur·ses d'une entreprise partenaire d'OpenAI (dossier) ; la page ne le dit pas, alors que c'est utile pour lire la position. → Corrigé le 29/11/2026 : « une équipe de Microsoft Research (Microsoft est partenaire d'OpenAI) ».
- [ ] **V4** · animation `Perroquet`, commentaire d'en-tête : « bigrammes », alors que le modèle (`new NGramme(CORPUS, 2)`) regarde les deux mots précédents (trigrammes, avec repli sur le dernier mot) ; la note de l'animation dit bien « quel mot suit quels deux mots ». → Corrigé le 29/11/2026 : commentaire corrigé.

## 3. Simplifications à valider

- [ ] **S1** · étape « Le jeu de l'imitation », 🟡 : « Au lieu de définir “penser”, on observe un comportement. » Résumé fidèle de Turing. → Vérifié : rien à changer.
- [ ] **S2** · animation `Eliza` : script français inventé de huit règles plus des relances ; le repli dit « une dizaine de règles ». → Vérifié : ordre de grandeur juste ; rien à changer.
- [ ] **S3** · étape « La chambre chinoise », 🔴 : quatre objections sur les six de la SEP (« Intuition Reply », « Virtual Mind Reply » omises) ; réponse de Searle donnée pour la seule première. → Vérifié : sélection acceptable ; rien à changer.
- [ ] **S4** · étape « Des perroquets ? », 🟡 : « Les grands modèles de langage font la même chose à une échelle immensément plus grande ». Réalité : réseaux de neurones et non comptage de mots ; la phrase finale renvoie au module qui l'explique. → Vérifié : acceptable ; rien à changer.
- [ ] **R92-1** · Animation `Perroquet` (étape `perroquets`), repli sans JavaScript : « une quarantaine de phrases » devient « 38 phrases », comme le 🟢 de l'étape et la note de l'animation (compté dans `CORPUS` de `src/lib/minilm.ts` : 38 lignes). Dans la même phrase, « ce qui suit habituellement le précédent » devient « les deux mots précédents », comme la note de l'animation et le code (`NGramme(CORPUS, 2)`, repli sur le dernier mot seul) → à relire

## 4. Animations

- [ ] **A1** · `Eliza` (étape 1) : conversation libre, huit règles à expressions régulières, reflets je → tu, relances ; case « montrer la règle ». Calcul vérifié sur le repli : « Je suis triste depuis hier » → « Pourquoi dis-tu que tu es triste depuis hier ? » (deuxième modèle de la règle « je suis ») ; « Ma mère ne m'écoute jamais » → règle famille, qui passe avant « jamais ». Rien n'est envoyé. → Vérifié : rien à changer.
- [ ] **A2** · `Chambre` (étape 2) : quatre fiches, on clique la règle de même forme ; traduction optionnelle. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Perroquet` (étape 3) : une phrase sur deux tirée du corpus, l'autre fabriquée (4 à 9 mots, absente du corpus). Exemples du repli recalculés : « la nuit tombe sur le jardin », « le chien dort sur le canapé » et « la fermière nourrit les poules mangent les graines » sont productibles par le modèle et absents du corpus. À regarder : V4. → Corrigé le 29/11/2026 : commentaire (V4).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'machine-pense': '<date>'` dans `src/data/relecture.ts`.
