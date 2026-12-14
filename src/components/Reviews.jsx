import data from "../data/reviews.json";
import site from "../data/site.json";
import Section from "./Section.jsx";

export default function Reviews() {
  return (
    <Section id="reviews" title={data.title} subtitle={data.subtitle}>
      <div className="reviews-grid">
        {data.items.map((r) => (
          <article className="card quote" key={r.name}>
            <div className="stars" role="img" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</div>
            <blockquote>“{r.text}”</blockquote>
            <cite>— {r.name}</cite>
          </article>
        ))}
      </div>
      <a className="reviews-link" href={site.playUrl} target="_blank" rel="noopener noreferrer">
        Read more reviews on Google Play
      </a>
    </Section>
  );
}
