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
    <svg className="footer-icon play-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="play-gradient" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34A853" />
          <stop offset=".5" stopColor="#4285F4" />
          <stop offset="1" stopColor="#EA4335" />
        </linearGradient>
      </defs>
      <path d="M5 3.5c-.6.3-1 1-1 1.8v13.4c0 .8.4 1.5 1 1.8L18.8 12 5 3.5Z" fill="url(#play-gradient)" />
      <path d="m5 3.5 9.2 9.2 4.6-2.8L5 3.5Z" fill="#34A853" />
      <path d="m14.2 12.7-9.2 7.8 13.8-8.5-4.6-2.8-1.6 3.5Z" fill="#4285F4" />
      <path d="m14.2 12.7 4.6 2.8 1.1-.7a3.1 3.1 0 0 0 0-5.6l-1.1-.7-4.6 2.8Z" fill="#FBBC04" />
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
