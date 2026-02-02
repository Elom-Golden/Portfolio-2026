import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const isFR = i18n.language === "fr";

  return (
    <button
      onClick={() => i18n.changeLanguage(isFR ? "en" : "fr")}
      className="px-3 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition text-sm font-semibold"
    >
      {isFR ? "EN" : "FR"}
    </button>
  );
}
