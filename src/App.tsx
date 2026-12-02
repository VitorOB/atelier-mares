import { useEffect, useRef, useState } from "react";
import { Outlet, Route, Routes, useLocation } from "react-router";
import { ui } from "./content/siteConfig";
import { applyHead, findRoute } from "./lib/seo";
import { scrollToElement, scrollToTop, startSmoothScroll } from "./lib/motion";
import { useReveal } from "./hooks/useReveal";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import Projetos from "./pages/Projetos";
import Projeto from "./pages/Projeto";
import Escritorio from "./pages/Escritorio";
import Processo from "./pages/Processo";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

function Layout() {
  const { pathname, hash } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const [navigated, setNavigated] = useState(false);

  useReveal(pathname);

  useEffect(() => {
    // Rolagem suave só depois da primeira pintura (e só no desktop, no modo completo).
    const id = window.setTimeout(() => void startSmoothScroll(), 300);
    return () => window.clearTimeout(id);
  }, []);

  // Ao trocar de página: título/descrição/canonical/JSON-LD, rolagem e foco.
  useEffect(() => {
    applyHead(findRoute(pathname));
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setNavigated(true);
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) scrollToElement(target);
    else scrollToTop();
    // Leitores de tela começam a nova página pelo conteúdo principal.
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#conteudo"
        className="label fixed top-3 left-4 z-[70] -translate-y-24 bg-verde px-4 py-3 text-cal transition-transform focus:translate-y-0"
      >
        {ui.skipToContent}
      </a>
      <Header />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <div key={pathname} className={navigated ? "page-enter" : undefined}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projetos" element={<Projetos />} />
        <Route path="projetos/:slug" element={<Projeto />} />
        <Route path="escritorio" element={<Escritorio />} />
        <Route path="processo" element={<Processo />} />
        <Route path="contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
