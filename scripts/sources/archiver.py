#!/usr/bin/env python3
"""Ajoute un lien d'archive (Wayback Machine) aux sources qui n'en ont pas.

    python3 scripts/sources/archiver.py
    python3 scripts/sources/archiver.py --absentes   # redemande aussi les sources
                                                     # restées sans capture la dernière fois

1. Recense les sources sans archive : objets { titre/auteur, url: '…' } des
   fichiers .astro et .ts de src/.
2. Cherche pour chacune la capture la plus proche d'aujourd'hui avec l'API
   https://archive.org/wayback/available (capture de statut 200 seulement).
   Reprenable : les réponses sont gardées dans .archives-cache.json (ignoré par git).
3. Ajoute archive: '…' juste après url: '…'.

Aucune archive n'est inventée : une source sans capture reste sans lien.
Le composant <Sources> affiche alors « archive » à côté du lien d'origine.
"""
import concurrent.futures
import datetime
import glob
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

DEPOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CACHE = os.path.join(DEPOT, '.archives-cache.json')
UA = 'RouagesDuNet-research/0.1 (https://rouages.net)'
OBJET = re.compile(r"\{[^{}]*?\burl:\s*'(https?://[^']+)'[^{}]*?\}")


def fichiers():
    return glob.glob(os.path.join(DEPOT, 'src/**/*.astro'), recursive=True) + glob.glob(
        os.path.join(DEPOT, 'src/**/*.ts'), recursive=True)


def est_source(objet):
    return ('titre' in objet or 'auteur' in objet) and 'archive:' not in objet


def chercher(url, jour):
    requete = 'https://archive.org/wayback/available?' + urllib.parse.urlencode({'url': url, 'timestamp': jour})
    erreur = ''
    for essai in range(4):
        try:
            reponse = urllib.request.urlopen(urllib.request.Request(requete, headers={'User-Agent': UA}), timeout=40)
            capture = json.load(reponse).get('archived_snapshots', {}).get('closest')
            if capture and capture.get('available') and str(capture.get('status')) == '200':
                lien = capture['url'].replace('http://web.archive.org', 'https://web.archive.org')
                return url, {'archive': lien, 'ts': capture['timestamp']}
            return url, {'absent': True}
        except Exception as e:  # réseau capricieux : on réessaie un peu plus tard
            erreur = repr(e)[:120]
            time.sleep(5 * (essai + 1))
    return url, {'erreur': erreur}


def main():
    cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
    if '--absentes' in sys.argv[1:]:  # des captures apparaissent avec le temps
        cache = {u: c for u, c in cache.items() if 'absent' not in c}
    urls = {m.group(1) for f in fichiers() for m in OBJET.finditer(open(f).read()) if est_source(m.group(0))}
    a_chercher = sorted(u for u in urls if u not in cache or 'erreur' in cache[u])
    print(f'{len(urls)} sources sans archive ; {len(a_chercher)} à chercher')
    jour = datetime.date.today().strftime('%Y%m%d')
    with concurrent.futures.ThreadPoolExecutor(3) as groupe:
        for n, (url, resultat) in enumerate(groupe.map(lambda u: chercher(u, jour), a_chercher), 1):
            cache[url] = resultat
            if n % 25 == 0:
                json.dump(cache, open(CACHE, 'w'), indent=0)
                print(f'{n} cherchées')
    json.dump(cache, open(CACHE, 'w'), indent=0)

    ajoutes = 0
    for f in fichiers():
        texte = open(f).read()
        compte = [0]

        def remplacer(m):
            objet, url = m.group(0), m.group(1)
            trouve = cache.get(url, {})
            if not est_source(objet) or 'archive' not in trouve:
                return objet
            fin = re.search(r"\burl:\s*'" + re.escape(url) + "'", objet).end()
            compte[0] += 1
            return objet[:fin] + ", archive: '" + trouve['archive'].replace("'", '%27') + "'" + objet[fin:]

        nouveau = OBJET.sub(remplacer, texte)
        if nouveau != texte:
            open(f, 'w').write(nouveau)
            ajoutes += compte[0]
    sans = sum(1 for u in urls if 'absent' in cache.get(u, {}))
    print(f'{ajoutes} liens d’archive ajoutés ; {sans} sources sans capture sur la Wayback Machine')


if __name__ == '__main__':
    main()
