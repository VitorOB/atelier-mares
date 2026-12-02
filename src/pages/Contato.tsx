import { useRef, useState, type FormEvent } from "react";
import { business, contactForm, demo, pages, ui } from "../content/siteConfig";
import { isFilled } from "../lib/text";
import { fillTemplate, whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

const copy = pages.contact;
const f = contactForm.fields;

type FieldName = "name" | "type" | "city";
type Errors = Partial<Record<FieldName, string>>;

export default function Contato() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const noNumber = !business.whatsapp.replace(/\D/g, "") && demo.showNotice;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const next: Errors = {};
    if (!value("name")) next.name = f.name.error;
    if (!value("type")) next.type = f.type.error;
    if (!value("city")) next.city = f.city.error;
    setErrors(next);

    const firstInvalid = (Object.keys(next) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      setSentLink(null);
      setFailed(true);
      return;
    }
    setFailed(false);

    const message = value("message");
    const text = fillTemplate(contactForm.template, {
      nome: value("name"),
      tipo: value("type"),
      cidade: value("city"),
      mensagem: message ? `${contactForm.messagePrefix}${message}` : "",
    });
    const link = whatsappLink(text);
    setSentLink(link);
    window.open(link, "_blank", "noopener");
  }

  const clearError = (name: FieldName) => {
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const fieldProps = (name: FieldName) => ({
    id: `campo-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `erro-${name}` : undefined,
    onInput: () => clearError(name),
    required: true,
    className: "field mt-2",
  });

  const errorText = (name: FieldName) =>
    errors[name] ? (
      <p id={`erro-${name}`} className="mt-2 text-sm text-erro">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section className="wrap grid-12 gap-y-14 pt-6 pb-28 md:pt-10 md:pb-40" aria-labelledby="titulo">
      <div className="col-span-12 md:col-span-7">
        <h1 id="titulo" className="display-1">
          {copy.title}
        </h1>
        <p className="lead mt-5 max-w-xl text-granito md:mt-8">{copy.lead}</p>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
          <div className="md:col-span-2">
            <label htmlFor="campo-name" className="label">
              {f.name.label}
            </label>
            <input {...fieldProps("name")} type="text" autoComplete="name" placeholder={f.name.placeholder} enterKeyHint="next" />
            {errorText("name")}
          </div>

          <div>
            <label htmlFor="campo-type" className="label">
              {f.type.label}
            </label>
            <select {...fieldProps("type")} defaultValue="" onChange={() => clearError("type")}>
              <option value="" disabled>
                {f.type.placeholder}
              </option>
              {contactForm.projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errorText("type")}
          </div>

          <div>
            <label htmlFor="campo-city" className="label">
              {f.city.label}
            </label>
            <input {...fieldProps("city")} type="text" autoComplete="address-level2" placeholder={f.city.placeholder} enterKeyHint="next" />
            {errorText("city")}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="campo-message" className="label">
              {f.message.label} <span className="text-granito">({f.message.hint})</span>
            </label>
            <textarea id="campo-message" name="message" rows={5} placeholder={f.message.placeholder} className="field mt-2" />
          </div>

          <div className="md:col-span-2">
            <button type="submit" className="btn btn-dark w-full sm:w-auto">
              <WhatsAppIcon />
              {contactForm.submit}
            </button>
            <div role="status" aria-live="polite" className="mt-4 space-y-2">
              {failed && <p className="text-erro">{contactForm.errorSummary}</p>}
              {sentLink && noNumber && <p className="text-granito">{demo.whatsappNote}</p>}
              {sentLink && (
                <p className="text-granito">
                  {contactForm.sent}{" "}
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="link text-verde">
                    {contactForm.sentLink}
                  </a>
                </p>
              )}
            </div>
          </div>
        </form>
      </div>

      <aside className="col-span-12 md:col-span-4 md:col-start-9 md:pt-4">
        <div className="border-t border-verde/20 pt-6">
          <h2 className="display-3">{copy.asideTitle}</h2>
          <p className="mt-3 text-granito">{business.region}</p>
        </div>
        <div className="mt-10 border-t border-verde/20 pt-6">
          <h2 className="display-3">{copy.nextTitle}</h2>
          <p className="mt-3 text-granito">{copy.nextText}</p>
        </div>
        <div className="mt-10 border-t border-verde/20 pt-6">
          <h2 className="display-3">{copy.directTitle}</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link">
                {copy.directLink}
              </a>
            </li>
            {isFilled(business.email) && (
              <li>
                <span className="text-granito">{ui.emailLabel}: </span>
                <a href={`mailto:${business.email}`} className="link break-all">
                  {business.email}
                </a>
              </li>
            )}
            {isFilled(business.instagram) && (
              <li>
                <span className="text-granito">{ui.instagramLabel}: </span>
                <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="link">
                  {isFilled(business.instagramHandle) ? business.instagramHandle : business.instagram}
                </a>
              </li>
            )}
          </ul>
        </div>
      </aside>
    </section>
  );
}
