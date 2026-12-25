# Dossier de sources : Le voyage d'un e-mail

Module `/modules/courriel/`, rédigé le 24 décembre 2026. Recherches menées le 24 décembre 2026
(User-Agent `RouagesDuNet-research/0.1 (https://rouages.net)` pour curl ; outil de lecture web
sinon). Aucun fichier de travail dans le dépôt.

Statuts : **[lu]** document ouvert et lu (au moins le passage cité) ; **[résumé]** lu seulement
à travers un outil de résumé de page (passage cité rapporté, pas vu en entier) ;
**[non trouvé]**.
Type : **P** primaire (RFC, tribunal, entreprise, participant·e direct·e) ; **R** recherche
(historien·ne, article scientifique) ; **S** secondaire.

Sujets **évolutifs** (badge `evolutif`, « état au 24 décembre 2026 ») : chiffres du spam
(Kaspersky), règles de Gmail pour les expéditeurs, statut de DMARC.

Exemples : tous les noms de domaine (`example.org`, `example.net`, `example.com`,
`banque.example`, `pirate.example`) et adresses IP (`192.0.2.0/24`, `198.51.100.0/24`,
`203.0.113.0/24`) des animations sont réservés à la documentation (RFC 2606, RFC 5737). Les
dates, identifiants de file et signatures sont inventés.

---

## 0. Déjà sourcé dans le dépôt : renvoyer, ne pas refaire

| Sujet | Où |
|---|---|
| Port 25 « pour le courriel entre serveurs » | `src/pages/modules/client-serveur.astro` |
| Part du spam 2025 (Kaspersky, 45 %) | `src/pages/modules/ia-classer.astro` (même source, revérifiée ici) |
| Filtres bayésiens, faux positifs | `src/pages/modules/ia-classer.astro` |
| Premier courriel chinois, 1987, équipe de Wang Yunfeng | `src/data/histoire-internet.ts` |
| Messageries chiffrées de bout en bout (Signal…) | `src/pages/modules/se-proteger.astro`, étape `qui-voit` |

---

## Étape 0 — Écrire et envoyer

- **RFC 6409** (R. Gellens, J. Klensin, novembre 2011, STD 72) : soumission « normally over port
  587 » ; « Port 587 is reserved for email message submission ». https://www.rfc-editor.org/rfc/rfc6409 — P — **[lu]**
- **RFC 5321** (J. Klensin, octobre 2008) : commandes EHLO, MAIL, RCPT, DATA, QUIT ; codes de
  réponse ; fin des données par une ligne contenant un seul point ; port 25 « specified by IANA ».
  https://www.rfc-editor.org/rfc/rfc5321 — P — **[lu]** (passages cités ; le reste parcouru)
- **RFC 5322** (P. Resnick, octobre 2008) : format du message, en-têtes d'origine (From…),
  « Received: » parmi les champs de trace. https://www.rfc-editor.org/rfc/rfc5322 — P — **[lu]** (sommaire, § 3.6)
- **RFC 3207** (P. Hoffman, février 2002) : STARTTLS ; réponse 220 avant la négociation.
  https://www.rfc-editor.org/rfc/rfc3207 — P — **[lu]**
- **RFC 4954** (R. Siemborski, A. Melnikov, juillet 2007) : extension AUTH ; « the SMTP server
  issues a 235 reply » ; exemple « 235 2.7.0 Authentication successful ». https://www.rfc-editor.org/rfc/rfc4954 — P — **[lu]**
- **RFC 8314** (K. Moore, C. Newman, janvier 2018) : TLS implicite sur 465 pour la soumission,
  993 (IMAP), 995 (POP) ; « clients and servers SHOULD implement both STARTTLS on port 587 and
  Implicit TLS on port 465 for this transition period » ; « no significant difference between the
  security properties » si bien configurés. https://www.rfc-editor.org/rfc/rfc8314 — P — **[lu]**
- Dans l'animation, `SIZE 52428800` (extension SIZE, RFC 1870, non lue) est une valeur d'exemple :
  52 428 800 octets = 50 × 1 024² = 50 Mio (calcul).

