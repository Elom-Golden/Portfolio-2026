import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import HomeDemo from "../components/HomeDemo";
import ServiceIcon from "../components/ServiceIcon";
import Typed from "../components/Typed";
import ContactForm from "../components/ContactForm";
import { Reveal, Words } from "../components/Reveal";
import { Duo } from "../components/Shots";
import Lightbox, { Thumb } from "../components/Lightbox";
import { posters, proofs } from "../data/images";
import projects from "../data/projects";
import { asset, CV, EMAIL, GITHUB, LINKEDIN, PHONE_LABEL, whatsappLink } from "../data/links";

export default function Home({ theme, setTheme }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const list = (key) => t(key, { returnObjects: true });

  const [viewer, setViewer] = useState(null); // { items, index }

  useEffect(() => { document.title = t("meta.title"); }, [t]);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <Typed key={lang} phrases={list("hero.titles")} />
          <p>{t("hero.text")}</p>
          <div className="actions">
            <Link className="btn btn-main" to="/" state={{ section: "projets" }}>{t("hero.projects")}</Link>
            <a className="btn" href={CV} target="_blank" rel="noreferrer">{t("hero.cv")}</a>
          </div>
        </div>
        <HomeDemo theme={theme} setTheme={setTheme} />
      </section>

      <section id="projets" className="section wrap">
        <Reveal className="section-head">
          <Words>{t("projects.title")}</Words>
          <p>{t("projects.intro")}</p>
        </Reveal>
        {projects.map((p) => (
          <Reveal as="article" key={p.id} className={p.desk ? "project" : "project project-plain"}>
            {p.desk && <Duo project={p} />}
            <div className="project-text">
              <h3><Link to={`/projets/${p.id}`}>{p.title}</Link></h3>
              <p>{p.summary[lang]}</p>
              <p className="muted">{p.stack.join(", ")}</p>
              <span className="link" aria-hidden="true">{t("projects.open")}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <section id="affiches" className="section wrap posters-section">
        <Reveal className="section-head">
          <Words>{t("posters.title")}</Words>
          <p>{t("posters.intro")}</p>
        </Reveal>
        <div className="posters">
          {posters.map((p, index) => (
            <Reveal as="figure" key={p.src}>
              <Thumb image={p} onOpen={() => setViewer({ items: posters, index })} />
              <figcaption>{p[lang]}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="band">
        <div className="wrap section">
          <Reveal className="section-head">
            <Words>{t("services.title")}</Words>
            <p>{t("services.intro")}</p>
          </Reveal>
          <div className="services">
            {list("services.items").map((s) => (
              <Reveal key={s.title} className="service">
                <h3><ServiceIcon name={s.icon} />{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="parcours" className="section wrap about">
        <Reveal className="about-side">
          <img src={asset("portrait.webp")} width="719" height="1080" alt={t("about.photo")} loading="lazy" />
        </Reveal>
        <div className="about-main">
          <Words>{t("about.title")}</Words>
          <Reveal className="about-text">
            <p className="lead">{t("about.lead")}</p>
            <p>{t("about.text")}</p>
          </Reveal>

          <h3>{t("about.workTitle")}</h3>
          <Reveal as="ol" className="rows timeline">
            {list("about.work").map((x) => (
              <li key={x.title}>
                <div>
                  <span className="muted">{x.date}</span>
                  <img className="company" src={asset(x.logo)} width="200" height="200" alt="" loading="lazy" />
                </div>
                <div>
                  <strong>{x.title}</strong><span className="muted">{x.place}</span>
                  <p>{x.text}</p>
                  <Link className="link" to={`/projets/${x.project}`}>{t("projects.open")}</Link>
                </div>
              </li>
            ))}
          </Reveal>

          <h3>{t("about.timelineTitle")}</h3>
          <Reveal as="ol" className="rows timeline">
            {list("about.timeline").map((x) => (
              <li key={x.title}>
                <span className="muted">{x.date}</span>
                <div>
                  <strong>{x.title}</strong><span className="muted">{x.place}</span>
                  {x.proof && <Thumb image={proofs[x.proof]} className="proof" onOpen={() => setViewer({ items: [proofs[x.proof]], index: 0 })} />}
                </div>
              </li>
            ))}
          </Reveal>

          <h3>{t("about.skillsTitle")}</h3>
          <Reveal as="dl" className="rows skills">
            {list("about.skills").map((s) => (
              <div key={s.name}><dt>{s.name}</dt><dd>{s.list}</dd></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="contact" className="band">
        <div className="wrap section contact">
          <div>
            <Words>{t("contact.title")}</Words>
            <p>{t("contact.intro")}</p>
            <img className="contact-photo" src={asset("portrait-2.webp")} width="640" height="766" alt={t("about.photo")} loading="lazy" />
            <h3>{t("contact.direct")}</h3>
            <Reveal as="ul" className="direct">
              <li><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a className="link" href={whatsappLink(t("contact.hello"))} target="_blank" rel="noreferrer">WhatsApp {PHONE_LABEL}</a></li>
              <li><a className="link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a className="link" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a></li>
            </Reveal>
          </div>
          <ContactForm />
        </div>
      </section>

      {viewer && <Lightbox {...viewer} onMove={(index) => setViewer({ ...viewer, index })} onClose={() => setViewer(null)} />}
    </>
  );
}
