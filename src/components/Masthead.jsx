import { PROFILE_CONFIG } from '../data/edition';
import PressTicker from './PressTicker';

export default function Masthead({
  edition,
  lang,
  onToggleLang,
  pressMode,
  onTogglePressMode,
  showGrid,
  onToggleGrid,
  onOpenResume,
}) {
  const { utility, masthead, nav, ticker } = edition;

  return (
    <header className="masthead" id="front-page">
      {/* Top Utility & Developer Controls */}
      <div className="masthead-utility-bar">
        <div className="utility-meta">
          <span>
            <span className="live-dot" aria-hidden="true" />
            {utility.status}
          </span>
          <span aria-hidden="true">•</span>
          <span>{PROFILE_CONFIG.foundedYear}</span>
        </div>

        <div className="utility-controls">
          <button
            type="button"
            className="press-btn"
            aria-pressed={pressMode === 'evening'}
            onClick={onTogglePressMode}
            title="Switch pastel rose newsprint shade"
          >
            {pressMode === 'morning' ? `☀ ${utility.pressMorning}` : `☾ ${utility.pressEvening}`}
          </button>

          <button
            type="button"
            className="press-btn"
            aria-pressed={showGrid}
            onClick={onToggleGrid}
            title="Toggle 12-column editorial grid overlay"
          >
            ⊞ {showGrid ? utility.gridOn : utility.gridOff}
          </button>

          <button
            type="button"
            className="press-btn"
            onClick={() => onOpenResume('general')}
            title="Open 1-page CV Press Studio (PDF / PNG)"
          >
            ⎙ {utility.printBtn}
          </button>

          <button
            type="button"
            className="press-btn is-active"
            onClick={onToggleLang}
            aria-label={`Switch language from ${lang}`}
          >
            ❦ {utility.editionSwitch}
          </button>
        </div>
      </div>

      {/* Main Broadsheet Titleplate with Flanking Ears */}
      <div className="masthead-banner">
        <aside className="masthead-ear" aria-label={masthead.leftEarLabel}>
          <div className="ear-label">{masthead.leftEarLabel}</div>
          <div className="ear-text">
            {masthead.leftEarLines.map((line) => (
              <span className="ear-line" key={line}>
                {line}
              </span>
            ))}
          </div>
        </aside>

        <div className="masthead-titleplate">
          <div className="masthead-press-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="102" height="102" role="presentation">
              <defs>
                <path
                  id="sealTopArc"
                  d="M 18,60 A 42,42 0 1,1 102,60"
                />
                <path
                  id="sealBottomArc"
                  d="M 102,60 A 42,42 0 1,1 18,60"
                />
              </defs>
              <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <circle
                cx="60"
                cy="60"
                r="51"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 2.5"
              />
              <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="29" y1="49" x2="91" y2="49" stroke="currentColor" strokeWidth="0.9" />
              <line x1="29" y1="71" x2="91" y2="71" stroke="currentColor" strokeWidth="0.9" />

              <text
                fill="currentColor"
                fontSize="7.6"
                fontWeight="700"
                letterSpacing="1.6"
                fontFamily="IBM Plex Mono, monospace"
              >
                <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
                  ★ THE LYS CHRONICLE ★
                </textPath>
              </text>
              <text
                fill="currentColor"
                fontSize="6.8"
                fontWeight="600"
                letterSpacing="1.35"
                fontFamily="IBM Plex Mono, monospace"
              >
                <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
                  SAIGON • PORTFOLIO
                </textPath>
              </text>

              <text
                x="60"
                y="45"
                textAnchor="middle"
                fill="currentColor"
                fontSize="6.5"
                fontWeight="600"
                letterSpacing="1.5"
                fontFamily="IBM Plex Mono, monospace"
              >
                PRESS SEAL
              </text>
              <text
                x="60"
                y="65.5"
                textAnchor="middle"
                fill="currentColor"
                fontSize="16.5"
                fontWeight="900"
                letterSpacing="0.8"
                fontFamily="Playfair Display, Georgia, serif"
              >
                2026
              </text>
              <text
                x="60"
                y="81.5"
                textAnchor="middle"
                fill="currentColor"
                fontSize="6.8"
                fontWeight="700"
                letterSpacing="1.2"
                fontFamily="IBM Plex Mono, monospace"
              >
                {PROFILE_CONFIG.editionNumber}
              </text>
            </svg>
          </div>
          <div className="masthead-overline">{masthead.overline}</div>
          <h1 className="masthead-wordmark">{masthead.wordmark}</h1>
          <div className="masthead-motto-row">
            <span className="motto-ornament" aria-hidden="true">
              ❧
            </span>
            <p className="masthead-motto">{masthead.motto}</p>
            <span className="motto-ornament is-flipped" aria-hidden="true">
              ❧
            </span>
          </div>
        </div>

        <aside className="masthead-ear" aria-label={masthead.rightEarLabel}>
          <div className="ear-label">{masthead.rightEarLabel}</div>
          <div className="ear-text">
            {masthead.rightEarLines.map((line) => (
              <span className="ear-line" key={line}>
                {line}
              </span>
            ))}
          </div>
        </aside>
      </div>

      {/* Dateline Strip */}
      <div className="masthead-dateline">
        <span>{masthead.datelineLeft}</span>
        <span>{masthead.datelineCenter}</span>
        <span>{masthead.datelineRight}</span>
      </div>

      {/* Section Navigation Index */}
      <nav className="nav-strip" aria-label="Broadsheet sections">
        {nav.map((item, idx) => (
          <span key={item.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            {idx > 0 && (
              <span className="nav-sep" aria-hidden="true">
                ✦
              </span>
            )}
            <a className="nav-link" href={`#${item.id}`}>
              {item.label}
            </a>
          </span>
        ))}
      </nav>

      {/* Vintage Telegraph Wire Strip */}
      <PressTicker items={ticker.items} label={ticker.label} />
    </header>
  );
}
