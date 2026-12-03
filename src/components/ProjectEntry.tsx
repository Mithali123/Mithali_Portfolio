import type { Project } from "@/data/projects";
import { CaseStudy } from "./CaseStudy";
import { Reveal } from "./Reveal";

interface ProjectEntryProps {
  project: Project;
}

export function ProjectEntry({ project }: ProjectEntryProps) {
  const metaParts = [
    project.company,
    project.period,
    project.context,
    ...project.categories,
  ].filter(Boolean);

  return (
    <Reveal>
      <article className={`project-entry${project.isLead ? " is-lead" : ""}`}>
        <span className="project-index">{project.index}</span>
        <div>
          <div className="project-meta-row">
            {metaParts.map((part, idx) => (
              <span key={`${part}-${idx}`}>
                {idx > 0 && (
                  <span className="project-meta-sep" style={{ marginRight: 16 }}>
                    /
                  </span>
                )}
                {part}
              </span>
            ))}
          </div>

          <h3 className="project-title">{project.title}</h3>

          <div className="project-body-grid">
            <p className="project-desc">{project.description}</p>
            <ul className="project-bullets">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {project.caseStudy && project.caseStudy.length > 0 && (
            <CaseStudy sections={project.caseStudy} projectTitle={project.title} />
          )}
        </div>
      </article>
    </Reveal>
  );
}
