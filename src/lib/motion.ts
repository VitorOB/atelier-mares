/**
 * Movimento carregado sob demanda: GSAP, ScrollTrigger e Lenis só baixam depois
 * da primeira pintura e só quando o aparelho está no modo completo.
 *
 * O modo é decidido por um script no index.html, antes de desenhar a página:
 *  - "motion-full": veneziana com lâminas e rolagem ligada à animação;
 *  - "motion-lite": movimento reduzido, aparelho fraco ou economia de dados.
 *    Sem lâminas: a foto só esmaece ao entrar na tela.
 */
import type Lenis from "lenis";

type ScrollKit = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let kit: Promise<ScrollKit> | null = null;
let lenis: Lenis | null = null;

export const isFullMotion = () =>
  typeof document !== "undefined" && document.documentElement.classList.contains("motion-full");

export function loadScrollKit(): Promise<ScrollKit> {
  if (!kit) {
    kit = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
      g.gsap.registerPlugin(st.ScrollTrigger);
      // Fontes chegam depois do primeiro cálculo e mudam a altura do texto.
      document.fonts?.ready.then(() => st.ScrollTrigger.refresh());
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
    });
  }
  return kit;
}

/** Rolagem suave só com mouse (desktop) e no modo completo. No toque, a rolagem nativa é melhor. */
export async function startSmoothScroll(): Promise<void> {
  if (lenis || !isFullMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), loadScrollKit()]);
  lenis = new LenisCtor({ lerp: 0.12, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** Volta ao topo ao trocar de página (com ou sem rolagem suave). */
export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToElement(el: HTMLElement): void {
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView();
}
