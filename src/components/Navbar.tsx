import { useEffect, useState } from "react";
import { profile } from "../data";
import "./Navbar.css";

const links = [
  { href: "#projetos", label: "Projetos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const heroHeight = hero?.offsetHeight ?? window.innerHeight;
      setOverHero(window.scrollY < heroHeight - 80);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${
        overHero && !open ? "navbar--transparent" : ""
      }`}
    >
      <div className="container navbar__inner">
        <a href="#top" className="navbar__logo">
          {profile.brand}
          <span className="gradient-text">.{profile.brandSuffix}</span>
        </a>

        <nav className={`navbar__links ${open ? "navbar__links--open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
              profile.whatsappMessage
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary navbar__cta"
            onClick={handleLinkClick}
          >
            Vamos conversar
          </a>
        </nav>

        <button
          className={`navbar__toggle ${open ? "navbar__toggle--open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
