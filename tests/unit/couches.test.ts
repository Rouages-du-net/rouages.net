import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ADRESSES, COUCHES_OSI, ELEMENTS, corriger, ecrireAccepte, voyage } from '../../src/lib/couches';
import { A_VENIR, CARTE } from '../../src/data/couches';

const champ = (etat: ReturnType<typeof voyage>[number], cle: string, nom: string) =>
  etat.enTetes.find((t) => t.cle === cle)?.champs.find((c) => c.nom === nom)?.valeur;

describe('modèle OSI', () => {
  it('sept couches, numérotées de 7 à 1', () => {
    expect(COUCHES_OSI.map((c) => c.n)).toEqual([7, 6, 5, 4, 3, 2, 1]);
  });
});

describe('voyage d’une requête', () => {
  const etats = voyage();
  it('chez le client, chaque couche ajoute son en-tête autour des autres', () => {
    expect(etats.slice(0, 4).map((e) => e.enTetes.map((t) => t.cle))).toEqual([
      ['http'], ['tcp', 'http'], ['ip', 'tcp', 'http'], ['eth', 'ip', 'tcp', 'http'],
    ]);
    // L'en-tête neuf est toujours le plus extérieur.
    for (const e of etats.slice(0, 4)) expect(e.enTetes[0].nouveau).toBe(true);
  });
  it('les couches descendent chez le client et remontent chez le serveur', () => {
    expect(etats.filter((e) => e.lieu === 0).map((e) => e.couche)).toEqual([7, 4, 3, 2, 1]);
    expect(etats.filter((e) => e.lieu === 3).map((e) => e.couche)).toEqual([2, 3, 4, 7]);
  });
  it('le commutateur ne change rien', () => {
    const avant = etats.find((e) => e.lieu === 0 && e.couche === 1)!;
    const commutateur = etats.find((e) => e.lieu === 1)!;
    expect(commutateur.couche).toBe(2);
    expect(JSON.stringify(commutateur.enTetes)).toBe(JSON.stringify(avant.enTetes));
  });
  it('le routeur baisse le TTL de 1 et refait l’en-tête Ethernet, sans toucher aux adresses IP', () => {
    const avant = etats.find((e) => e.lieu === 1)!;
    const apres = etats.find((e) => e.lieu === 3 && e.couche === 2)!;
    expect(Number(champ(apres, 'ip', 'TTL'))).toBe(Number(champ(avant, 'ip', 'TTL')) - 1);
    expect(champ(avant, 'eth', 'MAC destination')).toBe(ADRESSES.routeurCoteClient.mac);
    expect(champ(apres, 'eth', 'MAC destination')).toBe(ADRESSES.serveur.mac);
    expect(champ(apres, 'eth', 'MAC source')).toBe(ADRESSES.routeurCoteServeur.mac);
    for (const e of etats.filter((x) => x.enTetes.some((t) => t.cle === 'ip'))) {
      expect(champ(e, 'ip', 'Source')).toBe(ADRESSES.client.ip);
      expect(champ(e, 'ip', 'Destination')).toBe(ADRESSES.serveur.ip);
    }
  });
  it('adresses réservées à la documentation (RFC 5737, RFC 9542)', () => {
    for (const a of [ADRESSES.client, ADRESSES.routeurCoteClient, ADRESSES.routeurCoteServeur, ADRESSES.serveur]) {
      expect(a.ip).toMatch(/^(192\.0\.2|198\.51\.100|203\.0\.113)\./);
      expect(a.mac).toMatch(/^00:00:5e:00:53:[0-9a-f]{2}$/);
    }
    expect(ADRESSES.portClient).toBeGreaterThanOrEqual(49152);
  });
  it('les bits affichés sont ceux de l’adresse MAC de destination', () => {
    expect(etats.find((e) => e.bits)!.bits).toBe('00000000 00000000 01011110 …');
  });
});

describe('exercice : ranger dans la bonne couche', () => {
  it('chaque élément a au moins une couche acceptée, entre 1 et 7', () => {
    expect(new Set(ELEMENTS.map((e) => e.id)).size).toBe(ELEMENTS.length);
    for (const e of ELEMENTS) {
      expect(e.accepte.length).toBeGreaterThan(0);
      for (const n of e.accepte) expect(n >= 1 && n <= 7).toBe(true);
    }
  });
  it('corrige, avec plusieurs réponses quand il n’y a pas de case nette', () => {
    expect(corriger('mac', 2).verdict).toBe('juste');
    expect(corriger('mac', 3).verdict).toBe('faux');
    expect(corriger('dns', 7).verdict).toBe('juste');
    expect(corriger('dns', 3).verdict).toBe('faux');
    expect(corriger('arp', 3).verdict).toBe('juste');
    expect(corriger('tls', 4).verdict).toBe('faux');
    expect(() => corriger('inconnu', 1)).toThrow();
  });
  it('écrit les réponses acceptées', () => {
    expect(ecrireAccepte([4])).toBe('couche 4');
    expect(ecrireAccepte([1, 2])).toBe('couches 1 ou 2');
    expect(ecrireAccepte([5, 6, 7])).toBe('couches 5, 6 ou 7');
  });
});

describe('carte des couches vers les modules', () => {
  it('une ligne par couche, de 7 à 1', () => {
    expect(CARTE.map((l) => l.couche)).toEqual([7, 6, 5, 4, 3, 2, 1]);
  });
  it('chaque module et chaque ancre existent (sauf modules annoncés)', () => {
    for (const l of CARTE) {
      if (l.renvois.length === 0) expect(l.note, `couche ${l.couche}`).toBeTruthy();
      for (const r of l.renvois) {
        const fichier = `src/pages/modules/${r.slug}.astro`;
        if (!existsSync(fichier)) {
          expect(A_VENIR, `${r.slug} : module absent et non annoncé`).toContain(r.slug);
          continue;
        }
        if (r.ancre) expect(readFileSync(fichier, 'utf8'), `${r.slug}#${r.ancre}`).toMatch(new RegExp(`<Etape[^>]*\\sancre="${r.ancre}"`));
      }
    }
  });
  it('un module annoncé qui existe doit sortir de A_VENIR', () => {
    for (const slug of A_VENIR) expect(existsSync(`src/pages/modules/${slug}.astro`), `${slug} existe : le retirer de A_VENIR`).toBe(false);
  });
});
