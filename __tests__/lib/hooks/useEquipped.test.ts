import { buildEquippedMap } from '@/lib/hooks/useEquipped';
import type { Slot } from '@/lib/game/types';

describe('buildEquippedMap', () => {
  it('returns empty map for empty rows', () => {
    const result = buildEquippedMap([]);
    expect(result.size).toBe(0);
  });

  it('maps slot to asset_key when items is a plain object', () => {
    const rows = [
      { slot: 'monitor' as Slot, items: { asset_key: 'monitor_ultrawide' } },
      { slot: 'chair'   as Slot, items: { asset_key: 'chair_gamer' }       },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('monitor_ultrawide');
    expect(result.get('chair')).toBe('chair_gamer');
    expect(result.size).toBe(2);
  });

  it('maps slot to asset_key when items is an array (Supabase join variant)', () => {
    const rows = [
      { slot: 'desk' as Slot, items: [{ asset_key: 'desk_standing' }] },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('desk')).toBe('desk_standing');
    expect(result.size).toBe(1);
  });

  it('ignores row when items is null', () => {
    const rows = [
      { slot: 'keyboard' as Slot, items: null },
    ];
    const result = buildEquippedMap(rows);
    expect(result.has('keyboard')).toBe(false);
    expect(result.size).toBe(0);
  });

  it('last row wins if duplicate slots exist', () => {
    const rows = [
      { slot: 'monitor' as Slot, items: { asset_key: 'monitor_old' } },
      { slot: 'monitor' as Slot, items: { asset_key: 'monitor_new' } },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('monitor_new');
    expect(result.size).toBe(1);
  });
});
