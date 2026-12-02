import { Link, useParams } from "react-router";
import { demo, pages, ui, whatsappMessages, type Photo, type Project } from "../content/siteConfig";
import { isLandscape, nextProject, projectBySlug } from "../lib/projects";
import { widthSets } from "../lib/images";
import { fillTemplate } from "../lib/whatsapp";
import { Veneziana } from "../components/Veneziana";
import { Picture } from "../components/Picture";
import { ContactBlock } from "../components/ContactBlock";
import NotFound from "./NotFound";

const copy = pages.project;

/**
 * Posição de cada foto na galeria: horizontais ocupam a largura toda;
 * verticais andam em pares desencontrados, como janelas de uma fachada;
 * uma vertical sozinha fica deslocada do centro.
 */
function galleryLayout(photos: Photo[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < photos.length; i++) {
    if (isLandscape(photos[i])) {
      out.push("md:col-span-12");
    } else if (i + 1 < photos.length && !isLandscape(photos[i + 1])) {
      out.push("md:col-span-5 md:col-start-2", "md:col-span-5 md:col-start-8 md:mt-32");
      i++;
    } else {
      out.push(out.length % 2 ? "md:col-span-6 md:col-start-2" : "md:col-span-6 md:col-start-6");
    }
  }
  return out;
}

function Facts({ project }: { project: Project }) {
  const credits = [...new Set([project.cover, ...project.gallery].map((p) => p.credit).filter(Boolean))];
  const rows: [string, string][] = [
    [copy.facts.place, `${project.place}, ${project.city}`],
    [copy.facts.year, project.year],
    [copy.facts.area, project.area],
    [copy.facts.category, ui.categories[project.category]],
    [copy.facts.scope, project.scope],
    [copy.facts.status, project.status],
  ];
  if (credits.length) rows.push([copy.facts.credits, `${credits.join(", ")} / Unsplash`]);
  return (
    <div>
      <h2 className="label text-granito">{copy.factsTitle}</h2>
      <dl className="mt-4 border-t border-verde/20">
        {rows.map(([term, value]) => (
          <div key={term} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-verde/20 py-3">
            <dt className="label pt-0.5 text-granito">{term}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {demo.showNotice && <p className="caption mt-3">{demo.projectNote}</p>}
    </div>
  );
}

export default function Projeto() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  if (!project) return <NotFound />;

  const next = nextProject(project);
  const wide = isLandscape(project.cover);
  const layout = galleryLayout(project.gallery);
  const message = fillTemplate(whatsappMessages.project, { projeto: project.title });

  const heading = (
    <>
      <h1 id="titulo" className="display-1">
        {project.title}
      </h1>
      <p className="lead mt-4 max-w-xl text-granito md:mt-6">{project.summary}</p>
      <Link to="/projetos" className="link label mt-5 inline-block py-1 text-base md:mt-7">
        {copy.backLink}
      </Link>
    </>
  );

  return (
    <article aria-labelledby="titulo">
      {/* Topo: capa com veneziana já 72% aberta. Capa horizontal ocupa a largura; vertical fica ao lado do título. */}
      {wide ? (
        <header className="wrap pt-6 md:pt-10">
          <div className="max-w-5xl">{heading}</div>
          <Veneziana
            photo={project.cover}
            mobilePhoto={project.coverMobile}
            ratio="16 / 7"
            mobileRatio="4 / 5"
            initialOpen={0.72}
            priority
            sizes="(min-width: 1440px) 1328px, 100vw"
            widths={widthSets.hero}
            className="mt-8 md:mt-12"
          />
        </header>
      ) : (
        <header className="wrap grid-12 gap-y-8 pt-6 md:pt-10">
          <div className="col-span-12 md:order-2 md:col-span-5 md:col-start-8 md:self-center">{heading}</div>
          <Veneziana
            photo={project.cover}
            mobilePhoto={project.coverMobile}
            ratio="4 / 5"
            initialOpen={0.72}
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            widths={widthSets.large}
            className="col-span-12 md:order-1 md:col-span-6 md:max-h-[calc(100svh-8rem)]"
          />
        </header>
      )}

      {/* Texto e ficha técnica */}
      <section className="wrap grid-12 mt-16 gap-y-12 md:mt-28" data-reveal="">
        <div className="col-span-12 md:col-span-4">
          <Facts project={project} />
        </div>
        <div className="prose-mares col-span-12 max-w-[64ch] md:col-span-6 md:col-start-6 md:text-lg">
          {project.text.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Galeria */}
      <section className="wrap mt-20 md:mt-32" aria-label={copy.galleryTitle}>
        <ul className="grid-12 gap-y-6 md:gap-y-10">
          {project.gallery.map((photo, i) => (
            <li key={photo.src} className={`col-span-12 ${layout[i]}`}>
              <div className="overflow-hidden bg-sombra" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} data-reveal="">
                <Picture
                  photo={photo}
                  sizes={isLandscape(photo) ? "(min-width: 1440px) 1328px, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                  widths={isLandscape(photo) ? widthSets.hero : widthSets.large}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Próximo projeto */}
      <nav className="wrap mt-24 mb-28 md:mt-36 md:mb-40" aria-label={copy.nextLabel}>
        <Link to={`/projetos/${next.slug}`} className="project-link grid-12 items-end gap-y-6 border-t border-verde/20 pt-6">
          <span className="col-span-12 md:col-span-8">
            <span className="display-1 project-name link-quiet block">{next.title}</span>
            <span className="caption mt-3 flex flex-wrap gap-x-6 gap-y-1">
              <span>
                {next.place}, {next.city}
              </span>
              <span className="label text-verde">{copy.nextLabel}</span>
            </span>
          </span>
          <span className="col-span-6 block overflow-hidden bg-sombra md:col-span-3 md:col-start-10" style={{ aspectRatio: "4 / 5" }}>
            <Picture photo={next.cover} sizes="(min-width: 768px) 22vw, 50vw" widths={widthSets.small} decorative />
          </span>
        </Link>
      </nav>

      <ContactBlock message={message} />
    </article>
  );
}
