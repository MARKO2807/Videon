import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Build-time only: renders the page to HTML for scripts/prerender.mjs.
export function render(lang) {
  return renderToString(<App lang={lang} />);
}

export { translations } from "./i18n/translations.js";
