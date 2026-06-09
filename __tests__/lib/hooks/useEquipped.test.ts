import { buildEquippedMap } from '@/lib/hooks/useEquipped';
import type { Slot } from '@/lib/game/types';

describe('buildEquippedMap', () => {
  it('returns empty map for empty rows', () => {
    const result = buildEquippedMap([]);
    expect(result.size).toBe(0);
  });

  it('maps slot to item_id correctly', () => {
    const rows = [
      { slot: 'monitor' as Slot, item_id: 'uuid-monitor' },
      { slot: 'chair' as Slot,   item_id: 'uuid-chair'   },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('uuid-monitor');
    expect(result.get('chair')).toBe('uuid-chair');
    expect(result.size).toBe(2);
  });

  it('last row wins if duplicate slots exist', () => {
    const rows = [
      { slot: 'monitor' as Slot, item_id: 'uuid-old' },
      { slot: 'monitor' as Slot, item_id: 'uuid-new' },
    ];
    const result = buildEquippedMap(rows);
    expect(result.get('monitor')).toBe('uuid-new');
    expect(result.size).toBe(1);
  });
});
