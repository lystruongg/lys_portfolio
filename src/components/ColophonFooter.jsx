import { PROFILE_CONFIG } from '../data/edition';

export default function ColophonFooter({ edition }) {
  const { footer } = edition;

  return (
    <footer className="colophon-footer">
      <div className="colophon-grid">
        <div>
          <div className="colophon-mark">
            ❦ {PROFILE_CONFIG.fullName} · {PROFILE_CONFIG.author} — The Lys Chronicle (
            {PROFILE_CONFIG.volume}, {PROFILE_CONFIG.editionNumber})
          </div>
          <div style={{ marginTop: '0.25rem' }}>{footer.colophon}</div>
        </div>

        <a className="press-btn no-print" href="#front-page" style={{ textDecoration: 'none' }}>
          {footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
