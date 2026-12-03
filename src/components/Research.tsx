import { RESEARCH_OVERVIEW } from "@/data/research";
import { Reveal } from "./Reveal";

export function Research() {
  const { intro, pillars, schoolErp } = RESEARCH_OVERVIEW;

  return (
    <section id="research" className="section research-section">
      <div className="container">
        <Reveal>
          <p className="section-label">04 — UX Research</p>
          <h2 style={{ maxWidth: "12ch", marginBottom: 20 }}>
            Understanding users, not just interfaces.
          </h2>
          <p className="lead-copy">{intro}</p>
        </Reveal>

        <div className="pillars-grid">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={Math.min(idx * 0.04, 0.2)}>
              <div className="pillar-card">
                <span className="pillar-num">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="erp-cards">
          <Reveal>
            <article className="erp-wide-card erp-card-context">
              <div className="erp-card-head">
                <span className="erp-card-label">Card 01 — Research Context</span>
                <span className="erp-card-tag">School ERP Research</span>
              </div>
              <h3>{schoolErp.context}</h3>
              <p>
                Exploratory product and domain research conducted for {schoolErp.context}, structuring key operational problem spaces, comparable ERP platforms, and the core stakeholder roles involved in school workflows.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="erp-wide-card">
              <div className="erp-card-head">
                <span className="erp-card-label">Card 02 — Research Focus Areas</span>
                <span className="erp-card-tag">5 Focus Areas</span>
              </div>
              <ol className="erp-focus-grid">
                {schoolErp.areas.map((area, idx) => (
                  <li key={area} className="erp-focus-item">
                    <span className="erp-focus-num">0{idx + 1}</span>
                    <span className="erp-focus-title">{area}</span>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="erp-wide-card">
              <div className="erp-card-head">
                <span className="erp-card-label">Card 03 — Competitor Landscape</span>
                <span className="erp-card-tag">2 Platforms Studied</span>
              </div>
              <div className="erp-competitor-grid">
                {schoolErp.competitors.map((comp, idx) => (
                  <div key={comp} className="erp-competitor-item">
                    <span className="erp-focus-num">0{idx + 1}</span>
                    <h4>{comp}</h4>
                    <p>Comparable school ERP platform reviewed within the research scope.</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.15}>
            <article className="erp-wide-card">
              <div className="erp-card-head">
                <span className="erp-card-label">Card 04 — Stakeholder Groups</span>
                <span className="erp-card-tag">7 Roles Identified</span>
              </div>
              <ul className="erp-stakeholder-grid">
                {schoolErp.stakeholders.map((role, idx) => (
                  <li key={role} className="erp-stakeholder-item">
                    <span className="erp-focus-num">0{idx + 1}</span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
