import type { CSSProperties } from "react";
import type { Photo } from "../content/siteConfig";
import { imageSrcSet, imageUrl, widthSets } from "../lib/images";

interface PictureProps {
  photo: Photo;
  /** Foto alternativa para celular (até 767px), ex.: versão em pé */
  mobilePhoto?: Photo;
  /** Valor do atributo sizes, ex.: "(min-width: 768px) 50vw, 100vw" */
  sizes: string;
  widths?: number[];
  /** Foto do topo: carrega já, sem lazy loading */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Foto repetida ao lado de um texto que já diz o mesmo: alt vazio */
  decorative?: boolean;
  style?: CSSProperties;
}

/** Foto com srcset em WebP, lazy loading e dimensões declaradas. */
export function Picture({ photo, mobilePhoto, sizes, widths = widthSets.medium, priority = false, className = "", imgClassName = "", style, decorative = false }: PictureProps) {
  const middle = widths[Math.floor(widths.length / 2)];
  return (
    <picture className={className} style={style}>
      {mobilePhoto && <source media="(max-width: 767px)" srcSet={imageSrcSet(mobilePhoto.src, widths)} sizes="100vw" />}
      <img
        src={imageUrl(photo.src, middle)}
        srcSet={imageSrcSet(photo.src, widths)}
        sizes={sizes}
        alt={decorative ? "" : photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        draggable={false}
        className={`block h-full w-full object-cover ${imgClassName}`}
      />
    </picture>
  );
}
