import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
  { label: "GitHub", href: "https://github.com", icon: FaGithub },
  { label: "Email", href: "/", icon: FaEnvelope },
];

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-brand-block">
          <div className="footer-brand">
            <span className="brand-logo footer-logo" aria-hidden="true">S</span>
            <h2 className="footer-title">SmartLogix AI</h2>
          </div>
          <p className="footer-copy">
            Presenting proven work and the people behind each client success.
          </p>
        </div>
        <div className="footer-actions">
          <div className="footer-socials" aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                className="footer-social-link"
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="footer-meta">Built for client confidence and internal pride.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
