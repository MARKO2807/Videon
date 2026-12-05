import { InstagramIcon } from "./SocialIcons.jsx";
import { INSTAGRAM_URL } from "./Portfolio.jsx";
import { useLang } from "../i18n/LanguageContext.jsx";
import Wordmark from "./Wordmark.jsx";
import "./Footer.css";

const SECTIONS = ["usluge", "portfolio", "o-nama", "kontakt"];

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <a href="#top" aria-label={t.footer.backToTop}>
            <Wordmark />
          </a>

          <ul className="site-footer-nav-list">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a className="site-footer-nav-link" href={`#${id}`}>
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="site-footer-social">
            <a className="site-footer-social-link" href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div className="site-footer-contact">
          <a className="site-footer-contact-link" href="mailto:kristijans4@yahoo.com">
            kristijans4@yahoo.com
          </a>
          <a className="site-footer-contact-link" href="tel:+385959081403">
            +385 95 908 1403
          </a>
          <span className="site-footer-contact-link">Drage Gervaisa 24, 10000 Zagreb</span>
        </div>

        <div className="site-footer-legal">
          <p>{t.footer.legal}</p>
          <p>IBAN: HR3524020063104531734 · Erste&amp;Steiermärkische Bank d. d.</p>
        </div>

        <p className="site-footer-copy">
          © {year} Videon. {t.footer.rights}
        </p>

        <a
          className="site-footer-credit"
          href="https://markobare.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.footer.credit} <em>markobare.dev</em>
        </a>
      </div>
    </footer>
  );
}