## Étape 1 — Trouver le serveur du destinataire

- **RFC 5321, § 5.1** : « The lookup first attempts to locate an MX record » ; sans MX, « implicit
  MX RR, with a preference of 0 » ; « lowest-numbered records being most preferred » ; le nom du MX
  doit avoir une adresse (A ou AAAA). — **[lu]**
- **RFC 5321, § 4.5.4.1** : « the retry interval SHOULD be at least 30 minutes » ; « the give-up
  time generally needs to be at least 4-5 days ». — **[lu]**
- **RFC 974** (Craig Partridge, CSNET CIC, BBN, janvier 1986) : « Mail Routing and the Domain
  System ». https://www.rfc-editor.org/rfc/rfc974 — P — **[lu]** (en-tête)
- Commandes `dig MX … +short` et `nslookup -type=mx …` : usage courant, non sourcé par un
  document lu ; à vérifier en les lançant (le résultat varie selon le domaine).

## Étape 2 — De serveur en serveur

- **RFC 5321, § 4.4** : « it MUST insert trace ("time stamp" or "Received") information at the
  beginning of the message content » ; la clause FROM « SHOULD contain both (1) the name of the
  source host as presented in the EHLO command and (2) an address literal containing the IP
  address of the source » ; « An Internet mail program MUST NOT change or delete a Received:
  line » ; « SMTP servers MUST prepend Received lines ». — **[lu]**
- **RFC 5321, § 6.3** : boucles, « at least 100 Received entries ». — **[lu]**
- **RFC 3848** (C. Newman, juillet 2004) : mots ESMTPA, ESMTPS, ESMTPSA ; « ESMTPSA indicates the
  use of ESMTP when both STARTTLS and SMTP AUTH are successfully negotiated » (formulation lue :
  « when both … »). https://www.rfc-editor.org/rfc/rfc3848 — P — **[lu]**
- **RFC 3207, § 6** (Security Considerations) : « A man-in-the-middle attack can be launched by
  deleting the "250 STARTTLS" response from the server. » — **[lu]**
- **RFC 7672** (V. Dukhovni, W. Hardaker, octobre 2015) : DANE pour SMTP. https://www.rfc-editor.org/rfc/rfc7672 — P — **[lu]** (en-tête et titre ; principe connu, non détaillé)
- **RFC 8461** (D. Margolis, M. Risher, B. Ramakrishnan, A. Brotman, J. Jones, septembre 2018) :
  MTA-STS. https://www.rfc-editor.org/rfc/rfc8461 — P — **[lu]** (en-tête ; politique servie en
  HTTPS : à revérifier dans le § 3)
- **RFC 8601** (M. Kucherawy, mai 2019) : en-tête Authentication-Results. https://www.rfc-editor.org/rfc/rfc8601 — P — **[lu]** (en-tête)
- Taux de chiffrement TLS entre serveurs (Google Transparency Report) : page non lisible sans
  JavaScript — **[non trouvé]** ; aucun pourcentage publié.

## Étape 3 — SPF, DKIM, DMARC

- **RFC 7208** (S. Kitterman, avril 2014) : « existing protocols place no restriction on what a
  sending host can use as the "MAIL FROM" » ; SPF autorise des hôtes pour un domaine ; résultat
  « softfail » ; limite de recherches DNS. https://www.rfc-editor.org/rfc/rfc7208 — P — **[lu]** (résumé, passages)
- **RFC 6376** (D. Crocker, T. Hansen, M. Kucherawy, septembre 2011) : signature d'un domaine ;
  « All DKIM keys are stored in a subdomain named "_domainkey" » (exemple
  `foo.bar._domainkey.example.com`). https://www.rfc-editor.org/rfc/rfc6376 — P — **[lu]** (résumé, § 3.6.2.1)
- **RFC 7489** (M. Kucherawy, E. Zwicky, mars 2015) : en-tête « Independent Submission »,
  « Category: Informational ». https://www.rfc-editor.org/rfc/rfc7489 — P — **[lu]** (en-tête)
