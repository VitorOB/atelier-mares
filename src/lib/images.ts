/**
 * URLs de imagem em tamanho certo e em WebP.
 * Fotos do Unsplash recebem largura, qualidade e formato pela URL.
 * Fotos locais (ex.: "/fotos/casa.webp") são usadas como estão.
 */
const isUnsplash = (src: string) => src.includes("images.unsplash.com");

export function imageUrl(src: string, width: number, quality = 68): string {
  if (!isUnsplash(src)) return src;
  return `${src}?w=${width}&q=${quality}&fm=webp&fit=max`;
}

/** Versão JPG recortada em 1200x630, usada no Open Graph (melhor compatibilidade). */
export function ogImageUrl(src: string): string {
  if (!isUnsplash(src)) return src;
  return `${src}?w=1200&h=630&fit=crop&q=75&fm=jpg`;
}

export function imageSrcSet(src: string, widths: number[], quality = 68): string | undefined {
  if (!isUnsplash(src)) return undefined;
  return widths.map((w) => `${imageUrl(src, w, quality)} ${w}w`).join(", ");
}

/** Larguras geradas em cada contexto. */
export const widthSets = {
  hero: [640, 960, 1280, 1600, 2048],
  large: [640, 960, 1280, 1600],
  medium: [480, 720, 960, 1200],
  small: [400, 600, 800],
};
