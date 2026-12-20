# Relecture : Des regards venus d'ailleurs (`/modules/regards-ailleurs/`)

- Page : `src/pages/modules/regards-ailleurs.astro`
- Animations : `src/components/animations/ailleurs/Langue.astro` (barème : `src/lib/ailleurs.ts`)
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 6, et « Passe de relecture du 29 novembre 2026 »)
- Date de vérification affichée : 1er novembre 2026 (`<MiseAJour date="2026-11-01" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, 🟢 de l'étape 0 au tutoiement ; faits et sources inchangés)

## 1. Faits à vérifier

- [ ] **F1** · étape « Je suis parce que nous sommes », histoire : juillet 2020, Sabelo Mhlambi, *fellow* au Carr Center (Harvard Kennedy School), « From Rationality to Relationality » ; personne définie par la raison, d'Aristote à Descartes et Turing ; ubuntu, « philosophie relationnelle d'Afrique subsaharienne », pensée nguni, adage *Umu-Ntu ngumu-Ntu nga ba-Ntu* ; torts « par essence des violations ». Source : Berkman Klein Center (8 juillet 2020) ; Carr Center Discussion Paper 2020-009 (dossier [lu]). → Vérifié (dossier [lu], citations) : rien à changer.
- [ ] **F2** · même étape, histoire : cinq critiques et propositions (participation, données traitées comme une propriété « accordée sous licence ou retirée », données sur les appareils). Source : Mhlambi 2020 (dossier [lu] : « intellectual property that can be licensed or revoked », « pods » de données). → Vérifié : « propriété » traduit « intellectual property », simplification acceptable ; rien à changer.
- [ ] **F3** · même étape, mythe : « Les principes les plus cités viennent de quelques pays. » Source : aucune dans le dossier. → Corrigé le 29/11/2026 : voir V1.
- [ ] **F4** · étape « Plusieurs techniques, plusieurs mondes », histoire : Yuk Hui, *e-flux* 86 (2017), « cosmotechnique » : « l'unification du cosmos et de la morale à travers les activités techniques » ; « Il n'y a pas eu une ou deux techniques, mais de nombreuses cosmotechniques » ; mondialisation « largement à sens unique ». Source : e-flux, https://www.e-flux.com/journal/86/161887/cosmotechnics-as-cosmopolitics/ (dossier [lu partiellement]). → Vérifié (dossier, citations anglaises fidèlement traduites) : rien à changer.
- [ ] **F5** · étape « À qui sont les données ? », 🟡 et histoire : principes FAIR (trouvables, accessibles, interopérables, réutilisables) ; principes CARE (bénéfice collectif, autorité de contrôle, responsabilité, éthique), 2020, Research Data Alliance, Te Mana Raraunga, « Be FAIR and CARE ». Source : Carroll et al., *Data Science Journal* 19 (2020) (dossier [lu partiellement]). → Vérifié (dossier) : rien à changer.
- [ ] **F6** · même étape, histoire : Te Hiku Media, licence Kaitiakitanga, priorité aux communautés autochtones ; texte de référence de 2020 en ʻōlelo Hawaiʻi et en anglais (Indigenous Protocol and AI Working Group : Aotearoa, Australie, Amérique du Nord, Pacifique). Source : Te Hiku Media (2022, mis à jour 2023) [lu] ; Indigenous Protocol and AI [lu partiellement]. → Vérifié (dossier) : rien à changer.
- [ ] **F7** · étape « Ce que l'IA prend », 🟡 et histoire : Ruha Benjamin, *Race After Technology* (2019), « New Jim Code », prix Oliver Cromwell Cox 2020 (ASA) ; Kate Crawford, *Atlas of AI* (2021), citation sur l'extraction. Source : page de l'autrice ; Yale University Press (dossier [lu partiellement]). → Vérifié (dossier : citation de Crawford conforme) : rien à changer ; prix Cox connu par la page de l'autrice seulement (voir V3).

## 2. Points de vigilance

- [ ] **V1** · étape 0, mythe, et chapô : « Les principes les plus cités viennent de quelques pays », « Les débats sur l'IA viennent surtout d'Europe et d'Amérique du Nord » : affirmations sans source dans le dossier. → Corrigé le 29/11/2026 : Jobin, Ienca et Vayena (arXiv:1906.11668, 2019) lu : 84 textes ; États-Unis (23,8 %) et Royaume-Uni (16,7 %) font plus d'un tiers ; Afrique et Amérique du Sud absents hors organisations internationales. Mythe complété avec ces chiffres ; source ajoutée à `<Sources>` et au dossier.
- [ ] **V2** · module entier : les regards présentés (Mhlambi, Hui, CARE, Benjamin, Crawford) sont tous critiques, sans réponse ni débat interne (par exemple sur la diversité des lectures de l'ubuntu, ou les critiques adressées aux cosmotechniques). Le dossier demande de « ne pas réduire » ces traditions. → À trancher : module de philosophie, pas de controverse factuelle ; ajouter une voix critique sourcée, ou une phrase rappelant que ces lectures sont discutées dans leurs propres traditions. → Décidé le 20/12/2026 (D99) : phrase ajoutée au bilan : « Ces regards sont eux-mêmes discutés dans leurs propres traditions… ».
- [ ] **V3** · étape « Ce que l'IA prend », histoire : prix Oliver Cromwell Cox 2020 appuyé sur la seule page de l'autrice (lue partiellement). → À trancher : vérifier sur le site de l'American Sociological Association (non ouvert le 29/11/2026). → Décidé le 20/12/2026 (D53) : page de l'ASA lue (prix 2020 de la section Racial and Ethnic Minorities) ; ajoutée aux sources, « d'une section de l'ASA ».

## 3. Simplifications à valider

- [ ] **S1** · étape 0, 🟢 : « Une philosophie d'Afrique subsaharienne, l'ubuntu ». Réalité : Mhlambi la présente surtout à partir de la pensée nguni d'Afrique australe (dit en histoire). À valider. → Vérifié : la nuance est donnée dans l'encart « histoire » ; rien à changer.
- [ ] **S2** · étape 2, 🔴 : « Les grands jeux de données ramassés sur le web, au contraire, prennent les voix et les textes sans demander. » Généralisation non sourcée dans ce thème. → À trancher : vrai pour beaucoup de corpus (voir modules IA), mais à sourcer ou nuancer (« souvent »). → Décidé le 20/12/2026 (D26) : « prennent souvent les voix et les textes sans demander ».
- [ ] **R92-1** · étape « Je suis parce que nous sommes », 🟢 : dit qui (Sabelo Mhlambi, 2020), cite l'adage et donne l'exemple du logiciel qui classe « à risque » ; 🟡 : ajoute l'opposition raison / relation et une proposition concrète de Mhlambi (données sous licence, retirables) ; 🔴 : définit l'ubuntu en une phrase. Faits repris de l'encart histoire → à relire
- [ ] **R92-2** · étape « Plusieurs techniques, plusieurs mondes », 🟢 : dit qui (Yuk Hui, 2017) et ce qu'est une cosmotechnique (une culture relie vision du monde, morale et outils) ; 🟡 : explication du mot et exemple de la reconnaissance vocale, renvoyant à Te Hiku Media (étape suivante) : exemple choisi par nous, pas tiré de Yuk Hui ; 🔴 : définition en une phrase. L'article d'e-flux n'a pas pu être rouvert (403) : rien d'autre ajouté sur Yuk Hui → à relire
- [ ] **R92-3** · étape « Ce que l'IA prend », 🟢 : nomme Kate Crawford (<em>Atlas of AI</em>, 2021) et Ruha Benjamin ; 🟡 : deux paragraphes (les trois extractions selon Crawford, le « New Jim Code » de Benjamin) ; 🔴 : une phrase sur chaque autrice avant les renvois. « New Jim Code » n'est pas expliqué (origine « Jim Crow » non sourcée au dossier) → à relire

## 4. Animations

- [ ] **A1** · `Langue` (étape 2) : projet inventé ; choix (description publique, accès, licence, décision, retour à la communauté) notés selon FAIR et CARE avec un barème inventé. Repli : paragraphe qui décrit les cas extrêmes et « Be FAIR and CARE », cohérent. → Vérifié : la note dit « Barème inventé… Il ne décrit aucun projet réel » ; rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'regards-ailleurs': '<date>'` dans `src/data/relecture.ts`.
