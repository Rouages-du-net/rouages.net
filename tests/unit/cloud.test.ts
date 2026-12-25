import { describe, expect, it } from 'vitest';
import { CHARGE, COUCHES, HEURE_PIC, MODELES, PARTAGE, VOYAGE, bilan, corriger, serveurs } from '../../src/lib/cloud';

describe('voyage d’une photo', () => {
  it('trois zones, une panne de zone sans perte, une région coupée illisible', () => {
    expect(VOYAGE.every((e) => e.zones.length === 3)).toBe(true);
    const zone = VOYAGE.find((e) => e.zones.includes('panne'))!;
    expect(zone.lisible).toBe(true);
    expect(zone.zones.filter((z) => z === 'copie')).toHaveLength(2);
    const region = VOYAGE.find((e) => e.regionCoupee)!;
    expect(region.lisible).toBe(false);
  });
});

describe('partager une machine', () => {
  it('les machines virtuelles ont chacune un noyau, les conteneurs en partagent un seul', () => {
    const vm = PARTAGE.find((e) => e.titre === 'Des machines virtuelles')!;
    const ct = PARTAGE.find((e) => e.titre === 'Des conteneurs')!;
    const noyaux = (e: typeof vm) => e.couches.flat().filter((b) => b.type === 'noyau').length;
    expect(noyaux(vm)).toBe(3);
    expect(noyaux(ct)).toBe(1);
    expect(vm.couches.flat().some((b) => b.type === 'hyperviseur')).toBe(true);
  });
});

describe('qui gère quoi (NIST SP 800-145)', () => {
  const m = (cle: string) => MODELES.find((x) => x.cle === cle)!;
  const toi = (cle: string) => COUCHES.filter((c) => m(cle).reponses[c.cle] === 'toi').map((c) => c.cle);
  it('chaque modèle répond pour chaque couche', () => {
    for (const x of MODELES) expect(Object.keys(x.reponses).sort()).toEqual(COUCHES.map((c) => c.cle).sort());
  });
  it('IaaS : système et au-dessus ; PaaS : application et données ; SaaS : données', () => {
    expect(toi('local')).toHaveLength(COUCHES.length);
    expect(toi('iaas')).toEqual(['donnees', 'appli', 'execution', 'systeme']);
    expect(toi('paas')).toEqual(['donnees', 'appli']);
    expect(toi('saas')).toEqual(['donnees']);
  });
  it('corrige sans compter de score', () => {
    const r = corriger(m('saas'), { donnees: 'toi', appli: 'toi' });
    expect(r.find((x) => x.cle === 'donnees')!.juste).toBe(true);
    expect(r.find((x) => x.cle === 'appli')!.juste).toBe(false);
    expect(r.find((x) => x.cle === 'batiment')!.donne).toBeUndefined();
  });
});

describe('élasticité', () => {
  it('donne les bilans cités dans le module', () => {
    expect(CHARGE).toHaveLength(24);
    expect(bilan(serveurs('fixe', 4))).toMatchObject({ serveursHeures: 96, heuresSaturees: 2 });
    expect(bilan(serveurs('fixe', 4)).partNonServie).toBeCloseTo(0.153, 3);
    expect(bilan(serveurs('fixe', 10))).toMatchObject({ serveursHeures: 240, heuresSaturees: 0 });
    expect(bilan(serveurs('auto'))).toMatchObject({ serveursHeures: 79, heuresSaturees: 1 });
    expect(bilan(serveurs('prevu'))).toMatchObject({ serveursHeures: 88, heuresSaturees: 0 });
  });
  it('la mise à l’échelle automatique est prise de court par le pic', () => {
    const n = serveurs('auto');
    expect(n[HEURE_PIC]).toBeLessThan(CHARGE[HEURE_PIC]);
    expect(n[HEURE_PIC + 1]).toBeGreaterThanOrEqual(CHARGE[HEURE_PIC + 1]);
  });
});
