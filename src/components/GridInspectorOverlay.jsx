export default function GridInspectorOverlay({ visible }) {
  if (!visible) return null;

  return (
    <div className="grid-inspector" aria-hidden="true">
      <div className="grid-inspector-inner">
        {Array.from({ length: 12 }, (_, idx) => (
          <div className="grid-col-guide" key={idx}>
            <span>{idx + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
