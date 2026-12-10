import { LanguageProvider, useLang } from "./i18n/LanguageContext.jsx";
import useReveal from "./hooks/useReveal.js";
import useLenis from "./hooks/useLenis.js";
import BootIntro from "./components/BootIntro.jsx";
import CursorFX from "./components/CursorFX.jsx";
import WinterLoader from "./components/WinterLoader.jsx";
import { WINTER_SEASON } from "./season.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Portfolio from "./components/Portfolio.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function Site() {
  const { t } = useLang();
  useReveal();
  useLenis();

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>

      <BootIntro />
      <CursorFX />
      {WINTER_SEASON && <WinterLoader />}
      <Header />

      <main id="main" className="app-main">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

// `lang` is passed only by the build-time prerender (src/entry-server.jsx).
export default function App({ lang }) {
  return (
    <LanguageProvider initialLang={lang}>
      <Site />
    </LanguageProvider>
  );
}
