import { useState } from 'react';

export default function FeaturedProjects({ edition, onSelectProject }) {
  const { projectsSection } = edition;
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? projectsSection.items
      : projectsSection.items.filter((item) => item.categories?.includes(activeFilter));

  return (
    <section className="broadsheet-section" id="selected-works" aria-labelledby="works-heading">
      <div className="section-header">
        <div className="section-header-left">
          <span className="section-kicker">{projectsSection.kicker}</span>
          <h2 className="section-title" id="works-heading">
            {projectsSection.title}
          </h2>
        </div>
        <span className="section-folio">{projectsSection.folio}</span>
      </div>

      {/* Category Filter Tabs */}
      <div className="filter-tabs" role="tablist" aria-label="Filter projects by discipline">
        {projectsSection.filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter.key}
            className={`filter-tab${activeFilter === filter.key ? ' is-active' : ''}`}
            onClick={() => setActiveFilter(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Asymmetric Broadsheet Project Clippings */}
      <div className="projects-grid">
        {visibleProjects.map((project, index) => {
          const isLead = activeFilter === 'all' ? project.featured : index === 0 && visibleProjects.length > 1;
          return (
            <article
              key={project.id}
              className={`project-card${isLead ? ' is-featured' : ''}`}
            >
              <div className="project-plate">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="project-issue-badge">{project.issue}</span>
              </div>

              <div className="project-content">
                <div className="project-meta-row">
                  <span>{project.categoryLabel}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-metrics-strip">
                  {project.metrics.map((m) => (
                    <div className="metric-cell" key={m.label}>
                      <span className="metric-val">{m.value}</span>
                      <span className="metric-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="tag-row">
                  {project.stack.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="read-clipping-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    {projectsSection.readMore}
                  </button>
                  {project.liveUrl ? (
                    <a
                      className="section-folio"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--paper-rose-deep)', fontWeight: 600 }}
                    >
                      {projectsSection.liveDemoBadge}
                    </a>
                  ) : (
                    <a
                      className="section-folio"
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GITHUB ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
