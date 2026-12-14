import data from "../data/features.json";
import Section from "./Section.jsx";

const featureIcons = {
  bolt: <path d="M13 2 4 14h6l-1 8 11-14h-6l1-6Z" />,
  shield: (
    <>
      <path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5" />
    </>
  ),
  files: (
    <>
      <rect x="4" y="5" width="12" height="15" rx="2" />
      <path d="M8 3h9a2 2 0 0 1 2 2v12M8 10h4M8 14h4" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v11m-4-4 4 4 4-4" />
      <path d="M5 16v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
    </>
  ),
  transfer: (
    <>
      <path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" />
    </>
  ),
};

export default function Features() {
  return (
    <Section id="features" title={data.title} subtitle={data.subtitle}>
      <div className="feature-grid">
        {data.items.map((f) => (
          <article className="card feature-card" key={f.title}>
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {featureIcons[f.icon]}
              </svg>
            </div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
