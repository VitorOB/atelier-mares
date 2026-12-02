import { pages, steps } from "../content/siteConfig";
import { ContactBlock } from "../components/ContactBlock";

const copy = pages.process;

export default function Processo() {
  return (
    <>
      <section className="wrap pt-6 md:pt-10" aria-labelledby="titulo">
        <h1 id="titulo" className="display-1">
          {copy.title}
        </h1>
        <p className="lead mt-5 max-w-2xl text-granito md:mt-8">{copy.lead}</p>
      </section>

      <section className="wrap mt-14 mb-28 md:mt-24 md:mb-40" aria-label={copy.title}>
        <ol>
          {steps.map((step, i) => (
            <li key={step.title} className="grid-12 gap-y-4 border-t border-verde/20 py-8 last:border-b md:py-10" data-reveal="">
              <span className="display-2 col-span-2 tabular-nums text-granito md:col-span-1" aria-hidden="true">
                {i + 1}
              </span>
              <h2 className="display-3 col-span-10 md:col-span-4 md:pt-2">
                <span className="sr-only">{i + 1}. </span>
                {step.title}
              </h2>
              <div className="col-span-12 md:col-span-3 md:col-start-6 md:pt-2.5">
                <p className="label text-granito">{copy.happensLabel}</p>
                <p className="mt-2">{step.happens}</p>
              </div>
              <div className="col-span-12 md:col-span-3 md:col-start-10 md:pt-2.5">
                <p className="label text-granito">{copy.receivesLabel}</p>
                <p className="mt-2">{step.receives}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ContactBlock />
    </>
  );
}
