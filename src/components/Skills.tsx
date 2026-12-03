import { TECHNICAL_SKILLS } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="toolkit" className="section toolkit-section section-border" style={{ paddingBottom: 0 }}>
      <div className="container">
        <Reveal>
          <p className="section-label">06 — Toolkit &amp; Academic Background</p>
          <h2 style={{ maxWidth: "14ch" }}>Toolkit &amp; Academic Background</h2>
        </Reveal>

        <div className="toolkit-subhead-wrap">
          <Reveal>
            <p className="toolkit-subhead">A. Technical Skills — Capabilities Index</p>
          </Reveal>
        </div>

        <div className="capabilities-index">
          {TECHNICAL_SKILLS.map((group, idx) => (
            <Reveal key={group.category} delay={Math.min(idx * 0.04, 0.2)}>
              <article className="capability-row">
                <div className="capability-left">
                  <span className="capability-num">0{idx + 1}</span>
                  <h3>{group.category}</h3>
                </div>
                <ul className="capability-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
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
