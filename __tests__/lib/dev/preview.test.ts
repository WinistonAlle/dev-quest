/**
 * A sessão de preview começa DESLIGADA — é isso que faz a raiz cair na landing
 * e a tela de login ficar alcançável. Se voltar a nascer ligada, os guards de
 * rota redirecionam pra /home e o fluxo de entrada some do dev.
 */

function loadPreview(enabled: boolean) {
  let mod!: typeof import('@/lib/dev/preview');
  jest.isolateModules(() => {
    process.env.EXPO_PUBLIC_PREVIEW = enabled ? '1' : '0';
    mod = require('@/lib/dev/preview');
  });
  return mod;
}

describe('sessão de preview', () => {
  const original = process.env.EXPO_PUBLIC_PREVIEW;
  afterEach(() => {
    process.env.EXPO_PUBLIC_PREVIEW = original;
  });

  it('começa desligada mesmo com o modo preview ativo', () => {
    const { PREVIEW, isPreviewSessionActive } = loadPreview(true);
    expect(PREVIEW).toBe(true);
    expect(isPreviewSessionActive()).toBe(false);
  });

  it('liga no start e desliga no end', () => {
    const p = loadPreview(true);
    p.startPreviewSession();
    expect(p.isPreviewSessionActive()).toBe(true);
    p.endPreviewSession();
    expect(p.isPreviewSessionActive()).toBe(false);
  });

  it('avisa os inscritos em cada transição, e só nas transições', () => {
    const p = loadPreview(true);
    const fn = jest.fn();
    const unsubscribe = p.subscribePreviewSession(fn);

    p.startPreviewSession();
    expect(fn).toHaveBeenCalledTimes(1);

    p.startPreviewSession(); // já ligada: não é transição
    expect(fn).toHaveBeenCalledTimes(1);

    p.endPreviewSession();
    expect(fn).toHaveBeenCalledTimes(2);

    unsubscribe();
    p.startPreviewSession();
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('fora do modo preview, start não liga nada (não vira bypass de login)', () => {
    const p = loadPreview(false);
    expect(p.PREVIEW).toBe(false);
    p.startPreviewSession();
    expect(p.isPreviewSessionActive()).toBe(false);
  });
});
