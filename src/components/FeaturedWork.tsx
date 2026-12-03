import { FEATURED_PROJECTS, SECONDARY_PROJECTS } from "@/data/projects";
import { ProjectEntry } from "./ProjectEntry";
import { Reveal } from "./Reveal";

export function FeaturedWork() {
  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal>
          <p className="section-label">03 — Selected Work</p>
          <h2 style={{ marginBottom: 18 }}>Selected work.</h2>
          <p className="lead-copy">
            Projects, products and experiences I&apos;ve explored, tested, evaluated and helped develop.
          </p>
        </Reveal>

        <div className="work-list">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectEntry key={project.slug} project={project} />
          ))}
        </div>

        <div className="secondary-divider">
          <Reveal>
            <p className="section-label" style={{ marginBottom: 8 }}>
              06–09 — Additional Projects
            </p>
          </Reveal>

          <div className="secondary-grid">
            {SECONDARY_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.2)}>
                <article className="secondary-card">
                  <div className="project-meta-row" style={{ marginBottom: 6 }}>
                    <span>{project.index}</span>
                    <span className="project-meta-sep">/</span>
                    <span>{project.categories.join(" / ")}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  {project.researchAreas && (
                    <div style={{ marginTop: 12 }}>
                      <strong style={{ fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        Research areas
                      </strong>
                      <ul className="secondary-tags">
                        {project.researchAreas.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.competitors && (
                    <div style={{ marginTop: 12 }}>
                      <strong style={{ fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        Competitors studied
                      </strong>
                      <ul className="secondary-tags">
                        {project.competitors.map((comp) => (
                          <li key={comp}>{comp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
