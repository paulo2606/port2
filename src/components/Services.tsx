import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "../data";
import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services__head-text > *", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services__head", start: "top 82%" },
      });

      gsap.from(".hero__mock-card", {
        y: 30,
        opacity: 0,
        rotate: 6,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: ".services__visual", start: "top 80%" },
      });
      gsap.from(".hero__mock-badge", {
        y: 16,
        opacity: 0,
        scale: 0.85,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: { trigger: ".services__visual", start: "top 80%" },
      });

      gsap.to(".hero__mock-card", {
        y: -12,
        rotate: -1,
        duration: 4.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".hero__mock-badge--top", {
        y: 10,
        duration: 3.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".hero__mock-badge--bottom", {
        y: -10,
        duration: 3.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 0.3,
      });

      gsap.from(".service-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services__grid",
          start: "top 82%",
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="servicos" ref={rootRef} className="services">
      <div className="container">
        <div className="services__head">
          <div className="services__head-text">
            <span className="eyebrow">O que eu faço</span>
            <h2 className="services__title">
              Um único ponto de contato para tirar seu projeto do papel
            </h2>
          </div>

          <div className="services__visual">
            <div className="hero__dot-grid" />

            <div className="hero__mock-card">
              <div className="hero__mock-card-bar">
                <span className="hero__mock-dot hero__mock-dot--red" />
                <span className="hero__mock-dot hero__mock-dot--yellow" />
                <span className="hero__mock-dot hero__mock-dot--green" />
                <span className="hero__mock-card-title">projeto.ts</span>
              </div>
              <pre className="hero__mock-code">
                <code>
                  <span className="tok-key">const</span>{" "}
                  <span className="tok-var">solucao</span> = {"{"}
                  {"\n"}  site: <span className="tok-bool">true</span>,{"\n"}
                  {"  "}sistema: <span className="tok-bool">true</span>,{"\n"}
                  {"  "}automacao: <span className="tok-bool">true</span>,
                  {"\n"}
                  {"}"}
                  {"\n\n"}
                  <span className="tok-fn">entregar</span>(solucao){"\n"}
                  {"  "}.then(<span className="tok-fn">crescer</span>)
                </code>
              </pre>
            </div>

            <div className="hero__mock-badge hero__mock-badge--top">
              🎯 Web · Sistemas · Automação
            </div>
            <div className="hero__mock-badge hero__mock-badge--bottom">
              ⚡ Resposta em até 24h
            </div>
          </div>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
