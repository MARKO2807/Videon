import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import SiteControls from "./SiteControls.jsx";
import Wordmark from "./Wordmark.jsx";
import "./Header.css";

const SECTIONS = ["usluge", "portfolio", "o-nama", "kontakt"];

export default function Header() {
  const [docked, setDocked] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("site-nav-open", open);
    return () => document.body.classList.remove("site-nav-open");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`site-header ${docked ? "site-header--docked" : "site-header--ghost"}`}>
      <div className="site-header-inner">
        <a href="#top" className="site-header-logo-btn" aria-label="Videon">
          <Wordmark />
        </a>

        <nav className="site-header-nav">
          <ul className="site-header-list">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a className="site-header-link" href={`#${id}`}>
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header-actions">
          <SiteControls />
          <a className="site-header-hire" href="#kontakt">
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="site-header-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`site-header-mobile ${open ? "site-header-mobile--open" : ""}`}
        aria-hidden={!open}
      >
        <ul className="site-header-mobile-list">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a className="site-header-mobile-link" href={`#${id}`} onClick={() => setOpen(false)}>
                {t.nav.links[id]}
              </a>
            </li>
          ))}
          <li>
            <a
              className="site-header-mobile-link site-header-mobile-link--cta"
              href="#kontakt"
              onClick={() => setOpen(false)}
            >
              {t.nav.cta}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
