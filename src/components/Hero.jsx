import hero from "../data/hero.json";
import site from "../data/site.json";
import PlayButton from "./PlayButton.jsx";

export default function Hero() {
  const heroBackground = hero.bgImage.startsWith("/")
    ? `${import.meta.env.BASE_URL}${hero.bgImage.slice(1)}`
    : hero.bgImage;

  return (
    <header id="top" className="hero" style={{ "--hero-bg": `url(${heroBackground})` }}>
      <div>
        <img className="logo" src={site.logo} alt={`${site.name} logo`} />
        <h1>{hero.title}</h1>
        <p>{hero.tagline}</p>
        <PlayButton />
        <div className="stats">
          {hero.stats.map((s) => (
            <div key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </header>
  );
}
