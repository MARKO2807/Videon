import { ChevronDown } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import { InstagramIcon } from "./SocialIcons.jsx";
import { INSTAGRAM_URL } from "./Portfolio.jsx";
import HeroHUD from "./HeroHUD.jsx";
import { INTRO_DELAY_S } from "../intro.js";
import "./Hero.css";

export default function Hero() {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="hero page-section"
      style={{ "--intro-delay": `${INTRO_DELAY_S}s` }}
    >
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-gridlines" aria-hidden="true" />

      <div className="hero-cinematic">
        <HeroHUD />

        <div className="hero-center">
          <div className="hero-halo" aria-hidden="true">
            <span className="hero-halo-ring hero-halo-ring--outer" />
            <span className="hero-halo-ring hero-halo-ring--inner" />
            <span className="hero-halo-scan" />
          </div>

          <div className="hero-center-inner">
            <h1 className="hero-nameblock">
              <span className="hero-name-line hero-name-line--neon">{t.hero.lineOne}</span>
              <span className="sr-only"> — {t.hero.headingRest}</span>
            </h1>

            <p className="hero-tagline">
              <span className="hero-tagline-bracket hero-tagline-bracket--left" aria-hidden="true" />
              <span className="hero-tagline-text">{t.hero.tagline}</span>
              <span className="hero-tagline-bracket hero-tagline-bracket--right" aria-hidden="true" />
            </p>
          </div>
        </div>

        <div className="hero-roleblock">
          <p className="hero-role-loc">
            {t.hero.locationPrefix}{" "}
            <span className="hero-role-loc-highlight">{t.hero.location}</span>
          </p>
        </div>

        <ul className="hero-dock-social">
          <li>
            <a
              className="hero-dock-social-link"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
          </li>
        </ul>

        <a className="hero-scrollhint" href="#usluge" aria-label={t.hero.scrollHint}>
          <span className="hero-scrollhint-line" aria-hidden="true" />
          <ChevronDown className="hero-scrollhint-icon" size={26} />
        </a>
      </div>
    </section>
  );
}
