import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-copy">{site.copyright}</div>
      <div className="footer-links">
        {site.socials.map((item) => (
          <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
