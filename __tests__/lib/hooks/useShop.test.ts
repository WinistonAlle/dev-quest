import { canAfford, buildUserItemIds } from '@/lib/hooks/useShop';
import type { Item } from '@/lib/game/types';

const makeItem = (overrides: Partial<Item> = {}): Item => ({
  id: 'item-1',
  name: 'Test Item',
  slot: 'monitor',
  item_type: 'setup',
  price_coins: 100,
  required_level: 1,
  is_plus: false,
  asset_key: 'monitor_test',
  sort_order: 10,
  ...overrides,
});

describe('canAfford', () => {
  it('returns true when coins >= price', () => {
    expect(canAfford(100, makeItem({ price_coins: 100 }))).toBe(true);
  });
  it('returns true when coins > price', () => {
    expect(canAfford(200, makeItem({ price_coins: 100 }))).toBe(true);
  });
  it('returns false when coins < price', () => {
    expect(canAfford(50, makeItem({ price_coins: 100 }))).toBe(false);
  });
  it('returns true when price is 0', () => {
    expect(canAfford(0, makeItem({ price_coins: 0 }))).toBe(true);
  });
});

describe('buildUserItemIds', () => {
  it('returns empty set for empty array', () => {
    expect(buildUserItemIds([]).size).toBe(0);
  });
  it('collects all item_ids into a Set', () => {
    const rows = [{ item_id: 'uuid-a' }, { item_id: 'uuid-b' }];
    const result = buildUserItemIds(rows);
    expect(result.has('uuid-a')).toBe(true);
    expect(result.has('uuid-b')).toBe(true);
    expect(result.size).toBe(2);
  });
  it('deduplicates item_ids', () => {
    const rows = [{ item_id: 'uuid-a' }, { item_id: 'uuid-a' }];
    expect(buildUserItemIds(rows).size).toBe(1);
  });
});
