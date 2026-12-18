# Relecture : Pose ta question (`/question/`)

- Page : `src/pages/question.astro` (`indexer={false}` : exclue de la recherche)
- Composants / logique : `src/lib/question.ts` (`motsCles`, `termesCites` : 3 définitions au plus, `classer` : 6 passages au plus), index Pagefind servi par le site (`/pagefind/pagefind.js`), définitions de `src/data/glossaire.ts` ; tests : `tests/unit/question.test.ts`, `tests/navigateur/interactions.spec.ts` (« question au cours »)
- Dossier de sources : aucun (la page ne rédige aucune réponse : elle cite des définitions du glossaire et des extraits des pages, relus dans leurs propres grilles)
- Date de vérification affichée : aucune
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

La page n'est pas un module : pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La relecture porte sur ce que la page promet et sur le comportement de l'outil.

## 1. Faits à vérifier

- [ ] **F1** · description : « Pose une question sur internet, l'informatique ou l'IA : le site retrouve les définitions et les passages des modules qui y répondent, sans IA générative » · source : comportement de `question.astro` et `src/lib/question.ts` → à vérifier (voir V1)
- [ ] **F2** · chapo : « Le site cherche les mots importants dans tous les modules et te montre les passages qui en parlent, avec leur lien » · source : index Pagefind (toutes les pages indexées, pas seulement les modules) → à vérifier (voir V1)
- [ ] **F3** · « Pas d'IA qui invente une réponse : tu lis les vrais passages » · source : le script n'affiche que des définitions du glossaire et des extraits Pagefind cités tels quels (aucun appel à un service tiers) → à vérifier
- [ ] **F4** · « et leurs sources sont en bas de chaque page » · source : blocs `<Sources>` des pages qui peuvent sortir dans les résultats → à vérifier (voir V2)
- [ ] **F5** · message sans JavaScript : « la question au cours n'est pas disponible : le glossaire et l'index des notions donnent accès à tous les modules » · source : `/glossaire/` (aucun lien vers les modules) et `/notions/` (sommaire de tous les modules) → à vérifier (voir V3)
- [ ] **F6** · exemples proposés : « Pourquoi mon adresse IP change-t-elle ? », « La navigation privée me rend-elle anonyme ? », « Comment une IA apprend-elle à reconnaître un chat ? », « Qui décide des noms de domaine ? », « Que veut dire chmod 755 ? » · source : chaque exemple doit renvoyer au moins un passage pertinent (modules `adresses-ip`/`entree-a-la-page`, fiche `navigation-privee-anonyme`, `apprendre`/`ia-voir`, `gouvernance-technique`, `linux`/`bases`) → à vérifier en lançant chacun
- [ ] **F7** · « Dans le glossaire » : jusqu'à trois définitions dont le terme figure dans la question, reprises mot pour mot avec un lien `/glossaire/#<id>` · source : `termesCites` → à vérifier
- [ ] **F8** · messages d'état : « Ta question ne contient que des petits mots : ajoute le sujet (« adresse IP », « mot de passe »…) » ; « N passages trouvés pour : … » ; « Aucun passage trouvé pour : … » · source : script de la page → à vérifier
- [ ] **F9** · les passages exclus : l'accueil et le glossaire (« ses définitions sont affichées à part ») · source : filtre `/^\/(glossaire\/)?$/` du script → à vérifier

## 2. Points de vigilance

- [ ] **V1** · « dans tous les modules » / « les passages des modules » : Pagefind indexe aussi les fiches *Vrai ou faux ?*, les institutions, les jeux, les fiches des profs, la veille, les pages d'entrée… (seuls l'accueil et le glossaire sont filtrés). La question « La navigation privée me rend-elle anonyme ? » vise justement une fiche *Vrai ou faux ?*. → À trancher : écrire « dans tout le site » (ou « dans les modules et les fiches »). → Corrigé le 18/12/2026 : « dans toutes ses pages ».
- [ ] **V2** · « leurs sources sont en bas de chaque page » : à vérifier pour chaque type de page qui peut sortir (fiches profs : sources = textes officiels ; jeux ; veille ; à propos). Nuancer si une page indexée n'a pas de bloc Sources.
- [ ] **V3** · Message sans JavaScript : le glossaire ne donne accès à aucun module (pas de lien vers les étapes), seul l'index des notions le fait. Formulation à revoir (« l'index des notions donne accès à tous les modules ; le glossaire, à toutes les définitions ») ?
- [ ] **V4** · Ton : le message d'erreur de chargement dit « Utilisez le glossaire ou l'index des notions » (vouvoiement) alors que le reste de la page tutoie. → À trancher : « Utilise… ». → Corrigé le 18/12/2026 : « Essaie le glossaire ou l’index des notions. » ; et le message sans JavaScript dit maintenant que le glossaire et l’index « mènent aux modules qui expliquent chaque mot ».
- [ ] **V5** · Étiquette « Question au cours » au-dessus du titre et dans les messages (« la question au cours n'est pas disponible ») : expression peu claire pour un·e élève qui arrive sur la page ; à garder ?
- [ ] **V6** · Le champ prend le focus au chargement quand il n'y a pas de question (`champ.focus()`) : pratique au clavier, mais un lecteur d'écran saute directement au champ en passant le chapo. Acceptable ?
- [ ] **V7** · Les extraits Pagefind sont des morceaux de phrase (30 mots) coupés hors contexte : un extrait peut sembler affirmer autre chose que la page (par exemple une idée reçue citée dans une fiche *Vrai ou faux ?* avant d'être démentie). Vérifier sur les cinq exemples que les extraits ne trompent pas.

## 3. Simplifications à valider

- [ ] **S1** · « réduite à ses mots importants » : la question perd sa forme (négation, « pourquoi » contre « comment ») ; la recherche porte sur les mots, pas sur le sens. Le chapo le dit-il assez (« cherche les mots importants ») ?
- [ ] **S2** · Classement : la question entière (poids 3) puis chaque mot-clé seul (poids 1, cinq mots au plus), six passages au plus, deux sous-résultats par page au plus.

## 4. Animations / interactions

- [ ] **A1** · Sans JavaScript : le formulaire ne fait rien d'utile (la page rechargée avec `?q=` affiche le même message) ; le texte de repli et ses deux liens s'affichent. Vérifier.
- [ ] **A2** · Avec JavaScript : les exemples apparaissent, la question de l'adresse (`?q=`) est relancée au chargement, l'état est annoncé (`aria-live="polite"`), l'adresse est mise à jour sans rechargement (`history.replaceState`). Jouer les cinq exemples, une question vide, une question de petits mots (« et le la ») et une question sans résultat.
- [ ] **A3** · Le module Pagefind ne se charge qu'après `npm run build` (il n'existe pas en `npm run dev`) : vérifier le message d'indisponibilité dans ce cas, et l'absence d'erreur console en production.
- [ ] **A4** · 375 px : champ et bouton sur une ou deux lignes, extraits longs coupés (`overflow-wrap: anywhere`), pas de défilement horizontal ; contraste des `<mark>` (couleur d'accent soulignée) dans les deux thèmes.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts`).
