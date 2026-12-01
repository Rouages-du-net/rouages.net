# Relecture : Le dark net, sans fantasme (`/modules/dark-net/`)

- Page : `src/pages/modules/dark-net.astro`
- Animations : `src/components/animations/darknet/Oignon.astro`
- Dossier de sources : `docs/sources/dark-net.md` (dont « Repères pour le module », « Fonctionnement de Tor » et « Relecture du 29 novembre 2026 »)
- Date de vérification affichée : 2 novembre 2026 (`<MiseAJour date="2026-11-02" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif="statistiques de Tor, annuaire SecureDrop, financement du Tor Project" />` et `verifie="2026-11-29"` ; « état au 29 novembre 2026 » devant les statistiques de Tor Metrics (voir V1).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés hors corrections notées ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Web profond, dark web », 🟢 : web profond = pages non indexées (messagerie, banque, intranet) ; dark web = sites accessibles seulement par un réseau d'anonymat, adresses `.onion`. Source : ICANN (dossier, « Repères »). → Vérifié : rien à changer (le 🔴 signale que les définitions varient).
- [ ] **F2** · étape « Web profond, dark web », 🟡 : en 2015, ≈ 3,4 % du trafic des utilisateur·rices de Tor allait vers des `.onion` (estimation préliminaire, sans mise à jour depuis). Source : Tor Project, « Some statistics about onions » (26/02/2015). → Vérifié : rien à changer.
- [ ] **F3** · étape « Web profond, dark web », 🟡 : septembre 2026, ≈ 3,2 millions d'utilisateur·rices par jour en connexion directe. Source : Tor Metrics (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F4** · étape « Web profond, dark web », 🔴 : ≈ 675 000 adresses `.onion` uniques par jour (septembre 2026) ; une adresse n'est pas un site ; darknet / dark web. Source : Tor Metrics (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F5** · étape « Web profond, dark web », histoire : Bergman (2001), web profond 400 à 550 fois plus grand, bases de données dynamiques ; Dingledine refuse les « images d'icebergs inquiétants ». Sources : copie Yale du livre blanc, blog Tor (2014). → Vérifié : rien à changer (texte de l'éditeur inaccessible, lu via la copie de 2001, signalé au dossier).
- [ ] **F6** · étape « Un oignon à trois couches », 🟢 et 🟡 : fournisseur d'accès et site ; trois relais ; couches de chiffrement ; relais tenus surtout par des bénévoles. Source : article de 2004 (« volunteer-based distributed infrastructure »). → Vérifié : rien à changer.
- [ ] **F7** · étape « Un oignon à trois couches », 🔴 : citations de l'article de 2004 (« chaque serveur ne connaît que ses voisins », « au moins trois nœuds », clé négociée avec chacun, paquets de taille fixe) ; relais de sortie et HTTPS. Source : Dingledine, Mathewson, Syverson (2004), extraits relus au dossier. → Vérifié : rien à changer.
- [ ] **F8** · étape « Un oignon à trois couches », histoire : mix-nets de Chaum (1981) ; NRL 1995, Goldschlag, Reed, Syverson ; présentation en 1996 ; brevet délivré en 2001 au nom de l'US Navy ; but : protéger contre l'analyse du trafic. Sources : NRL, brevet US 6 266 704, article de 2004. → Vérifié (dossier : retenir 2001, date du registre) : rien à changer.
- [ ] **F9** · étape « Un oignon à trois couches », histoire : 2002, Dingledine et Mathewson, « The Onion Router » ; public en 2003 ; article de 2004 avec Syverson ; association en 2006 ; financement 2023-2024 ≈ 35 % du gouvernement américain contre 53,5 % deux ans plus tôt. Sources : Tor Project History, NRL, rapport financier 2023-2024 (voir V2, V3). → Corrigé le 29/11/2026 : voir V2 ; financement conforme (V3).
- [ ] **F10** · étape « Un oignon à trois couches », mythe : routage en oignon né à la marine américaine ; Tor logiciel libre, association depuis 2006 ; fondateurs Dingledine et Mathewson « avec d'autres » ; ni « outil de la CIA », ni rien dû à un État. Source : dossier (points d'attention). → Vérifié : rien à changer.
- [ ] **F11** · étape « Des sites sans adresse », 🟢 et 🔴 : point de rendez-vous ; points d'introduction ; adresse `.onion` = empreinte de la clé. Source : article de 2004 (« y encodes the hash of the public key »). → Vérifié : rien à changer (les adresses v3 actuelles encodent la clé publique elle-même ; « empreinte de cette clé » reste juste au sens large, voir S3).
- [ ] **F12** · étape « Des sites sans adresse », 🟡 : SecureDrop (*Der Spiegel*, *Guardian*, *Financial Times*, Forbidden Stories) ; aucun média français dans l'annuaire en octobre 2026 ; Facebook (2014), *New York Times* (2017), BBC (2019, « pour déjouer les tentatives de censure »). Sources : annuaire SecureDrop, blog Tor, infoDOCKET, BBC (voir V4). → Vérifié pour les dates ; voir V4 pour l'annuaire.
- [ ] **F13** · étape « Des sites sans adresse », histoire : SecureDrop né en 2011 (Swartz et Poulsen, « DeadDrop ») ; *New Yorker* en mai 2013 (« Strongbox ») ; FPF en octobre 2013, James Dolan. Sources : Poulsen (*New Yorker*), FPF. → Vérifié (dossier : conception commune, rôle de Dolan nuancé) : rien à changer.
- [ ] **F14** · étape « Des sites sans adresse », histoire : Freenet (1999, Édimbourg, Ian Clarke ; 0.1 en mars 2000) ; mode « darknet » parmi les premiers usages du mot ; aujourd'hui Hyphanet. Sources : rapport de 1999, Hyphanet « About ». → Vérifié : rien à changer (le dossier rappelle que « Freenet » désigne depuis 2023 un autre projet : la page dit « Le logiciel s'appelle aujourd'hui Hyphanet », suffisant).
- [ ] **F15** · étape « Ce que Tor ne protège pas », 🟡 : limites listées par la documentation du Tor Project. Source : « Tor Browser best practices ». → Vérifié : rien à changer.
- [ ] **F16** · étape « Ce que Tor ne protège pas », 🟡 : LCEN 2004, « L'utilisation des moyens de cryptologie est libre » ; note de police de fin 2015 non retenue. Sources : ANSSI (citation de l'art. 30), Next INpact. → Vérifié : rien à changer ; l'article 30 lui-même est cité et lu dans le module « Se protéger » (Légifrance).
- [ ] **F17** · étape « Ce que Tor ne protège pas », 🔴 : attaques par corrélation ; « compromis raisonnable ». Source : article de 2004. → Vérifié : rien à changer.
- [ ] **F18** · étape « Ce que Tor ne protège pas », histoire : Silk Road (2011-2013) ; Ulbricht identifié en partie par des messages sur des forums ordinaires dès 2011 ; perpétuité en 2015 ; gracié le 21 janvier 2025. Sources : BBC (2013, 2015), DOJ. → Vérifié : rien à changer.
- [ ] **F19** · étape « Ce que Tor ne protège pas », histoire : juillet 2017, AlphaBay (plus de 250 000 annonces, Europol), opération avec la France ; Hansa exploité en secret un mois par la police néerlandaise. Source : BBC (qui cite Europol) ; communiqué Europol : titre seulement. → Vérifié (dossier) : rien à changer.
- [ ] **F20** · étape « Ce que Tor ne protège pas », mythe : comptes, documents, façon d'écrire peuvent trahir. Source : documentation Tor. → Vérifié : rien à changer (« façon d'écrire » : stylométrie, non sourcée ; acceptable comme exemple).
- [ ] **F21** · bilan : cinq points ; lien vers torproject.org ; aucune adresse `.onion` ni de marché publiée. → Vérifié : conforme à `CLAUDE.md` (pas d'adresse de site illégal) ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Web profond, dark web », 🟡 et 🔴 : chiffres de Tor Metrics de septembre 2026, à dater au jour de la relecture. Les CSV du 29/11/2026 montrent une médiane de ≈ 3,04 millions d'utilisateur·rices par jour en novembre, mais des pics à plusieurs dizaines de millions certains jours (une moyenne mensuelle n'a pas de sens) ; adresses `.onion` : médiane ≈ 521 000 en novembre. → Corrigé le 29/11/2026 : « État au 29 novembre 2026 : en novembre, Tor Metrics estimait le plus souvent à environ 3 millions… (valeur médiane), avec quelques jours de pics à plusieurs dizaines de millions » ; « environ 520 000 adresses .onion uniques par jour (valeur médiane de novembre 2026, contre 675 000 en septembre) » ; calcul noté au dossier. → À trancher : l'origine des pics (anomalie de mesure, botnet ?) n'est pas expliquée par une source ; ne pas l'interpréter sans source.
- [ ] **V2** · étape « Un oignon à trois couches », histoire : « Tor (« The Onion Router ») ». La page History du Tor Project : Tor « originally stood for "The Onion Routing" » (relu le 29/11/2026), ce que le dossier signalait déjà. → Corrigé le 29/11/2026 : « Tor (à l'origine « The Onion Routing ») ».
- [ ] **V3** · étape « Un oignon à trois couches », histoire : financement 2023-2024 ; un rapport 2024-2025 a pu paraître. → Vérifié : blog du Tor Project relu le 29/11/2026, aucun billet sur les comptes 2024-2025 ; l'exercice 2023-2024 reste le dernier publié trouvé. Rien à changer.
- [ ] **V4** · étape « Des sites sans adresse », 🟡 : « En octobre 2026, l'annuaire de SecureDrop ne recensait aucun média français ». → À trancher : le filtre par pays de l'annuaire n'a pas pu être exploité le 29/11/2026 ; phrase laissée datée d'octobre 2026, à revérifier à la main.
- [ ] **V5** · étape « Un oignon à trois couches », histoire : « ouvert au public en 2003 » : sources primaires contradictoires (Tor Project : réseau lancé et code publié en octobre 2002 ; NRL : octobre 2003). → À trancher : la page suit le NRL sans signaler le désaccord ; proposer « ouvert au public en 2002 ou 2003 selon les sources », ou garder.
- [ ] **V6** · `docs/SOURCES.md`, « Liens morts » : le dossier donne des liens d'archive, mais `<Sources>` n'en a aucun. → À trancher : non ajoutés. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · étape « Un oignon à trois couches », 🟢 et animation : « trois relais ». Réalité : l'article de 2004 dit « au moins trois » ; un accès à un service `.onion` passe par six relais (trois de chaque côté). Acceptable ; la page dit « au moins trois nœuds » en 🔴. → Vérifié : rien à changer.
- [ ] **S2** · animation `Oignon` : le paquet porte trois couches dès le départ ; en vrai, les clés sont négociées relais par relais et le trafic découpé en cellules. La note de l'animation le dit. → Vérifié : rien à changer.
- [ ] **S3** · étape « Des sites sans adresse », 🔴 : « son adresse .onion encode l'empreinte de cette clé ». Réalité : vrai pour les anciennes adresses (v2, article de 2004) ; les adresses v3 (56 caractères) encodent la clé publique entière, plus une somme de contrôle (spécification rend-spec-v3, non lue ici). → À trancher : préciser « encode cette clé (ou, dans l'ancienne version, son empreinte) » après lecture de la spécification.
- [ ] **S4** · étape « Ce que Tor ne protège pas », mythe : « Tor cache ton adresse aux sites et ce que tu consultes à ton fournisseur d'accès ». Exact ; le fournisseur voit qu'on utilise Tor (dit en 🟡). → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Oignon` (étape 1) : six étapes pas à pas, case « le site utilise HTTPS », tableau « qui voit quoi » à chaque étape. Repli : liste ordonnée des six étapes, cohérente avec la scène (y compris HTTPS et corrélation). → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'dark-net': '<date>'` dans `src/data/relecture.ts`.