- **RFC 9989** (T. Herr, J. Levine, mai 2026, Standards Track, « Obsoletes: 7489, 9091 ») :
  alignement « relaxed » ou « strict » ; politique sous `_dmarc` ; valeurs « none / quarantine /
  reject » ; « Mail Receivers SHOULD NOT reject messages solely because of a published policy of
  "reject" » ; problèmes des listes de diffusion. Rapports : RFC 9990 et 9991 (mai 2026).
  https://www.rfc-editor.org/rfc/rfc9989 — P — **[lu]** (passages cités). Trouvé en suivant la
  redirection de la page du brouillon `draft-ietf-dmarc-dmarcbis` du Datatracker vers `rfc9989`.
- **Google, « Email sender guidelines »** : à partir du 1er février 2024 ; tous les expéditeurs :
  SPF ou DKIM, TLS, taux de spam signalé < 0,3 % ; plus de 5 000 messages par jour vers des
  comptes Gmail personnels : SPF et DKIM, DMARC, alignement du From:, désabonnement en un clic.
  https://support.google.com/a/answer/81126?hl=en — P — **[résumé]** (pas de date de mise à jour
  affichée ; la page recommande aussi de rester sous 0,10 %).
- Scénario « transfert automatique » (SPF échoue, DKIM survit si rien n'est modifié ; une liste
  qui modifie le sujet casse la signature) : déduit des RFC 7208, 6376 et 9989 (§ 7.4 et
  mentions des listes de diffusion) ; formulation à valider.

## Étape 4 — Spam et hameçonnage

- **Kaspersky (Securelist), « Spam and phishing in 2025 »**, publié le 11 février 2026 : « the
  average share of spam in global email traffic was 44.99% » ; « blocked 554,002,207 attempts to
  follow fraudulent links ». https://securelist.com/spam-and-phishing-report-2025/118785/ — P
  (entreprise) — **[résumé]** (page tronquée au-delà de 100 000 caractères ; connexion directe
  coupée par le proxy). Estimation d'entreprise : présentée comme telle.
- **B. Templeton, « Reaction to the DEC Spam of 1978 »** : message de DEC (Gary Thuerk), envoyé
  le 3 mai par l'ingénieur Carl Gartley depuis le compte de Thuerk ; le logiciel n'accepte que
  320 adresses, le reste déborde dans le corps ; plainte de la Defense Communications Agency.
  https://www.templetons.com/brad/spamreact.html — S (entretien avec l'expéditeur, archives des
  réactions) — **[lu]**. Une seule source : la page dit « on le cite souvent comme le premier spam »
  sans l'affirmer.
- RFC 706 (Postel, 1975, « On the Junk Mail Problem ») : lue, elle porte sur les messages
  réseau entre hôtes, pas sur le courrier électronique : **non utilisée**.

## Étape 5 — Relever son courrier

- **RFC 918** (J. K. Reynolds, ISI, octobre 1984) : « Post Office Protocol ». https://www.rfc-editor.org/rfc/rfc918 — P — **[lu]** (en-tête)
- **Internet Hall of Fame, Joyce Reynolds** : travaillait avec Jon Postel à l'ISI ; co-dirige la
  fonction d'éditeur des RFC de 1998 à 2006 ; morte en 2015. https://www.internethalloffame.org/inductee/joyce-reynolds/ — S — **[lu]**
- **RFC 1939** (J. Myers, M. Rose, mai 1996) : POP3. — P — **[lu]** (en-tête)
- **RFC 1064** (M. Crispin, SUMEX-AIM, juillet 1988) : IMAP2. — P — **[lu]** (en-tête)
- **RFC 9051** (A. Melnikov, B. Leiba, août 2021) : IMAP4rev2, « Obsoletes: 3501 ». — P — **[lu]** (en-tête)
- **Microsoft, « Microsoft Acquires Hotmail »**, 31 décembre 1997 : « more than 9 million
  members worldwide » ; Sabeer Bhatia, « co-founder of Hotmail Corp. ».
  https://news.microsoft.com/source/1997/12/31/microsoft-acquires-hotmail/ — P — **[résumé]**
  (date de lancement de Hotmail non donnée : non publiée).

