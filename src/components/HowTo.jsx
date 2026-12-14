import data from "../data/howto.json";
import Section from "./Section.jsx";

export default function HowTo() {
  return (
    <Section id="how" title={data.title} subtitle={data.subtitle}>
      <div className="steps-grid">
        {data.steps.map((s, index) => (
          <article className="card step-card" key={s.title}>
            <span className="step-number" aria-hidden="true">{index + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
