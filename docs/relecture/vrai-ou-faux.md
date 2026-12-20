# Relecture : Vrai ou faux ? (`/vrai-ou-faux/`, 16 fiches)

- Pages : `src/pages/vrai-ou-faux/index.astro` (liste) et `src/pages/vrai-ou-faux/[slug].astro` (une fiche)
- Données : `src/data/vrai-ou-faux.ts` (une entrée par fiche, champ `slug`)
- Animations : aucune
- Dossier de sources : `docs/sources/vrai-ou-faux.md` (fiches 11 à 15 et passe du 5 décembre 2026) ; les autres fiches renvoient au dossier indiqué dans leur champ `dossier` (`dark-net.md`, `internet.md`, `informatique.md`, `penser-la-technique.md`, `ia-surveiller.md`, `ia-predire.md`, `materialite.md`)
- Date de vérification affichée : 1ᵉʳ novembre 2026 (dix premières fiches) ou 6 novembre 2026 (six dernières), dans le champ `verifie` (repris par `<MiseAJour>` et `<Sources verifie>`) ; liste : `<MiseAJour date="2026-11-01" />` ; évolutif : jamais (le gabarit ne le permettait pas) → Corrigé le 5/12/2026 : `verifie: '2026-12-05'` pour les 16 fiches ; liste : `<MiseAJour date="2026-12-05" />` ; nouveau champ `evolutif` transmis à `<MiseAJour>` par `[slug].astro`, posé sur cinq fiches (tor-illegal, ia-comprend, score-social-chine, cloud-dematerialise, agbogbloshie), chacune avec un « état au 5 décembre 2026 ».
- Préparée le 5 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 5 décembre 2026 (tutoiement, phrases plus courtes, guillemets anglais traduits, introduction de la liste partie d'exemples réels)

Les fiches ne sont pas des modules : elles n'ont pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### dark-net-90-pour-cent — Le dark net, c'est 90 % d'internet

- [ ] **dark-net-90-pour-cent-F1** · vrai : une grande partie du web n'est pas indexée (messageries, comptes, intranets, bases de données) : c'est le web profond. Source : `dark-net.md` (Bergman 2001). → Vérifié : définition d'usage, cohérente avec le dossier ; exemples mis au tutoiement.
- [ ] **dark-net-90-pour-cent-F2** · vrai : Bergman (2001), web profond public 400 à 550 fois plus grand que le web de surface, mesures de mars 2000. Source : Bergman, JEP 7-1 ; reprise EAS-info (Yale). → Vérifié le 5/12/2026 (EAS-info : « 400 to 550 times larger », étude de mars 2000) : rien à changer.
- [ ] **dark-net-90-pour-cent-F3** · faux : le dark web = sites accessibles seulement par Tor et autres réseaux d'anonymisation (.onion). Source : `dark-net.md`. → Vérifié (dossier) : rien à changer.
- [ ] **dark-net-90-pour-cent-F4** · faux : l'estimation portait sur des bases de données dynamiques ; Tor n'existait pas encore. Source : `dark-net.md` (Tor : pré-alpha en septembre 2002). → Vérifié (dossier ; Bergman 2001 < Tor 2002) : rien à changer.
- [ ] **dark-net-90-pour-cent-F5** · faux : services .onion ≈ 3,4 % du trafic Tor en 2015. Source : Tor Project, *Some statistics about onions*. → Corrigé le 5/12/2026 : billet relu (26 février 2015, « our data are preliminary ») ; « estimation encore préliminaire » ajouté, et « le reste servait à aller sur le web ordinaire » (96,6 %, dossier).

### tor-illegal — Utiliser Tor, c'est illégal

- [ ] **tor-illegal-F1** · faux : LCEN (2004) : « L'utilisation des moyens de cryptologie est libre » ; seules fourniture et import-export sont déclarées à l'ANSSI. Source : ANSSI, webdoc (citation de l'art. 30). → Corrigé le 5/12/2026 : art. 30 lu sur Légifrance (I : usage libre ; III : déclaration préalable pour fourniture, transfert depuis l'UE, importation ; IV : **autorisation** pour transfert vers l'UE et exportation ; II : libre pour l'authentification seule). Texte : « Seuls les fournir, les importer ou les exporter demande une déclaration ou une autorisation, que traite l'ANSSI » ; Légifrance ajouté aux sources.
- [ ] **tor-illegal-F2** · vrai : AlphaBay et Hansa fermés en 2017. Source : BBC, 20 juillet 2017 (dossier). → Vérifié (dossier `dark-net.md` ; la page BBC n'a pas pu être rouverte, outil bloqué) : rien à changer.
- [ ] **tor-illegal-F3** · vrai : décembre 2015, une « note de la police » proposant d'« interdire et bloquer » Tor révélée par la presse. Source : Next INpact, 9 décembre 2015. → Corrigé le 5/12/2026 : Next INpact relu : la note vient de la direction des libertés publiques et des affaires juridiques du ministère de l'Intérieur et reprend des demandes de policiers et gendarmes, révélée par *Le Monde*. Texte : « une note interne du ministère de l'Intérieur qui reprend des demandes de policiers ».
- [ ] **tor-illegal-F4** · faux : la proposition n'a pas été retenue ; le Premier ministre s'est dit défavorable. Source : Next INpact ; The Register (11 décembre 2015). → Vérifié le 5/12/2026 (Next INpact : Valls « défavorable à l'interdiction du réseau Tor » ; The Register : « no plans to block the software ») ; nom de Manuel Valls ajouté.

### internet-attaque-nucleaire — Internet a été créé pour résister à une attaque nucléaire

- [ ] **internet-attaque-nucleaire-F1** · vrai : Baran (RAND), 1960-1964, réseau distribué survivant à la destruction de nœuds ; influence sur la commutation de paquets. Source : RAND RM-3420 ; RAND 2018. → Vérifié le 5/12/2026 (RAND 2018 : études de 1960 à 1962, réunies en 1964 ; réseau sans commutateur central qui survit à une « first strike ») : rien à changer sur le fond ; phrase reprise.
- [ ] **internet-attaque-nucleaire-F2** · vrai : Lukasik, directeur de l'ARPA « de 1971 à 1975 », soutient que le financement était justifié par le commandement face à la menace nucléaire. Source : Lukasik, IEEE Annals 2011 (métadonnées seulement), absent des sources de la fiche. → Corrigé le 5/12/2026 : dates « 1970 à 1975 » (DARPA, magazine des 60 ans : « Stephen J. Lukasik 1970-1975 » ; Lukasik lui-même écrit « 70-74 ») ; propos appuyé sur son essai autobiographique (CircleID, 2019 : « I made the connection between store-and-forward packet-switched networks and survivable nuclear command and control ») ; texte : « a raconté avoir lui-même relié ces réseaux à un commandement nucléaire capable de survivre à une attaque ». Deux sources ajoutées. L'article de 2011 reste non lu.
- [ ] **internet-attaque-nucleaire-F3** · faux : Leiner et al. : rumeur née de l'étude RAND ; « This was never true of the ARPANET ». Source : *A Brief History of the Internet*. → Vérifié le 5/12/2026 (note 5 : « This was never true of the ARPANET, only the unrelated RAND study on secure voice considered nuclear war ») ; traduction ajoutée.
- [ ] **internet-attaque-nucleaire-F4** · faux : Bob Taylor, 1966, relier des chercheur·ses et partager des ressources rares ; « une centaine de grands ordinateurs dans le pays ». Source : entretien Taylor (CHM, 1988) ; la centaine vient de Charles Herzfeld (Wired / Internet Hall of Fame, dossier `internet.md`), pas de Taylor. → Corrigé le 5/12/2026 : chiffre attribué à Charles Herzfeld (« about 100 mainframe computers in the whole country », relu) ; source Wired / Internet Hall of Fame ajoutée.

### hedy-lamarr-wifi — Le Wi-Fi, c'est Hedy Lamarr

- [ ] **hedy-lamarr-wifi-F1** · vrai : brevet US 2 292 387, déposé en 1941 par Hedy Kiesler Markey et George Antheil, délivré le 11 août 1942. Source : Google Patents. → Vérifié (dossier `informatique.md`, dépôt le 10 juin 1941) : rien à changer.
- [ ] **hedy-lamarr-wifi-F2** · vrai : guidage de torpilles, bande perforée de piano mécanique, 88 fréquences. Source : brevet. → Vérifié (dossier ; eeNews Europe 2012 relu : « radio control of torpedoes », 88 fréquences) ; phrase reprise pour dire à quoi sert le saut (éviter le brouillage).
- [ ] **hedy-lamarr-wifi-F3** · vrai : le Bluetooth utilise le saut de fréquence ; 802.11-1997 proposait une couche à saut de fréquence. Source : Bluetooth SIG ; IEEE. → Vérifié (dossier) : rien à changer.
- [ ] **hedy-lamarr-wifi-F4** · faux : le saut de fréquence existait avant elle ; les historien·nes le situent parmi des travaux antérieurs. Source : Scholtz 1982, Price 1983 (métadonnées seulement, dossier) ; aucune dans la fiche. → Corrigé le 5/12/2026 : exemple ajouté, le manuel de Jonathan Zenneck (1908) qui consacre une section au saut de fréquence (eeNews Europe, « A short history of spread spectrum », 2012, lu) ; source ajoutée. → À trancher : une seule source lue (presse spécialisée) ; Scholtz, Price et Rothman (*American Scientist*, HTTP 503) toujours non lus. → Décidé le 20/12/2026 (D106) : gardé tel quel (recommandation acceptée).
- [ ] **hedy-lamarr-wifi-F5** · faux : le NIHF l'a intronisée en 2014 et parle d'un développement important pour les communications sans fil, sans évoquer le Wi-Fi. Source : invent.org. → Vérifié le 5/12/2026 (« Inducted in 2014 », « an important development in the field of wireless communications », ni Wi-Fi ni Bluetooth) : rien à changer.

### premier-bug-papillon — Le premier bug informatique était un papillon de nuit

- [ ] **premier-bug-papillon-F1** · vrai : 9 septembre 1947, Harvard, Mark II, papillon collé dans le cahier, « First actual case of bug being found ». Source : Computer History Museum. → Vérifié le 5/12/2026 (CHM : « caught between the relay contacts of the Harvard Mark II ») : rien à changer.
- [ ] **premier-bug-papillon-F2** · vrai : Grace Hopper, dans l'équipe, a rendu l'anecdote célèbre. Source : CHM. → Vérifié le 5/12/2026 (CHM : présente, l'a popularisée dans ses conférences) : rien à changer.
- [ ] **premier-bug-papillon-F3** · faux : Edison, « bugs » dans une lettre de 1878 ; en 1889, un journal parle d'un bug dans son phonographe. Source : Shapiro 1987 ; Computerworld 2011. → Vérifié le 5/12/2026 (Computerworld : lettre de 1878 à Theodore Puskas ; Shapiro, dossier : *Pall Mall Gazette* 1889) : rien à changer.
- [ ] **premier-bug-papillon-F4** · faux : ce n'est pas Hopper qui a trouvé l'insecte ni écrit la note ; elle n'a pas inventé le mot. Source : Computerworld. → Vérifié le 5/12/2026 (« she did not make the discovery or the log entry ») : rien à changer.

### ia-comprend — L'IA comprend ce qu'elle dit (ou : n'est qu'un perroquet)

- [ ] **ia-comprend-F1** · vrai : Bender, Gebru et al. (2021), « perroquets stochastiques », sans référence au sens. Source : FAccT '21. → Vérifié (dossier `penser-la-technique.md`, citation « without any reference to meaning ») : rien à changer.
- [ ] **ia-comprend-F2** · vrai : Bubeck et al. (Microsoft, 2023), « version précoce, encore incomplète » d'intelligence générale. Source : arXiv 2303.12712 (résumé). → Vérifié (dossier, citation du résumé) : rien à changer.
- [ ] **ia-comprend-F3** · vrai : « En 2025 », test de Turing, GPT-4.5 jugé humain à 73 %. Source : arXiv 2503.23674 (résumé, prépublication). → Corrigé le 5/12/2026 : l'étude est publiée dans *PNAS* le 19 mai 2026 (UC San Diego Today, lu ; dossier) : « publié en 2026 (prépublication en 2025) » ; source UCSD ajoutée.
- [ ] **ia-comprend-F4** · faux : être pris pour un humain ne prouve pas qu'on comprend : chambre chinoise de Searle (1980). Source : SEP. → Corrigé le 5/12/2026 : ajout de la mise en garde des auteurs du test (UCSD : le test mesure de plus en plus la ressemblance humaine) ; « expérience de pensée ».
- [ ] **ia-comprend-F5** · faux : « les partisan·es de l'autre position répondent que le système entier pourrait comprendre ». Source : SEP (« Systems Reply »). → Corrigé le 5/12/2026 : la réponse « du système » est une objection à Searle, pas aux « perroquets » : « Dès 1980, des philosophes répondaient à Searle que le système entier pourrait comprendre » ; « État au 5 décembre 2026 : la question reste ouverte » ; fiche `evolutif`.

### rien-a-cacher — Je n'ai rien à cacher

- [ ] **rien-a-cacher-F1** · faux : Solove (2007), l'argument repose sur une idée trop étroite de la vie privée ; « selon lui, il n'y aurait de menace que si l'État découvre une activité illégale ». Source : notice GWU (résumé). → Corrigé le 5/12/2026 : contresens : c'est l'argument critiqué, pas l'avis de Solove (résumé relu : « According to the nothing to hide argument, there is no threat to privacy unless… ») ; texte : « il suppose qu'il n'y a de menace que si… ».
- [ ] **rien-a-cacher-F2** · faux : Sweeney, recensement de 1990, 87 % probablement uniques avec code postal, sexe, date de naissance. Source : Data Privacy Lab. → Vérifié le 5/12/2026 (« 87% (216 million of 248 million) ») ; année du document (2000) ajoutée à la source.
- [ ] **rien-a-cacher-F3** · faux : les métadonnées d'appels révèlent des informations sensibles. Source : Mayer et al., PNAS 2016. → Vérifié (dossier) ; exemple réel ajouté (appels à la cardiologie et à une pharmacie, dossier).

### gutenberg-imprimerie — Gutenberg a inventé l'imprimerie

- [ ] **gutenberg-imprimerie-F1** · faux : Jikji, 1377, Cheongju, caractères mobiles en métal fondu, plus ancien livre connu imprimé ainsi, 78 ans avant la Bible de Gutenberg. Source : BnF. → Vérifié le 5/12/2026 (BnF relue) : rien à changer.
- [ ] **gutenberg-imprimerie-F2** · faux : conservé à la BnF, registre Mémoire du monde de l'UNESCO depuis 2001. Source : BnF (« since 4 September 2001 »). → Vérifié le 5/12/2026 : rien à changer.
- [ ] **gutenberg-imprimerie-F3** · vrai : Gutenberg reste associé à l'essor de l'imprimé en Europe. Source : aucune directe. → Corrigé le 5/12/2026 : « Gutenberg a bien mis au point son propre système de caractères mobiles » (Linda Hall Library : « before Johannes Gutenberg devised his system of moveable type ») ; « essor en Europe » laissé (formulation générale).

### score-social-chine — En Chine, une note sociale unique

- [ ] **score-social-chine-F1** · vrai : un système de crédit social existe, avec listes noires et sanctions. Source : MIT TR 2022. → Vérifié le 5/12/2026 ; précisé avec la MIT TR (nom affiché, exclusion des marchés publics, interdiction de quitter le pays).
- [ ] **score-social-chine-F2** · vrai : Rongcheng, score de base de 1 000 points en 2013. Source : MIT TR. → Vérifié le 5/12/2026 (« In 2013, the city started giving every resident a base personal credit score of 1,000 ») : rien à changer.
- [ ] **score-social-chine-F3** · vrai : MERICS, le système « n'est pas anodin ». Source : MERICS. → Corrigé le 5/12/2026 : MERICS écrit « does not mean that the SoCS is benign » : guillemets retirés (traduction libre), « n'est pas pour autant anodin ».
- [ ] **score-social-chine-F4** · faux : « such a score simply does not exist » (MERICS). → Vérifié le 5/12/2026 ; traduction ajoutée.
- [ ] **score-social-chine-F5** · faux : système national surtout construit autour des entreprises ; essais locaux « abandonnés ou limités à des récompenses ». Source : MERICS ; MIT TR. → Corrigé le 5/12/2026 : MERICS relu : Wenzhou « encouragement-only scheme », Rongcheng ne peut plus que récompenser depuis la révision de 2021 ; « abandonnés » retiré (non dit) ; texte précisé.

### correlation-cause — Corrélation = causalité

- [ ] **correlation-cause-F1** · vrai : Messerli 2012, corrélation de 0,79, 23 pays, chocolat et Nobel. Source : NEJM 367 (lu par le dossier). → Vérifié (dossier : r = 0,791) : rien à changer.
- [ ] **correlation-cause-F2** · faux : Messerli : « une corrélation entre X et Y ne prouve pas une causalité » ; trois explications. Source : NEJM. → Vérifié (dossier) : rien à changer.
- [ ] **correlation-cause-F3** · faux : pour établir une cause, groupes tirés au hasard (essai contrôlé) ou inférence causale. Source : aucune. → Corrigé le 5/12/2026 : source ajoutée, P. Jaillon, « L'essai clinique contrôlé randomisé », Académie nationale de médecine, 2007 (« Seule l'attribution aléatoire… », niveau de preuve « le plus élevé et le moins discutable ») ; texte : « essai contrôlé randomisé ». → À trancher : « méthodes d'inférence causale » reste sans source. → Décidé le 20/12/2026 (D107) : gardé tel quel (recommandation acceptée).

### navigation-privee-anonyme — La navigation privée me rend anonyme

- [ ] **navigation-privee-anonyme-F1** · vrai : Chrome, Firefox, Safari n'enregistrent pas l'historique et effacent les cookies à la fermeture. Source : aides Chrome et Safari. → Vérifié le 5/12/2026 (aide Chrome relue) : rien à changer.
- [ ] **navigation-privee-anonyme-F2** · vrai : Safari isole chaque onglet privé, protection renforcée ; Chrome bloque les cookies tiers en navigation privée. Source : Apple ; Google. → Vérifié le 5/12/2026 (Google : « les cookies tiers sont bloqués par défaut ») ; Apple : dossier.
- [ ] **navigation-privee-anonyme-F3** · faux : même adresse IP ; Chrome : sites, employeur, FAI voient l'activité. Source : Google ; CNIL 2016. → Vérifié le 5/12/2026 (Google : « votre établissement scolaire, votre employeur », fournisseur d'accès, sites y compris Google) : rien à changer.
- [ ] **navigation-privee-anonyme-F4** · faux : empreinte ; EFF 2010 83,6 % ; étude 2018 33,6 % ; CNIL. Source : Eckersley ; Gómez-Boix et al. ; CNIL. → Vérifié (dossier, lu le 6/11/2026) : rien à changer.
- [ ] **navigation-privee-anonyme-F5** · faux : avril 2024, accord Brown c. Google : suppression de milliards de données, avertissement précisé. Source : accord du 1ᵉʳ avril 2024. → Vérifié (dossier) ; approbation définitive : voir navigation-privee-anonyme-V1.

### cloud-dematerialise — Le cloud, c'est dématérialisé

- [ ] **cloud-dematerialise-F1** · enBref et faux : 415 TWh en 2024, 1,5 % ; ≈ 945 TWh en 2030. Source : AIE, *Energy and AI in East Asia*. → Corrigé le 5/12/2026 : chiffres de 2025 maintenus ; ajout « État au 5 décembre 2026 : en 2026, elle note une hausse de près de 20 % en 2025 et garde à peu près la même trajectoire » (AIE, présentation *Key questions on energy and AI*, 11 juin 2026, lue : « data centre electricity demand grew by almost 20% in 2025 », « our central data centre demand outlook to 2030 remains close to the trajectory set out in our 2025 report ») ; fiche `evolutif`. Le chiffre de 485 TWh pour 2025 (résumés secondaires) n'est pas repris.
- [ ] **cloud-dematerialise-F2** · vrai : le nuage vient des schémas d'ingénieur·es. Source : aucune. → Corrigé le 5/12/2026 : source ajoutée (MIT Technology Review, A. Regalado, 2011 : « in engineering drawings, a cloud represented the network »).
- [ ] **cloud-dematerialise-F3** · faux : France 2022 : 11 % de l'électricité, 4,4 % de l'empreinte carbone ; « les centres de données en font 46 % » ; plus de la moitié des usages hébergés à l'étranger. Source : ADEME-Arcep. → Corrigé le 5/12/2026 : phrase ambiguë (46 % de quoi ?) : « 46 % de cette empreinte vient des centres de données » (dossier : 46 % de l'empreinte carbone du numérique).
- [ ] **cloud-dematerialise-F4** · faux : 1,5 million de km de câbles sous-marins (TeleGeography 2026) ; +12 % de consommation des centres interrogés par l'Arcep en 2024. Source : TeleGeography ; Arcep. → Vérifié (dossier, lu le 6/11/2026) : rien à changer.

### fichier-supprime — Un fichier supprimé a disparu

- [ ] **fichier-supprime-F1** · vrai : expérience de 2010, SSD en grande partie irrécupérable quelques minutes après un formatage rapide. Source : Bell et Boddington (résumé lu ; détails par la presse, dossier). → Vérifié (dossier) : rien à changer.
- [ ] **fichier-supprime-F2** · faux : table des matières ; Microsoft propose un outil de récupération et conseille d'utiliser le moins possible l'ordinateur. Source : Microsoft. → Vérifié (dossier) : rien à changer.
- [ ] **fichier-supprime-F3** · faux : en 2011, « aucune méthode d'effacement de fichier fiable » sur SSD. Source : Wei et al., FAST 2011. → Corrigé le 5/12/2026 : résumé relu (« none of the existing hard drive-oriented techniques for individual file sanitization are effective on SSDs ») : texte précisé (« les méthodes… conçues pour les disques durs… aucune n'était efficace »).
- [ ] **fichier-supprime-F4** · faux : NIST (2025) : écrasements multiples peu utiles sur SSD ; commandes du fabricant ou effacement cryptographique. Source : NIST SP 800-88 r2. → Vérifié (dossier ; csrc.nist.gov en 503 le 5/12/2026) : rien à changer.
- [ ] **fichier-supprime-F5** · pourquoi : CNIL, effacement sécurisé, logiciel certifié ou réinitialisation du fabricant. Source : CNIL 2024. → Vérifié (dossier) : rien à changer.

