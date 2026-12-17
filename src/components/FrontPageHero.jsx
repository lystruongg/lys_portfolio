export default function FrontPageHero({ edition, onOpenResume }) {
  const { hero, sidebar } = edition;

  return (
    <section className="front-page-grid" aria-label="Front Page Lead Story">
      {/* Left 8 Columns: Lead Story */}
      <article className="lead-story">
        <div className="lead-kicker-row">
          <span className="kicker-pill">{hero.kicker}</span>
          <span className="byline-tag">{hero.byline}</span>
        </div>

        <h2 className="lead-headline">{hero.headline}</h2>
        <p className="lead-deck">{hero.deck}</p>

        <figure className="plate-figure">
          <div className="plate-image-wrap">
            <img
              className="plate-image"
              src="/images/hero-atelier.jpg"
              alt={hero.plateCaptionText}
              width="1200"
              height="900"
              loading="eager"
            />
          </div>
          <figcaption className="plate-caption">
            <span>
              <strong>{hero.plateCaptionLabel}</strong> {hero.plateCaptionText}
            </span>
            <span>COPPERPLATE ETCHING • PASTEL ROSE STOCK</span>
          </figcaption>
        </figure>

        <div className="editorial-columns">
          {hero.paragraphs.map((paragraph, idx) => (
            <p key={idx} className={idx === 0 ? 'drop-cap' : undefined}>
              {idx === 0 && <span className="dateline-city">{hero.datelineCity}</span>}
              {paragraph}
            </p>
          ))}
        </div>

        <div className="lead-actions no-print">
          <a className="btn-ink" href="#selected-works">
            ☞ {hero.primaryCta}
          </a>
          <button
            type="button"
            className="btn-outline"
            onClick={() => onOpenResume('general')}
          >
            ⎙ {edition.langLabel === 'Tiếng Việt' ? 'Tải CV (PDF / PNG)' : 'Download CV (PDF / PNG)'}
          </button>
          <a className="btn-outline" href="#telegraph">
            ✉ {hero.secondaryCta}
          </a>
        </div>
      </article>

      {/* Right 4 Columns: Telemetry, Wire Dispatches, Pull Quote */}
      <aside className="front-sidebar" aria-label="Engineer Telemetry and Dispatches">
        <div className="sidebar-box is-framed">
          <h3 className="sidebar-heading">
            <span>{sidebar.telemetryTitle}</span>
            <span style={{ color: 'var(--paper-rose-deep)' }}>[{sidebar.telemetryCode}]</span>
          </h3>
          <ul className="telemetry-list">
            {sidebar.telemetry.map((row) => (
              <li className="telemetry-row" key={row.key}>
                <span className="telemetry-key">{row.key}</span>
                <span className={`telemetry-val${row.rose ? ' is-rose' : ''}`}>{row.val}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-box">
          <h3 className="sidebar-heading">
            <span>{sidebar.dispatchesTitle}</span>
            <span style={{ color: 'var(--paper-rose-deep)' }}>• {sidebar.dispatchesCode}</span>
          </h3>
          <ul className="dispatch-list">
            {sidebar.dispatches.map((item) => (
              <li className="dispatch-item" key={item.title}>
                <div className="dispatch-meta">
                  <span>{item.date}</span>
                  <span>[{item.tag}]</span>
                </div>
                <h4 className="dispatch-title">{item.title}</h4>
                <p className="dispatch-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <blockquote className="pull-quote-card" style={{ margin: 0 }}>
          <p className="pull-quote-text">{sidebar.quote}</p>
          <footer className="pull-quote-cite">{sidebar.quoteCite}</footer>
        </blockquote>
      </aside>
    </section>
  );
}
