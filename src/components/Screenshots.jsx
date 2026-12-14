import { useRef, useState } from "react";
import data from "../data/screenshots.json";
import site from "../data/site.json";
import Section from "./Section.jsx";

export default function Screenshots() {
  const galleryRef = useRef(null);
  const [unavailable, setUnavailable] = useState([]);
  const images = data.images.filter(({ src }) => !unavailable.includes(src));

  const scrollGallery = (direction) => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    gallery.scrollBy({ left: direction * gallery.clientWidth * 0.75, behavior });
  };

  return (
    <Section id="screenshots" alt title={data.title} subtitle={data.subtitle}>
      <div className="gallery-toolbar" role="group" aria-label="Screenshot gallery controls">
        <button className="gallery-control" type="button" aria-label="Show previous screenshots" onClick={() => scrollGallery(-1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button className="gallery-control" type="button" aria-label="Show next screenshots" onClick={() => scrollGallery(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
      <div className="shots" ref={galleryRef} role="region" aria-label="VayuShare app screenshots">
        {images.map(({ src, alt }) => (
          <div className="shot-frame" key={src}>
            <img
              className="shot"
              src={`${import.meta.env.BASE_URL}${src}`}
              loading="lazy"
              alt={alt}
              onError={() =>
                setUnavailable((current) =>
                  current.includes(src) ? current : [...current, src]
                )
              }
            />
          </div>
        ))}
      </div>
      {images.length === 0 && (
        <p className="gallery-empty">
          Screenshots are temporarily unavailable.{" "}
          <a href={site.playUrl} target="_blank" rel="noopener noreferrer">View VayuShare on Google Play</a>
        </p>
      )}
    </Section>
  );
}
