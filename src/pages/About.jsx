import { motion } from "framer-motion";
import { whatsappLink } from "../data/links";

export default function About() {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-ge-text"
      >
        À propos
      </motion.h2>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 shadow-soft">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-40"
                style={{ background: "radial-gradient(circle, rgba(212,175,55,0.55), transparent 60%)" }} />
              <div className="relative rounded-3xl overflow-hidden border border-white/10">
                <img src="/profile.jpg" alt="Elom Joël" className="w-full h-[320px] object-cover" />
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <h3 className="text-2xl font-extrabold text-ge-text">
              Développeur Full Stack orienté solutions.
            </h3>
            <p className="mt-4 text-ge-muted leading-relaxed">
              Je conçois des produits digitaux modernes, utiles et maintenables. J’aime comprendre le besoin,
              proposer une solution claire, puis la livrer avec une architecture propre et une UX soignée.
            </p>
            <p className="mt-4 text-ge-muted leading-relaxed">
              En parallèle, je m’intéresse fortement à l’IA, à l’automatisation des processus et aux solutions de domotique
              pour créer des expériences intelligentes et efficaces.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Développement Web (HTML, CSS, JS, React, PHP)",
                "Applications modernes (React, Flutter)",
                "UI/UX & intégration responsive",
                "IA, automatisation & chatbots",
                "Domotique & solutions connectées",
                "SEO, performance & bonnes pratiques",
              ].map((x) => (
                <div key={x} className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 text-sm text-ge-muted">
                  {x}
                </div>
              ))}
            </div>

            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex mt-7 px-6 py-3 rounded-2xl font-bold text-black"
              style={{
                background: "linear-gradient(135deg, rgba(212,175,55,0.95), rgba(230,200,110,0.92))",
                boxShadow: "0 0 0 1px rgba(212,175,55,0.25), 0 18px 55px rgba(212,175,55,0.18)",
              }}
            >
              Discuter sur WhatsApp
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
