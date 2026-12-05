export function NotebookDiagram({ variant = 'signal' }: { variant?: 'signal' | 'geometry' }) {
  return <div className={`notebook-diagram notebook-diagram-${variant}`} aria-hidden="true">
    <svg viewBox="0 0 160 110" fill="none" className="notebook-drawing">
      <path className="diagram-grid" d="M20 10V95M50 10V95M80 10V95M110 10V95M140 10V95M10 20H150M10 45H150M10 70H150M10 95H150" />
      {variant === 'signal' ? <>
        <path className="diagram-axis" d="M10 58H152M20 98V10M148 55L152 58L148 61M17 14L20 10L23 14" />
        <path className="diagram-ink" d="M20 58C30 58 31 23 41 23S52 89 63 89S74 31 85 31S96 78 107 78S118 45 129 45S140 65 150 65" />
        <circle className="diagram-point" cx="85" cy="31" r="3" />
        <path className="diagram-guide" d="M85 31V95" />
        <text x="145" y="105">t</text><text x="26" y="15">f(t)</text>
      </> : <>
        <path className="diagram-axis" d="M23 91H150M23 91V10M146 88L150 91L146 94" />
        <path className="diagram-ink" d="M38 76L78 23L133 64Z" />
        <path className="diagram-guide" d="M78 23L86 70M38 76L105 44M133 64L58 50" />
        <circle className="diagram-point" cx="78" cy="23" r="3" /><circle className="diagram-point" cx="38" cy="76" r="3" /><circle className="diagram-point" cx="133" cy="64" r="3" />
        <text x="73" y="14">A</text><text x="27" y="80">B</text><text x="139" y="65">C</text>
      </>}
    </svg>
    <span className="diagram-caption">{variant === 'signal' ? 'fig. 01 / signal & structure' : 'fig. 02 / connected systems'}</span>
  </div>;
}