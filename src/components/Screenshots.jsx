import data from "../data/screenshots.json";
import Section from "./Section.jsx";

export default function Screenshots() {
  return (
    <Section alt title={data.title} subtitle={data.subtitle}>
      <div className="shots">
        {data.images.map((src, i) => (
          <img
            key={src}
            src={src}
            loading="lazy"
            alt={`VayuShare screenshot ${i + 1}`}
          />
        ))}
      </div>
    </Section>
  );
}
