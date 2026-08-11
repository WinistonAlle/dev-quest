// O modelo do notebook holográfico vive em public/holo-laptop.js porque a
// landing (HTML estático, fora do bundle) precisa carregá-lo por URL. O app o
// importa do mesmo arquivo para não manter duas cópias que divergem.
declare module '@/public/holo-laptop.js' {
  import type { Group, Material, Vector3 } from 'three';

  export interface HoloPalette { edge: number; ui: number; accent: number }
  export const PALETTES: Record<'cyan' | 'blue' | 'violet', HoloPalette>;

  export interface HoloLaptop {
    group: Group;
    inner: Group;
    materials: Material[];
    /** cantos da tela em coordenadas de mundo: [topo-esq, topo-dir, base-dir, base-esq] */
    screenQuad(): Vector3[];
    /** `idle` (0…1) amortece respiração/bob; o pulso e a scan line continuam */
    update(elapsed: number, idle?: number): void;
    setPalette(next: string | HoloPalette): void;
    dispose(): void;
  }

  export function createHoloLaptop(opts?: {
    palette?: string;
    colors?: HoloPalette;
  }): HoloLaptop;
}
