import { useRef } from "react";
import hero from "../data/hero.json";
import site from "../data/site.json";
import screenshots from "../data/screenshots.json";
import { QRCodeSVG } from "qrcode.react";
import PlayButton from "./PlayButton.jsx";

export default function Hero() {
  const heroImage = screenshots.images[0];
  const qrDialogRef = useRef(null);

  return (
    <header id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <img className="hero-brand" src={site.logo} alt="" />
          <p className="hero-eyebrow">File sharing for Android</p>
          <h1>{hero.title}</h1>
          <p>{hero.tagline}</p>
          <div className="hero-actions">
            <PlayButton />
            <button
              className="hero-qr"
              type="button"
              aria-haspopup="dialog"
              aria-controls="qr-dialog"
              aria-label="Enlarge VayuShare installation QR code"
              onClick={() => qrDialogRef.current?.showModal()}
            >
              <QRCodeSVG
                value={site.playUrl}
                size={120}
                level="M"
                marginSize={4}
                aria-hidden="true"
              />
              <span className="hero-qr-title">Scan to install</span>
              <span className="hero-qr-hint">Click to enlarge</span>
            </button>
          </div>
          <dl className="stats" aria-label="VayuShare highlights">
            {hero.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-preview">
          <img
            src={`${import.meta.env.BASE_URL}${heroImage.src}`}
            alt={heroImage.alt}
            loading="eager"
          />
        </div>
      </div>
      <dialog
        ref={qrDialogRef}
        id="qr-dialog"
        className="qr-dialog"
        aria-labelledby="qr-dialog-title"
        aria-describedby="qr-dialog-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          className="qr-dialog-close"
          type="button"
          aria-label="Close QR code"
          onClick={() => qrDialogRef.current?.close()}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <h2 id="qr-dialog-title">Scan to install VayuShare</h2>
        <p id="qr-dialog-description">Point your phone camera at this code to open VayuShare on Google Play.</p>
        <div className="qr-dialog-code">
          <QRCodeSVG
            value={site.playUrl}
            size={280}
            level="H"
            marginSize={4}
            aria-hidden="true"
          />
        </div>
      </dialog>
    </header>
  );
}
