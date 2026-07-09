import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { profile, skills } from "../data";
import "./Hero.css";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero__bg", { scale: 1.12, duration: 1.6, ease: "power2.out" })
        .from(".hero__eyebrow", { y: 16, opacity: 0, duration: 0.6 }, "-=1.1")
        .from(
          ".hero__title-line",
          { y: 60, opacity: 0, duration: 0.9, stagger: 0.12 },
          "-=0.3"
        )
        .from(".hero__sub", { y: 20, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(
          ".hero__actions",
          { y: 20, opacity: 0, duration: 0.7 },
          "-=0.5"
        )
        .from(
          ".hero__skill",
          { y: 14, opacity: 0, duration: 0.5, stagger: 0.06 },
          "-=0.4"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="hero">
      {/* TODO: substituir por imagem/vídeo gerado na Higgsfield (background-image ou <video>) */}
      <div className="hero__bg" />
      <div className="hero__overlay" />

      <div className="container hero__inner">
        <span className="eyebrow hero__eyebrow">
          Disponível para novos projetos
        </span>

        <h1 className="hero__title">
          <span className="hero__title-line">Software sob medida</span>
          <span className="hero__title-line">
            para o seu <span className="gradient-text">negócio crescer</span>
          </span>
        </h1>

        <p className="hero__sub">
          Sou {profile.name.split(" ")[0]}, {profile.role.toLowerCase()}.
          Transformo ideias em sites, sistemas e automações robustas — do
          primeiro protótipo à produção.
        </p>

        <div className="hero__actions">
          <a
            href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
              profile.whatsappMessage
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Falar no WhatsApp
          </a>
          <a href="#projetos" className="btn btn-ghost">
            Ver projetos
          </a>
        </div>

        <ul className="hero__skills">
          {skills.map((skill) => (
            <li key={skill} className="hero__skill">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
