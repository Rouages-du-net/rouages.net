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
};
