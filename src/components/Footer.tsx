import { profile } from "../data";
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from "./icons";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="footer__logo">
          {profile.brand}
          <span className="gradient-text">.{profile.brandSuffix}</span>
        </a>

        <p className="footer__copy">
          © {year} {profile.name}. Todos os direitos reservados.
        </p>

        <div className="footer__social">
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
