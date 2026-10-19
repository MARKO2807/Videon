import { Clapperboard } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import SectionTitle from "./SectionTitle.jsx";
import "./About.css";

// Drop the reel into /public/videos and point this at it, e.g. "/videos/reel.mp4".
// While it is null the frame shows a placeholder.
const ABOUT_VIDEO = null;
const ABOUT_POSTER = null;

export default function About() {
  const { t } = useLang();

  return (
    <section id="o-nama" className="about page-section">
      <div className="about-inner">
        <SectionTitle eyebrow={t.about.eyebrow} heading={t.about.title} sub={t.about.sub} />

        <div className="about-layout">
          <div className="about-visual" data-reveal>
            <div className="about-video-frame">
              {ABOUT_VIDEO ? (
                <video
                  className="about-video"
                  src={ABOUT_VIDEO}
                  poster={ABOUT_POSTER ?? undefined}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <div className="about-video-placeholder">
                  <Clapperboard size={34} strokeWidth={1.4} aria-hidden="true" />
                  <p>{t.about.videoPlaceholder}</p>
                </div>
              )}
            </div>
          </div>

          <div className="about-content" data-reveal data-stagger="1">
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
