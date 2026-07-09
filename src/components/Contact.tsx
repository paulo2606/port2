import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "../data";
import { WhatsAppIcon, GithubIcon, LinkedinIcon, MailIcon, ArrowIcon } from "./icons";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const links = [
  {
    label: "WhatsApp",
    value: profile.phoneDisplay,
    href: `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
      profile.whatsappMessage
    )}`,
    icon: <WhatsAppIcon />,
  },
  {
    label: "E-mail",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <MailIcon />,
  },
  {
    label: "GitHub",
    value: "@paulo2606",
    href: profile.github,
    icon: <GithubIcon />,
  },
  {
    label: "LinkedIn",
    value: "henriqpa",
    href: profile.linkedin,
    icon: <LinkedinIcon />,
  },
];

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact__intro", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact__intro", start: "top 85%" },
      });
      gsap.from(".contact-link", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact__links", start: "top 88%" },
      });
      gsap.from(".contact__phone", {
        x: -60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact__visual", start: "top 85%" },
      });
      gsap.to(".contact__phone", {
        y: -14,
        duration: 3.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contato" ref={rootRef} className="contact">
      <div className="container">
        <div className="contact__top">
          <div className="contact__visual">
            <img
              src="/images/phone.webp"
              alt=""
              className="contact__phone"
              loading="lazy"
            />
          </div>

          <div className="contact__intro">
            <span className="eyebrow">Contato</span>
            <h2 className="contact__title">
              Vamos construir o próximo <span className="gradient-text">projeto</span> juntos?
            </h2>
            <p className="contact__sub">
              Me conte sobre a sua ideia — respondo rápido pelo WhatsApp e
              costumo entregar um primeiro retorno em até 24h úteis.
            </p>

            <a
              href={links[0].href}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary contact__main-cta"
            >
              <WhatsAppIcon />
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className="contact__links">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <span className="contact-link__icon">{link.icon}</span>
              <span className="contact-link__text">
                <strong>{link.label}</strong>
                <span>{link.value}</span>
              </span>
              <span className="contact-link__arrow">
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
