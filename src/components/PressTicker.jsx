export default function PressTicker({ items, label }) {
  const repeated = [...items, ...items];

  return (
    <div className="press-ticker no-print" aria-label={label}>
      <div className="ticker-badge">
        <span className="ticker-star" aria-hidden="true">
          ★
        </span>
        <span>{label}</span>
      </div>

      <div className="ticker-viewport">
        <div className="ticker-track">
          {repeated.map((text, idx) => (
            <span className="ticker-item" key={`${idx}-${text}`}>
              <span>{text}</span>
              <span className="ticker-sep" aria-hidden="true">
                ❦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
