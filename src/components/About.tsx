import { PROFILE } from "@/data/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section section-border">
      <div className="container">
        <Reveal>
          <p className="section-label">01 — About</p>
          <h2 style={{ marginBottom: "clamp(28px, 4vw, 48px)", maxWidth: "14ch" }}>
            People, products and technology.
          </h2>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={0.08} className="about-paragraphs">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.16} className="about-snapshot">
            <dl style={{ margin: 0 }}>
              <div className="snapshot-meta">
                <dt>Primary Focus</dt>
                <dd>Product Analysis, QA &amp; UX/UI Evaluation</dd>
              </div>
              <div className="snapshot-meta">
                <dt>Practice</dt>
                <dd>Frontend Development &amp; UX Research</dd>
              </div>
            </dl>

            <ul className="highlight-list" aria-label="Professional highlights">
              {PROFILE.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
