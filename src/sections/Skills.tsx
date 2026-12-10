// src/sections/Skills.tsx
import { useState } from 'react';
import { skills, type SkillCategory } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { BrainIcon, DatabaseIcon, LayoutIcon, ServerIcon } from '../components/Icons';

type FilterId = 'all' | SkillCategory['id'];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'aiml', label: 'AI / ML' },
  { id: 'dataops', label: 'Data & Ops' },
];

function getCategoryIcon(id: SkillCategory['id']) {
  switch (id) {
    case 'backend':
      return <ServerIcon />;
    case 'frontend':
      return <LayoutIcon />;
    case 'aiml':
      return <BrainIcon />;
    case 'dataops':
      return <DatabaseIcon />;
  }
}

export function Skills() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<FilterId>('all');
  const [hasFiltered, setHasFiltered] = useState(false);

  const visibleSkills =
    filter === 'all' ? skills : skills.filter((cat) => cat.id === filter);

  const handleFilterChange = (next: FilterId) => {
    setHasFiltered(true);
    setFilter(next);
  };

  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-header reveal" ref={titleRef}>
          <span className="section-number mono">02.</span>
          <h2 className="section-title" id="skills-title">
            Skills &amp; Stack
          </h2>
          <span className="section-line" aria-hidden="true" />
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter skills by category">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-pill${filter === f.id ? ' active' : ''}`}
              onClick={() => handleFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={`skills-grid${visibleSkills.length === 1 ? ' skills-grid--single' : ''}`}>
          {visibleSkills.map((cat, idx) => (
            <SkillCard
              key={cat.id}
              category={cat}
              index={idx}
              forceVisible={hasFiltered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  category: cat,
  index,
  forceVisible,
}: {
  category: SkillCategory;
  index: number;
  forceVisible: boolean;
}) {
  const ref = useScrollReveal<HTMLDivElement>(0.1, forceVisible);
  const { onMouseMove } = useSpotlight<HTMLDivElement>();

  return (
    <div
      className={`skill-card spotlight-card tone-${cat.tone} reveal`}
      style={{ transitionDelay: `${index * 80}ms` }}
      ref={ref}
      onMouseMove={onMouseMove}
      role="article"
      aria-label={`${cat.category} skills`}
    >
      <div className="skill-card-top">
        <div className={`skill-card-icon tone-bg-${cat.tone}`} aria-hidden="true">
          {getCategoryIcon(cat.id)}
        </div>
        <span className="skill-count mono">{cat.skills.length} tools</span>
      </div>

      <h3 className="skill-card-category mono">{cat.category}</h3>
      <p className="skill-card-summary">{cat.summary}</p>

      <div className="skill-tags">
        {cat.skills.map((skill) => (
          <span key={skill} className={`tag-pill tag-pill--${cat.tone}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
