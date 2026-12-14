import site from "../data/site.json";
import PlayButton from "./PlayButton.jsx";

export default function Navbar() {
  return (
    <nav className="nav">
      <a href="#top" className="brand">
        <img src={site.logo} alt="" /> {site.name}
      </a>
      <div className="links">
        {site.nav.map((n) => (
          <a key={n.href} href={n.href} className="hide-sm">{n.label}</a>
        ))}
        <PlayButton small text="Download" />
      </div>
    </nav>
  );
}