## Étape 6 — Qui peut lire tes e-mails ?

- **P. Zimmermann, « Why I Wrote PGP »** (extrait du guide de 1991, mis à jour en 1999) : le
  *Senate Bill 266* de 1991 voulait que les fournisseurs permettent au gouvernement d'obtenir « the
  plain text contents » des communications ; « It was this bill that led me to publish PGP
  electronically for free that year ». https://www.philzimmermann.com/EN/essays/WhyIWrotePGP.html — P — **[lu]**
- **RFC 8551** (J. Schaad, B. Ramsdell, S. Turner, avril 2019) : S/MIME 4.0. — P — **[lu]** (en-tête)
- **A. Whitten, J. D. Tygar, « Why Johnny Can't Encrypt »**, 8th USENIX Security Symposium,
  août 1999 : test avec douze participant·es (PGP 5.0) ; « Three of the twelve test participants
  … accidentally emailed the secret to the team members without encryption ».
  https://www.usenix.org/legacy/events/sec99/full_papers/whitten/whitten.pdf — R — **[lu]**
- **EFAIL** (D. Poddebniak, C. Dresen, J. Müller, F. Ising, S. Schinzel, S. Friedberger,
  J. Somorovsky, J. Schwenk ; USENIX Security, août 2018) : fuite du texte déchiffré par du
  contenu HTML chargé à distance ; S/MIME : « up to 500 » messages avec un seul message piégé.
  https://efail.de/ — R — **[lu]**
