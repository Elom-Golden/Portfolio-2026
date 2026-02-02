import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { whatsappLink } from "../data/links";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo, useState } from "react";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.08 } }
};

const item = {
  hidden: { opacity: 0, y: 16, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const { t } = useTranslation();

  // Titres (FR/EN depuis i18n)
  const titles = useMemo(() => t("home.titles", { returnObjects: true }), [t]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!Array.isArray(titles) || titles.length === 0) return;
    const timer = setInterval(() => setIdx((v) => (v + 1) % titles.length), 1800);
    return () => clearInterval(timer);
  }, [titles]);

  const currentTitle = Array.isArray(titles) ? titles[idx] : "";

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <div className="lg:col-span-7">
        <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5">
          <span className="w-2 h-2 rounded-full bg-ge-gold" />
          <span className="text-sm font-semibold text-ge-text">{t("home.badge")}</span>
        </motion.div>

        {/* Ligne titre animé */}
        <motion.div variants={item} className="mt-5">
          <span className="text-sm font-semibold text-ge-muted">— </span>
          <span className="text-sm font-extrabold text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(46,124,246,0.92))" }}>
            {currentTitle}
          </span>
        </motion.div>

        <motion.h1 variants={item} className="mt-4 text-5xl md:text-6xl font-extrabold leading-[1.05]">
          {t("home.headlineA")}{" "}
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(46,124,246,0.92))" }}
          >
            {t("home.headlineB")}
          </span>{" "}
          {t("home.headlineC")}
        </motion.h1>

        <motion.p variants={item} className="mt-5 text-base md:text-lg text-ge-muted max-w-2xl">
          {t("home.subtitle")}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-black"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(230,200,110,0.92))",
                boxShadow: "0 0 0 1px rgba(212,175,55,0.25), 0 18px 55px rgba(212,175,55,0.18)"
              }}
            >
              {t("home.ctaServices")} <span>→</span>
            </Link>
          </motion.div>

          <motion.a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-ge-text border border-white/15 bg-white/5 hover:bg-white/10 transition"
          >
            {t("home.ctaContact")} <span>💬</span>
          </motion.a>

          {/* BOUTON CV */}
          <motion.a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-ge-text border border-white/15 bg-black/10 hover:bg-white/10 transition"
          >
            {t("home.ctaCV")} <span className="ge-gold">⤓</span>
          </motion.a>
        </motion.div>

        <motion.div variants={item} className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { k: t("home.cards.webTitle"), v: t("home.cards.webDesc") },
            { k: t("home.cards.iaTitle"), v: t("home.cards.iaDesc") },
            { k: t("home.cards.domTitle"), v: t("home.cards.domDesc") }
          ].map((x) => (
            <motion.div
              key={x.k}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-soft"
            >
              <div className="font-extrabold text-ge-text">{x.k}</div>
              <div className="text-sm text-ge-muted mt-2">{x.v}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div variants={item} className="lg:col-span-5">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div
            className="absolute -inset-6 rounded-[36px] blur-2xl opacity-70"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(46,124,246,0.28), transparent 55%), radial-gradient(circle at 70% 70%, rgba(212,175,55,0.22), transparent 55%)"
            }}
          />
          <div className="relative rounded-[32px] border border-white/10 bg-black/10 backdrop-blur p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="font-extrabold text-ge-text">{t("home.profile.title")}</div>
              <div className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 border border-white/10">
                {t("home.profile.status")}
              </div>
            </div>

            <div className="mt-5 rounded-2xl overflow-hidden border border-white/10">
              <img src="/profile.jpg" alt="Elom Joël" className="w-full h-[260px] object-cover" />
            </div>

            <div className="mt-5 text-sm text-ge-muted">{t("home.profile.stack")}</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
