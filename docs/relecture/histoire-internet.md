# Relecture : Histoire d'internet (`/modules/histoire-internet/`)

- Page : `src/pages/modules/histoire-internet.astro`
- Animations : frise filtrable `src/components/FriseHistoire.astro` (composant partagé, non modifié) ; données : `src/data/histoire-internet.ts` (32 événements)
- Dossier de sources : `docs/sources/internet.md` (fiches par sujet, « Chine, Inde, Brésil », « À vérifier plus tard », « Relecture du 29 novembre 2026 »)
- Date de vérification affichée : 3 novembre 2026 (`<MiseAJour date="2026-11-03" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif="câbles sous-marins et leurs propriétaires" />` et `verifie="2026-11-29"` ; « état au 29 novembre 2026 » devant les 75 % (TeleGeography).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô et niveaux 🟢 ; faits et sources inchangés hors corrections notées ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Un siècle et demi de réseaux », 🟢 et 🟡 : « une trentaine de dates », de 1858 aux câbles actuels ; pays cités. Source : `src/data/histoire-internet.ts`. → Vérifié (32 événements, de 1858 à 2025) : rien à changer.
- [ ] **F2** · étape « Un réseau de réseaux », 🟢 : réseau de réseaux ; paquets. → Vérifié : rien à changer.
- [ ] **F3** · étape « Un réseau de réseaux », 🟡 : Paul Baran (RAND) ; Bob Taylor lance ARPANET en 1966 ; CYCLADES (Louis Pouzin, début des années 1970, datagrammes, fiabilité aux deux bouts). Sources : RAND RM-3420, entretien de Taylor (CHM), entretien de Pouzin (*1024*). → Vérifié : rien à changer (le mot « datagramme » n'est pas attribué à Pouzin).
- [ ] **F4** · étape « Un réseau de réseaux », 🟡 : Cerf et Kahn (1974) citent CYCLADES ; RFC 675 (décembre 1974) remercie trois membres de l'équipe française ; IP et TCP séparés en 1981 ; bascule d'ARPANET le 1ᵉʳ janvier 1983. Sources : Cerf et Kahn 1974, RFC 675, RFC 801. → Vérifié : rien à changer (« cite CYCLADES » sans surinterprétation, conforme au point d'attention).
- [ ] **F5** · étape « Un réseau de réseaux », 🔴 : rôles d'IP et de TCP. → Vérifié : rien à changer.
- [ ] **F6** · étape « Un réseau de réseaux », histoire : fin du soutien à CYCLADES vers 1979 ; article de Russell et Schafer, primé en 2016. Source : dossier « CYCLADES » (date de fin : retenir 1979). → Vérifié : rien à changer.
- [ ] **F7** · étape « Un réseau de réseaux », mythe : ARPANET pas créé pour résister à une attaque nucléaire ; l'idée vient de Baran. Source : dossier « Idée reçue… ». → Vérifié : rien à changer.
- [ ] **F8** · étape « Des noms », 🟡 : Elizabeth Feinler au SRI (1972-1989), HOSTS.TXT, premier WHOIS ; « près de la limite de ce qui est gérable » (1983) ; DNS (Mockapetris, RFC 882) ; domaines en 1984 (RFC 920) ; schéma attribué à Feinler par l'Internet Hall of Fame. Sources : Internet Hall of Fame, RFC 882, RFC 920. → Vérifié : rien à changer.
- [ ] **F9** · étape « Des noms », 🟡 : Radia Perlman (1985, arbre couvrant). Source : SIGCOMM '85. → Vérifié : rien à changer.
- [ ] **F10** · étape « Des noms », mythes : Perlman refuse « mère d'internet » ; Feinler n'a pas inventé le DNS. Sources : Intel Free Press, dossier. → Vérifié : rien à changer.
- [ ] **F11** · étape « Le web n'est pas internet », 🟡 : 1989, proposition de Berners-Lee (« Mesh ») ; novembre 1990 avec Cailliau ; premier serveur et navigateur fin 1990 ; Nicola Pellow, navigateur en mode ligne ; 30 avril 1993, logiciel dans le domaine public. Sources : W3C (proposition de 1989), CERN, page Pellow (1992), *Licensing the Web*. → Vérifié : rien à changer (Cailliau associé à la proposition de 1990 seulement, conforme).
- [ ] **F12** · étape « Le web n'est pas internet », 🟡 et 🔴 : Minitel (1983 ; arrêt le 30 juin 2012) ; Minitel / Télétel / Transpac (1978). Sources : L. Laborie, Universalis. → Vérifié : rien à changer (pas de « premier service télématique » : Prestel, 1979, signalé au dossier).
- [ ] **F13** · étape « Le web n'est pas internet », mythe : Berners-Lee a inventé le web, pas internet ; « le premier navigateur utilisable partout est celui de Nicola Pellow ». Source : dossier (Pellow = premier navigateur multiplateforme). → Vérifié : rien à changer.
- [ ] **F14** · étape « Internet ailleurs », 🟡 : mai 1982, SDN (Kilnam Chon) « le premier réseau TCP/IP hors des États-Unis et de l'Europe » ; Ghana (1993, août 1995) ; Nii Quaynor et AFRINIC ; M-Pesa (2007). Sources : Chon *et al.* (2013), Internet Hall of Fame, INET'96, Hughes et Lonie (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F15** · étape « Internet ailleurs », 🟡 : Chine (1987, Wang Yunfeng, « Au-delà de la Grande Muraille » ; 20 avril 1994 ; Hu Qiheng) ; Inde (ERNET 1986 ; VSNL, 15 août 1995) ; Brésil (FAPESP, janvier 1991). Sources : Hu Qiheng (2009), Research Matters, Syngal et Deb, *Pesquisa FAPESP*. → Vérifié : rien à changer.
- [ ] **F16** · étape « Internet ailleurs », 🟡 : plus de 99 % du trafic intercontinental (TeleGeography, estimation) ; mer Rouge, février 2024, trois câbles, Afrique de l'Est perturbée. Sources : TeleGeography 2023, LINX, Cloudflare (voir V3). → Corrigé le 29/11/2026 : voir V3.
- [ ] **F17** · étape « Internet ailleurs », 🔴 : 75 % de la capacité utilisée en 2025 (TeleGeography) ; Equiano à Lomé (2022) ; cœur de 2Africa achevé en novembre 2025. Sources : TeleGeography (juin 2026), Google, Telecom Egypt (voir V3). → Corrigé le 29/11/2026 : « état au 29 novembre 2026 » et sources ajoutées (V3).
- [ ] **F18** · étape « Internet ailleurs », histoire : Suri et Jack (*Science*, 2016), 194 000 ménages ; contestation de 2019. Sources : Suri et Jack, Bateman *et al.* → Vérifié : rien à changer (« ménages », « aurait », les deux positions).
- [ ] **F19** · étape « Internet ailleurs », mythes : Corée pas « deuxième pays » ; Ghana pas « premier pays africain ». Sources : Internet Hall of Fame, Chon *et al.*, dossier « Nii Quaynor ». → Vérifié : rien à changer.
- [ ] **F20** · bilan : cinq points. → Vérifié : cohérent ; rien à changer.
- [ ] **F21** · frise (`src/data/histoire-internet.ts`) : 32 événements, chacun avec sa source. Source : dossier. → Corrigé le 29/11/2026 : deux « premier » nuancés (voir V2 et V4) ; les autres reprennent le dossier.

## 2. Points de vigilance

- [ ] **V1** · date : `<MiseAJour>` du 3 novembre 2026, `evolutif` sans précision. → Corrigé le 29/11/2026 : dates au 29 novembre 2026, `evolutif="câbles sous-marins et leurs propriétaires"`.
- [ ] **V2** · étape « Internet ailleurs » et frise (1982) : SDN « le premier réseau TCP/IP hors des États-Unis et de l'Europe » : un « premier X » appuyé sur une seule source de niveau 3 (Internet Hall of Fame) ; Chon écrit lui-même « one of the first countries ». → Corrigé le 29/11/2026 : « selon l'Internet Hall of Fame, le premier réseau TCP/IP hors des États-Unis et de l'Europe » (page et frise).
- [ ] **V3** · étape « Internet ailleurs », 🟡 et 🔴 : Equiano, 2Africa et la perturbation de l'Afrique de l'Est sont sourcés au dossier (Google, Telecom Egypt, Cloudflare) mais absents de `<Sources>` ; les 75 % n'ont qu'une source sectorielle. → Corrigé le 29/11/2026 : les trois documents ajoutés à `<Sources>` ; 75 % daté « état au 29 novembre 2026 ». → À trancher : seconde source indépendante pour les 99 % et les 75 % toujours absente (point « À vérifier plus tard » du dossier). → Décidé le 20/12/2026 (D30) : gardé tel quel (recommandation acceptée).
- [ ] **V4** · frise (1971-1973) : CYCLADES « premier réseau qui confie aux ordinateurs, et non au réseau, la livraison fiable des données » : priorité non établie par une seconde source (NPL, ARPANET). → Corrigé le 29/11/2026 : « l'un des tout premiers réseaux à confier aux ordinateurs… ».
- [ ] **V5** · étape « Internet ailleurs », 🟡 : « Nii Quaynor préside ensuite le premier conseil d'AFRINIC » : fait historique ; le dossier signale une crise de gouvernance d'AFRINIC depuis 2021 (non vérifiée). → Vérifié : la page ne décrit pas AFRINIC au présent ; rien à changer.
- [ ] **V6** · `docs/SOURCES.md`, « Liens morts » : le dossier donne des liens d'archive ; `<Sources>` n'en a aucun (sauf INET'96, déjà une archive). → À trancher : non ajoutés. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · étape « Un réseau de réseaux », 🟢 : paquets « comme des lettres plutôt qu'un coup de téléphone ». Analogie juste (commutation de paquets contre commutation de circuits). → Vérifié : rien à changer.
- [ ] **S2** · étape « Le web n'est pas internet », 🟢 : liste des autres services (courriels, visios, jeux, applis). Réalité : beaucoup d'applis passent aussi par HTTP ; acceptable. → Vérifié : rien à changer.
- [ ] **S3** · étape « Des noms », 🔴 : « un serveur sait à qui demander pour le reste ». Simplification de la délégation DNS, détaillée dans « De l'Entrée à la page ». → Vérifié : rien à changer.
- [ ] **R92-1** · étapes « Un réseau de réseaux », « Des noms plutôt que des numéros », « Le web n'est pas internet », « Internet ailleurs », 🟢 : l'accroche devient concrète, avec des faits repris du 🟡 (CYCLADES, Cerf et Kahn 1974 ; HOSTS.TXT tenu par l'équipe de Feinler, DNS en 1983 ; web au CERN en 1989-1990, Minitel en 1983 ; Kilnam Chon 1982, entreprise de Nii Quaynor 1993, M-Pesa 2007, câbles sous-marins) → à relire

## 4. Animations

- [ ] **A1** · frise `FriseHistoire` (étape 0) : 32 événements, filtres région / thème / pionnières ; sans JavaScript, la frise complète s'affiche. → Vérifié : rien à changer ; données corrigées (V2, V4).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Traduction anglaise (`src/pages/en/modules/histoire-internet.astro`, frise comprise, textes anglais de `src/data/histoire-internet.ts`) relue par une personne anglophone : mêmes faits, mêmes sources, mêmes dates que le français (voir `docs/TRADUCTION.md`).
- [ ] Module validé : ajouter `'histoire-internet': '<date>'` dans `src/data/relecture.ts`.
