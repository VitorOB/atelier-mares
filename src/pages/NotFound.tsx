import { Link } from "react-router";
import { pages } from "../content/siteConfig";

const copy = pages.notFound;

export default function NotFound() {
  return (
    <section className="wrap pt-10 pb-32 md:pt-16 md:pb-48" aria-labelledby="titulo">
      <h1 id="titulo" className="display-1 max-w-[16ch]">
        {copy.title}
      </h1>
      <p className="lead mt-6 max-w-xl text-granito">{copy.lead}</p>
      <Link to="/projetos" className="btn btn-dark mt-10">
        {copy.link}
      </Link>
    </section>
  );
}
