import { useEffect, useState } from 'react';

export default function ReadingProgress({ topLabel }) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setShowTop(scrollTop > 480);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="ink-progress-track no-print" aria-hidden="true">
        <div
          className="ink-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <a
        href="#front-page"
        className={`floating-press-top no-print${showTop ? ' is-visible' : ''}`}
        aria-label={topLabel}
        title={topLabel}
      >
        <span className="floating-top-arrow" aria-hidden="true">
          ↑
        </span>
        <span className="floating-top-text">TOP</span>
      </a>
    </>
  );
}
