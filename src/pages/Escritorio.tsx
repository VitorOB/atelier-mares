import { demo, pages, photos, principles, team } from "../content/siteConfig";
import { widthSets } from "../lib/images";
import { Picture } from "../components/Picture";
import { ContactBlock } from "../components/ContactBlock";

const copy = pages.studio;

export default function Escritorio() {
  return (
    <>
      <section className="wrap grid-12 gap-y-10 pt-6 md:pt-10" aria-labelledby="titulo">
        <div className="col-span-12 md:col-span-7">
          <h1 id="titulo" className="display-1">
            {copy.title}
          </h1>
          <div className="prose-mares lead mt-8 max-w-[60ch] md:mt-12">
            {copy.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9 md:pt-3">
          <div className="overflow-hidden bg-sombra" style={{ aspectRatio: "4 / 5" }}>
            <Picture photo={photos.studioLight} sizes="(min-width: 768px) 30vw, 100vw" widths={widthSets.medium} priority />
          </div>
        </div>
      </section>

      <section className="wrap grid-12 mt-24 gap-y-12 md:mt-40" aria-labelledby="abordagem">
        <div className="col-span-12 md:col-span-5" data-reveal="">
          <div className="overflow-hidden bg-sombra" style={{ aspectRatio: "2 / 3" }}>
            <Picture photo={photos.slattedLight} sizes="(min-width: 768px) 40vw, 100vw" widths={widthSets.large} />
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 md:col-start-7 md:self-center" data-reveal="">
          <h2 id="abordagem" className="display-2">
            {copy.approachTitle}
          </h2>
          <ul className="mt-10">
            {principles.map((item) => (
              <li key={item.title} className="border-t border-verde/20 py-6">
                <h3 className="display-3">{item.title}</h3>
                <p className="mt-3 max-w-[52ch] text-granito">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap mt-24 mb-28 md:mt-40 md:mb-40" aria-labelledby="equipe">
        <div data-reveal="">
          <h2 id="equipe" className="display-2 border-t border-verde/20 pt-6">
            {copy.teamTitle}
          </h2>
          {demo.showNotice && <p className="caption mt-2">{demo.teamNote}</p>}
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.name}>
                {member.photo && (
                  <div className="mb-5 overflow-hidden bg-sombra" style={{ aspectRatio: "4 / 5" }}>
                    <Picture photo={member.photo} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" widths={widthSets.small} />
                  </div>
                )}
                <h3 className="display-3">{member.name}</h3>
                <p className="label mt-1 text-granito">{member.role}</p>
                <p className="mt-3 text-granito">{member.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
