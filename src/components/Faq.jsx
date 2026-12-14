import data from "../data/faq.json";
import Section from "./Section.jsx";

export default function Faq() {
  return (
    <Section id="faq" alt title={data.title} subtitle={data.subtitle}>
      <div className="faq">
        {data.items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
