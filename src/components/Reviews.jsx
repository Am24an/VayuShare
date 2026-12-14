import data from "../data/reviews.json";
import Section from "./Section.jsx";

export default function Reviews() {
  return (
    <Section id="reviews" title={data.title} subtitle={data.subtitle}>
      <div className="grid">
        {data.items.map((r) => (
          <div className="card quote" key={r.name}>
            <div className="stars">{"★".repeat(r.rating)}</div>
            <p>“{r.text}”</p>
            <small>— {r.name}</small>
          </div>
        ))}
      </div>
    </Section>
  );
}
