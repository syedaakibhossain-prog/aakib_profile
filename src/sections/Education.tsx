// src/sections/Education.tsx
import { education } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { GraduationCapIcon } from '../components/Icons';

export function Education() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const cardRef = useScrollReveal<HTMLDivElement>();
  const { onMouseMove } = useSpotlight<HTMLDivElement>();

  return (
    <section
      id="education"
      className="section section--alt"
      aria-labelledby="education-title"
    >
      <div className="container">
        <div className="section-header reveal" ref={titleRef}>
          <span className="section-number mono">04.</span>
          <h2 className="section-title" id="education-title">
            Education
          </h2>
          <span className="section-line" aria-hidden="true" />
        </div>

        <div
          className="education-card spotlight-card tone-indigo reveal"
          ref={cardRef}
          onMouseMove={onMouseMove}
          role="article"
        >
          <div className="education-icon" aria-hidden="true">
            <GraduationCapIcon width={28} height={28} />
          </div>
          <div className="education-body">
            <div className="education-header">
              <h3 className="education-degree">{education.degree}</h3>
              <span className="education-status-pill mono">
                {education.status} · {education.graduation}
              </span>
            </div>
            <p className="education-spec mono">{education.specialization}</p>
            <div className="education-meta">
              <span>{education.institution}</span>
              <span>{education.location}</span>
              <span>Expected Graduation: {education.graduation}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
