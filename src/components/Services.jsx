import { Smartphone, PartyPopper, Clapperboard, Drone, SlidersHorizontal } from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import SectionTitle from "./SectionTitle.jsx";
import "./Services.css";

// One per service, in the same order as t.services.items: Reels, Events,
// Production and editing, Drone filming, Post-production.
const ICONS = [Smartphone, PartyPopper, Clapperboard, Drone, SlidersHorizontal];

function ServiceCard({ Icon, title, desc, stagger }) {
  return (
    <li className="skill-card" data-reveal data-stagger={stagger}>
      <span className="skill-card-icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.7} />
      </span>
      <div className="skill-card-body">
        <h3 className="skill-card-title">{title}</h3>
        <p className="skill-card-desc">{desc}</p>
      </div>
    </li>
  );
}

export default function Services() {
  const { t } = useLang();
  const items = t.services.items;

  // A row of three, then the remaining two centred under it.
  const FIRST_ROW = 3;
  const rows = [items.slice(0, FIRST_ROW), items.slice(FIRST_ROW)];

  return (
    <section id="usluge" className="skills page-section">
      <div className="skills-inner">
        <SectionTitle
          eyebrow={t.services.eyebrow}
          heading={t.services.title}
          sub={t.services.sub}
        />

        <div className="skills-rows">
          {rows.map((row, rowIndex) => (
            <ul
              key={rowIndex}
              className={`skills-row-track skills-row-track--${row.length}`}
            >
              {row.map((item, i) => {
                const index = rowIndex === 0 ? i : i + FIRST_ROW;
                return (
                  <ServiceCard
                    key={item.title}
                    Icon={ICONS[index]}
                    title={item.title}
                    desc={item.desc}
                    stagger={Math.min(i, 3)}
                  />
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
