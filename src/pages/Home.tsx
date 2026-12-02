import { Link } from "react-router";
import { pages, photos, projects, ui, type Project } from "../content/siteConfig";
import { projectBySlug } from "../lib/projects";
import { widthSets } from "../lib/images";
import { Veneziana } from "../components/Veneziana";
import { Picture } from "../components/Picture";
import { ContactBlock } from "../components/ContactBlock";

const home = pages.home;

/** Posições dos projetos em destaque na grade: vãos de uma fachada, não três cartões iguais. */
const bays = [
  { cls: "md:col-span-5 md:col-start-1", ratio: "4 / 5" },
  { cls: "md:col-span-5 md:col-start-8 md:mt-40", ratio: "3 / 4" },
  { cls: "md:col-span-7 md:col-start-2 md:mt-8", ratio: "16 / 10" },
];

function FeaturedProject({ project, bay }: { project: Project; bay: (typeof bays)[number] }) {
  return (
    <li className={`col-span-12 ${bay.cls}`}>
      <Link to={`/projetos/${project.slug}`} className="project-link group block">
        {/* Chega 30% aberta: a obra sempre aparece pelas frestas, mesmo antes de rolar. */}
        <Veneziana
          photo={project.cover}
          ratio={bay.ratio}
          mobileRatio="4 / 5"
          initialOpen={0.3}
          sizes="(min-width: 768px) 50vw, 100vw"
          widths={widthSets.large}
        />
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="display-3 project-name link-quiet">{project.title}</h3>
          <span className="label shrink-0 text-granito">{ui.categories[project.category]}</span>
        </div>
        <p className="caption mt-1">
          {project.place}, {project.city}
        </p>
      </Link>
    </li>
  );
}

export default function Home() {
  const hero = projectBySlug(home.heroProject) ?? projects[0];
  const featured = home.featured.map((slug) => projectBySlug(slug)).filter((p): p is Project => !!p);

  return (
    <>
      {/* Abertura: o título é a verga, a foto é o vão, as lâminas são a veneziana. */}
      <section className="wrap pt-6 md:pt-10" aria-labelledby="titulo" data-fab-clear-md="">
        {/* No desktop largo, a frase de apoio fica ao lado do título: a foto e a legenda cabem na primeira tela. */}
        <div className="grid-12 gap-y-5 md:gap-y-6 lg:items-end">
          <h1 id="titulo" className="display-1 col-span-12 max-w-[15ch] md:max-w-[19ch] lg:col-span-9 lg:max-w-none">
            {home.title}
          </h1>
          <div className="col-span-12 max-w-md lg:col-span-3 lg:pb-1">
            <p className="lead lg:text-lg">{home.lead}</p>
            <Link to="/projetos" className="link label mt-3 inline-block py-1 text-base">
              {home.cta}
            </Link>
          </div>
        </div>
        <div className="mt-5 md:mt-8">
          <Veneziana
            photo={hero.cover}
            mobilePhoto={hero.coverMobile}
            ratio="12 / 5"
            mobileRatio="4 / 5"
            initialOpen={0.72}
            priority
            sizes="(min-width: 1440px) 1328px, 100vw"
            widths={widthSets.hero}
            className="lg:max-h-[calc(100svh-22rem)]"
          />
          <Link
            to={`/projetos/${hero.slug}`}
            className="project-link mt-3 flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-6"
          >
            <span className="display-3 project-name link-quiet">{hero.title}</span>
            <span className="caption">
              {hero.place}, {hero.city}, {hero.year}
            </span>
          </Link>
        </div>
      </section>

      {/* Projetos em destaque */}
      <section className="wrap mt-24 md:mt-40" aria-labelledby="destaques">
        <div className="flex items-baseline justify-between gap-6 border-t border-verde/20 pt-6" data-reveal="">
          <h2 id="destaques" className="display-2">
            {home.featuredTitle}
          </h2>
          <Link to="/projetos" className="link label py-1">
            {home.featuredLink}
          </Link>
        </div>
        <ul className="grid-12 mt-10 gap-y-14 md:mt-16 md:gap-y-0">
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} bay={bays[i % bays.length]} />
          ))}
        </ul>
      </section>

      {/* Abordagem: uma parede de cal com uma frase e a luz filtrada ao lado. */}
      <section className="wrap grid-12 mt-28 gap-y-10 md:mt-44" aria-labelledby="abordagem">
        <div className="col-span-12 md:col-span-6 md:self-center" data-reveal="">
          <h2 id="abordagem" className="display-2">
            {home.approachTitle}
          </h2>
          <p className="lead mt-6 max-w-[48ch] text-granito">{home.approachText}</p>
          <Link to="/escritorio" className="link label mt-6 inline-block py-1 text-base">
            {home.approachLink}
          </Link>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9" data-reveal="">
          <div className="overflow-hidden bg-sombra" style={{ aspectRatio: "4 / 5" }}>
            <Picture photo={photos.palmShadow} sizes="(min-width: 768px) 30vw, 100vw" widths={widthSets.medium} />
          </div>
        </div>
      </section>

      {/* Processo resumido: uma frase e o caminho para a página completa. */}
      <section className="wrap mt-28 mb-28 md:mt-40 md:mb-40" aria-labelledby="processo">
        <div className="grid-12 gap-y-6 border-t border-verde/20 pt-6" data-reveal="">
          <h2 id="processo" className="display-2 col-span-12 md:col-span-5">
            {home.processTitle}
          </h2>
          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-2">
            <p className="lead max-w-[46ch]">{home.processText}</p>
            <Link to="/processo" className="link label mt-5 inline-block py-1 text-base">
              {home.processLink}
            </Link>
          </div>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
