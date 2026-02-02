import { motion } from "framer-motion";

export default function LoaderOverlay({ progress = 0 }) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
      style={{
        background:
          "radial-gradient(900px 600px at 20% 10%, rgba(46,124,246,0.18), transparent 60%)," +
          "radial-gradient(900px 600px at 80% 20%, rgba(212,175,55,0.14), transparent 60%)," +
          "linear-gradient(180deg, rgba(11,28,45,0.96), rgba(15,17,21,0.96))",
      }}
    >
      <div className="w-[92%] max-w-xl">
        {/* Logo / badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="font-extrabold tracking-tight text-ge-text text-lg">
            Elom <span className="ge-gold">Joël</span>
          </div>
          <div className="text-xs font-bold px-3 py-1 rounded-full border border-white/10 bg-white/5 text-ge-muted">
            Golden Edge Signature
          </div>
        </div>

        {/* Titre */}
        <div className="text-2xl md:text-3xl font-extrabold text-ge-text">
          Chargement…
        </div>
        <div className="mt-2 text-sm text-ge-muted">
          Préparation de l’expérience premium
        </div>

        {/* Barre */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-ge-muted font-semibold">Progression</span>
            <span className="text-ge-text font-extrabold tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-3 w-full rounded-full bg-black/30 overflow-hidden border border-white/10">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(0, Math.min(100, progress))}%`,
                background:
                  "linear-gradient(90deg, rgba(212,175,55,0.95), rgba(46,124,246,0.92))",
                boxShadow:
                  "0 0 0 1px rgba(212,175,55,0.18), 0 18px 55px rgba(46,124,246,0.10)",
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          </div>

          {/* Petit “tick” animé */}
          <motion.div
            className="mt-3 text-xs text-ge-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.12 }}
          >
            Optimisation • Animations • UI
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
