import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Almaty'], 'Astana')).toEqual(['Astana', 'Almaty']);
  });

  it('does not keep duplicates, ignoring case', () => {
    expect(addRecent(['Astana', 'Almaty'], 'almaty')).toEqual(['almaty', 'Astana']);
  });

  it('keeps at most 5 cities', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    expect(addRecent(list, 'F')).toEqual(['F', 'A', 'B', 'C', 'D']);
  });

  it('ignores an empty name and does not change the old list', () => {
    const list = ['Oslo'];
    expect(addRecent(list, '   ')).toEqual(['Oslo']);
    addRecent(list, 'Kyoto');
    expect(list).toEqual(['Oslo']);
  });
});

describe('removeRecent', () => {
  it('removes the city, ignoring case', () => {
    expect(removeRecent(['Oslo', 'Kyoto', 'Almaty'], 'KYOTO')).toEqual(['Oslo', 'Almaty']);
  });

  it('leaves the list as it is when the city is not there', () => {
    expect(removeRecent(['Oslo'], 'Paris')).toEqual(['Oslo']);
  });
});
