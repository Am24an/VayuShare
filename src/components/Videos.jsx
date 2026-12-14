import { useState } from "react";
import data from "../data/videos.json";
import Section from "./Section.jsx";

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <Section id="videos" alt title={data.title} subtitle={data.subtitle}>
      <div className="videos">
        {data.items.filter((video) => video.youtubeId).map((v) => (
          <article className="video-card" key={v.youtubeId}>
            <header className="video-card-header">
              <div>
                <span className="video-card-kicker">Video walkthrough</span>
                <h3>{v.title}</h3>
              </div>
              <span className="video-card-hint">Click to play</span>
            </header>
            <div className="frame">
              {activeVideo === v.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                  title={v.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  className="video-poster"
                  type="button"
                  aria-label={`Play video: ${v.title}`}
                  onClick={() => setActiveVideo(v.youtubeId)}
                >
                  <img src={`https://img.youtube.com/vi/${v.youtubeId}/maxresdefault.jpg`} alt="" loading="lazy" />
                  <span className="video-poster-shade" aria-hidden="true" />
                  <span className="video-poster-badge" aria-hidden="true">VayuShare demo</span>
                  <span className="video-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </article>
        ))}
        {data.comingSoon && (
          <div className="video-coming-soon">
            <span className="video-coming-soon-label">{data.comingSoon.label}</span>
            <p>{data.comingSoon.message}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
