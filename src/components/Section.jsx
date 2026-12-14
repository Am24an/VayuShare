export default function Section({ id, alt, title, subtitle, children }) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={alt ? "section alt" : "section"}>
      <div className="wrap">
        <h2 id={headingId}>{title}</h2>
        <p className="sub">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}