### supprimer-mails — Supprimer ses vieux mails sauve la planète

- [ ] **supprimer-mails-F1** · 0,24 g de CO₂e par Go et par an. Source : ADEME, Impact CO₂. → Vérifié le 5/12/2026 (« 0,24 g CO₂e », « Pendant 1 an ») : rien à changer.
- [ ] **supprimer-mails-F2** · 10 Go → 2,4 g par an, « une quinzaine de mètres » en voiture ; smartphone 80 kg, « à 99 % pour sa fabrication » après « la fabrication d'un seul smartphone pèse ». Source : ADEME (voiture thermique 142 g/km, relu). → Corrigé le 5/12/2026 : 2,4 / 142 = 17 m : « moins de vingt mètres » ; smartphone : 80,2 kg au total, dont 79,3 kg (99 %) de fabrication (relu) : « Un seul smartphone pèse environ 80 kg de CO₂e, à 99 % pour sa fabrication » (la formulation précédente disait « fabrication » deux fois).
- [ ] **supprimer-mails-F3** · vrai : l'ADEME : vider sa boîte réduit l'impact « dans une faible proportion ». Source : Impact CO₂, FAQ. → Vérifié (dossier, lu le 6/11/2026) ; la FAQ ne s'affiche plus dans la page outil le 5/12/2026 (déplacée vers https://impactco2.fr/doc/questions-frequentes, non ouverte).
- [ ] **supprimer-mails-F4** · fabrication 60 %, usage 40 % (France, 2022). Source : ADEME-Arcep. → Vérifié (dossier) : rien à changer.
- [ ] **supprimer-mails-F5** · « 19 g par mail », souvent attribué à une étude ADEME de 2011 (courriels d'1 Mo). Source : Enerzine 2011 ; rapport introuvable. → Vérifié (dossier ; « souvent attribué » respecte la consigne du dossier) : rien à changer.

### streaming-voiture — Une heure de streaming = plusieurs km en voiture

- [ ] **streaming-voiture-F1** · demi-heure = 1,6 kg ≈ 6 km ; erreur de conversion corrigée en 2020. Source : Shift Project 2020 ; Carbon Brief. → Vérifié le 5/12/2026 (Shift Project : « 1.6 kgCO2e for 30 minutes », division par 8 ; Carbon Brief : « almost 4 miles ») : rien à changer.
- [ ] **streaming-voiture-F2** · 36 g (AIE, 2019, électricité seule), 64 g CO₂e (ADEME) ; 250 à 450 m. Source : Carbon Brief ; ADEME. → Vérifié le 5/12/2026 (Carbon Brief : « 36gCO2, down from 82gCO2 » ; ADEME : 64 g ; voiture 142 g/km) : rien à changer.
- [ ] **streaming-voiture-F3** · Shift Project : 0,4 kg par heure après correction. Source : Shift Project. → Vérifié le 5/12/2026 (« 0.40 kgCO2e per hour ») ; ajout de sa position : l'erreur ne touche qu'à 1 % ses résultats globaux (voir streaming-voiture-V1).
- [ ] **streaming-voiture-F4** · télé ≈ 100 fois un smartphone ; 4K ≈ 10 fois la SD ; facteur 32 « trouvé par le Shift Project ». Source : Carbon Brief ; Shift Project. → Corrigé le 5/12/2026 : le facteur 32 est celui du modèle de G. Kamiya (AIE), relevé par le Shift Project (« In Kamiya's model, we also find a factor of 32 ») : « Dans le modèle de l'AIE, il y a un facteur 32 » ; télé et 4K vérifiés (Carbon Brief : « 100 times », 7 et 0,7 GB/h).
- [ ] **streaming-voiture-F5** · France : une demi-heure ≈ une dizaine de mètres. Source : Carbon Brief. → Vérifié le 5/12/2026 (« around 2gCO2e, equivalent to 10 metres of driving ») : rien à changer.

### agbogbloshie — Agbogbloshie, plus grande décharge électronique du monde

- [ ] **agbogbloshie-F1** · cour de ferraille de moins d'un demi-km², « surtout des voitures et des métaux ». Source : van der Velden et Oteng-Ababio (2019, [extrait] dans le dossier). → Corrigé le 5/12/2026 : article relu (« less than half a square kilometer ») ; liste fidèle à l'article (voitures, machines, électroménager, ordinateurs), « surtout » retiré.
- [ ] **agbogbloshie-F2** · Guiyu bien plus vaste. Source : même article (100 000 personnes, 52 km²). → Vérifié le 5/12/2026 : rien à changer.
- [ ] **agbogbloshie-F3** · « 250 000 tonnes » : rapport de 2011 de la Convention de Bâle sur cinq pays. Source : même article. → Vérifié le 5/12/2026 : rien à changer.
- [ ] **agbogbloshie-F4** · l'essentiel des déchets du Ghana est produit sur place. Source : même article. → Vérifié le 5/12/2026 (importations « minimal » face à la consommation intérieure ; le 85 % cité par lien vaut pour l'Afrique entière, non repris) : rien à changer sur le fond.
- [ ] **agbogbloshie-F5** · rasée le 1ᵉʳ juillet 2021, environ 10 000 ferrailleurs. Source : *Daily Graphic*, 24 janvier 2025. → Vérifié le 5/12/2026 (texte lu sur la reprise d'Adom Online, graphic.com.gh en 403 : « on July 1, 2021, and demolished structures that had hosted about 10,000 scrap dealers ») ; ajout « État au 5 décembre 2026 : en janvier 2025, des ferrailleurs recommençaient à s'installer sur le terrain » (même article) ; fiche `evolutif`.
- [ ] **agbogbloshie-F6** · 5,1 Mt de DEEE ont franchi des frontières en 2022, dont 3,3 Mt non contrôlés. Source : GEM 2024. → Vérifié (dossier `materialite.md`, lu) : rien à changer.

## 2. Points de vigilance

### dark-net-90-pour-cent

- [ ] **dark-net-90-pour-cent-V1** · enBref : « Le dark web est une toute petite partie du web » : le dossier le formule « une toute petite partie du web non indexé » et n'a pas de mesure récente (3,4 % date de 2015). → Vérifié : formulation du dossier, appuyée par F5 ; rien à changer.

### tor-illegal

- [ ] **tor-illegal-V1** · enBref : « comme partout ailleurs » : ambigu (on peut lire « Tor est légal partout ») alors que des États le bloquent. → Corrigé le 5/12/2026 : enBref « Ailleurs, certains États bloquent Tor » ; nouveau point vrai : « État au 5 décembre 2026 : en Russie, des fournisseurs d'accès le bloquent depuis décembre 2021, et le site du Tor Project y est officiellement bloqué » (Tor Project, billet du 7 décembre 2021, lu) ; fiche `evolutif` (« lois et blocages »).
- [ ] **tor-illegal-V2** · nuance absente (dossier, point d'attention) : la circonstance aggravante liée à la cryptologie (art. 132-79 du Code pénal) n'était pas vérifiée. → Corrigé le 5/12/2026 : vérifiée dans l'avis de l'avocat général Valat (Cour de cassation, assemblée plénière, pourvoi n° 21-83.146, 2022, lu) : peines aggravées « d'un degré lorsqu'un moyen de cryptologie a été utilisé pour préparer ou commettre un crime ou un délit », disposition « toujours en vigueur », non appliquée systématiquement par les parquets ; refus de remettre une convention de déchiffrement : art. 434-15-2. Ajouté en « vrai ». → À trancher : le texte de l'art. 132-79 n'a pas été lu sur Légifrance (identifiant non trouvé) ; seule la description de l'avocat général l'est. → Décidé le 20/12/2026 (D108) : gardé tel quel (recommandation acceptée).

### internet-attaque-nucleaire

- [ ] **internet-attaque-nucleaire-V1** · la position de Lukasik n'avait aucune source dans la fiche, et ses dates étaient fausses. → Corrigé le 5/12/2026 : voir F2.
- [ ] **internet-attaque-nucleaire-V2** · la « centaine de grands ordinateurs » était attribuée à Taylor. → Corrigé le 5/12/2026 : voir F4.

### hedy-lamarr-wifi

- [ ] **hedy-lamarr-wifi-V1** · « le saut de fréquence existait avant elle » : fait surprenant, sourcé seulement par des métadonnées. → Corrigé en partie le 5/12/2026 : voir F4. → À trancher : seconde source indépendante à trouver (Scholtz 1982 ou Rothman 2019). → Décidé le 20/12/2026 (D109) : gardé tel quel (recommandation acceptée).

### premier-bug-papillon

- [ ] **premier-bug-papillon-V1** · verdict « Faux » alors que le papillon est bien le premier *insecte* trouvé dans un ordinateur : la fiche le dit en « vrai ». → Vérifié : le verdict porte sur « premier bug », juste ; rien à changer.

### ia-comprend

- [ ] **ia-comprend-V1** · étude Jones et Bergen présentée comme datant de 2025 alors qu'elle est publiée en 2026 ; mise en garde des auteurs absente ; débat en cours. → Corrigé le 5/12/2026 : voir F3, F4, F5 ; fiche `evolutif` (« recherche en cours »).

### rien-a-cacher

- [ ] **rien-a-cacher-V1** · contresens sur Solove. → Corrigé le 5/12/2026 : voir F1.
- [ ] **rien-a-cacher-V2** · Sweeney : chiffre américain de 1990 ; une réplique sur le recensement de 2000 (Golle, 2006) donne un taux plus bas, d'après ce que je sais. → À trancher : nuance non sourcée ici, non écrite ; la fiche dit bien « recensement américain de 1990 » et « probablement ». → Décidé le 20/12/2026 (D110) : gardé tel quel (recommandation acceptée).

### gutenberg-imprimerie

- [ ] **gutenberg-imprimerie-V1** · la fiche ne démontait que les caractères de métal : l'impression (xylographie) et les caractères mobiles sont plus anciens ; une seule source pour un fait surprenant. → Corrigé le 5/12/2026 : ajout du Sutra du Diamant (868, planches de bois, British Library ; Linda Hall Library, 2023, lu : « oldest known dated printed book anywhere ») et de Bi Sheng (caractères en argile décrits par Shen Kuo au XIᵉ siècle ; Columbia University, Asia for Educators, lu : « how Bi Sheng first made movable type from clay ») ; enBref repris. La page de la British Library était inaccessible (attaque informatique) : non citée. → À trancher : dates de Bi Sheng (1041-1048 selon des résumés) non vérifiées dans une source ouverte : non écrites. → Décidé le 20/12/2026 (D111) : gardé tel quel (recommandation acceptée).

### score-social-chine

- [ ] **score-social-chine-V1** · sujet qui bouge (règles de 2025) ; fiche fondée sur des analyses de 2022. → Corrigé le 5/12/2026 : « État au 5 décembre 2026 : de nouvelles orientations… en mars 2025… sans créer de note individuelle nationale » (China Briefing, 15 avril 2025, lu : *Guidelines on Improving the Social Credit System*, 31 mars 2025, 23 mesures, entreprises et individus, aucune note nationale) ; fiche `evolutif`. → À trancher : texte officiel chinois non lu (China Law Translate en 403) ; une seule source, de presse spécialisée. → Décidé le 20/12/2026 (D112) : gardé tel quel (recommandation acceptée).

### correlation-cause

- [ ] **correlation-cause-V1** · essai contrôlé sans source. → Corrigé le 5/12/2026 : voir F3.

### navigation-privee-anonyme

- [ ] **navigation-privee-anonyme-V1** · Brown c. Google : approbation définitive de l'accord non vérifiée (dossier). → À trancher : toujours non vérifiée le 5/12/2026 (audience prévue en juillet-août 2024 d'après les résultats de recherche ; CourtListener non ouvert). La fiche dit seulement que Google « a accepté », ce qui reste exact. → Décidé le 20/12/2026 (D113) : gardé tel quel (recommandation acceptée).
- [ ] **navigation-privee-anonyme-V2** · source Mozilla (mythes de la navigation privée) recommandée par le dossier, jamais ouverte. → À trancher : non rouverte (anti-robot) ; non ajoutée. → Décidé le 20/12/2026 (D114) : gardé tel quel (recommandation acceptée).

### cloud-dematerialise

- [ ] **cloud-dematerialise-V1** · chiffres qui bougent (AIE) sans marqueur évolutif. → Corrigé le 5/12/2026 : voir F1.
- [ ] **cloud-dematerialise-V2** · module lié : « De l'Entrée à la page » (#serveur) alors que le module « La matérialité du numérique » traite les centres de données. → Corrigé le 5/12/2026 : lien vers `/modules/materialite/#centres` (étape « L'usine à calcul »).

### fichier-supprime

- [ ] **fichier-supprime-V1** · résumé de Wei et al. trop fort. → Corrigé le 5/12/2026 : voir F3.

### supprimer-mails

- [ ] **supprimer-mails-V1** · calcul arrondi à tort (« une quinzaine de mètres » pour 17 m). → Corrigé le 5/12/2026 : voir F2.

### streaming-voiture

- [ ] **streaming-voiture-V1** · le dossier demande de présenter les deux positions sur l'erreur du Shift Project ; la fiche ne donnait que la correction. → Corrigé le 5/12/2026 : « il maintient que l'erreur ne change qu'à 1 % ses estimations globales » (Shift Project 2020 : « only 1% error on the total impact of online video »).
- [ ] **streaming-voiture-V2** · le dossier propose de marquer la fiche `evolutif` (IA générative). → À trancher : non marquée (aucun chiffre récent à dater) ; à décider. → Décidé le 20/12/2026 (D115) : gardé tel quel (recommandation acceptée).

### agbogbloshie

- [ ] **agbogbloshie-V1** · « pourquoi » : « réparateur·rices d'Accra, de Lagos ou de Nairobi » : Lagos et Nairobi ne viennent que d'un point d'attention du dossier, sans source. → Corrigé le 5/12/2026 : « la culture de la réparation et du recyclage que van der Velden et Oteng-Ababio décrivent au Ghana » (« an important repair and recycling culture », lu).

### Liste (`index.astro`)

- [ ] **liste-V1** · date de mise à jour (1ᵉʳ novembre) antérieure aux six fiches ajoutées le 6 novembre ; description sans les nouvelles fiches. → Corrigé le 5/12/2026 : `<MiseAJour date="2026-12-05" />` ; description complétée (« le cloud, la navigation privée ») ; introduction reprise à partir de deux idées reçues réelles.

## 3. Simplifications à valider

- [ ] **dark-net-90-pour-cent-S1** · « dark web » = sites .onion : les définitions varient (darknet / dark web, dossier). → Vérifié : formulation sûre du dossier ; rien à changer.
- [ ] **tor-illegal-S1** · « Seuls les fournir, les importer ou les exporter » : simplifie les régimes (transferts dans l'UE, exemptions, outils d'authentification libres). → Vérifié : acceptable pour une fiche ; détail dans le dossier.
- [ ] **internet-attaque-nucleaire-S1** · verdict « C'est plus compliqué » plutôt que « Faux » (le dossier dit « Faux pour ARPANET ») : la fiche garde la nuance Lukasik / financement militaire. → Vérifié : cohérent ; rien à changer.
- [ ] **hedy-lamarr-wifi-S1** · « une contribution précoce à toute une famille de techniques radio » : rien ne montre que Bluetooth ou Wi-Fi descendent du brevet (dossier). → Vérifié : la fiche ne dit pas de filiation ; rien à changer.
- [ ] **ia-comprend-S1** · deux positions seulement (perroquet / étincelles) : le débat en a d'autres. → Vérifié : acceptable, renvoi au module « Une machine peut-elle penser ? ».
- [ ] **rien-a-cacher-S1** · Solove lu seulement en résumé. → Vérifié : la fiche ne dit que ce que dit le résumé.
- [ ] **score-social-chine-S1** · verdict « Faux » : l'idée contient du vrai (listes noires, notes locales). → Vérifié : le « faux » porte sur « note unique qui décide de sa vie » ; la colonne « vrai » présente l'autre partie.
- [ ] **correlation-cause-S1** · exemple du chocolat : Messerli le présente avec un ton manifestement humoristique (dossier), que la fiche ne qualifie pas faute de source. → Vérifié : la reprise de ton ajoute « Une corrélation très forte, qui ne dit pourtant rien de la cause » (sans affirmer d'absence d'effet, que l'article ne prouve pas).
- [ ] **navigation-privee-anonyme-S1** · chiffres d'empreinte de 2010 et 2018 : les navigateurs ont ajouté des protections depuis (dossier). → Vérifié : les deux dates sont données ; rien à changer.
- [ ] **supprimer-mails-S1** · calcul fait par le site à partir de facteurs ADEME (pas un chiffre de l'ADEME). → Vérifié : « Fais le calcul avec les facteurs de l'ADEME » le dit.
- [ ] **agbogbloshie-S1** · verdict « Faux » : le site comportait bien du démontage électronique dangereux. → Vérifié : colonne « vrai » et enBref le disent.

## 4. Animations

- [ ] **A1** · Aucune animation dans la rubrique. Lecture sans JavaScript : tout le contenu est du HTML statique. → Vérifié : rien à faire.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Rubrique validée (pas d'entrée dans `src/data/relecture.ts` : les fiches n'ont pas de bandeau « en construction »).
