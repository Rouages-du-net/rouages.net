// Textes anglais des illustrations (texte de remplacement et légende) affichées
// sur les pages /en/. L'image, l'auteur, la licence et la source restent ceux
// de la fiche française (src/data/illustrations.json). Une illustration sans
// entrée ici fait échouer la construction d'une page anglaise.

export const ILLUSTRATIONS_EN: Record<string, { alt: string; legende: string }> = {
  'elizabeth-feinler': {
    alt: 'Elizabeth Feinler, with short hair and glasses, smiles as she speaks into a microphone.',
    legende: 'Elizabeth “Jake” Feinler, who ran the Network Information Center (NIC) at SRI, here in 2006 at a conference in California.',
  },
  'jon-postel-carte-domaines': {
    alt: 'Jon Postel, with glasses and a beard, points at a large hand-drawn map pinned to the wall, showing domain names.',
    legende: 'Jon Postel in 1994, in front of a hand-drawn map of the top-level domains.',
  },
  'radia-perlman': {
    alt: 'Portrait of Radia Perlman, with brown hair and glasses, against a red background.',
    legende: 'Radia Perlman, author of the spanning tree algorithm (1985). Portrait released by Intel in 2013.',
  },
  'louis-pouzin': {
    alt: 'Black-and-white portrait of Louis Pouzin, smiling, in a coat and scarf.',
    legende: 'Louis Pouzin, who started the CYCLADES network and its datagram, in 2013.',
  },
  'cable-transatlantique-1858': {
    alt: 'Watercolour: a large sailing warship pays out a cable in a rough sea; a whale breaks the surface near the cable.',
    legende: 'HMS Agamemnon laying the transatlantic cable in 1858; a whale crosses the line. Watercolour by Robert Charles Dudley, painted in 1865–1866.',
  },
  'kilnam-chon': {
    alt: 'Kilnam Chon, balding, with glasses and a grey beard, sits on a stool and laughs, holding a microphone.',
    legende: 'Kilnam Chon, who built the first TCP/IP network in Asia (South Korea, 1982), at Daum’s DevOn conference in 2012. Cropped photo.',
  },
  'nii-quaynor': {
    alt: 'Nii Quaynor, with glasses and a grey beard, in a blue polo shirt and dark jacket, smiles.',
    legende: 'Nii Quaynor, who connected Ghana to the internet, at the African Peering and Interconnection Forum in Accra in 2023. Cropped photo.',
  },
  'masatoshi-shima-stan-mazor': {
    alt: 'Two older men in dinner jackets, each with a red rose in his buttonhole, pose in front of an exhibition panel titled “Intel 4004 Team”.',
    legende: 'Masatoshi Shima (left) and Stan Mazor, two of the designers of the Intel 4004, at the Computer History Museum in October 2009.',
  },
  'sophie-wilson': {
    alt: 'A woman with blonde hair, in a grey jacket, points at a large blow-up of a microchip’s layout.',
    legende: 'Sophie Wilson in front of a blow-up of the first ARM processor, in 2013.',
  },
  'grace-hopper': {
    alt: 'Official portrait of an older woman in a naval officer’s uniform and cap, arms folded, in front of a United States flag.',
    legende: 'Grace Hopper, then a commodore in the US Navy, in 1984.',
  },
  // Modules « Adresses IP et masques » et « Client et serveur ».
  'jon-postel': {
    alt: 'Jon Postel, bearded, in a jumper, sitting at his desk in front of shelves of binders.',
    legende: 'Jon Postel, editor of RFC 791 (IPv4, 1981) and co-author of RFC 950 (subnets, 1985), in his office. Photo taken before 1998.',
  },
  'premier-serveur-web': {
    alt: 'A black NeXT computer in a display case; on the cube, a handwritten label: “This machine is a server. DO NOT POWER IT DOWN!!”.',
    legende: 'Tim Berners-Lee’s NeXT, the first web server, on display at CERN in 2005. The label reads: “This machine is a server. DO NOT POWER IT DOWN!!”',
  },
  'imp-arpanet': {
    alt: 'Beige front panel of a machine with two rows of lights and switches, and a plate reading “Interface Message Processor”.',
    legende: 'Front panel of an IMP, the ARPANET router built by Bolt Beranek and Newman, photographed in 2011. The first file transfers went through these machines.',
  },
  'cables-sous-marins': {
    alt: 'Four cut sections of submarine cable standing upright, from the thickest (with steel armour) to the thinnest; in the centre of each you can see the tube that protects the fibres.',
    legende: 'Samples of submarine telecommunications cables: from double-armoured cable, laid near the coast, to the light cable used in deep water.',
  },
  // Module « Histoire d'internet ».
  'minitel-1': {
    alt: 'A beige Minitel terminal: a small bulging cathode-ray screen on top of a fold-down keyboard with light-coloured keys.',
    legende: 'A Minitel 1, the 1982 model, on display at La Défense, near Paris, in 2007.',
  },
  'kilnam-chon': {
    alt: 'Kilnam Chon, balding, with glasses and a grey beard, sitting on a stool, laughs, microphone in hand.',
    legende: 'Kilnam Chon, who was behind Asia’s first TCP/IP network (South Korea, 1982), at Daum’s DevOn conference in 2012. Cropped photo.',
  },
  'steve-crocker': {
    alt: 'Black and white photo: a bald man with glasses, in a dark jacket and open-necked shirt, smiling, seated.',
    legende: 'Steve Crocker, author of RFC 1 in 1969, photographed in 2007.',
  },
  'nii-quaynor': {
    alt: 'Nii Quaynor, with glasses and a grey beard, in a blue polo shirt and dark jacket, smiling.',
    legende: 'Nii Quaynor, who connected Ghana to the internet, at the African peering forum in Accra in 2023. Cropped photo.',
  },
};
