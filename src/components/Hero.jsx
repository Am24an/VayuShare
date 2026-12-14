import hero from "../data/hero.json";
import site from "../data/site.json";
import screenshots from "../data/screenshots.json";
import PlayButton from "./PlayButton.jsx";

export default function Hero() {
  const heroImage = screenshots.images[0];

  return (
    <header id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <img className="hero-brand" src={site.logo} alt="" />
          <p className="hero-eyebrow">File sharing for Android</p>
          <h1>{hero.title}</h1>
          <p>{hero.tagline}</p>
          <PlayButton />
          <dl className="stats" aria-label="VayuShare highlights">
            {hero.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-preview">
          <img
            src={`${import.meta.env.BASE_URL}${heroImage.src}`}
            alt={heroImage.alt}
            loading="eager"
          />
        </div>
      </div>
    </header>
  );
}
