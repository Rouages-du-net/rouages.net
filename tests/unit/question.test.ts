import { describe, expect, it } from 'vitest';
import { classer, motsCles, termesCites } from '../../src/lib/question';
import { GLOSSAIRE } from '../../src/data/glossaire';

const glossaire = Object.entries(GLOSSAIRE).map(([id, e]) => ({ id, terme: e.terme, definition: e.definition }));

describe('question au cours', () => {
  it('garde les mots importants', () => {
    expect(motsCles('Pourquoi mon adresse IP change-t-elle ?')).toEqual(['adresse', 'ip', 'change']);
    expect(motsCles("C'est quoi le DNS ?")).toEqual(['dns']);
    expect(motsCles('Est-ce que la navigation privée me rend anonyme ?')).toEqual(['navigation', 'privée', 'rend', 'anonyme']);
    expect(motsCles('Comment marche chmod 755 sous Linux ?')).toEqual(['marche', 'chmod', '755', 'linux']);
  });

  it('retrouve les termes du glossaire cités', () => {
    expect(termesCites('Pourquoi mon adresse IP change-t-elle ?', glossaire).map((t) => t.id)).toContain('adresse-ip');
    expect(termesCites("c'est quoi le dns", glossaire).map((t) => t.id)).toContain('dns');
    expect(termesCites('bonjour', glossaire)).toEqual([]);
  });

  it('classe les passages trouvés par plusieurs recherches', () => {
    const p = (url: string) => ({ url, titre: url, page: 'm', extrait: '' });
    const r = classer([
      { passage: p('a'), rang: 0, poids: 1 },
      { passage: p('b'), rang: 1, poids: 1 },
      { passage: p('b'), rang: 0, poids: 1 },
      { passage: p('c'), rang: 2, poids: 2 },
    ]);
    expect(r.map((x) => x.url)).toEqual(['b', 'a', 'c']);
  });
});
