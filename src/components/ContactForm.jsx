import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Reveal } from "./Reveal";
import { mailLink, whatsappLink } from "../data/links";

const SUBJECTS = ["job", "client", "auto", "home", "poster"];

export default function ContactForm() {
  const { t } = useTranslation();
  const [subject, setSubject] = useState("job");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setError(true);
      document.getElementById("message").focus();
      return;
    }
    const label = t(`contact.subjects.${subject}`);
    const body = [t("contact.hello"), `${t("contact.about")} ${label}`, message.trim(), name.trim()].filter(Boolean).join("\n\n");
    if (e.nativeEvent.submitter?.value === "email") window.location.href = mailLink(label, body);
    else window.open(whatsappLink(body), "_blank", "noopener");
  };

  return (
    <Reveal as="form" className="form" onSubmit={submit} noValidate>
      <fieldset>
        <legend>{t("contact.subject")}</legend>
        <div className="choices">
          {SUBJECTS.map((id) => (
            <label key={id}>
              <input type="radio" name="subject" value={id} checked={subject === id} onChange={() => setSubject(id)} />
              <span>{t(`contact.subjects.${id}`)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="name">{t("contact.name")}</label>
        <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="message">{t("contact.message")}</label>
        <textarea
          id="message"
          rows="5"
          placeholder={t("contact.placeholder")}
          value={message}
          aria-invalid={error}
          aria-describedby={error ? "message-error" : undefined}
          onChange={(e) => { setMessage(e.target.value); setError(false); }}
        />
        {error && <p id="message-error" className="error">{t("contact.error")}</p>}
      </div>
      <div className="actions">
        <button className="btn btn-main" value="whatsapp">{t("contact.whatsapp")}</button>
        <button className="btn" value="email">{t("contact.email")}</button>
      </div>
    </Reveal>
  );
}
