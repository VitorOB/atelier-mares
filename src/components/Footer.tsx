import { Link } from "react-router";
import { business, credits, demo, nav, ui } from "../content/siteConfig";
import { isFilled } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-verde bg-verde text-cal" data-contact-zone="">
      <div className="wrap">
        <div className="grid-12 gap-y-10 border-t border-cal/20 pt-12 pb-10">
          <div className="col-span-12 md:col-span-5">
            <Link to="/" className="wordmark inline-block py-1" aria-label={ui.homeLabel}>
              {business.shortName}
            </Link>
            <p className="mt-4 max-w-sm text-musgo">{business.region}</p>
          </div>

          <nav aria-label={ui.footerNavTitle} className="col-span-6 md:col-span-3 md:col-start-7">
            <h2 className="label text-musgo">{ui.footerNavTitle}</h2>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-quiet">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 md:col-span-3">
            <h2 className="label text-musgo">{ui.footerContactTitle}</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-quiet">
                  {ui.whatsappLink}
                </a>
              </li>
              {isFilled(business.email) && (
                <li>
                  <a href={`mailto:${business.email}`} className="link-quiet break-all">
                    {business.email}
                  </a>
                </li>
              )}
              {isFilled(business.instagram) && (
                <li>
                  <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="link-quiet">
                    {isFilled(business.instagramHandle) ? business.instagramHandle : ui.instagramLabel}
                  </a>
                </li>
              )}
              <li className="text-musgo">
                {business.city}, {business.state}
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col gap-3 border-t border-cal/20 pt-6 pr-16 text-sm text-musgo md:flex-row md:items-baseline md:justify-between"
          style={{ paddingBottom: "max(1.75rem, calc(env(safe-area-inset-bottom) + 1rem))" }}
        >
          <p>
            © {year} {ui.rights}
          </p>
          {demo.showNotice && <p className="md:max-w-md md:text-center">{demo.notice}</p>}
          <p>
            <a href={credits.url} target="_blank" rel="noopener" className="link text-cal">
              {credits.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
