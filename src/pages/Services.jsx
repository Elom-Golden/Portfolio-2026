import { motion } from "framer-motion";

const services = [
  {
    title: "Développement Web",
    desc: "Sites vitrines, e-commerce, dashboards, applications modernes — performance, SEO, UX et rendu premium.",
    items: ["Site vitrine + SEO", "E-commerce + automatisations", "Interfaces React modernes", "API & intégrations"],
  },
  {
    title: "IA & Automatisation",
    desc: "Automatiser les échanges, gagner du temps, améliorer la conversion (WhatsApp, Messenger, sites web).",
    items: ["Chatbots WhatsApp/Messenger", "Automations (leads, FAQ, commandes)", "Assistants IA support", "Workflows & scénarios"],
  },
  {
    title: "Domotique & Sécurité",
    desc: "Installation & configuration : confort, sécurité, scénarios avancés (capteurs, caméras, alertes).",
    items: ["Smart Home base", "Pack sécurité", "Scénarios premium", "Support & maintenance"],
  },
];

export default function Services() {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-ge-text"
      >
        Services
      </motion.h2>

      <p className="mt-3 text-ge-muted max-w-2xl">
        Pour les clients (PME) comme pour les stages : je construis des solutions utiles, propres et maintenables.
      </p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-soft"
          >
            <div className="text-xl font-extrabold text-ge-text">{s.title}</div>
            <p className="mt-3 text-ge-muted">{s.desc}</p>

            <ul className="mt-5 space-y-2 text-sm text-ge-text">
              {s.items.map((it) => (
                <li key={it} className="flex gap-2 items-start">
                  <span className="mt-1 w-2 h-2 rounded-full bg-ge-gold" />
                  <span className="text-ge-muted">{it}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
