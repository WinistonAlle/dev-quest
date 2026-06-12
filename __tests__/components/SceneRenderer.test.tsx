import { render } from '@testing-library/react-native';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import type { Slot } from '@/lib/game/types';

jest.mock('@/lib/hooks/useWeather', () => ({
  useWeather: () => ({ weather: 'clear', loading: false }),
}));

describe('SceneRenderer', () => {
  it('renderiza fallback (asset_key em texto) para item sem sprite', async () => {
    const equipped = new Map<Slot, string>([['desk', 'desk_basic']]);
    const { getByText } = await render(<SceneRenderer equippedMap={equipped} />);
    expect(getByText('desk_basic')).toBeTruthy();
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
