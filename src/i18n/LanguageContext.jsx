import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations.js";

const STORAGE_KEY = "videon-lang";
const LanguageContext = createContext(null);

// Each language has its own URL, so search engines can index both:
// Croatian at /, English at /en/.
const LANG_PATHS = { hr: "/", en: "/en/" };

function pathLang() {
  return /^\/en(\/|$)/.test(window.location.pathname) ? "en" : null;
}

function readInitialLang() {
  if (typeof window === "undefined") return "hr";
  // An explicit /en/ link wins; on / a saved choice from an earlier visit does.
  const fromPath = pathLang();
  if (fromPath) return fromPath;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "hr" || stored === "en") return stored;
  } catch {
    // Private mode: fall through to the default.
  }
  return "hr";
}

// `initialLang` is set only when prerendering a page at build time.
export function LanguageProvider({ children, initialLang }) {
  const [lang, setLang] = useState(() => initialLang ?? readInitialLang());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", translations[lang].meta.description);

    const path = LANG_PATHS[lang];
    if (window.location.pathname !== path) {
      window.history.replaceState(window.history.state, "", path + window.location.search + window.location.hash);
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Nothing to persist to; the choice still applies for this visit.
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
