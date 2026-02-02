import { motion } from "framer-motion";

const projects = [
  {
    title: "Yiroplay",
    tag: "In progress",
    desc: "Plateforme de streaming musical (Flutter + écosystème web), mini-player sticky, NowPlaying fullscreen, navigation fluide, design premium.",
    chips: ["Flutter", "Dart", "UI/UX", "Audio Player", "Navigation"],
  },
  {
    title: "Golden Edge Digital",
    tag: "Active",
    desc: "Agence digitale & domotique : sites web, IA & automatisations (WhatsApp, Messenger, sites), solutions smart home (sécurité, scénarios).",
    chips: ["Web Dev", "SEO", "Automation", "Chatbots", "Smart Home"],
  },
  {
    title: "Golden Event (React Vote App)",
    tag: "In progress",
    desc: "Application React orientée événements + système de vote/participation, UI moderne, architecture maintenable.",
    chips: ["React", "Vite", "Routing", "UI", "State"],
  },
];

const card = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-ge-text"
      >
        Projets
      </motion.h2>

      <p className="mt-3 text-ge-muted max-w-2xl">
        Une sélection de projets orientés produit, design et performance.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -8 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-30"
              style={{ background: "radial-gradient(circle, rgba(212,175,55,0.6), transparent 60%)" }} />

            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-extrabold text-ge-text">{p.title}</h3>
              <span className="text-xs font-bold px-3 py-1 rounded-full border border-white/10 bg-black/10">
                {p.tag}
              </span>
            </div>

            <p className="mt-4 text-ge-muted leading-relaxed">{p.desc}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.chips.map((c) => (
                <span key={c} className="text-xs font-semibold px-3 py-1 rounded-full bg-black/10 border border-white/10">
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
              <span className="text-ge-muted">GitHub (bientôt)</span>
              <span className="text-ge-muted">Live (bientôt)</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
