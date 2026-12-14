import data from "../data/features.json";
import Section from "./Section.jsx";

export default function Features() {
  return (
    <Section id="features" title={data.title} subtitle={data.subtitle}>
      <div className="grid">
        {data.items.map((f) => (
          <div className="card" key={f.title}>
            <div className="ic">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
