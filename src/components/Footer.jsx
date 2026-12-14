import site from "../data/site.json";
import data from "../data/footer.json";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {data.copyright}</p>
        <nav className="footer-links" aria-label="Contact and legal links">
          <a href={data.privacyUrl} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          <a href={`mailto:${data.email}`}>{data.email}</a>
          <a href={`tel:${data.phone}`}>{data.phone}</a>
          <a href={data.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={site.playUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
        </nav>
      </div>
    </footer>
  );
}
