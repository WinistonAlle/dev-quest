import { render } from '@testing-library/react-native';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import type { Slot } from '@/lib/game/types';

jest.mock('@/lib/hooks/useWeather', () => ({
  useWeather: () => ({ weather: 'clear', loading: false }),
}));

describe('SceneRenderer', () => {
  it('integra com buildEquippedMap (asset_key, não item_id)', async () => {
    const { buildEquippedMap } = require('@/lib/hooks/useEquipped');
    const map = buildEquippedMap([{ slot: 'chair', items: { asset_key: 'chair_gamer' } }]);
    const { queryByText } = await render(<SceneRenderer equippedMap={map} />);
    // chair_gamer tem sprite registrado → não deve cair no fallback de texto
    expect(queryByText('chair_gamer')).toBeNull();
  });

  it('renderiza fallback (asset_key em texto) para item sem sprite', async () => {
    // desk_standing (Lote 3) ainda não foi gerado → cai no fallback de texto
    const equipped = new Map<Slot, string>([['desk', 'desk_standing']]);
    const { getByText } = await render(<SceneRenderer equippedMap={equipped} />);
    expect(getByText('desk_standing')).toBeTruthy();
  });

  it('NÃO renderiza texto de fallback para item com sprite registrado', async () => {
    const equipped = new Map<Slot, string>([['chair', 'chair_gamer']]);
    const { queryByText } = await render(<SceneRenderer equippedMap={equipped} />);
    expect(queryByText('chair_gamer')).toBeNull();
  });

  it('mostra placeholder com mapa vazio', async () => {
    const { getByText } = await render(<SceneRenderer equippedMap={new Map()} />);
    expect(getByText('IR A LOJA')).toBeTruthy();
  });
});
