import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HomeDemo from "../components/HomeDemo";
import ContactForm from "../components/ContactForm";
import { Duo } from "../components/Shots";
import projects from "../data/projects";
import { asset, CV, EMAIL, GITHUB, LINKEDIN, PHONE_LABEL, whatsappLink } from "../data/links";

export default function Home({ theme, setTheme }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const list = (key) => t(key, { returnObjects: true });

  useEffect(() => { document.title = t("meta.title"); }, [t]);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <h1>{t("hero.title")}</h1>
          <p>{t("hero.text")}</p>
          <div className="actions">
            <Link className="btn btn-main" to="/" state={{ section: "projets" }}>{t("hero.projects")}</Link>
            <a className="btn" href={CV} target="_blank" rel="noreferrer">{t("hero.cv")}</a>
          </div>
        </div>
        <HomeDemo theme={theme} setTheme={setTheme} />
      </section>

      <section id="projets" className="section wrap">
        <div className="section-head">
          <h2>{t("projects.title")}</h2>
          <p>{t("projects.intro")}</p>
        </div>
        {projects.map((p) => (
          <article key={p.id} className={p.desk ? "project" : "project project-plain"}>
            {p.desk && <Duo project={p} />}
            <div className="project-text">
              <h3><Link to={`/projets/${p.id}`}>{p.title}</Link></h3>
              <p>{p.summary[lang]}</p>
              <p className="muted">{p.stack.join(", ")}</p>
              <span className="link" aria-hidden="true">{t("projects.open")}</span>
            </div>
          </article>
        ))}
      </section>

      <section id="services" className="band">
        <div className="wrap section">
          <div className="section-head">
            <h2>{t("services.title")}</h2>
            <p>{t("services.intro")}</p>
          </div>
          <div className="services">
            {list("services.items").map((s) => (
              <div key={s.title} className="service">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="parcours" className="section wrap about">
        <div className="about-side">
          <img src={asset("portrait.webp")} width="400" height="500" alt={t("about.photo")} loading="lazy" />
        </div>
        <div className="about-main">
          <h2>{t("about.title")}</h2>
          <p className="lead">{t("about.lead")}</p>
          <p>{t("about.text")}</p>

          <h3>{t("about.timelineTitle")}</h3>
          <ol className="timeline">
            {list("about.timeline").map((x) => (
              <li key={x.title}>
                <span className="muted">{x.date}</span>
                <div><strong>{x.title}</strong><span className="muted">{x.place}</span></div>
              </li>
            ))}
          </ol>

          <h3>{t("about.skillsTitle")}</h3>
          <dl className="skills">
            {list("about.skills").map((s) => (
              <div key={s.name}><dt>{s.name}</dt><dd>{s.list}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="band">
        <div className="wrap section contact">
          <div>
            <h2>{t("contact.title")}</h2>
            <p>{t("contact.intro")}</p>
            <h3>{t("contact.direct")}</h3>
            <ul className="direct">
              <li><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a className="link" href={whatsappLink(t("contact.hello"))} target="_blank" rel="noreferrer">WhatsApp {PHONE_LABEL}</a></li>
              <li><a className="link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a className="link" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
