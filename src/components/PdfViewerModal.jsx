import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function PdfViewerModal({ doc, isVi, onClose }) {
  useEffect(() => {
    if (!doc) return undefined;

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
  }, [doc, onClose]);

  if (!doc) return null;

  return createPortal(
    <div
      className="modal-backdrop pdf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pdf-modal-sheet">
        <div className="pdf-modal-header">
          <div style={{ minWidth: 0 }}>
            <div className="resume-studio-kicker">{doc.meta}</div>
            <h3 className="pdf-modal-title" id="pdf-modal-title">
              {doc.title}
            </h3>
          </div>

          <div className="pdf-modal-actions">
            <a
              className="btn-ink"
              href={doc.url}
              download={doc.filename}
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.72rem' }}
            >
              ↓ {isVi ? 'Tải PDF' : 'Download PDF'}
            </a>
            <a
              className="btn-outline"
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.72rem' }}
            >
              ↗ {isVi ? 'Mở Tab Mới' : 'New Tab'}
            </a>
            <button type="button" className="modal-close-btn" onClick={onClose}>
              {isVi ? 'Đóng [ESC]' : 'Close [ESC]'}
            </button>
          </div>
        </div>

        <div className="pdf-modal-frame-wrap">
          <iframe
            className="pdf-modal-iframe"
            src={`${doc.url}#view=Fit&navpanes=0`}
            title={doc.title}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
