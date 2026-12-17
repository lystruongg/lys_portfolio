export default function FrontPageHero({ edition, onOpenResume }) {
  const { hero, sidebar } = edition;

  return (
    <section className="front-page-grid" aria-label="Front Page Lead Story">
      {/* Left 8 Columns: Lead Story with Authentic Editorial Portrait Split */}
      <article className="lead-story">
        <div className="lead-kicker-row">
          <span className="kicker-pill">{hero.kicker}</span>
          <span className="byline-tag">{hero.byline}</span>
        </div>

        <h2 className="lead-headline">{hero.headline}</h2>
        <p className="lead-deck">{hero.deck}</p>

        <div className="lead-feature-split">
          <figure className="plate-figure is-portrait-lead has-photo-corners">
            <div className="plate-image-wrap is-photo-wrap vintage-photo-stage">
              <img
                className="editorial-photo is-hero-portrait"
                src={hero.plateImage}
                alt={hero.plateCaptionText}
                loading="eager"
              />
            </div>
            <figcaption className="plate-caption">
              <span>
                <strong>{hero.plateCaptionLabel}</strong> {hero.plateCaptionText}
              </span>
              <span>{hero.plateCredit}</span>
            </figcaption>
          </figure>

          <div className="lead-story-copy">
            {hero.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'drop-cap' : undefined}>
                {idx === 0 && <span className="dateline-city">{hero.datelineCity}</span>}
                {paragraph}
              </p>
            ))}
          </div>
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

        {/* Front-Page Vintage Broadsheet Highlights Ledger (balances left & right columns) */}
        <div className="front-highlights-box">
          <div className="front-highlights-head">
            <span>❦ {hero.highlightsTitle}</span>
            <span>[{hero.highlightsCode}]</span>
          </div>
          <div className="front-highlights-grid">
            {hero.highlights.map((item) => (
              <div className="front-highlight-cell" key={item.label}>
                <div className="front-highlight-val">{item.value}</div>
                <div className="front-highlight-lbl">{item.label}</div>
                <div className="front-highlight-sub">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="continued-folio no-print">
          <span>
            {edition.langLabel === 'Tiếng Việt'
              ? 'TRANG 01 • HỒ SƠ CÁ NHÂN'
              : 'PAGE 01 • PERSONAL DOSSIER'}
          </span>
          <a href="#selected-works" className="continued-link">
            {edition.langLabel === 'Tiếng Việt'
              ? 'Xem tiếp Mục II — Kho Dự Án ☞'
              : 'Continued in Section II — Projects ☞'}
          </a>
        </div>
      </article>

      {/* Right 4 Columns: Personal Dossier with Cameo Avatar, Dispatches, Pull Quote */}
      <aside className="front-sidebar" aria-label="Personal Dossier and Dispatches">
        <div className="sidebar-box is-framed">
          <h3 className="sidebar-heading">
            <span>{sidebar.telemetryTitle}</span>
            <span style={{ color: 'var(--paper-rose-deep)' }}>[{sidebar.telemetryCode}]</span>
          </h3>

          <div className="dossier-cameo">
            <div className="dossier-cameo-ring">
              <img
                src={sidebar.avatar}
                alt={sidebar.avatarName}
                className="dossier-cameo-img"
                loading="eager"
              />
            </div>
            <div className="dossier-cameo-meta">
              <div className="dossier-cameo-name">{sidebar.avatarName}</div>
              <div className="dossier-cameo-sub">{sidebar.avatarSub}</div>
            </div>
          </div>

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
