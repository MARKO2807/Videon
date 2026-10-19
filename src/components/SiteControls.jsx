import { useLang } from "../i18n/LanguageContext.jsx";
import "./SiteControls.css";

export default function SiteControls() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="site-controls-lang" role="group" aria-label={t.nav.language}>
      <button
        type="button"
        className={lang === "hr" ? "is-active" : ""}
        onClick={() => setLang("hr")}
        aria-pressed={lang === "hr"}
      >
        HR
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === "en" ? "is-active" : ""}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
