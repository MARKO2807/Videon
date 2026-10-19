import "./SectionTitle.css";

export default function SectionTitle({ eyebrow, heading, sub }) {
  return (
    <header className="section-title" data-reveal>
      {eyebrow && <p className="section-title-eyebrow">{eyebrow}</p>}
      <h2 className="section-title-heading">{heading}</h2>
      {sub && <p className="section-title-sub">{sub}</p>}
    </header>
  );
}
