import { useLang } from "../i18n/LanguageContext.jsx";
import SectionTitle from "./SectionTitle.jsx";
import "./About.css";

// Drop the reel into /public/videos and point this at it, e.g. "/videos/reel.mp4".
// While it is null the video column is hidden and the text is centred.
const ABOUT_VIDEO = null;
const ABOUT_POSTER = null;

export default function About() {
  const { t } = useLang();

  return (
    <section id="o-nama" className="about page-section">
      <div className="about-inner">
        <SectionTitle eyebrow={t.about.eyebrow} heading={t.about.title} sub={t.about.sub} />

        <div className={ABOUT_VIDEO ? "about-layout" : "about-layout about-layout--text"}>
          {ABOUT_VIDEO && (
            <div className="about-visual" data-reveal>
              <div className="about-video-frame">
                <video
                  className="about-video"
                  src={ABOUT_VIDEO}
                  poster={ABOUT_POSTER ?? undefined}
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          )}

          <div className="about-content" data-reveal data-stagger={ABOUT_VIDEO ? "1" : undefined}>
            <div className="about-panel">
              <p dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>

            <a className="about-readmore" href="#kontakt">
              {t.about.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
