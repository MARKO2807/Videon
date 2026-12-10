import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./fonts.js";
import "./index.css";
import App from "./App.jsx";

// #root holds a prerendered, hidden copy of the page for crawlers that don't
// run JavaScript (scripts/prerender.mjs). React replaces it on first render.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
