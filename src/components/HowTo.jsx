import data from "../data/howto.json";
import Section from "./Section.jsx";

export default function HowTo() {
  return (
    <Section id="how" title={data.title} subtitle={data.subtitle}>
      <div className="grid steps">
        {data.steps.map((s) => (
          <div className="card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
