import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Botão fixo e discreto de WhatsApp. Some na página de contato (o formulário faz esse papel)
 * e enquanto o bloco verde de contato ou o rodapé estão na tela, onde o WhatsApp já aparece.
 * No desktop, também espera a abertura da página inicial sair da tela, para não encostar na foto.
 */
export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const targets = Array.from(document.querySelectorAll(wide ? "[data-contact-zone], [data-fab-clear-md]" : "[data-contact-zone]"));
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCovered(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setCovered(false);
    };
  }, [pathname]);

  if (pathname.startsWith("/contato")) return null;
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsappFloating}
      title={ui.whatsappFloating}
      tabIndex={covered ? -1 : undefined}
      aria-hidden={covered ? true : undefined}
      className={`btn btn-dark fixed z-40 !min-h-0 !p-0 h-13 w-13 shadow-[0_0_0_1px_rgb(237_239_236/0.6)] transition-[opacity,transform] duration-200 ${
        covered ? "pointer-events-none translate-y-2 opacity-0" : ""
      }`}
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
