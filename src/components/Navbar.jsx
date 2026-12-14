import { useEffect, useRef, useState } from "react";
import site from "../data/site.json";
import PlayButton from "./PlayButton.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <img src={site.logo} alt="" /> {site.name}
        </a>
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
        <div id="site-navigation" className={`links${menuOpen ? " is-open" : ""}`}>
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>
          ))}
          <PlayButton small text="Download" onClick={() => setMenuOpen(false)} />
        </div>
      </div>
    </nav>
  );
}
