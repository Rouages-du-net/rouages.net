# Relecture : La technique est-elle neutre ? (`/modules/technique-neutre/`)

- Page : `src/pages/modules/technique-neutre.astro`
- Animations : `src/components/animations/neutre/Pont.astro`, `Code.astro`, `Jevons.astro`, `Collingridge.astro` (modèle : `src/lib/neutre.ts`)
- Dossier de sources : `docs/sources/penser-la-technique.md` (thèmes 4 et 4 bis, et « Passe de relecture du 29 novembre 2026 »)
- Date de vérification affichée : 1er novembre 2026 (`<MiseAJour date="2026-11-01" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (🟢 des étapes 0 et 3 ; chapô déjà conforme ; faits et sources inchangés)

## 1. Faits à vérifier

- [ ] **F1** · étape « Ni bonne, ni mauvaise, ni neutre », 🟡 et histoire : Kranzberg (1986, *Technology and Culture*), « La technique n'est ni bonne ni mauvaise ; elle n'est pas neutre non plus » ; exemple du DDT ; Inde : paludisme de 100 millions de cas par an à 15 000 (OMS citée par Kranzberg). Source : Kranzberg 1986, copie PDF (dossier [lu partiellement]). → Vérifié (dossier : « selon l'OMS citée par Kranzberg », comme la page) : rien à changer ; voir V4.
- [ ] **F2** · étape « Les objets font-ils de la politique ? », histoire : Winner (1980), environ deux cents ponts bas, 2,7 m, bus de 3,7 m, Jones Beach, d'après Caro ; Joerges (1999) « contraire aux faits » (chemin de fer depuis 1877, véhicules commerciaux interdits sur toutes les *parkways*) ; Moses « raciste structurel » ; réponse de Woolgar et Cooper. Source : Winner, *Daedalus* 109 [lu p. 121-125] ; Joerges, *Social Studies of Science* 29 [lu p. 411-421] ; Woolgar et Cooper [métadonnées]. → Vérifié (dossier) : les deux parties de la controverse sont présentées ; rien à changer.
- [ ] **F3** · étape « Le code est la loi », histoire : Barlow, 8 février 1996, Davos, citation ; Lessig, « Code Is Law », janvier 2000 (*Harvard Magazine*), citation sur « le logiciel et le matériel ». Source : EFF (texte de Barlow) [lu] ; Harvard Magazine [lu partiellement]. → Vérifié (dossier) : rien à changer.
- [ ] **F4** · étape « Plus efficace, plus consommé », histoire : Jevons, *The Coal Question*, 2ᵉ édition (1866), chap. VII, citation. Source : Econlib (dossier [lu partiellement]). → Vérifié (dossier) : rien à changer.
- [ ] **F5** · étape « Plus efficace, plus consommé », 🟡 : « Un futur module sur la matérialité d'internet y reviendra. » → Corrigé le 29/11/2026 : le module existe ; « Le module La matérialité du numérique y revient », avec lien.
- [ ] **F6** · étape « Trop tôt pour savoir… », 🔴 et histoire : Collingridge (thèse à Aston en 1979 ; *The Social Control of Technology*, 1980) ; citations de la préface et des chapitres (réversibilité, « cinquante façons de voyager », concurrence et bombe H, projet Manhattan) ; commission royale de 1908 et la poussière ; plomb dans l'essence (années 1920, EPA 1972, Ethyl, cour d'appel janvier 1975) ; dernières pompes en Algérie en juillet 2021. Source : Collingridge 1980 (archive.org) [lu partiellement] ; ONU Info (30 août 2021) [lu]. → Corrigé le 29/11/2026 : voir V2 (titre de la source : édition de 1980) ; faits vérifiés dans le dossier.
- [ ] **F7** · même étape, histoire : CFC : Molina (né à Mexico) et Rowland, *Nature*, 1974 ; contestations ; trou d'ozone en 1985 (Farman et al.) ; Solomon et Anderson ; protocole de Montréal (1987) ; interdiction totale des plus dangereux à partir de 1996 ; Nobel 1995 (avec Crutzen) ; « au moins un siècle » pour se reconstituer. Source : communiqué Nobel 1995 ; fiche Molina (dossier [lu]). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F8** · étape « Le médium est le message », histoire : McLuhan (1964), citations du chapitre 1 (« le médium est le message », « La lumière électrique est de l'information pure ») ; Raymond Williams (1974), critique du déterminisme. Source : dictionnaire de citations de la succession McLuhan [lu, extraits ; livre non lu] ; Palácio de Azevedo (2018) [lu partiellement ; Williams non lu]. → Vérifié : la page signale que les citations de Williams sont traduites d'une traduction brésilienne ; rien à changer. Voir V3.
- [ ] **F9** · étape « Le médium est le message », mythe : *Jikji*, 1377, Cheongju, 78 ans avant la Bible de Gutenberg ; BnF ; registre Mémoire du monde depuis 2001. Source : BnF (dossier [lu]). → Vérifié (dossier ; 1455 − 1377 = 78) : rien à changer ; démonte bien une attribution unique.

## 2. Points de vigilance

- [ ] **V1** · étape « Trop tôt pour savoir… », histoire : « La couche d'ozone mettra au moins un siècle à se reconstituer complètement. » C'est l'estimation du communiqué Nobel de 1995, donnée comme un fait actuel ; les évaluations récentes de l'ONU sont plus optimistes. → Corrigé le 29/11/2026 : OMM et PNUE, 9 janvier 2023 (lu) : retour aux valeurs de 1980 vers 2066 au-dessus de l'Antarctique (2045 Arctique, 2040 ailleurs), si les politiques actuelles tiennent. Texte : « on estimait alors qu'il faudrait au moins un siècle… En 2023, les scientifiques de l'ONU prévoient plutôt un retour à son état de 1980 vers 2066 au-dessus de l'Antarctique, si les règles actuelles sont respectées. » ; source ajoutée.
- [ ] **V2** · `<Sources>` : le titre de la source Collingridge donnait « (Frances Pinter, Londres ; St. Martin's Press, New York, 1982) », ce qui contredit « En 1980… publie » dans la page. → Corrigé le 29/11/2026 : métadonnées d'archive.org lues (Frances Pinter, Londres, 1980) : « Frances Pinter, Londres, 1980 ; St. Martin's Press, New York, 1982 » ; chapitres lus alignés sur le dossier (1, 3, 9, 10, 11).
- [ ] **V3** · étape « Le médium est le message » : *Understanding Media* et le livre de Williams n'ont pas été lus ; les citations passent par des intermédiaires (dictionnaire de citations, recension brésilienne). → À trancher : la page l'indique pour Williams ; pour McLuhan, la source est la succession McLuhan, acceptable ; lire les originaux avant validation définitive.
- [ ] **V4** · étape « Ni bonne, ni mauvaise, ni neutre », histoire : le chiffre « de 100 millions de cas par an à 15 000 » est spectaculaire et repose sur l'OMS citée par Kranzberg (une seule source, secondaire pour ce chiffre). → À trancher : la page le présente bien comme « selon l'OMS, citée par Kranzberg » ; chercher la source de l'OMS ou des travaux d'historien·nes du paludisme en Inde.

## 3. Simplifications à valider

- [ ] **S1** · animation `Pont` : ville inventée, ponts de 3 m, 30 % d'habitant·es sans autre moyen que le bus ; la note rappelle que l'histoire de Moses est contestée. À valider. → Vérifié : le mythe de l'étape dit explicitement que l'animation « ne raconte pas ce qui s'est passé à Long Island » ; rien à changer.
- [ ] **S2** · animation `Code` : modèle inventé à quatre régulateurs (81 %, 52 %, 32 %, 3 %). Réalité : Lessig décrit les quatre régulateurs sans chiffres ; les pourcentages sont fictifs. À valider. → Vérifié : le commentaire du composant dit « Modèle inventé » ; le repli ne le dit pas explicitement. → À trancher : ajouter « (chiffres inventés) » au repli.
- [ ] **S3** · étape « Plus efficace, plus consommé », 🔴 : énergie totale ∝ efficacité^(ε − 1) ; « l'ampleur réelle de l'effet rebond dépend des cas et fait débat ». À valider. → Vérifié : nuance présente ; rien à changer.
- [ ] **S4** · animation `Collingridge` : courbe en S, « fenêtre » quand on sait plus de la moitié des effets pour moins de la moitié du coût ; de la 9ᵉ à la 16ᵉ année avec précautions. À valider. → Vérifié : modèle déclaré inventé ; la fenêtre annoncée par le repli n'a pas été recalculée le 29/11/2026 (`src/lib/neutre.ts` sans test unitaire).
- [ ] **R92-1** · étape `collingridge`, 🔴 : quatre longs paragraphes réécrits en six courts ; coupés : détail des leçons tirées du plomb (contournements) et l'exemple du projet Manhattan. → à relire
- [ ] **R92-2** · étape `collingridge`, histoire : trois longs paragraphes réécrits en quatre courts ; coupés : thèse à Aston, commission royale de 1908, procès EPA/Ethyl (1972-1975), interdictions des années 1980, Farman/Solomon/Anderson, interdiction de 1996, estimation « au moins un siècle ». Faits conservés : préface, plomb (années 1920, dizaine d'années, Algérie 2021), CFC (Molina et Rowland 1974, trou de 1985, Montréal 1987, Nobel 1995, prévision ONU 2023). Les sources des faits coupés restent dans `<Sources>` : à retirer ou non. → à relire
- [ ] **R92-3** · étape `mcluhan`, mythe Gutenberg/Jikji réduit et relié à l'étape (l'imprimerie comme médium) ; coupés : BnF, registre Mémoire du monde. Illustration conservée. → à relire

## 4. Animations

- [ ] **A1** · `Pont` (étape 1) : réglage de la hauteur des ponts, véhicules qui passent ou non. Repli : paragraphe (3 m, 30 % sans autre moyen), cohérent. → Vérifié : rien à changer.
- [ ] **A2** · `Code` (étape 2) : mille personnes, quatre leviers (loi, normes, marché, code). Repli : paragraphe chiffré. → Vérifié : cohérent ; voir S2.
- [ ] **A3** · `Jevons` (étape 3) : curseurs d'efficacité et d'élasticité. Repli : exemple de la vidéo deux fois plus efficace, Jevons 1866. → Vérifié : rien à changer.
- [ ] **A4** · `Collingridge` (étape 4) : choix de l'année de décision, options « suivre les effets » et « garder réversible ». Repli : paragraphe avec la fenêtre de la 9ᵉ à la 16ᵉ année. → Vérifié : cohérent avec le texte ; voir S4.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'technique-neutre': '<date>'` dans `src/data/relecture.ts`.
