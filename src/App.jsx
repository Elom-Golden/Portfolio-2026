import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Backdrop from "./components/Backdrop";
import Home from "./pages/Home";
import Project from "./pages/Project";
import { read, save } from "./lib/storage";

function ScrollManager() {
  const { pathname, state, key } = useLocation();
  useEffect(() => {
    const target = state?.section && document.getElementById(state.section);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, state, key]);
  return null;
}

const toSection = (section) => <Navigate to="/" state={{ section }} replace />;

export default function App() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState(() => (read("theme") === "day" ? "day" : "night"));

  useEffect(() => {
    document.documentElement.dataset.mode = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "day" ? "#e9effb" : "#0a1533");
    save("theme", theme);
  }, [theme]);

  return (
    <>
      <a className="skip" href="#contenu" onClick={(e) => {
        e.preventDefault();
        document.getElementById("contenu")?.focus();
      }}>{t("nav.skip")}</a>
      <Backdrop />
      <ScrollManager />
      <Header theme={theme} setTheme={setTheme} />
      <main id="contenu" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home theme={theme} setTheme={setTheme} />} />
          <Route path="/projets/:id" element={<Project />} />
          {/* Anciennes adresses du site */}
          <Route path="/projects" element={toSection("projets")} />
          <Route path="/services" element={toSection("services")} />
          <Route path="/about" element={toSection("parcours")} />
          <Route path="/contact" element={toSection("contact")} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
