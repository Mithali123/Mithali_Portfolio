import { EXPERIENCE_LIST } from "@/data/experience";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="section section-border">
      <div className="container">
        <Reveal>
          <p className="section-label">05 — Selected Experience &amp; Capabilities</p>
          <h2 style={{ maxWidth: "15ch" }}>Selected Experience &amp; Capabilities</h2>
        </Reveal>

        <div className="exp-editorial-list">
          {EXPERIENCE_LIST.map((entry, idx) => (
            <Reveal key={entry.company} delay={idx * 0.08}>
              <article className="exp-editorial-row">
                <div className="exp-editorial-meta">
                  <span className="exp-editorial-idx">0{idx + 1}</span>
                  <span className="timeline-period">{entry.period}</span>
                  <h3>{entry.company}</h3>
                  <p className="timeline-role">{entry.role}</p>
                </div>

                <div className="exp-editorial-body">
                  <ul className="timeline-bullets">
                    {entry.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {entry.projects && (
                    <p className="exp-projects-line">
                      <strong>Projects:</strong> {entry.projects}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
