import { CERTIFICATIONS, EDUCATION_LIST } from "@/data/experience";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section className="section toolkit-academic-section">
      <div className="container">
        <div className="academic-split">
          <Reveal>
            <p className="toolkit-subhead">B. Education — Academic Chronology</p>
            <div className="academic-timeline">
              {EDUCATION_LIST.map((edu) => (
                <article key={edu.degree} className="academic-item">
                  <span className="academic-date">{edu.period}</span>
                  <div>
                    <h3>{edu.degree}</h3>
                    <p>{edu.institution}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="toolkit-subhead">C. Certifications</p>
            <ol className="cert-editorial-list">
              {CERTIFICATIONS.map((cert, idx) => (
                <li key={cert} className="cert-editorial-item">
                  <span className="cert-num">0{idx + 1}</span>
                  <span className="cert-name">{cert}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
