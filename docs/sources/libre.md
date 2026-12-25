# Dossier de sources : Le logiciel libre et les communs numériques

Module `/modules/libre/`, rédigé le 25 décembre 2026. Recherches menées le 25 décembre 2026
(User-Agent `RouagesDuNet-research/0.1 (https://rouages.net)` pour curl ; outil de lecture web
et outil de recherche sinon). Aucun fichier de travail dans le dépôt.

Statuts : **[lu]** document ouvert et lu (au moins le passage cité) ; **[résumé]** lu seulement
à travers un outil de résumé de page (passage rapporté, pas vu en entier) ; **[non lu]** page
indisponible ou non ouverte.
Type : **P** primaire (texte de licence, loi, organisation, participant·e direct·e) ; **R**
recherche ; **S** secondaire.

Sujets **évolutifs** (badge `evolutif`, « état au 25 décembre 2026 ») : changements de licence
des entreprises, financements publics (Sovereign Tech Agency, NLnet), définition de l'IA open
source, chiffres de GitHub, du SILL et de Software Heritage, bourses d'Outreachy.

**Incident de recherche** : le 25 décembre 2026, `www.gnu.org` répondait 503 ou coupait la
connexion (curl et outil de lecture, plusieurs essais espacés). La définition du logiciel libre
(`/philosophy/free-sw.fr.html`) et « Open Source misses the point » n'ont donc **pas été relues**
ce jour-là. Les quatre libertés sont reformulées (pas citées) ; elles sont corroborées par le
préambule de la GPL v3 (lu sur opensource.org), par la page de la FSF « What is free software »
(« freedom to share, study and modify ») et par le communiqué de la FSF du 22 octobre 2024, qui
renvoie aux « four freedoms ». **À relire avant validation.**

---

## 0. Déjà sourcé dans le dépôt : renvoyer, ne pas refaire

| Sujet | Où |
|---|---|
| Compilateur, langages, du source au binaire | `src/pages/modules/ordinateur.astro`, étape `langages` |
| Annonce de GNU (27 septembre 1983), Linux (25 août 1991), GPL en 1992, « GNU/Linux » | `src/pages/modules/linux.astro`, `construire-ensemble.astro`, `docs/sources/linux.md` |
| Wikipédia, OpenStreetMap, Ushahidi, Ostrom | `src/pages/modules/construire-ensemble.astro` |
| Accès ouvert, communs de la connaissance | `src/pages/modules/savoirs.astro` |
| xz (Freund, Collin), Log4Shell | `src/pages/modules/se-proteger.astro`, étape `mises-a-jour` ; `docs/sources/se-proteger.md` § 5.6 |
| OSAID, Llama, « poids ouverts » | `src/pages/modules/ia-texte.astro` ; `docs/sources/ia-mecanismes.md` |

---

## Étape 0 — Le code source

- **Open Source Definition 1.9** (OSI, 22 mars 2007), critère 2 : « The source code must be the
  preferred form in which a programmer would modify the program. Deliberately obfuscated source
  code is not allowed. Intermediate forms such as the output of a preprocessor or translator are
  not allowed. » https://opensource.org/osd — P — **[lu]**
- **GNU GPL v3** (29 juin 2007), § 1 : « The “Corresponding Source” for a work in object code form
  means all the source code needed to generate, install, and (for an executable work) run the
  object code and to modify the work, including scripts to control those activities. »
  https://opensource.org/license/gpl-3-0 — P — **[lu]** (copie de l'OSI, gnu.org indisponible)
- **Computer History Museum**, « Software Becomes a Product » : SHARE fondé en 1955 par des
  utilisateurs d'IBM qui échangent documentation et logiciels ; DECUS (1961) ; « Because hardware
  manufacturers didn't charge for software » ; « In 1969, IBM unbundled many programs […].
  Overnight, software changed from a giveaway to a competitive commercial product. »
  https://www.computerhistory.org/revolution/mainframe-computers/7/172 — S (musée) — **[lu]**.
  Une source trouvée par la recherche date la politique d'IBM de 1968 (annonce) : la page dit
  1969 en suivant le musée.
