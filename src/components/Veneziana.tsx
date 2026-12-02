import { useEffect, useRef, type CSSProperties } from "react";
import type { Photo } from "../content/siteConfig";
import { isFullMotion, loadScrollKit } from "../lib/motion";
import { Picture } from "./Picture";

const SLATS = 12; // no celular o CSS esconde metade: 6 lâminas mais altas

interface VenezianaProps {
  photo: Photo;
  mobilePhoto?: Photo;
  /** Proporção no desktop e no celular, ex.: "16 / 7" e "4 / 5" */
  ratio: string;
  mobileRatio?: string;
  /**
   * Quanto já chega aberta (0 a 1). Fotos da primeira tela usam 0.72:
   * a casa já aparece pelas frestas sem rolar. As demais chegam 30% abertas.
   */
  initialOpen?: number;
  priority?: boolean;
  sizes: string;
  widths?: number[];
  className?: string;
}

/**
 * Efeito de assinatura: lâminas de veneziana por cima da foto que se abrem
 * com a rolagem (GSAP ScrollTrigger, só transform). A foto está sempre no HTML;
 * as lâminas são decorativas (aria-hidden) e só existem no modo completo.
 */
export function Veneziana({
  photo,
  mobilePhoto,
  ratio,
  mobileRatio = ratio,
  initialOpen = 0,
  priority = false,
  sizes,
  widths,
  className = "",
}: VenezianaProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slatsRef = useRef<HTMLDivElement>(null);
  const closed = 1 - initialOpen;

  useEffect(() => {
    const root = rootRef.current;
    const slats = slatsRef.current;
    if (!root || !slats || !isFullMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    loadScrollKit()
      .then(({ gsap }) => {
        if (cancelled) return;
        const ctx = gsap.context(() => {
          const items = gsap.utils.toArray<HTMLElement>(".vn-slat", slats);
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              // Na primeira tela a animação começa do topo da página (sem salto ao carregar).
              start: priority ? "clamp(top bottom)" : "top bottom",
              end: priority ? "bottom 55%" : "center 60%",
              scrub: 0.6,
            },
          });
          tl.fromTo(items, { scaleY: closed }, { scaleY: 0, ease: "power1.inOut", duration: 1, stagger: { each: 0.07 } });
          // Depois de aberta, a veneziana fica aberta: subir a página não cobre a foto de novo.
          tl.eventCallback("onComplete", () => tl.scrollTrigger?.kill(false));
        }, root);
        revert = () => ctx.revert();
      })
      .catch(() => {
        // Sem GSAP (rede caiu, bloqueador): as lâminas abrem sozinhas e a foto fica livre.
        slats.classList.add("is-open");
      });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [closed, priority]);

  const style = { "--ar": ratio, "--ar-m": mobileRatio } as CSSProperties;

  return (
    <div ref={rootRef} className={`vn w-full aspect-(--ar-m) md:aspect-(--ar) ${className}`} style={style} data-fade={priority ? undefined : ""}>
      <Picture photo={photo} mobilePhoto={mobilePhoto} sizes={sizes} widths={widths} priority={priority} className="block h-full w-full" />
      <div ref={slatsRef} className="vn-slats" aria-hidden="true">
        {Array.from({ length: SLATS }, (_, i) => (
          <div key={i} className="vn-slat" style={{ transform: `scaleY(${closed})` }} />
        ))}
      </div>
    </div>
  );
}
