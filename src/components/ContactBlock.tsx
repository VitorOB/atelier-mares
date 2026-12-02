import { Link } from "react-router";
import { contactBlock } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Bloco verde de contato. Fica logo acima do rodapé, que é do mesmo verde: a página termina numa superfície só. */
export function ContactBlock({ message }: { message?: string }) {
  return (
    <section className="on-verde bg-verde text-cal" aria-labelledby="contato-bloco" data-contact-zone="">
      <div className="wrap grid-12 gap-y-8 pt-20 pb-16 md:pt-28 md:pb-20" data-reveal="">
        <h2 id="contato-bloco" className="display-2 col-span-12 md:col-span-7">
          {contactBlock.title}
        </h2>
        <div className="col-span-12 md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-musgo">{contactBlock.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <WhatsAppIcon />
              {contactBlock.primary}
            </a>
            <Link to="/contato" className="btn btn-outline-light">
              {contactBlock.secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
