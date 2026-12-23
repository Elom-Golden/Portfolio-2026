import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import "@fontsource-variable/mona-sans/standard.css";
import "./index.css";
import "./i18n";
import App from "./App";

// L'aperçu autonome (npm run build:preview) ne touche pas à la barre d’adresse.
const Router = import.meta.env.MODE === "preview" ? MemoryRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);
