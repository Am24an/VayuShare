import site from "../data/site.json";
import data from "../data/footer.json";

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {data.copyright}
      <div>
        <a href={data.privacyUrl} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        <a href={`mailto:${data.email}`}>{data.email}</a>
        <a href={`tel:${data.phone}`}>{data.phone}</a>
        <a href={site.playUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
      </div>
    </footer>
  );
}
