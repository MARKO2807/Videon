import {
  Radio,
  Clapperboard,
  Megaphone,
  Music4,
  Film,
  PlaneTakeoff,
  Wand2,
} from "lucide-react";
import { useLang } from "../i18n/LanguageContext.jsx";
import SectionTitle from "./SectionTitle.jsx";
import "./Services.css";

const ICONS = [Radio, Clapperboard, Megaphone, Music4, Film, PlaneTakeoff, Wand2];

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

  // Same split as the reference: a row of four, then a row of three.
  const rows = [items.slice(0, 4), items.slice(4)];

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
                const index = rowIndex === 0 ? i : i + 4;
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
