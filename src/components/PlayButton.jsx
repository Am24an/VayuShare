import site from "../data/site.json";

export default function PlayButton({ text = site.buttonText, small, light, onClick }) {
  return (
    <a
      className={`btn${small ? " sm" : ""}${light ? " light" : ""}`}
      href={site.playUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      {!small && (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 2.5v19l10-9.5zm11.4 10.8l2.9 2.8L5.6 22.5zM5.6 1.5l11.7 6.4-2.9 2.8zM18.5 9l2.5 1.4a1.3 1.3 0 010 2.2L18.5 14l-3.1-2.5z" />
        </svg>
      )}
      {text}
    </a>
  );
}
