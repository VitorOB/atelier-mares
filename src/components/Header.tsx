import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { business, nav, ui } from "../content/siteConfig";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `label relative py-2 transition-[color] duration-150 ${
    isActive
      ? "text-verde after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-ocre"
      : "text-granito hover:text-verde"
  }`;

export function Header() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  // Fecha o menu ao trocar de página.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <header className="wrap flex h-14 items-center justify-between md:h-18">
      <Link to="/" className="wordmark py-2" aria-label={ui.homeLabel}>
        {business.shortName}
      </Link>

      <nav aria-label={ui.menuTitle} className="hidden md:block">
        <ul className="flex items-center gap-8 lg:gap-10">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className={navClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="label -mr-3 px-3 py-3 md:hidden"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {ui.menuOpen}
      </button>

      <dialog ref={dialogRef} className="menu on-verde md:hidden" aria-label={ui.menuTitle}>
        <div className="wrap flex h-14 items-center justify-between">
          <Link to="/" className="wordmark py-2" aria-label={ui.homeLabel}>
            {business.shortName}
          </Link>
          <button type="button" className="label -mr-3 px-3 py-3" onClick={() => dialogRef.current?.close()}>
            {ui.menuClose}
          </button>
        </div>
        <nav aria-label={ui.menuTitle} className="wrap pt-10">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.to} className="border-t border-cal/20 last:border-b">
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `display-2 block py-5 ${isActive ? "text-ocre-claro" : "text-cal"}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
