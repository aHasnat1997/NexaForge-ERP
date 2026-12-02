import { describe, it, expect } from 'bun:test';
import { pickObjFromArray } from './pickObjFromArray';

describe('pickObjFromArray Utility (Bun Test)', () => {
  it('should pick only requested keys and parse numeric query params', () => {
    const source = { page: '1', limit: '10', searchTerm: 'crane', unknown: 'ignored' };
    const picked = pickObjFromArray(source, ['page', 'limit', 'searchTerm']);
    expect(picked).toEqual({ page: 1, limit: 10, searchTerm: 'crane' });
  });
});
