const signalPath = Array.from({ length: 131 }, (_, index) => {
  const x = 20 + index;
  const y = 58 - 27 * Math.sin((index / 65) * 2 * Math.PI);
  return `${index === 0 ? 'M' : 'L'}${x},${y.toFixed(2)}`;
}).join(' ');

export function NotebookDiagram({ variant = 'signal' }: { variant?: 'signal' | 'geometry' }) {
  return <div className={`notebook-diagram notebook-diagram-${variant}`} aria-hidden="true">
    <svg viewBox="0 0 160 110" fill="none" className="notebook-drawing">
      <path className="diagram-grid" d="M20 10V95M50 10V95M80 10V95M110 10V95M140 10V95M10 20H150M10 45H150M10 70H150M10 95H150" />
      {variant === 'signal' ? <>
        <path className="diagram-axis" d="M10 58H152M20 98V10M148 55L152 58L148 61M17 14L20 10L23 14" />
        <path className="diagram-ink" d={signalPath} />
        <path className="diagram-guide" d="M36.25 31V95M101.25 31V95M20 31H150" />
        <path className="diagram-axis" d="M36.25 92V98M101.25 92V98M17 31H23M17 85H23M36.25 20H101.25M36.25 17V23M101.25 17V23" />
        <circle className="diagram-point" cx="36.25" cy="31" r="1.8" />
        <circle className="diagram-point" cx="101.25" cy="31" r="1.8" />
        <text x="67" y="16">T</text><text x="4" y="33">A</text>
        <text x="145" y="105">t</text><text x="26" y="10">x(t)</text><text x="11" y="66">0</text>
      </> : <>
        <path className="diagram-axis" d="M23 91H150M23 91V10M146 88L150 91L146 94" />
        <path className="diagram-ink" d="M38 76L78 23L133 64Z" />
        <path className="diagram-guide" d="M78 23V91M23 23H78M38 76V91M133 64V91M23 64H133" />
        <path className="diagram-axis" d="M74 91V87H78M34 91V87H38M129 91V87H133M78 88V94M133 88V94M20 23H26M20 64H26" />
        <circle className="diagram-point" cx="78" cy="23" r="1.8" /><circle className="diagram-point" cx="38" cy="76" r="1.8" /><circle className="diagram-point" cx="133" cy="64" r="1.8" />
        <text x="73" y="16">A</text><text x="27" y="80">B</text><text x="139" y="65">C</text>
        <text x="145" y="103">x</text><text x="12" y="12">y</text><text x="11" y="101">0</text>
      </>}
    </svg>
    <span className="diagram-caption">{variant === 'signal' ? 'fig. 01 / signal & structure' : 'fig. 02 / connected systems'}</span>
  </div>;
}