import { motion } from "framer-motion";
import { whatsappLink } from "../data/links";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-ge-text"
      >
        {t("contact.title")}
      </motion.h2>

      <p className="mt-3 text-ge-muted max-w-2xl">{t("contact.subtitle")}</p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft">
          <div className="text-xl font-extrabold text-ge-text">{t("contact.waTitle")}</div>
          <p className="mt-2 text-ge-muted">{t("contact.waDesc")}</p>

          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex mt-6 px-6 py-3 rounded-2xl font-bold text-black"
            style={{
              background: "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(230,200,110,0.92))",
              boxShadow: "0 0 0 1px rgba(212,175,55,0.25), 0 18px 55px rgba(212,175,55,0.18)"
            }}
          >
            {t("contact.waBtn")}
          </motion.a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/10 p-6 shadow-soft">
          <div className="text-xl font-extrabold text-ge-text">{t("contact.mailTitle")}</div>
          <p className="mt-2 text-ge-muted">{t("contact.mailDesc")}</p>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ge-muted">
            elomjoelattisso@gmail.com
          </div>

          <motion.a
            href="mailto:elomjoelattisso@gmail.com?subject=Projet%20-%20Portfolio&body=Bonjour%20Elom,%0A%0AJ%E2%80%99ai%20consult%C3%A9%20votre%20portfolio%20et%20j%E2%80%99aimerais%20%C3%A9changer%20avec%20vous%20%C3%A0%20propos%20d%E2%80%99un%20projet.%0A%0A"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex mt-6 px-6 py-3 rounded-2xl font-bold text-ge-text border border-white/15 bg-white/5 hover:bg-white/10 transition"
          >
            {t("contact.mailBtn")}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
