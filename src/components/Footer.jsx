import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} Joël Elom Attisso, {t("footer.place")}</span>
        <button type="button" className="link" onClick={() => window.scrollTo({ top: 0 })}>{t("footer.top")}</button>
      </div>
    </footer>
  );
}
