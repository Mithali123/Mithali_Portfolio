import { EXPERTISE_BLOCKS } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Expertise() {
  return (
    <section id="expertise" className="section expertise-section">
      <div className="container">
        <Reveal>
          <p className="section-label">02 — Expertise</p>
          <h2>What I do.</h2>
        </Reveal>

        <div className="expertise-list">
          {EXPERTISE_BLOCKS.map((block, i) => (
            <Reveal key={block.index} delay={Math.min(i * 0.05, 0.25)}>
              <article className="expertise-row">
                <span className="expertise-num">{block.index}</span>
                <div>
                  <h3 className="expertise-title">{block.title}</h3>
                  <p className="expertise-summary">{block.summary}</p>
                </div>
                <ul className="expertise-skills">
                  {block.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
