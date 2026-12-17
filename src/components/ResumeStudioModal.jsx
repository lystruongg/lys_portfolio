import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { RESUME_DATA, RESUME_ROLES, RESUME_STUDIO_UI } from '../data/resumes';
import ResumeSheet from './ResumeSheet';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;
const A4_MM_W = 210;
const A4_MM_H = 297;

export default function ResumeStudioModal({ initialLang, initialRole, onClose }) {
  const [role, setRole] = useState(initialRole || 'general');
  const [cvLang, setCvLang] = useState(initialLang || 'vi');
  const [paperStyle, setPaperStyle] = useState('rose');
  const [scale, setScale] = useState(1);
  const [exporting, setExporting] = useState(null);
  const [exportError, setExportError] = useState(null);

  const viewportRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!viewportRef.current) return undefined;

    const measure = () => {
      if (!viewportRef.current) return;
      const available = viewportRef.current.clientWidth - 32;
      const nextScale = Math.min(1, Math.max(0.36, available / A4_WIDTH));
      setScale(nextScale);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, []);

  const ui = RESUME_STUDIO_UI[cvLang];
  const cv = RESUME_DATA[role][cvLang];
  const roleMeta = RESUME_ROLES.find((r) => r.id === role);
  const fileBaseName = `TruongThiKimLy_CV_${roleMeta.fileSlug}_${cvLang.toUpperCase()}`;

  const captureSheetPng = async () => {
    if (!sheetRef.current) return null;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const { toPng } = await import('html-to-image');
    return toPng(sheetRef.current, {
      width: A4_WIDTH,
      height: A4_HEIGHT,
      pixelRatio: 2.5,
      cacheBust: true,
      backgroundColor: paperStyle === 'rose' ? '#F8E9EC' : '#FFFFFF',
    });
  };

  const handleDownloadPng = async () => {
    setExporting('png');
    setExportError(null);
    try {
      const dataUrl = await captureSheetPng();
      if (!dataUrl) return;
      const link = document.createElement('a');
      link.download = `${fileBaseName}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      setExportError(err?.message || 'Could not export PNG');
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadPdf = async () => {
    setExporting('pdf');
    setExportError(null);
    try {
      const dataUrl = await captureSheetPng();
      if (!dataUrl || !sheetRef.current) return;

      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      pdf.addImage(dataUrl, 'PNG', 0, 0, A4_MM_W, A4_MM_H, undefined, 'FAST');

      // Overlay real clickable PDF link annotations over every <a> inside the CV
      const sheetRect = sheetRef.current.getBoundingClientRect();
      if (sheetRect.width > 0 && sheetRect.height > 0) {
        const pxToMmX = A4_MM_W / sheetRect.width;
        const pxToMmY = A4_MM_H / sheetRect.height;
        const anchors = sheetRef.current.querySelectorAll('a[href]');
        anchors.forEach((anchor) => {
          const url = anchor.getAttribute('href');
          if (!url) return;
          const rect = anchor.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const x = (rect.left - sheetRect.left) * pxToMmX;
          const y = (rect.top - sheetRect.top) * pxToMmY;
          const w = rect.width * pxToMmX;
          const h = rect.height * pxToMmY;
          pdf.link(x, y, w, h, { url });
        });
      }

      pdf.save(`${fileBaseName}.pdf`);
    } catch (err) {
      setExportError(err?.message || 'Could not export PDF');
    } finally {
      setExporting(null);
    }
  };

  const handleNativePrint = () => {
    document.body.classList.add('printing-cv');
    const cleanup = () => {
      document.body.classList.remove('printing-cv');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 1200);
  };

  return createPortal(
    <div
      className="resume-studio-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-studio-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-studio-shell">
        {/* Top Header */}
        <div className="resume-studio-header no-print">
          <div className="resume-studio-title-wrap">
            <div className="resume-studio-kicker">{ui.studioKicker}</div>
            <h2 className="resume-studio-title" id="resume-studio-heading">
              {ui.studioTitle}
            </h2>
          </div>

          <div className="resume-studio-actions">
            <button
              type="button"
              className="btn-ink"
              onClick={handleDownloadPdf}
              disabled={exporting !== null}
            >
              ↓ {exporting === 'pdf' ? ui.exportingPdf : ui.downloadPdf}
            </button>

            <button
              type="button"
              className="btn-outline"
              onClick={handleDownloadPng}
              disabled={exporting !== null}
            >
              🖼 {exporting === 'png' ? ui.exportingPng : ui.downloadPng}
            </button>

            <button
              type="button"
              className="press-btn"
              onClick={handleNativePrint}
              disabled={exporting !== null}
            >
              ⎙ {ui.printNative}
            </button>

            <button type="button" className="modal-close-btn" onClick={onClose}>
              {ui.close}
            </button>
          </div>
        </div>

        {/* Role + Language + Paper Controls */}
        <div className="resume-studio-toolbar no-print">
          <div className="studio-control-group" role="tablist" aria-label={ui.roleLabel}>
            <span className="studio-control-label">{ui.roleLabel}:</span>
            {RESUME_ROLES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={role === item.id}
                className={`studio-pill${role === item.id ? ' is-active' : ''}`}
                onClick={() => setRole(item.id)}
              >
                {cvLang === 'vi' ? item.labelVi : item.labelEn}
              </button>
            ))}
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">{ui.langLabel}:</span>
            <button
              type="button"
              className={`studio-pill${cvLang === 'vi' ? ' is-active' : ''}`}
              onClick={() => setCvLang('vi')}
            >
              Tiếng Việt
            </button>
            <button
              type="button"
              className={`studio-pill${cvLang === 'en' ? ' is-active' : ''}`}
              onClick={() => setCvLang('en')}
            >
              English
            </button>
          </div>

          <div className="studio-control-group">
            <span className="studio-control-label">{ui.paperLabel}:</span>
            <button
              type="button"
              className={`studio-pill${paperStyle === 'rose' ? ' is-active' : ''}`}
              onClick={() => setPaperStyle('rose')}
            >
              {ui.paperRose}
            </button>
            <button
              type="button"
              className={`studio-pill${paperStyle === 'white' ? ' is-active' : ''}`}
              onClick={() => setPaperStyle('white')}
            >
              {ui.paperWhite}
            </button>
          </div>
        </div>

        {/* Scaled Live A4 Preview Stage */}
        <div className="resume-preview-viewport" ref={viewportRef}>
          <div className="resume-fit-bar no-print">
            <span className="resume-fit-badge">✓ A4 · 1 PAGE</span>
            <span>{ui.fitNote}</span>
            {exportError && (
              <span style={{ color: '#9b1c2e', fontWeight: 600 }}>({exportError})</span>
            )}
          </div>

          <div
            className="cv-scale-frame"
            style={{
              width: `${Math.round(A4_WIDTH * scale)}px`,
              height: `${Math.round(A4_HEIGHT * scale)}px`,
            }}
          >
            <div
              className="cv-scale-transform"
              style={{ transform: `scale(${scale})` }}
            >
              <ResumeSheet ref={sheetRef} cv={cv} paperStyle={paperStyle} />
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
