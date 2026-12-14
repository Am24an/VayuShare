import data from "../data/videos.json";
import Section from "./Section.jsx";

export default function Videos() {
  return (
    <Section id="videos" alt title={data.title} subtitle={data.subtitle}>
      <div className="videos">
        {data.items.map((v) => (
          <div key={v.title}>
            <h3>{v.title}</h3>
            <div className="frame">
              {v.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${v.youtubeId}`}
                  title={v.title}
                  loading="lazy"
                  allowFullScreen
                />
              ) : (
                "Video coming soon"
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