- « Les en-têtes de l'enveloppe et les lignes Received: restent lisibles » : déduit de la RFC 5321
  (les serveurs lisent l'enveloppe). Le sort du sujet (chiffré ou non selon les logiciels) n'a pas
  été vérifié : la page n'en dit rien.

## Étape 7 — Qui a inventé l'e-mail ?

- **T. Van Vleck, « The History of Electronic Mail »** (multicians.org, mis à jour le 30 janvier
  2026) — P (participant) — **[lu]** :
  - « Computer mail and messaging have probably been independently invented many times. I do not
    know who first invented these applications » ;
  - CTSS MAIL écrit à l'été 1965 avec Noel Morris, ajouté en août 1965 ;
  - SDC Q32 : messages entre utilisateurs (DIAL, LINK, JOIN) en 1963, pas de MAIL ;
  - AUTODIN (militaire) commencé en 1962, déployé en 1966 (non publié) ;
  - fin 1971, Ray Tomlinson modifie SNDMSG pour envoyer sur l'ARPANET et choisit le @ ;
  - RFC 772 de S. Sluizer et J. Postel (1980) ouvre la série menant à SMTP.
  - Ne pas reprendre son « 75 % du trafic de l'ARPANET en 1973 », tiré de Wikipédia.
- **Internet Hall of Fame, Raymond Tomlinson** : SNDMSG, @, coauteur de la RFC 561 (septembre
  1973), mort en mars 2016. https://www.internethalloffame.org/inductee/raymond-tomlinson/ — S — **[lu]**
- **RFC 561** (A. Bhushan, K. Pogran, R. Tomlinson, J. White, 5 septembre 1973) : « Standardizing
  Network Mail Headers ». — P — **[lu]** (en-tête ; From, Subject, Date selon l'Internet Hall of Fame)
- **RFC 772** (S. Sluizer, J. Postel, ISI, septembre 1980) : « Mail Transfer Protocol ». — P — **[lu]** (en-tête).
  Prénom : **non vérifié** dans un document lu (seule l'initiale « S. » figure sur la RFC) ; la page écrit « S. Sluizer ».
- **RFC 821** (J. Postel, août 1982) : SMTP. — P — **[lu]** (en-tête)
- **KIT, communiqué 113/2014** (28 juillet 2014) : le 3 août 1984 à 10 h 14, « the first direct
  e-mail from the ARPANET » arrive chez Werner Zorn et Michael Rotert ; envoyé le 2 août par
  « Laura Breeden, staff member of the CSNET Coordination and Information Center » ; relais CSNET ;
  « Electronic mails had already been sent and received in Germany before ». https://kit.edu/kit/english/pi_2014_15510.php — P — **[résumé]**
  (heure d'envoi : 12 h 35 selon le KIT, 12 h 21 selon CIO.de : non publiée).
- **Office québécois de la langue française, fiche « courriel »** (mise à jour en 2023) :
  mot-valise de courrier et électronique ; origine exacte incertaine ; ajouté au *Vocabulaire
  d'Internet* de l'OQLF en 1997, largement promu par l'Office ; recommandé en France par la
  Commission d'enrichissement de la langue française, *Journal officiel* du 20 juin 2003.
  https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8353974/courriel — P — **[résumé]**
  (texte du *JO* lui-même non lu : la page du BO de l'Éducation nationale a répondu 403).

### La controverse Ayyadurai (fait contesté : trois sources indépendantes)

- **Point de vue d'Ayyadurai** — site https://www.inventorofemail.com/ — P — **[lu]** : à l'été
  1978, à 14 ans, recruté à l'University of Medicine and Dentistry of New Jersey (Newark) ;
  programme « EMAIL » reproduisant le courrier de bureau (Inbox, Outbox, Drafts, To, From, Cc, Bcc,
  Attachments…) ; certificat de droit d'auteur TXu-111-775 en 1982 ; titre de rubrique « Billion
  Dollar Company Builds "Innovation" Brand On Falsified History of Email ».
- **Thomas Haigh, SIGCIS** (historien), « Did V.A. Shiva Ayyadurai Invent Email? A Computer
  Historian Responds » (2015, mis à jour le 24 février 2026) — R — **[lu]** : « did not invent
  email » ; système de 1980 interne à l'UMDNJ, « no apparent influence on any further work » ;
  « Electronic mail, or email, was introduced at MIT in 1965 » ; « Tens of thousands of users were
  swapping messages daily by 1980 » ; copyright sur le texte d'un programme, pas de brevet ; le
  Smithsonian a accepté ses documents sans endosser la revendication ; le *Washington Post* : « an
  apology from the newspaper's Ombudsman ». Haigh date le système de 1980, Ayyadurai de 1978 :
  la page attribue 1978 à Ayyadurai (« affirme »).
- **Tribunal fédéral du district du Massachusetts, *Ayyadurai v. Floor64, Inc. et al.*,
  1:17-cv-10011-FDS, 6 septembre 2017** (govinfo, PDF de l'opinion) — P — **[lu]** : motions de
  rejet accueillies ; « the question of who invented e-mail is not subject to one, and only one,
  "true" answer. The answer depends upon how "e-mail" itself is defined » ; cite la définition
  large du Merriam-Webster. https://www.govinfo.gov/app/details/USCOURTS-mad-1_17-cv-10011 ;
  PDF : https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_17-cv-10011/pdf/USCOURTS-mad-1_17-cv-10011-0.pdf
- Communiqué du Smithsonian (si.edu) : **403**, non lu ; connu seulement par Haigh.
- Accord Ayyadurai–Gawker (2016) : cité dans l'opinion comme objet d'un article de Techdirt ;
  non publié (pas de source primaire lue).

### Personnes mises en avant

Femmes : Joyce K. Reynolds (POP, éditrice des RFC), Laura Breeden (CSNET, message de 1984),
Elizabeth Zwicky (RFC 7489), Alma Whitten (« Why
Johnny Can't Encrypt »). Hors États-Unis et minorités : Abhay Bhushan (RFC 561), Sabeer Bhatia
(Hotmail), l'équipe de Wang Yunfeng (Pékin, 1987), l'université de Karlsruhe (1984), l'OQLF
(Québec), l'équipe d'Efail (Allemagne).

Pistes non exploitées faute de source lue : JUNET (Japon, 1984), premiers courriels en Afrique et
en Inde, Minitel et messageries françaises, X.400.
