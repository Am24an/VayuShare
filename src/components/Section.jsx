export default function Section({ id, alt, title, subtitle, children }) {
  return (
    <section id={id} className={alt ? "section alt" : "section"}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="sub">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}
