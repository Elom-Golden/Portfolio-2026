import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Duo, Shot } from "../components/Shots";
import projects from "../data/projects";

export default function Project() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];

  useEffect(() => { document.title = p ? `${p.title}, Elom Joël Attisso` : t("meta.title"); }, [p, t]);

  const back = <Link className="link" to="/" state={{ section: "projets" }}>{t("projects.back")}</Link>;
  if (!p) return <section className="wrap case"><h1>{t("projects.missing")}</h1>{back}</section>;
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap case">
      {back}
      <h1>{p.title}</h1>
      <p className="lead">{p.summary[lang]}</p>
      {p.desk && <Duo project={p} eager />}

      <div className="case-body">
        <dl className="facts">
          <div><dt>{t("projects.role")}</dt><dd>{p.role[lang]}</dd></div>
          <div><dt>{t("projects.status")}</dt><dd>{p.status[lang]}</dd></div>
          <div><dt>{t("projects.stack")}</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>
        <div>
          <p>{p.description[lang]}</p>
          <h2>{t("projects.points")}</h2>
          <ul className="points">{p.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="actions">
            {p.links.live && <a className="btn btn-main" href={p.links.live} target="_blank" rel="noreferrer">{t("projects.live")}</a>}
            {p.links.github && <a className="btn" href={p.links.github} target="_blank" rel="noreferrer">{t("projects.code")}</a>}
          </div>
        </div>
      </div>

      {p.gallery.length > 0 && (
        <div className="gallery">
          {p.gallery.map((g) => (
            <figure key={g.img} className={`is-${g.kind}`}>
              <Shot img={g.img} kind={g.kind} alt={g[lang]} />
              <figcaption>{g[lang]}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Link className="next" to={`/projets/${next.id}`}>
        <span className="muted">{t("projects.next")}</span>
        <strong>{next.title}</strong>
      </Link>
    </article>
  );
}
