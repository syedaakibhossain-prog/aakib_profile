// src/sections/Projects.tsx
import { useState } from 'react';
import { projects, type Project, type ProjectDomain } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { RichText } from '../components/RichText';
import { ImageLightbox } from '../components/ImageLightbox';
import {
  ApiIcon,
  ArrowRightIcon,
  ExpandIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from '../components/Icons';

const DOMAINS: ProjectDomain[] = ['All', 'Full-Stack', 'Real-Time', 'AI / ML'];

export function Projects() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const [domain, setDomain] = useState<ProjectDomain>('All');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const filtered =
    domain === 'All'
      ? projects
      : projects.filter((p) => p.domain.includes(domain));

  const handleDomainChange = (next: ProjectDomain) => {
    setHasFiltered(true);
    setDomain(next);
  };

  const lightboxLiveUrl = lightboxProject?.links.find(
    (l) => l.label === 'Live Demo'
  )?.href;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header reveal" ref={titleRef}>
          <span className="section-number mono">03.</span>
          <h2 className="section-title" id="projects-title">
            Featured Projects
          </h2>
          <span className="section-line" aria-hidden="true" />
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {DOMAINS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={domain === item}
              className={`filter-pill${domain === item ? ' active' : ''}`}
              onClick={() => handleDomainChange(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="projects-list">
          {filtered.map((project, idx) => (
            <ProjectItem
              key={project.title}
              project={project}
              reverseOverride={domain === 'All' ? project.reverse : idx % 2 === 1}
              forceVisible={hasFiltered}
              onPreview={() => setLightboxProject(project)}
            />
          ))}
        </div>
      </div>

      <ImageLightbox
        isOpen={Boolean(lightboxProject)}
        onClose={() => setLightboxProject(null)}
        image={lightboxProject?.image ?? ''}
        alt={lightboxProject?.imageAlt ?? ''}
        title={lightboxProject?.title ?? ''}
        subtitle={lightboxProject?.subtitle ?? ''}
        liveUrl={lightboxLiveUrl}
      />
    </section>
  );
}

function getLinkIcon(label: string) {
  if (label === 'GitHub') return <GitHubIcon width={15} height={15} />;
  if (label === 'Live Demo') return <ExternalLinkIcon width={15} height={15} />;
  if (label === 'API') return <ApiIcon width={15} height={15} />;
  return <ArrowRightIcon width={15} height={15} />;
}

function ProjectItem({
  project,
  reverseOverride,
  forceVisible,
  onPreview,
}: {
  project: Project;
  reverseOverride: boolean;
  forceVisible: boolean;
  onPreview: () => void;
}) {
  const ref = useScrollReveal<HTMLElement>(0.1, forceVisible);
  const { onMouseMove } = useSpotlight<HTMLDivElement>();
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`project-item reveal${reverseOverride ? ' reverse' : ''}`}
      ref={ref}
      aria-label={`${project.title} — ${project.subtitle}`}
    >
      {/* Browser-framed Image Preview */}
      <div className={`project-preview tone-${project.tone}`}>
        <div className="browser-bar">
          <div className="terminal-dots" aria-hidden="true">
            <span className="dot dot--red" />
            <span className="dot dot--amber" />
            <span className="dot dot--green" />
          </div>
          <span className="browser-url mono">{project.liveHost}</span>
          {!imgError && (
            <button
              type="button"
              className="browser-expand-btn"
              onClick={onPreview}
              aria-label={`Expand ${project.title} screenshot`}
              title="Expand preview"
            >
              <ExpandIcon width={14} height={14} />
            </button>
          )}
        </div>

        <div className="project-img-wrap">
          {imgError ? (
            <div className="project-placeholder" role="img" aria-label={project.imageAlt}>
              <span>
                {project.title} — {project.subtitle}
              </span>
            </div>
          ) : (
            <button
              type="button"
              className="project-img-trigger"
              onClick={onPreview}
              aria-label={`View full screenshot of ${project.title}`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="project-img"
                onError={() => setImgError(true)}
                loading="lazy"
              />
              <span className="project-img-overlay" aria-hidden="true">
                <span className="preview-hint mono">
                  <ExpandIcon width={14} height={14} />
                  Click to inspect
                </span>
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="project-content">
        <div className="project-meta-row">
          <p className={`project-label tone-text-${project.tone}`}>{project.label}</p>
          <div className="project-domain-badges">
            {project.domain.map((d) => (
              <span key={d} className="domain-badge mono">
                {d}
              </span>
            ))}
          </div>
        </div>

        <h3 className="project-title-el">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>

        <div
          className={`project-description spotlight-card tone-${project.tone}`}
          onMouseMove={onMouseMove}
        >
          {project.description}
        </div>

        <ul className="bullet-list project-highlights" aria-label="Project highlights">
          {project.highlights.map((segments, i) => (
            <li key={i}>
              <RichText segments={segments} />
            </li>
          ))}
        </ul>

        <div className="project-tech" aria-label="Technologies used">
          {project.techStack.map((t) => (
            <span key={t} className={`tag-pill tag-pill--${project.tone}`}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-links">
          {project.links.map((link) => {
            const isDemo = link.label === 'Live Demo';
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-link${isDemo ? ' project-link--demo' : ''}`}
                aria-label={`${link.label} for ${project.title}`}
              >
                <span className="project-link-icon" aria-hidden="true">
                  {getLinkIcon(link.label)}
                </span>
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}
