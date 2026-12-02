import { Link, useSearchParams } from "react-router";
import { pages, projects, ui, type Category } from "../content/siteConfig";
import { widthSets } from "../lib/images";
import { fillTemplate } from "../lib/whatsapp";
import { Picture } from "../components/Picture";
import { ContactBlock } from "../components/ContactBlock";

const copy = pages.projects;
const categories: Category[] = ["residencial", "interiores"];

/** Ritmo de fachada: quatro vãos que se repetem, de tamanhos e alturas diferentes. */
const bays = [
  { cls: "md:col-span-7", ratio: "4 / 3" },
  { cls: "md:col-span-4 md:col-start-9 md:mt-32", ratio: "4 / 5" },
  { cls: "md:col-span-5 md:col-start-2", ratio: "4 / 5" },
  { cls: "md:col-span-6 md:col-start-7 md:mt-40", ratio: "3 / 2" },
];

export default function Projetos() {
  const [params, setParams] = useSearchParams();
  const raw = params.get("tipo");
  const active: Category | null = categories.includes(raw as Category) ? (raw as Category) : null;
  const list = active ? projects.filter((p) => p.category === active) : projects;
  const count = fillTemplate(list.length === 1 ? copy.count.one : copy.count.other, { n: String(list.length) });

  const select = (value: Category | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set("tipo", value);
    else next.delete("tipo");
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const options: { value: Category | null; label: string; n: number }[] = [
    { value: null, label: copy.filterAll, n: projects.length },
    ...categories.map((c) => ({ value: c, label: ui.categories[c], n: projects.filter((p) => p.category === c).length })),
  ];

  return (
    <>
      <section className="wrap pt-6 md:pt-10" aria-labelledby="titulo">
        <h1 id="titulo" className="display-1">
          {copy.title}
        </h1>
        <p className="lead mt-5 max-w-xl text-granito">{copy.lead}</p>

        <div className="mt-10 flex flex-col gap-4 border-t border-verde/20 pt-5 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <div role="group" aria-label={copy.filterLabel} className="-ml-3 flex flex-wrap">
            {options.map((option) => {
              const pressed = active === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => select(option.value)}
                  className={`label relative px-3 py-3 transition-[color] duration-150 ${
                    pressed ? "text-verde after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:bg-ocre" : "text-granito hover:text-verde"
                  }`}
                >
                  {option.label} <span className="tabular-nums text-granito">{option.n}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {count}
          </p>
        </div>
      </section>

      <section className="wrap mt-10 mb-28 md:mt-16 md:mb-40" aria-label={copy.title}>
        <ul className="grid-12 gap-y-14 md:gap-y-20">
          {list.map((project, i) => {
            const bay = bays[i % bays.length];
            return (
              <li key={project.slug} className={`col-span-12 ${bay.cls}`}>
                <Link to={`/projetos/${project.slug}`} className="project-link block">
                  <div className="overflow-hidden bg-sombra" style={{ aspectRatio: bay.ratio }}>
                    <Picture
                      photo={project.cover}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      widths={widthSets.large}
                      priority={i === 0}
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="display-3 project-name link-quiet">{project.title}</h2>
                    <span className="label shrink-0 text-granito">{ui.categories[project.category]}</span>
                  </div>
                  <p className="caption mt-1">
                    {project.place}, {project.city}, {project.year}
                  </p>
                  <p className="mt-2 max-w-md text-granito">{project.summary}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ContactBlock />
    </>
  );
}
