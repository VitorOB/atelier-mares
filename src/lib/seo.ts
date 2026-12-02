import { business, nav, pages, projects, site, type PageSeo, type Photo, type Project } from "../content/siteConfig";
import { imageSrcSet, imageUrl, ogImageUrl, widthSets } from "./images";
import { isFilled } from "./text";

/* ───────────── Rotas ───────────── */

export interface RouteInfo {
  path: string;
  seo: PageSeo;
  /** Nome curto para a trilha (breadcrumb) */
  label: string;
  /** Foto principal da página: começa a baixar antes do CSS e do JS */
  lcp?: { desktop: Photo; mobile?: Photo };
  project?: Project;
  index: boolean;
}

const label = (to: string) => nav.find((item) => item.to === to)?.label ?? "";
const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
const heroProject = projectBySlug(pages.home.heroProject) ?? projects[0];

export const routes: RouteInfo[] = [
  {
    path: "/",
    seo: pages.home.seo,
    label: business.shortName,
    lcp: { desktop: heroProject.cover, mobile: heroProject.coverMobile },
    index: true,
  },
  { path: "/projetos", seo: pages.projects.seo, label: label("/projetos"), index: true },
  ...projects.map<RouteInfo>((project) => ({
    path: `/projetos/${project.slug}`,
    seo: { title: `${project.title} | ${business.name}`, description: project.seoDescription, ogImage: project.cover },
    label: project.title,
    lcp: { desktop: project.cover, mobile: project.coverMobile },
    project,
    index: true,
  })),
  { path: "/escritorio", seo: pages.studio.seo, label: label("/escritorio"), index: true },
  { path: "/processo", seo: pages.process.seo, label: label("/processo"), index: true },
  { path: "/contato", seo: pages.contact.seo, label: label("/contato"), index: true },
];

export const notFoundRoute: RouteInfo = {
  path: "/404",
  seo: pages.notFound.seo,
  label: pages.notFound.title,
  index: false,
};

export function findRoute(pathname: string): RouteInfo {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((route) => route.path === clean) ?? notFoundRoute;
}

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

/* ───────────── JSON-LD ───────────── */

const orgId = `${site.url}/#escritorio`;
const websiteId = `${site.url}/#site`;

function orgNode(): Record<string, unknown> {
  const node: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": orgId,
    name: business.name,
    description: business.description,
    url: absoluteUrl("/"),
    image: ogImageUrl(heroProject.cover.src),
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.state,
      addressCountry: "BR",
    },
    areaServed: { "@type": "State", name: "Santa Catarina" },
  };
  const digits = business.whatsapp.replace(/\D/g, "");
  if (digits) node.telephone = `+${digits}`;
  if (isFilled(business.email)) node.email = business.email;
  if (isFilled(business.instagram)) node.sameAs = [business.instagram];
  return node;
}

function breadcrumbNode(route: RouteInfo): Record<string, unknown> {
  const items = [{ name: business.shortName, path: "/" }];
  if (route.project) items.push({ name: label("/projetos"), path: "/projetos" });
  items.push({ name: route.label, path: route.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function jsonLd(route: RouteInfo): string {
  const url = absoluteUrl(route.path);
  const graph: Record<string, unknown>[] = [
    { "@type": "WebSite", "@id": websiteId, url: absoluteUrl("/"), name: business.name, inLanguage: site.lang, publisher: { "@id": orgId } },
    orgNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#pagina`,
      url,
      name: route.seo.title,
      description: route.seo.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId },
      inLanguage: site.lang,
    },
  ];
  if (route.project) {
    const p = route.project;
    graph.push({
      "@type": "CreativeWork",
      "@id": `${url}#projeto`,
      name: p.title,
      description: p.summary,
      dateCreated: p.year,
      locationCreated: { "@type": "Place", name: `${p.place}, ${p.city}` },
      creator: { "@id": orgId },
      image: [p.cover, ...p.gallery].map((photo) => ogImageUrl(photo.src)),
    });
  }
  if (route.path !== "/" && route.index) graph.push(breadcrumbNode(route));
  // "<" escapado: nada no conteúdo consegue fechar a tag <script>.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

/* ───────────── <head> ───────────── */

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

interface HeadData {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogImage: string;
  ogImageAlt: string;
}

function headData(route: RouteInfo): HeadData {
  return {
    title: route.seo.title,
    description: route.seo.description,
    canonical: absoluteUrl(route.path),
    robots: route.index ? "index, follow, max-image-preview:large" : "noindex, follow",
    ogImage: ogImageUrl(route.seo.ogImage.src),
    ogImageAlt: route.seo.ogImage.alt,
  };
}

/** Pré-carrega a foto principal, com a versão de celular quando existe. */
function preloadTags(route: RouteInfo): string[] {
  if (!route.lcp) return [];
  const { desktop, mobile } = route.lcp;
  const tag = (photo: Photo, media?: string) =>
    `<link rel="preload" as="image" type="image/webp" href="${escapeHtml(imageUrl(photo.src, 1280))}" imagesrcset="${escapeHtml(
      imageSrcSet(photo.src, widthSets.hero) ?? "",
    )}" imagesizes="100vw"${media ? ` media="${media}"` : ""} fetchpriority="high" />`;
  if (!mobile) return [tag(desktop)];
  return [tag(mobile, "(max-width: 767px)"), tag(desktop, "(min-width: 768px)")];
}

/** Tags do <head> em HTML, usadas na pré-renderização. */
export function headTags(route: RouteInfo): string {
  const data = headData(route);
  const tags = [
    `<title>${escapeHtml(data.title)}</title>`,
    `<meta name="description" content="${escapeHtml(data.description)}" />`,
    `<meta name="robots" content="${data.robots}" />`,
    route.index ? `<link rel="canonical" href="${data.canonical}" />` : "",
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(data.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(data.description)}" />`,
    `<meta property="og:url" content="${data.canonical}" />`,
    `<meta property="og:image" content="${escapeHtml(data.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(data.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...preloadTags(route),
  ];
  return tags.filter(Boolean).join("\n    ");
}

/** Atualiza o <head> ao navegar entre páginas no navegador. */
export function applyHead(route: RouteInfo): void {
  const data = headData(route);
  document.title = data.title;

  const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = content;
  };
  setMeta('meta[name="description"]', "name", "description", data.description);
  setMeta('meta[name="robots"]', "name", "robots", data.robots);
  setMeta('meta[property="og:title"]', "property", "og:title", data.title);
  setMeta('meta[property="og:description"]', "property", "og:description", data.description);
  setMeta('meta[property="og:url"]', "property", "og:url", data.canonical);
  setMeta('meta[property="og:image"]', "property", "og:image", data.ogImage);
  setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", data.ogImageAlt);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (route.index) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = data.canonical;
  } else {
    canonical?.remove();
  }

  const ld = document.getElementById("json-ld");
  if (ld) ld.textContent = jsonLd(route);
}
