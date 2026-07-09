import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card__header", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: { trigger: ".projects__head", start: "top 85%" },
      });

      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projetos" ref={rootRef} className="projects">
      <div className="container">
        <div className="projects__head">
          <span className="eyebrow">Projetos</span>
          <h2 className="projects__title">
            Exemplos do tipo de solução que eu construo
          </h2>
          <p className="projects__sub">
            Cases ilustrativos das frentes em que atuo — sistemas, automações
            e sites. Fale comigo para ver o portfólio completo.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card__image">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="project-card__body">
                <div className="project-card__header">
                  <span className="project-card__category">
                    {project.category}
                  </span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
