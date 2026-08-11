import { render } from '@testing-library/react-native';
import { Image } from 'react-native';
import { SceneRenderer } from '@/components/scene/SceneRenderer';
import { getSprite, BASE_SPRITES } from '@/lib/game/spriteAssets';
import type { Slot } from '@/lib/game/types';

jest.mock('@/lib/hooks/useWeather', () => ({
  useWeather: () => ({ weather: 'clear', loading: false }),
}));

// Regressão: Image.resolveAssetSource é API só do RN nativo — no react-native-web
// ela é undefined, e a cena quebrava inteira ("is not a function") ao montar
// qualquer sprite. O bug ficou escondido porque o jest-expo mocka o RN nativo,
// onde a função existe, e porque sem sessão o equippedMap vinha vazio.
describe('SceneRenderer sem Image.resolveAssetSource (como no web)', () => {
  const original = (Image as unknown as Record<string, unknown>).resolveAssetSource;

  beforeAll(() => { delete (Image as unknown as Record<string, unknown>).resolveAssetSource; });
  afterAll(() => { (Image as unknown as Record<string, unknown>).resolveAssetSource = original; });

  it('renderiza a cena com sprites equipados', async () => {
    const equipped = new Map<Slot, string>([
      ['chair', 'chair_gamer'],
      ['desk', 'desk_basic'],
      ['monitor', 'monitor_crt'],
    ]);
    const { queryByText } = await render(<SceneRenderer equippedMap={equipped} />);
    // nenhum caiu no fallback de texto → todos foram posicionados
    expect(queryByText('chair_gamer')).toBeNull();
    expect(queryByText('desk_basic')).toBeNull();
    expect(queryByText('monitor_crt')).toBeNull();
  });
});

describe('registro de sprites', () => {
  it('todo sprite traz as dimensões do PNG, que é de onde sai o aspecto', () => {
    const keys = ['chair_simple', 'chair_gamer', 'desk_basic', 'monitor_crt',
      'keyboard_membrane', 'periph_simple_mouse', 'env_messy', 'window_round'];
    for (const k of keys) {
      const s = getSprite(k);
      expect(s).not.toBeNull();
      expect(s!.w).toBeGreaterThan(0);
      expect(s!.h).toBeGreaterThan(0);
    }
    expect(BASE_SPRITES.room!.w).toBeGreaterThan(0);
    expect(BASE_SPRITES.character!.h).toBeGreaterThan(0);
  });
});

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
