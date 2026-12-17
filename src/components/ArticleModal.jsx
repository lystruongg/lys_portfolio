import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function ArticleModal({ project, modalCopy, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const mediaType = project.mediaType || 'engraving';

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="modal-clipping">
        <div className="modal-topbar">
          <span>
            {modalCopy.archiveLabel} • {project.issue}
          </span>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            {modalCopy.close}
          </button>
        </div>

        <div className="project-meta-row" style={{ marginBottom: '0.5rem' }}>
          <span>{project.categoryLabel}</span>
          <span>{project.year}</span>
        </div>

        <h2 className="modal-headline" id="modal-project-title">
          {project.title}
        </h2>
        <p className="modal-subtitle">{project.subtitle}</p>

        <figure className="plate-figure" style={{ marginBottom: '1rem' }}>
          {mediaType === 'screenshot' && (
            <div className="browser-plate-chrome" aria-hidden="true">
              <span className="chrome-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="chrome-slug">{project.browserSlug || project.issue}</span>
            </div>
          )}
          <div className={`plate-image-wrap is-modal-${mediaType}`}>
            <img
              className={`modal-media-img is-${mediaType}`}
              src={project.image}
              alt={project.title}
            />
          </div>
        </figure>

        {project.videoUrl && (
          <div className="modal-video-box">
            <div className="modal-video-label">▶ {project.videoTitle || 'Project Video Reel'}</div>
            <video
              className="modal-video-player"
              controls
              playsInline
              preload="metadata"
              poster={project.image}
              src={project.videoUrl}
            />
          </div>
        )}

        <div className="project-metrics-strip">
          {project.metrics.map((metric) => (
            <div className="metric-cell" key={metric.label}>
              <span className="metric-val">{metric.value}</span>
              <span className="metric-lbl">{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="modal-two-col">
          <div className="modal-subbox">
            <h4>{modalCopy.problemTitle}</h4>
            <p>{project.problem}</p>
          </div>
          <div className="modal-subbox">
            <h4>{modalCopy.solutionTitle}</h4>
            <p>{project.solution}</p>
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--paper-rose-deep)',
              marginBottom: '0.35rem',
            }}
          >
            {modalCopy.snippetTitle}
          </div>
          <pre className="code-specimen">
            <code>{project.snippet}</code>
          </pre>
        </div>

        <div className="tag-row">
          {project.stack.map((tech) => (
            <span className="tech-tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="lead-actions" style={{ marginTop: '1rem' }}>
          {project.liveUrl && (
            <a className="btn-ink" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              ↗ {modalCopy.visitLive}
            </a>
          )}
          <a
            className={project.liveUrl ? 'btn-outline' : 'btn-ink'}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            ⌘ {modalCopy.viewRepo}
          </a>
        </div>
      </article>
    </div>,
    document.body
  );
}
