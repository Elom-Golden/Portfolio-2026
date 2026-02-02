import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import LanguageToggle from "./LanguageToggle";
import { whatsappLink } from "../data/links";
import { useTranslation } from "react-i18next";

const navItem = ({ isActive }) =>
  `px-3 py-2 rounded-xl text-sm font-semibold transition ${
    isActive
      ? "bg-white/10 text-ge-text"
      : "text-ge-muted hover:text-ge-text hover:bg-white/5"
  }`;

export default function Navbar() {
  const { t } = useTranslation();

  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/15 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-extrabold tracking-tight"
        >
          <span className="text-ge-text">Elom</span>{" "}
          <span className="ge-gold">Joël</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navItem}>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/projects" className={navItem}>
            {t("nav.projects")}
          </NavLink>
          <NavLink to="/services" className={navItem}>
            {t("nav.services")}
          </NavLink>
          <NavLink to="/about" className={navItem}>
            {t("nav.about")}
          </NavLink>
          <NavLink to="/contact" className={navItem}>
            {t("nav.contact")}
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />

          {/* Bouton CV */}
          <motion.a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl font-bold text-sm text-ge-text border border-white/15 bg-white/5 hover:bg-white/10 transition"
          >
            CV
          </motion.a>

          {/* WhatsApp CTA */}
          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-xl font-bold text-sm text-black"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(230,200,110,0.92))",
              boxShadow:
                "0 0 0 1px rgba(212,175,55,0.25), 0 18px 55px rgba(212,175,55,0.18)",
            }}
          >
            {t("nav.whatsapp")}
          </motion.a>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden px-5 pb-4 flex flex-wrap gap-2">
        <NavLink to="/" className={navItem}>{t("nav.home")}</NavLink>
        <NavLink to="/projects" className={navItem}>{t("nav.projects")}</NavLink>
        <NavLink to="/services" className={navItem}>{t("nav.services")}</NavLink>
        <NavLink to="/about" className={navItem}>{t("nav.about")}</NavLink>
        <NavLink to="/contact" className={navItem}>{t("nav.contact")}</NavLink>

        <a
          href="/cv.pdf"
          target="_blank"
          rel="noreferrer"
          className="px-3 py-2 rounded-xl text-sm font-semibold border border-white/15 bg-white/5 text-ge-text"
        >
          CV
        </a>
      </div>
    </div>
  );
}
