import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedRoutes from "./routes";
import LoaderOverlay from "../components/LoaderOverlay";

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [progress, setProgress] = useState(0);

  // Loader au refresh / chargement
  useEffect(() => {
    let rafId = null;
    let start = null;

    const DURATION = 1200; // ms (ajuste si tu veux plus long)

    const tick = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;

      // progress ease-out
      const t = Math.min(1, elapsed / DURATION);
      const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
      const value = eased * 100;

      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        // petit délai pour que 100% soit visible
        setTimeout(() => setShowLoader(false), 200);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen ge-grain relative">
      {/* Aura */}
      <div className="ge-aurora" />

      {/* Loader overlay */}
      <AnimatePresence>
        {showLoader ? <LoaderOverlay progress={progress} /> : null}
      </AnimatePresence>

      {/* Site */}
      <div className="relative z-10">
        <Navbar />

        <main className="max-w-6xl mx-auto px-5 md:px-8 pt-10 pb-16">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </div>
  );
}
