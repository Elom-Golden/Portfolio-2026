import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CV } from "../data/links";

const SECTIONS = [["projets", "projects"], ["affiches", "posters"], ["services", "services"], ["parcours", "about"], ["contact", "contact"]];

export default function Header({ theme, setTheme }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const day = theme === "day";
  const next = i18n.language === "fr" ? "en" : "fr";

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>Elom Joël</Link>

        <nav id="menu" className={open ? "nav is-open" : "nav"} aria-label="Navigation">
          {SECTIONS.map(([id, key]) => (
            <Link key={id} to="/" state={{ section: id }} onClick={() => setOpen(false)}>{t(`nav.${key}`)}</Link>
          ))}
          <a href={CV} target="_blank" rel="noreferrer">{t("nav.cv")}</a>
        </nav>

        <div className="header-tools">
          <button type="button" className="lang" lang={next} aria-label={t("nav.lang")} onClick={() => i18n.changeLanguage(next)}>
            {next.toUpperCase()}
          </button>
          <button
            type="button"
            className="switch"
            role="switch"
            aria-checked={day}
            aria-label={t(day ? "nav.toNight" : "nav.toDay")}
            onClick={() => setTheme(day ? "night" : "day")}
          >
            <span className="switch-key" />
          </button>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {t(open ? "nav.close" : "nav.menu")}
          </button>
        </div>
      </div>
    </header>
  );
}
