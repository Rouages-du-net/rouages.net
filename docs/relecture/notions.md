# Relecture : Index des notions (`/notions/`)

- Page : `src/pages/notions.astro` (générée à la compilation, `indexer={false}` : exclue de la recherche Pagefind)
- Composants / données : `src/data/glossaire.ts` (notions), `src/data/vrai-ou-faux.ts` (`FICHES`), frises `src/data/histoire-internet.ts`, `src/data/histoire-informatique.ts`, `src/data/histoire-ia.ts` (champ `personnes`), sources brutes `src/pages/modules/*.astro` (titres, `<Etape … ancre>` et `<Terme id>` lus par expressions régulières) ; aucune animation
- Dossier de sources : aucun (la page ne publie aucun fait propre ; les définitions sont relues dans `docs/relecture/glossaire.md`, les fiches dans `vrai-ou-faux.md`, les frises dans `histoire-internet.md`, `histoire-informatique.md`, `histoire-ia.md`)
- Date de vérification affichée : aucune (ni `<MiseAJour>` ni `<Sources>`)
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

L'index n'est pas un module : pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La relecture porte surtout sur ce que la page promet et sur la justesse de la génération.

## 1. Faits à vérifier

- [ ] **F1** · chapo : « Toutes les notions du site, rangées de A à Z, avec les étapes des modules où elles sont expliquées » · source : `GLOSSAIRE` (125 entrées au 18 décembre 2026) et les `<Terme>` des modules → à vérifier (voir V1 et V2)
- [ ] **F2** · chapo : « puis les personnes citées dans les frises, les idées reçues et le sommaire de chaque module » · source : les trois frises (193 noms distincts au 18 décembre 2026), `FICHES` (16), `src/pages/modules/` (45 modules) → à vérifier
- [ ] **F3** · « Pour chercher un mot partout, utilisez la recherche » (lien `/recherche/`) · source : `src/pages/recherche.astro` → à vérifier (voir V4)
- [ ] **F4** · titre de section « Notions (N) » : N = nombre d'entrées du glossaire, chaque notion renvoie à `/glossaire/#<id>` et reprend la définition mot pour mot · source : `src/data/glossaire.ts` → à vérifier
- [ ] **F5** · « Expliqué dans : » suivi des étapes (« Module — Étape ») où le terme est balisé · source : `<Terme id>` dans chaque bloc `<Etape>` des modules → à vérifier (voir V1, V2)
- [ ] **F6** · « Personnes citées dans les frises (N) » : chaque nom renvoie à `#frise` du module d'histoire, avec l'année et le titre de l'événement · source : champ `personnes` des trois frises → à vérifier (voir V3)
- [ ] **F7** · « Idées reçues (16) » : chaque idée renvoie à sa fiche `/vrai-ou-faux/<slug>/` · source : `src/data/vrai-ou-faux.ts` → à vérifier
- [ ] **F8** · « Modules et leurs étapes (45) » : titre de chaque module (`<Base title>`) et liste numérotée de ses étapes avec ancre · source : `src/pages/modules/*.astro` → à vérifier

## 2. Points de vigilance

- [ ] **V1** · Expression régulière trop stricte : `notions.astro` cherche `/<Terme id="…"/` (un seul espace). Six usages écrits sur deux lignes (`<Terme` puis `id="…"` à la ligne) sont donc ignorés : `heuristique` et `neurone-artificiel` (*Les IA qui jouent*), `algorithme-genetique` (*Les IA qui cherchent et optimisent*), `injection-instructions` et `empoisonnement` (*Les IA qu'on trompe exprès*), `descente-de-gradient` (*Les IA qui écrivent*). Trois de ces notions n'affichent ainsi aucun « Expliqué dans ». → À trancher : remplacer par `/<Terme\s+id="([^"]+)"/g` (et vérifier de même `split('<Etape ')`). → Corrigé le 18/12/2026 : l’expression accepte tout blanc entre `<Terme` et `id` (`/<Terme\s+id=…/`).
- [ ] **V2** · « où elles sont expliquées » : l'index liste toute étape où le terme est balisé, même quand il n'y est que mentionné en passant. Sept entrées du glossaire ne sont balisées dans aucun module (`navigateur`, `requete`, `chiffrement`, `autorite-certification`, `commutateur`, `script`, `evaluation-par-les-pairs`) et n'ont donc aucun renvoi. Formulation à garder (« où elles apparaissent ») ?
- [ ] **V3** · Personnes : la liste est triée sur le prénom, pas sur le nom (« Ada Lovelace » sous A, « Alan Turing » sous A) ; certains noms n'ont que l'initiale du prénom (« J. Postel », « J. Reynolds », « P. Mockapetris »), alors que d'autres pages écrivent « Jon Postel », « Joyce K. Reynolds ». → À trancher : trier par nom de famille (en gardant l'ordre japonais ou chinois déjà employé : « Goto Eiichi », « Wang Xuan ») et compléter les prénoms dans les frises. → Décidé le 20/12/2026 : personnes triées sur le nom de famille, mis en gras (ordre d'origine gardé pour les noms chinois, japonais et coréens ; « al- » ignoré) ; prénoms complétés dans la frise d'internet (Jon Postel, Joyce K. Reynolds, Paul Mockapetris).
- [ ] **V4** · Ton : « utilisez la recherche » vouvoie, alors que la charte demande le tutoiement (« utilise la recherche »). → À trancher. → Corrigé le 18/12/2026 : « utilise la recherche ».
- [ ] **V5** · Pas de date ni de sources : la page ne fait que réordonner des contenus sourcés ailleurs ; à confirmer.
- [ ] **V6** · Exclue de la recherche (`indexer={false}`) : voulu (sinon chaque définition apparaîtrait deux fois dans les résultats) ; à confirmer.

## 3. Simplifications à valider

- [ ] **S1** · Les définitions sont reprises telles quelles du glossaire (pas de `voirAussi`, pas de bulle).
- [ ] **S2** · Les événements de frise sont réduits à « année, titre » ; l'année est une chaîne libre (« vers 850 », « IXᵉ s. », « IIᵉ s. av. J.-C. », intervalles comme « 1932-1939 »…) : vérifier l'affichage des cas particuliers.

## 4. Animations / interactions

- [ ] **A1** · Aucune animation, aucun JavaScript : page entièrement statique. Vérifier la barre des lettres (cibles de 2 rem, au moins 24 px), le retour à `#lettre-X` (`scroll-margin-top`), l'absence de défilement horizontal à 375 px (noms longs, liens « Module — Étape ») et la hiérarchie des titres (h1 → h2 → h3 par lettre).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts`).
