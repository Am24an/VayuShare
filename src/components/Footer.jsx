import site from "../data/site.json";
import data from "../data/footer.json";

function FooterIcon({ name }) {
  if (name === "privacy") {
    return (
      <svg className="footer-icon privacy-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" stroke="currentColor" />
        <path d="m9 12 2 2 4-4" stroke="currentColor" />
      </svg>
    );
  }
  if (name === "email") {
    return (
      <svg className="footer-icon email-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" />
        <path d="m4 7 8 6 8-6" stroke="currentColor" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg className="footer-icon instagram-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFC107" />
            <stop offset=".5" stopColor="#F56040" />
            <stop offset="1" stopColor="#C13584" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#instagram-gradient)" />
        <circle cx="12" cy="12" r="4" stroke="url(#instagram-gradient)" />
        <circle className="instagram-dot" cx="17.5" cy="6.8" r="1" fill="url(#instagram-gradient)" />
      </svg>
    );
  }
  return (
    <svg className="footer-icon play-icon" viewBox="0 0 28.99 31.99" aria-hidden="true" focusable="false">
      <path d="M13.54 15.28.12 29.34a3.66 3.66 0 0 0 5.33 2.16l15.1-8.6Z" fill="#ea4335" />
      <path d="m27.11 12.89-6.53-3.74-7.35 6.45 7.38 7.28 6.48-3.7a3.54 3.54 0 0 0 1.5-4.79 3.62 3.62 0 0 0-1.5-1.5z" fill="#fbbc04" />
      <path d="M.12 2.66a3.57 3.57 0 0 0-.12.92v24.84a3.57 3.57 0 0 0 .12.92L14 15.64Z" fill="#4285f4" />
      <path d="m13.64 16 6.94-6.85L5.5.51A3.73 3.73 0 0 0 3.63 0 3.64 3.64 0 0 0 .12 2.65Z" fill="#34a853" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {data.copyright}</p>
        <nav className="footer-links" aria-label="Contact and legal links">
          <a href={data.privacyUrl} target="_blank" rel="noopener noreferrer">
            <FooterIcon name="privacy" />
            <span>Privacy Policy</span>
          </a>
          <a href={`mailto:${data.email}`}>
            <FooterIcon name="email" />
            <span>{data.email}</span>
          </a>
          <a href={data.instagramUrl} target="_blank" rel="noopener noreferrer">
            <FooterIcon name="instagram" />
            <span>Instagram</span>
          </a>
          <a href={site.playUrl} target="_blank" rel="noopener noreferrer">
            <FooterIcon name="play" />
            <span>Google Play</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