- **Bill Gates, « An Open Letter to Hobbyists »**, 3 février 1976, *Homebrew Computer Club
  Newsletter* vol. 2 n° 1, transcription DigiBarn : « less than 10% of all Altair owners have
  bought BASIC » ; « most of you steal your software » ; « Who can afford to do professional work
  for nothing? ». https://www.digibarn.com/collections/newsletters/homebrew/V2_01/gatesletter.html
  — P (transcription d'un musée privé) — **[lu]**

## Étape 1 — Quatre libertés, deux mouvements

- **FSF, définition du logiciel libre** : https://www.gnu.org/philosophy/free-sw.fr.html — P —
  **[non lu]** (voir l'incident ci-dessus). Les libertés 0 à 3 sont reformulées dans
  `src/lib/libre.ts` (`LIBERTES`).
- **FSF, « What is free software and why is it so important for society? »** : « freedom to share,
  study and modify it » ; « To use free software is to make a political and ethical choice
  asserting the right to learn, and share what we learn with others » ; GNU lancé en 1983 ; FSF
  fondée en 1985 par Stallman. https://www.fsf.org/about/what-is-free-software — P — **[lu]**
- **GPL v3, préambule** : « When we speak of free software, we are referring to freedom, not
  price. Our General Public Licenses are designed to make sure that you have the freedom to
  distribute copies of free software (and charge for them if you wish) […] ». — **[lu]**
- **OSI, histoire** : étiquette « open source » choisie le 3 février 1998 à Palo Alto, après
  l'annonce de Netscape ; « distinguished it from the philosophically- and politically-focused
  label “free software” » ; terme « originally suggested by Christine Peterson » ; OSI fondée fin
  février 1998 par Eric Raymond et Bruce Perens ; OSD dérivée des DFSG, rédigées par Perens et
  adoptées par Debian en 1997. https://opensource.org/about/history-of-the-open-source-initiative — P — **[lu]**
- **Christine Peterson, « How I coined the term “open source” »** (Opensource.com, 2018, texte
  écrit en 2006) : directrice exécutive du Foresight Institute ; « The problem with the main
  earlier label, “free software,” was not its political connotations, but that—to newcomers—its
  seeming focus on price is distracting. »
  https://opensource.com/article/18/2/coining-term-open-source-software — P — **[lu]**
- **OSD**, critère 1 (« shall not restrict any party from selling or giving away the software ») et
  critère 6 (« it may not restrict the program from being used in a business, or from being used
  for genetic research »). — **[lu]**
- **Contrat social de Debian** : version 1.0 ratifiée le 5 juillet 1997, 1.1 le 26 avril 2004 ;
  « Debian will remain 100% free ». https://www.debian.org/social_contract — P — **[lu]**
- **SSPL non approuvée** : « The SSPL has not been approved by the OSI » (FAQ MongoDB) ; l'OSI
  approuve les licences soumises. — **[lu]**
- **Animation `Libertes`** : situation « non commercial » appuyée sur Lua 1.1 (« free for academic
  uses, but not for commercial uses », voir étape 7) et sur le critère 6 de l'OSD. La situation
  « sans licence » s'appuie sur choosealicense.com (étape 2).

## Étape 2 — Les licences

- **Licence MIT** (texte sur opensource.org) : « to deal in the Software without restriction,
  including without limitation the rights to use, copy, modify, merge, publish, distribute,
  sublicense, and/or sell copies » ; condition : « The above copyright notice and this permission
  notice shall be included in all copies or substantial portions of the Software. »
  https://opensource.org/license/mit — P — **[lu]**
- **Licence Apache 2.0** : § 3 licence de brevets, qui prend fin pour qui engage une action en
  contrefaçon de brevet contre l'œuvre ; § 4 redistribution : copie de la licence, « prominent
  notices stating that You changed the files », conservation des mentions et du fichier NOTICE ;
  « You may add Your own copyright statement to Your modifications and may provide additional or
  different license terms ». https://www.apache.org/licenses/LICENSE-2.0 — P — **[lu]**
- **GPL v3** : § 0 « To “convey” a work means any kind of propagation that enables other parties
  to make or receive copies. Mere interaction with a user through a computer network, with no
  transfer of a copy, is not conveying. » ; § 2 « You may make, run and propagate covered works that
  you do not convey, without conditions » ; § 5 c « You must license the entire work, as a whole,
  under this License » ; § 6 transmission du code objet avec la source correspondante. — **[lu]**
- **AGPL v3**, § 13 « Remote Network Interaction » : obligation d'offrir la source correspondante
  de la version modifiée à « all users interacting with it remotely through a computer network ».
  https://opensource.org/license/agpl-v3 — P — **[lu]**
- **CC BY-SA 4.0** (acte, en français) : partager et adapter « pour toute utilisation, y compris
  commerciale » ; attribution ; partage dans les mêmes conditions.
  https://creativecommons.org/licenses/by-sa/4.0/deed.fr — P — **[lu]**
- **FAQ Creative Commons** : « We recommend against using Creative Commons licenses for
  software. » https://creativecommons.org/faq/ — P — **[lu]**
- **choosealicense.com, « No License »** (GitHub) : « If you find software that doesn’t have a
  license, that generally means you have no permission from the creators of the software to use,
  modify, or share the software » ; publier sur GitHub permet seulement aux autres de voir et
  « forker » le dépôt. https://choosealicense.com/no-permission/ — P — **[lu]**
- **Droit français** : article D323-2-1 du CRPA (version en vigueur depuis le 4 décembre 2021,
  décret n° 2021-1559) : licences pour les données (Licence ouverte, ODbL) ; pour les logiciels,
  licences « permissives » (BSD, Apache, CeCILL-B, MIT) et « avec obligation de réciprocité » (MPL,
  GPL, CeCILL, EUPL, EPL). https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044403448 —
  P — **[lu]** (via l'outil de consultation de Légifrance)
- **Ce site** : `LICENSE` (MIT), `LICENSE-CONTENU.md`, `src/pages/a-propos.astro` (CC BY-SA 4.0 pour
  les contenus, MIT pour le code). Comptage fait le 25 décembre 2026 sur `package-lock.json`
  (commit 891943d) : 379 paquets, dont 299 sous licence MIT (puis Apache-2.0 : 20, MPL-2.0 : 14,
  ISC : 11, LGPL-3.0-or-later : 10…). Le chiffre change à chaque mise à jour des dépendances.
- **Firefox, `about:license`** : usage courant, non sourcé. → à vérifier.
- **CeCILL « rédigées pour le droit français »** : formulation d'ensemble ; le site
  cecill.info n'a pas été ouvert. → à vérifier.

## Étape 3 — Comment se fabrique un logiciel libre

- **Octoverse 2025** (GitHub, 28 octobre 2025) : « 180 million-plus developers » ; plus de
  36 millions de nouveaux comptes ; l'Inde « added more than 5.2 million developers in 2025 », plus
  de 14 % des nouveaux ; Inde, Brésil et Indonésie ont « more than quadrupled » leurs
  développeur·ses de 2020 à 2025. https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/ — P — **[lu]**.
  (Le texte dit aussi « more than 5 million » à un autre endroit.)
- **Microsoft** : annonce du rachat de GitHub, 4 juin 2018, 7,5 milliards de dollars.
  https://news.microsoft.com/source/2018/06/04/microsoft-to-acquire-github-for-7-5-billion/ — P — **[lu]** (titre et date ; la date de finalisation n'est pas donnée)
- **Guido van Rossum, « Transfer of power »**, python-committers, 12 juillet 2018 : « I'm basically
  giving myself a permanent vacation from being BDFL » ; « I am not going to appoint a successor. »
  https://mail.python.org/pipermail/python-committers/2018-July/005664.html — P — **[lu]**
- **PEP 13** : « The steering council is a 5-person committee », élu par l'équipe des
  développeur·ses principaux (core team). https://peps.python.org/pep-0013/ — P — **[lu]**
- **Constitution de Debian**, § 5.2 : « The Project Leader is elected by the Developers » ; « serves
  for one year from their election ». https://www.debian.org/devel/constitution — P — **[lu]**
- **Documentation du noyau, « How the development process works »** : « some 2,000 developers
  involved over the cycle » ; fenêtre de fusion d'environ deux semaines ; système de lieutenants et
  « chain of trust » ; « Linus trusts the subsystem maintainers » ; « most maintainers also have day
  jobs ». https://docs.kernel.org/process/2.Process.html — P — **[lu]**
- **Pro Git, « A Short History of Git »** : rupture avec BitKeeper en 2005 ; la communauté du noyau,
  « and in particular Linus Torvalds », développe son propre outil ; « Since its birth in 2005 ».
  https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git — S (livre de référence) — **[lu]**
- **Linus Torvalds, LKML, 16 septembre 2018** (annonce de 4.19-rc4) : « I want to apologize to the
  people that my personal behavior hurt and possibly drove away from kernel development
  entirely » ; pause ; « The one change that stands out and merits mention is the code of conduct
  addition ». https://lore.kernel.org/lkml/CA+55aFy+Hv9O5citAawS+mVZO+ywCKd9NQ2wxUmGsz9ZJzqgJQ@mail.gmail.com/ — P — **[lu]**
- **Outreachy** : stages dans l'open source pour « anyone from any background who faces
  underrepresentation, systemic bias, or discrimination in the technical industry where they are
  living » ; « Paid - $7,000 USD total internship stipend » ; trois mois. https://www.outreachy.org/
  — P — **[lu]** (état au 25 décembre 2026). La page d'histoire (`/history/`) répondait 404 :
  date de création et fondatrices non vérifiées, donc absentes du module.
- Une phrase sur la faible part des femmes dans le libre a été retirée faute de source chiffrée
  lue ; le module présente seulement Outreachy.

## Étape 4 — Qui paie ? La brique qui tient tout

- **Heartbleed** (heartbleed.com, Codenomicon/Synopsys) : CVE-2014-0160 ; OpenSSL 1.0.1 à 1.0.1f
  vulnérables ; « introduced to OpenSSL in December 2011 and has been out in the wild since OpenSSL
  release 1.0.1 on 14th of March 2012. OpenSSL 1.0.1g released on 7th of April 2014 fixes the
  bug » ; Apache et nginx : « over 66% » des sites actifs (Netcraft, avril 2014) ; fuite des clés
  privées possible. https://heartbleed.com/ — P — **[lu]**
- **NVD, CVE-2014-0160** (API du NVD, la page web étant dynamique) : publiée le 7 avril 2014 ;
  « obtain sensitive information from process memory […] as demonstrated by reading private
  keys ». https://nvd.nist.gov/vuln/detail/CVE-2014-0160 — P — **[lu]**
- **Steve Marquess, « Of Money, Responsibility, and Pride »** (12 avril 2014) : l'OpenSSL Software
  Foundation « typically receives about US$2000 a year in outright donations » et vend des contrats
  de support ; « There should be at least a half dozen full time OpenSSL team members, not just
  one » ; « the mystery is not that a few overworked volunteers missed this bug; the mystery is why
  it hasn’t happened more often ». http://veridicalsystems.com/blog/of-money-responsibility-and-pride/
  — P — **[lu]** (en HTTP : le certificat HTTPS du site ne correspond pas à son nom). La personne à
  plein temps citée par Marquess n'est pas nommée dans le module.
- **xz** : message d'Andres Freund (oss-security, 29 mars 2024) : « openssh does not directly use
  liblzma. However debian and several other distributions patch openssh to support systemd
  notification, and libsystemd does depend on lzma » ; lenteur de sshd (« about 0.5s ») et erreurs
  valgrind sur Debian sid. https://www.openwall.com/lists/oss-security/2024/03/29/4 — P — **[lu]**.
  Lasse Collin, 8 juin 2022 : « this is an unpaid hobby project » ; travail avec Jia Tan.
  https://www.mail-archive.com/xz-devel@tukaani.org/msg00567.html — P — **[lu]**. Le même message
  évoque la santé de Collin : **non repris** (donnée personnelle sensible). Tukaani : « XZ Utils
  5.6.0 and 5.6.1 release tarballs contain a backdoor. These tarballs were created and signed by
  Jia Tan. » https://tukaani.org/xz-backdoor/ — P — **[lu]**. NVD, CVE-2024-3094 (API) : code
  malveillant « in the upstream tarballs of xz, starting with version 5.6.0 », fichier objet
  extrait « from a disguised test file » ; CVSS 3.1 : 10.0 (note de Red Hat). — P — **[lu]**
- « Les distributions reviennent à une version saine » : constaté sur Ubuntu 24.04.5 le 25 décembre
  2026, `apt show xz-utils` affiche la version `5.6.1+really5.4.5-1ubuntu0.4` (le paquet contient
  la version 5.4.5). Pas de source écrite lue pour l'ensemble des distributions → à vérifier
  (avis de sécurité de Debian ou de la CISA, cité dans `docs/sources/se-proteger.md`).
- **left-pad** (blog de npm, 23 mars 2016) : Azer Koçulu retire « his kik package and 272 other
  packages », dont left-pad ; « Shortly after 2:30 PM (Pacific Time) on Tuesday, March 22, we began
  observing hundreds of failures per minute » ; « Within ten minutes, Cameron Westland stepped in
  and published a functionally identical version » ; republication de la version 0.0.3 d'origine ;
  « The duration of the disruption was 2.5 hours » ; changements techniques et de règles annoncés.
  https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm — P — **[lu]**. Description du
  paquet dans le registre : « String left pad ». https://registry.npmjs.org/left-pad/latest — P — **[lu]**.
  Les couches intermédiaires de l'animation (« des paquets qui en dépendent », « des outils de
  construction ») sont génériques ; le blog cite babel et atom.
- **xkcd n° 2347 « Dependency »** : image regardée le 25 décembre 2026 : « ALL MODERN DIGITAL
  INFRASTRUCTURE » ; « A PROJECT SOME RANDOM PERSON IN NEBRASKA HAS BEEN THANKLESSLY MAINTAINING
  SINCE 2003 ». https://xkcd.com/2347/ — S — **[lu]**. L'image n'est pas reprise (licence CC BY-NC,
  incompatible avec le site) : seulement un lien et une courte citation traduite. Année de
  publication non vérifiée, donc non affichée.
- **Sovereign Tech Agency** : accueil (programmes Fund, Resilience, Fellowship, Standards,
  Challenge) ; FAQ : « financed by the German Federal Ministry for Digital Transformation and
  Government Modernisation and is a subsidiary of SPRIND » ; presse : « 18 October 2022 — The
  Sovereign Tech Fund launches funding » (communiqué du BMWK) ; programme Fund : coût estimé
  supérieur à 50 000 € ; « Many more people are using the software than contributing to it » ;
  « increasingly fragile » ; investissements en cours : Let's Encrypt (2026), Mastodon, KDE…
  https://www.sovereign.tech/ (+ `/faq`, `/press`, `/programs/fund`, `/tech`, `/about`) — P — **[lu]**.
  Le changement de nom (Fund → Agency) n'a pas de date dans les pages lues.
- **NLnet** : histoire remontant à EUnet (1982), « the first public wide area network in Europe » ;
  microsubventions. https://nlnet.nl/foundation/ — P — **[lu]**. NGI Zero « is part of a key
  initiative by the European Commission centered around establishing a Next Generation Internet ».
  https://nlnet.nl/NGI0/ — P — **[lu]**

## Étape 5 — Les communs au-delà du code

- **Wikimedia, conditions d'utilisation** : contributions sous CC BY-SA 4.0 et GFDL ; « these
  licenses do allow commercial uses ». https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use — P — **[lu]**
- **OpenStreetMap, droit d'auteur** : données sous ODbL ; documentation sous CC BY-SA 2.0.
  https://www.openstreetmap.org/copyright/fr — P — **[lu]**
- **Loi n° 2016-1321 du 7 octobre 2016**, article 16 : les administrations « encouragent
  l'utilisation des logiciels libres et des formats ouverts ».
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000033205068 — P — **[lu]**
- **CRPA, article L300-2** (en vigueur depuis le 9 octobre 2016) : les documents administratifs
  comprennent notamment « codes sources ». https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033218936
  — P — **[lu]**. L'article de la loi qui a ajouté ces mots (article 2) n'a pas été ouvert ; le lien
  2016 vient de la date d'entrée en vigueur de la version. → à vérifier.
- **SILL** : jeu de données data.gouv.fr (DINUM) : « Le socle interministériel de logiciels libres
  (SILL) est une liste de logiciels libres recommandés » ; « Cette liste est établie par des agents
  publics volontaires » — P — **[résumé]** (outil de lecture). Données `https://code.gouv.fr/sill/api/sill.json`,
  téléchargées le 25 décembre 2026 : 672 entrées ; LibreOffice, VLC, PostgreSQL, GIMP, Debian
  présents — P — **[lu]** (comptage par script).
- **code.gouv.fr** : « Le pôle Open Source et Communs Numériques a pris la suite en septembre 2024
  de la mission logiciels libres, elle-même née de la circulaire Premier ministre du 27 avril
  2021. » https://code.gouv.fr/fr/ — P — **[lu]**
- **Software Heritage** : mission « collect, preserve, and share all software that is publicly
  available in source code form » (https://www.softwareheritage.org/mission/ — **[lu]**) ; « an
  international non-profit infrastructure supported by UNESCO and Inria » ; Roberto Di Cosmo
  « co-founder & CEO » (https://www.softwareheritage.org/about/ — **[résumé]**) ; compteurs de
  l'API le 25 décembre 2026 : content 32 195 508 817, revision 6 565 188 718, origin 468 369 355
  (https://archive.softwareheritage.org/api/1/stat/counters/ — **[lu]**).

## Étape 6 — Les débats

- **MongoDB, FAQ de la SSPL** : versions publiées « on or after October 16, 2018 » sous SSPL ;
  « it is too easy for large cloud vendors to capture all the value but contribute nothing back to
  the community » ; « The SSPL has not been approved by the OSI ».
  https://www.mongodb.com/legal/licensing/server-side-public-license/faq — P — **[lu]**
- **Elastic, 14 janvier 2021** : passage d'Apache 2.0 à une double licence SSPL / Elastic License ;
  « some cloud service providers have taken open source products and provided them as a service
  without investing back ». https://www.elastic.co/blog/licensing-change — P — **[lu]**
- **Shay Banon, « Elasticsearch Is Open Source. Again! »** (29 août 2024) : ajout de l'AGPL ; « We
  had issues with AWS and the market confusion their offering was causing » ; « while it was
  painful, it worked » ; « the market confusion has been (mostly) resolved ».
  https://www.elastic.co/blog/elasticsearch-is-open-source-again — P — **[lu]**. Sa fonction
  (fondateur) : la page le présente comme fondateur ; le titre exact (CEO ou CTO) n'est pas donné
  dans le module.
- **HashiCorp** : le blog d'HashiCorp répondait 429 ; changement MPL 2.0 → Business Source License
  1.1 connu par le communiqué de la Linux Foundation sur OpenTofu (20 septembre 2023).
  https://www.linuxfoundation.org/press/announcing-opentofu — P (partie opposée) — **[lu]**.
  Date d'août 2023 pour HashiCorp : le module dit seulement « en 2023 ».
- **Redis, 20 mars 2024** : « dual RSALv2 and SSPLv1 licenses » (« source-available »).
  https://redis.io/blog/redis-adopts-dual-source-available-licensing/ — P — **[lu]**. **Redis,
  1er mai 2025** : AGPLv3 ajoutée à partir de Redis 8 ; retour de Salvatore Sanfilippo (antirez)
  en novembre 2024. https://redis.io/blog/agplv3/ — P — **[lu]**
- **Valkey** (Linux Foundation, 28 mars 2024) : reprise de Redis 7.2.4 ; soutiens « Amazon Web
  Services (AWS), Google Cloud, Oracle, Ericsson, and Snap Inc. » ; Madelyn Olson, ancienne
  mainteneuse de Redis, cocréatrice. https://www.linuxfoundation.org/press/linux-foundation-launches-open-source-valkey-community — P — **[lu]**
- **OSAID 1.0** (OSI, octobre 2024) : libertés « Use, Study, Modify, Share » ; « Data Information:
  Sufficiently detailed information about the data used to train the system so that a skilled
  person can build a substantially equivalent system » ; code complet ; paramètres.
  https://opensource.org/ai/open-source-ai-definition — P — **[lu]**. **FAQ** : « We want Open
  Source AI to exist in fields where data cannot be legally shared, such as medical AI » ; vie
  privée ; savoirs autochtones. https://opensource.org/ai/faq — P — **[lu]**
- **FSF, 22 octobre 2024** : critères en préparation pour les applications d'apprentissage
  automatique libres, « which will require the software, as well as the raw training data and
  associated scripts, to grant users the four freedoms ».
  https://www.fsf.org/news/fsf-is-working-on-freedom-in-machine-learning-applications — P — **[lu]**
- Autres critiques de l'OSAID (Software Freedom Conservancy, B. Schneier) trouvées par la recherche,
  non reprises : billet de Schneier ouvert mais non exploité ; billet de la SFC non ouvert.
- **Eric S. Raymond, *The Cathedral and the Bazaar*** : « Given enough eyeballs, all bugs are
  shallow. I dub this: “Linus's Law”. » http://www.catb.org/~esr/writings/cathedral-bazaar/cathedral-bazaar/ar01s04.html
  — P — **[lu]**. L'histoire de l'OSI situe le texte « around the time of the Netscape source code
  release » (1998) ; le module dit « à la fin des années 1990 ».

## Étape 7 — Qui a fait le libre ?

- **Lua** : R. Ierusalimschy, L. H. de Figueiredo, W. Celes, « The Evolution of an Extension
  Language: A History of Lua » (V Brazilian Symposium on Programming Languages, 2001) : création en
  1993 au TeCGraf (PUC-Rio) pour des logiciels de Petrobras ; « Lua 1.1 had a restrictive user
  license. It was free for academic uses, but not for commercial uses. […] But that license did not
  work » ; Lua 2.1 (février 1995) « as free software ». https://www.lua.org/history.html — R — **[lu]**
- **Ruby** : créé par Yukihiro « Matz » Matsumoto ; « Since its public release in 1995 » ; « free
  to use, copy, modify, and distribute ». https://www.ruby-lang.org/en/about/ — P — **[lu]**.
  Origine japonaise : Impress Watch (cloud.watch.impress.co.jp, 2011) : l'IPA annonce que Ruby,
  « langage de programmation conçu au Japon » (日本で発案された), créé par まつもとゆきひろ, est devenu
  la norme JIS X 3017. https://cloud.watch.impress.co.jp/docs/news/434381.html — S (presse) — **[lu]**.
- **Sahana** : « originally developed by members of the Sri Lankan IT community » après le séisme
  et le tsunami de 2004 dans l'océan Indien ; « Sahana » veut dire « relief » en cinghalais.
  https://sahanafoundation.org/about-us/history/ — P — **[lu]**
- **Kerala (écoles sous GNU/Linux)** : seulement des sources secondaires (presse, Wikipédia)
  trouvées ; **non repris**.
- **Stallman, 2019** : FSF, 16 septembre 2019, « resigned as president and from its board of
  directors » (https://www.fsf.org/news/richard-m-stallman-resigns — P — **[lu]**) ; stallman.org,
  16 septembre 2019 : démission du CSAIL du MIT « due to pressure on MIT and me over a series of
  misunderstandings and mischaracterizations » (https://stallman.org/archives/2019-jul-oct.html — P — **[lu]**).
  Le lien avec ses messages sur Marvin Minsky et l'affaire Epstein vient de son propre texte de
  2021 (« I defended Professor Minsky on an M.I.T. mailing list ») — P — **[lu]**. Pas de source
  de presse lue sur 2019 → une seconde source indépendante serait utile (fait contesté).
- **2021** : lettre ouverte du 23 mars 2021 (« misogynist, ableist, and transphobic » ; départ de
  tout le conseil de la FSF et de Stallman de toute fonction dirigeante, GNU compris ; signataires
  dont Matthew Garrett, « Former member of the FSF board », et d'anciens responsables de Debian, de
  l'OSI et de la fondation GNOME) ; environ 3 000 lignes de signatures individuelles comptées le
  25 décembre 2026 (comptage approximatif par script). https://rms-open-letter.github.io/ — P — **[lu]**.
  Lettre de soutien du même jour (« vile online attacks » ; « for expressing his personal
  opinions ») : « Signed by 6876 individuals ». https://rms-support-letter.github.io/ — P — **[lu]**.
  Conseil de la FSF, 12 avril 2021 : maintien ; « RMS acknowledges that he has made mistakes ».
  https://www.fsf.org/news/statement-of-fsf-board-on-election-of-richard-stallman — P — **[lu]**.
  Texte de Stallman, 12 avril 2021 : « I sometimes made others uncomfortable or even offended them
  -- especially women » ; « I apologize to each of them » ; « it was tone-deaf that I didn't
  acknowledge as context the injustice that Epstein did to women ».
  https://www.fsf.org/news/rms-addresses-the-free-software-community — P — **[lu]**. Ce texte
  évoque aussi des éléments personnels (difficultés sociales) : **non repris**.
- **Margaret Hamilton** : aucune source ne relie son travail au partage de code ; **non reprise**,
  comme demandé.

## Programmes (fiche profs)

- SNT, « Le Web » : « Connaître certaines notions juridiques (licence, droit d’auteur, droit
  d’usage, valeur d’un bien). » ; « Localisation, cartographie et mobilité » : « Contribuer à
  OpenStreetMap de façon collaborative. » (programme du 22 janvier 2019, relu dans le PDF officiel).
- NSI 1re, « Architectures matérielles et systèmes d’exploitation » : « Identifier les fonctions
  d’un système d’exploitation. », avec le commentaire « Les différences entre systèmes
  d’exploitation libres et propriétaires sont évoquées. » ; « Histoire de l’informatique ».
- BTS SIO, bloc 1, compétence « Gérer le patrimoine informatique », savoir associé « Typologie des
  licences logicielles, modalités de tarification » (référentiel de 2019, PDF de France
  compétences, p. 27-28) ; bloc 2 option SLAM : « Typologie des licences logicielles et droits des
  utilisateurs » (non cité dans la fiche).
