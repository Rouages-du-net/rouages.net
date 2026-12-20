# Relecture : Les IA qui écrivent (`/modules/ia-texte/`)

- Page : `src/pages/modules/ia-texte.astro`
- Animations : `src/components/animations/ia/MotSuivant.astro`, `Tokeniseur.astro`, `Plongements.astro`, `Attention.astro`, `Temperature.astro`, `Fabrication.astro` (calculs : `src/lib/minilm.ts` ; données d'illustration dans `Plongements` et `Attention` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-mecanismes.md` (et `histoire-ia.md`, `ia-voir.md` pour quelques portraits)
- Date de vérification affichée : 16 octobre 2026 (`<MiseAJour date="2026-10-16" evolutif="modèles, chiffres des entreprises, règlement européen" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" … />` et `verifie="2026-11-29"` ; « Les lois (état au 29 novembre 2026) » dans l'encart « Qui décide ? ».
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et quelques 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · chapô : les assistants « font une seule chose : deviner la suite d'un texte ». Source : Jurafsky et Martin (définition du modèle de langage). → Corrigé le 29/11/2026 : « Leur secret tient pourtant en une phrase : ils devinent la suite d'un texte » (ton repris ; le dossier rappelle que prédire le mot suivant n'est pas « tout ce qu'ils font » au sens des capacités, mais bien la façon dont ils génèrent).
- [ ] **F2** · maillon « Rassembler » : GPT-2, environ 40 Go et 8 millions de pages ; Llama 3, plus de 15 000 milliards de tokens, à peine plus de 5 % hors anglais ; listes non publiées. Source : Radford et al. 2019 ; Llama Team 2024. → Vérifié (dossier) : rien à changer.
- [ ] **F3** · maillon « Pré-entraîner » : 1,5 milliard de paramètres (GPT-2), 175 milliards (GPT-3) et 300 milliards de tokens. Source : Radford et al. 2019 ; Brown et al. 2020. → Vérifié : rien à changer.
- [ ] **F4** · maillon « Ajuster » : InstructGPT, une quarantaine d'annotatrices et d'annotateurs. Source : Ouyang et al. 2022. → Vérifié (dossier) : rien à changer.
- [ ] **F5** · étape « Deviner le mot suivant », 🟡/🔴 : modèle de langage ; n-gramme (n = 3, repli sur un mot) ; autorégressif. Source : Jurafsky et Martin ; code `NGramme`. → Vérifié : rien à changer.
- [ ] **F6** · étape « Deviner le mot suivant », histoire : Markov, 23 janvier 1913, 20 000 lettres d'*Eugène Onéguine* ; Shannon 1948, « faux anglais ». Source : Hayes 2013 ; Shannon 1948. → Vérifié (dossier) : rien à changer.
- [ ] **F7** · étape « Deviner le mot suivant », mythe : ELIZA (1966), citation de Weizenbaum ; « effet ELIZA ». Source : Weizenbaum 1966. → Vérifié (dossier) : rien à changer.
- [ ] **F8** · étape « Tokens », 🟡/🔴 : BPE, vocabulaire de 50 257 (GPT-2) et environ 128 000 (Llama 3) ; octets UTF-8. Source : Radford et al. 2019 ; Llama Team 2024 ; Jurafsky et Martin. → Vérifié : rien à changer.
- [ ] **F9** · étape « Tokens », histoire : Gage 1994 ; Sennrich, Haddow et Birch 2016. Source : Sennrich et al. 2016 ; Gage non lu (dossier). → Vérifié : Gage cité d'après Sennrich et al., comme le demande le dossier ; rien à changer.
- [ ] **F10** · étape « Tokens », « Qui décide ? » : 1,6 fois plus de tokens en français qu'en anglais (cl100k_base, 2023), jusqu'à 15 fois pour certaines langues. Source : Petrov et al. 2023. → Vérifié (dossier : français 1,60 ; shan 15×) : rien à changer.
- [ ] **F11** · étape « Plongements », 🟡/🔴 : appris par les contextes ; stéréotypes ; cosinus ; analogies et exclusion des mots de la question. Source : Mikolov et al. 2013 ; Nissim et al. 2020 ; Bolukbasi et al. 2016. → Vérifié : rien à changer.
- [ ] **F12** · étape « Plongements », histoire : word2vec 2013 ; « Man is to Computer Programmer… » ; Margaret Masterman, CLRU, réseaux sémantiques ; Karen Spärck Jones, pondération par la rareté (1972). Source : Mikolov ; Bolukbasi ; Sowa 2006 ; Spärck Jones 1972 absent de `<Sources>`. → Corrigé le 29/11/2026 : notice de Spärck Jones 1972 ajoutée (`histoire-ia.md` § 1.2). → À trancher : « l'un des tout premiers centres de linguistique informatique » et l'attribution des réseaux sémantiques à l'équipe de Masterman : `histoire-ia.md` signale que Richens emploie « semantic net » dès 1956 (membre du même groupe) ; formulation compatible, à relire. → Décidé le 20/12/2026 (D36) : gardé tel quel (recommandation acceptée).
- [ ] **F13** · étape « Apprendre », 🟢/🟡/🔴 : neurones, poids, descente de gradient, entropie croisée, rétropropagation, mini-lots. Source : Jurafsky et Martin ; module « Comment apprend une machine ». → Vérifié : rien à changer.
- [ ] **F14** · étape « L'attention », 🟡/🔴 : requête, clé, valeur ; softmax(QKᵀ/√dₖ)V ; 8 têtes (2017) ; masque causal dans un modèle qui génère. Source : Vaswani et al. 2017. → Corrigé le 29/11/2026 : voir V2.
- [ ] **F15** · étape « L'attention », histoire : Bahdanau, Cho, Bengio 2014 ; huit auteur·rices de 2017, dont Niki Parmar ; GPT-2 et GPT-3. Source : Bahdanau et al. ; Vaswani et al. → Vérifié : rien à changer.
- [ ] **F16** · étape « Écrire », 🟢/🟡/🔴 : tirage au sort, température, top-k, top-p ; « une même question n'obtient pas deux fois exactement la même réponse ». Source : Jurafsky et Martin. → Corrigé le 29/11/2026 : voir V3.
- [ ] **F17** · étape « Écrire », mythe et histoire : hallucination conséquence du fonctionnement ; Kalai et al. 2025 (OpenAI et Georgia Tech), « une analyse parmi d'autres » ; Kathleen McKeown. Source : Kalai et al. 2025 (prépublication) ; page Columbia (dossier, absente de `<Sources>`). → Corrigé le 29/11/2026 : page de Kathleen McKeown ajoutée à `<Sources>` ; Kalai présenté comme prépublication, conforme.
- [ ] **F18** · étape « Les coulisses », 🔴 : RLHF, modèle de récompense ; InstructGPT 100 fois plus petit préféré à GPT-3 ; préférences d'un petit groupe. Source : Ouyang et al. 2022. → Vérifié : rien à changer.
- [ ] **F19** · étape « Les coulisses », histoire : ImageNet (2009), Gender Shades (2018), Sweeney (2013). Source : Sweeney seul dans `<Sources>` ; Deng et al. 2009 et Buolamwini et Gebru 2018 au dossier `ia-voir.md`. → Corrigé le 29/11/2026 : les deux articles ajoutés à `<Sources>`.
- [ ] **F20** · étape « Les coulisses », histoire : Gray et Suri (*Ghost Work*, 2019) ; Milagros Miceli (Argentine, Venezuela, DAIR) ; Kenya, 1ᵉʳ mai 2023, plus de 150 modérateur·rices. Source : Ghost Work ; Data Workers' Inquiry ; TIME 2023 ; Miceli et Posada (dossier, absent de `<Sources>`). → Corrigé le 29/11/2026 : Miceli et Posada 2022 ajouté.
- [ ] **F21** · étape « Écrire », « Qui décide ? » : règlement IA (interdits depuis février 2025, usage général depuis août 2025, haut risque repoussé à 2027 et 2028 en 2026). Source : Commission européenne ; AI Act Service Desk ; Cuatrecasas (dossier, absent de `<Sources>`). → Corrigé le 29/11/2026 : voir V4.
- [ ] **F22** · étape « Apprendre », « Qui décide ? » : poids ouverts (Mistral 7B 2023, DeepSeek-R1 2025), Llama et l'OSI, définition d'octobre 2024. Source : Mistral AI ; DeepSeek ; OSI. → Vérifié : rien à changer ; aucun modèle n'est dit « open source au sens de l'OSI ».
- [ ] **F23** · étape « Les coulisses », « Qui décide ? » : AIE, 415 TWh en 2024 (1,5 %), 945 TWh en 2030 ; eau de GPT-3, environ 700 000 litres. Source : AIE 2025 (archive) ; Li et al. 2023. → Corrigé le 29/11/2026 : « dans son scénario de référence » (point d'attention du dossier) et mise à jour AIE de juin 2026 (+ 20 % en 2025), source ajoutée. → À trancher : rapport AIE d'avril 2026 non lu (seule la présentation de juin 2026 l'a été). → Décidé le 20/12/2026 (D103) : OK pour attendre ; document listé dans documents-a-fournir.md.
- [ ] **F24** · bilan : tableau des étapes d'une conversation. Source : renvois internes. → Corrigé le 29/11/2026 : voir V1.

## 2. Points de vigilance

- [ ] **V1** · Tableau du bilan : numéros d'étapes faux (attention « 5 », écrire « 6 », coulisses « 7 ») et lien `#neurone` vers une ancre qui n'existe pas (l'étape s'appelle `apprentissage`). → Corrigé le 29/11/2026 : 4, 5 et 6 ; « 3 — Apprendre » vers `#apprentissage`.
- [ ] **V2** · Animation `Attention` : « il » regarde aussi « fatigué », qui vient après lui ; or le 🔴 dit qu'un modèle qui génère ne regarde que les tokens précédents. → Corrigé le 29/11/2026 : phrase ajoutée au 🔴 (« l'animation, elle, laisse « il » voir toute la phrase… comme dans l'encodeur du transformeur de 2017 ») ; Vaswani et al. § 3.2.3 relu.
- [ ] **V3** · « Une même question n'obtient pas deux fois exactement la même réponse » (🟢) et « les assistants… laissent toujours une part de hasard » (repli de `Temperature`) : trop absolus (température réglable, dossier : réponses identiques non garanties à T = 0, et l'inverse non plus). → Corrigé le 29/11/2026 : « obtient rarement deux fois exactement la même réponse » ; « laissent en général une part de hasard ».
- [ ] **V4** · Encart « Les lois » non daté, sans l'art. 50 (applicable depuis le 2 août 2026) ni la source de l'omnibus. → Corrigé le 29/11/2026 : « état au 29 novembre 2026 », chatbots et hypertrucages depuis le 2 août 2026, délai de marquage au 2 décembre 2026, nom « omnibus numérique » ; Cuatrecasas ajouté à `<Sources>`.
- [ ] **V5** · Plusieurs personnes et travaux cités sans leur source dans `<Sources>` (Spärck Jones, ImageNet, Gender Shades, Miceli, McKeown). → Corrigé le 29/11/2026 : cinq sources ajoutées (voir F12, F17, F19, F20).
- [ ] **V6** · Date de vérification du 16 octobre 2026 sur un sujet marqué évolutif. → Corrigé le 29/11/2026 : 29 novembre 2026.

## 3. Simplifications à valider

- [ ] **S1** · Le petit modèle est un n-gramme sur quelques dizaines de phrases, pas un réseau de neurones. → Vérifié : dit en 🟡 et 🔴 ; rien à changer.
- [ ] **S2** · Carte des plongements en 2 D « dessinée à la main ». → Vérifié : dit dans le repli et le commentaire du composant ; calculs exacts ; rien à changer.
- [ ] **S3** · Attention sur des vecteurs de 4 dimensions choisis à la main, une seule tête, sans masque. → Vérifié : dit dans le commentaire du composant ; masque désormais signalé en 🔴 (V2).
- [ ] **S4** · Tokeniseur BPE appris sur les lettres du petit corpus (pas sur les octets). → Vérifié : le 🔴 dit que les vrais tokeniseurs partent des octets ; rien à changer.
- [ ] **R92-1** · Ordre des étapes : « Apprendre » (ancre `apprentissage` conservée) passe de l'étape 3 à l'étape 5, après « Écrire » et juste avant « Les coulisses » (fonctionnement d'abord, fabrication ensuite, comme dans le chapô d'`EnBref`). Attention devient 3, Écrire 4. Frise, `EnBref`, numéros du tableau du bilan et commentaires de tête d'`Attention` et `Temperature` mis à jour ; 🟢 d'« Apprendre » reformulé en transition (« Mais qui règle ces poids ? »). A4 et A5 renumérotés en conséquence. → à relire
- [ ] **R92-2** · Encart « Qui décide ? » des « Coulisses » scindé, sans changement de fond : il ne garde que l'énergie et l'eau (« Combien d'énergie pour tout cela ? ») ; les poids ouverts vont dans un nouvel encart d'« Apprendre » (« Ces poids, qui peut les voir ? ») ; le règlement IA va dans un nouvel encart d'« Écrire » (« Doit-on savoir qu'un texte vient d'une IA ? », obligations de transparence d'abord). F21 situé dans « Écrire », F22 dans « Apprendre », F23 reste dans « Les coulisses ». → à relire

## 4. Animations

- [ ] **A1** · `MotSuivant` (étape 0) : n-gramme sur `CORPUS`, prédiction et génération pas à pas. Rejoué : « le dragon » → aucune suite (encart « Vérifie » juste). Repli calculé depuis le modèle (« après « le chat »… »). → Vérifié : rien à changer.
- [ ] **A2** · `Tokeniseur` (étape 1) : BPE à 60 fusions. Rejoué : 1ʳᵉ fusion « ▁ » + « l », 2ᵉ « ▁l » + « e » (repli juste) ; « anticonstitutionnellement » → 20 tokens (encart juste). → Vérifié : rien à changer.
- [ ] **A3** · `Plongements` (étape 2) : roi − homme + femme → reine (distance 0) ; chat − chien + chienne → chienne, puis chatte en excluant les mots de départ (repli juste). → Vérifié : rien à changer.
- [ ] **A4** · `Attention` (étape 3) : softmax(q·k/√4). Rejoué : « il » → chat 52 % avec « fatigué », pont 52 % avec « étroit » (repli juste). → Corrigé le 29/11/2026 : absence de masque causal signalée en 🔴 (V2).
- [ ] **A5** · `Temperature` (étape 4) : après « le », chat 31,6 %, chien 26,3 %, boulanger 10,5 % (repli : 32, 26, 11, juste). → Corrigé le 29/11/2026 : « laissent en général une part de hasard » (V3).
- [ ] **A6** · `Fabrication` (étape 6) : cinq maillons pas à pas ; repli = liste des cinq maillons (mêmes textes). → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-texte': '<date>'` dans `src/data/relecture.ts`.
