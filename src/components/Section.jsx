export default function Section({ eyebrow, title, children, className = "" }) {
  return (
    <section className={`section ${className}`.trim()}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </section>
  );
}
