// Hand-drawn style objects for the illustrated workspace. Colors come from the
// fill/stroke helper classes in src/styles.css so they follow the design tokens.
type ObjectProps = { lit?: boolean };

export function Lamp({ lit = false }: ObjectProps) {
  return <svg className="ill" viewBox="0 0 120 200" aria-hidden="true" data-lit={lit}>
    <g transform="translate(64 52) rotate(-30)">
      <path className="lamp-cone" d="M-20 4 L-58 112 H58 L20 4Z" />
    </g>
    <ellipse className="f-moss" cx="45" cy="186" rx="34" ry="9" />
    <path className="f-none" d="M45 178 L22 112 L60 56" />
    <circle className="f-rose" cx="22" cy="112" r="6" />
    <g transform="translate(64 52) rotate(-30)">
      <circle className="lamp-bulb" cx="0" cy="5" r="9" />
      <path className="f-wine" d="M-24 4 L-13 -30 H13 L24 4Z" />
    </g>
  </svg>;
}

export function Plant() {
  return <svg className="ill" viewBox="0 0 120 160" aria-hidden="true">
    <path className="f-moss" d="M60 94 C40 72 30 42 44 14 C62 36 66 66 60 94Z" />
    <path className="f-moss-soft" d="M60 94 C62 62 80 38 106 32 C104 60 88 82 60 94Z" />
    <path className="f-moss-soft" d="M60 94 C44 86 22 80 10 58 C34 56 52 72 60 94Z" />
    <path className="f-rose" d="M33 104 H87 L80 152 H40Z" />
    <rect className="f-rose" x="26" y="92" width="68" height="14" rx="5" />
  </svg>;
}

export function Books() {
  return <svg className="ill" viewBox="0 0 160 110" aria-hidden="true">
    <rect className="f-wine" x="8" y="76" width="144" height="28" rx="5" />
    <path className="f-none s-paper" d="M24 90 H78" />
    <rect className="f-moss" x="22" y="46" width="122" height="30" rx="5" />
    <path className="f-none s-paper" d="M110 54 V68 M122 54 V68" />
    <g transform="rotate(-5 70 33)">
      <rect className="f-paper" x="16" y="20" width="108" height="26" rx="5" />
      <path className="f-none" d="M32 33 H74" />
    </g>
  </svg>;
}

export function Microscope() {
  return <svg className="ill" viewBox="0 0 130 180" aria-hidden="true">
    <path className="f-moss" d="M84 156 C104 124 102 82 74 58 L86 44 C124 74 126 126 106 156Z" />
    <rect className="f-wine" x="16" y="154" width="102" height="16" rx="8" />
    <rect className="f-wine" x="40" y="108" width="58" height="9" rx="4" />
    <g transform="translate(60 58) rotate(-25)">
      <rect className="f-rose" x="-7" y="24" width="14" height="16" rx="3" />
      <rect className="f-paper" x="-12" y="-42" width="24" height="68" rx="6" />
      <rect className="f-wine" x="-8" y="-56" width="16" height="15" rx="4" />
    </g>
  </svg>;
}

export function CircuitBoard({ lit = false }: ObjectProps) {
  return <svg className="ill" viewBox="0 0 180 120" aria-hidden="true" data-lit={lit}>
    <rect className="f-moss" x="6" y="10" width="168" height="100" rx="14" />
    <path className="f-none s-paper" d="M64 52 H38 V30 M116 68 H146 V92 M90 80 V96 H52 M116 52 H132 L146 40" />
    <circle className="f-paper" cx="38" cy="28" r="4" />
    <circle className="f-paper" cx="146" cy="94" r="4" />
    <circle className="f-paper" cx="50" cy="96" r="4" />
    <rect className="f-wine" x="64" y="40" width="52" height="40" rx="5" />
    <path className="f-none" d="M76 40 V32 M90 40 V32 M104 40 V32 M76 80 V88 M104 80 V88" />
    <circle className="board-led" cx="148" cy="34" r="10" />
  </svg>;
}

export function Oscilloscope() {
  return <svg className="ill" viewBox="0 0 170 130" aria-hidden="true">
    <path className="f-none" d="M52 14 V6 H118 V14" />
    <rect className="f-wine" x="24" y="112" width="20" height="10" rx="3" />
    <rect className="f-wine" x="126" y="112" width="20" height="10" rx="3" />
    <rect className="f-paper" x="6" y="14" width="158" height="100" rx="16" />
    <rect className="f-wine" x="20" y="28" width="88" height="64" rx="9" />
    <path className="f-none s-rose scope-wave" d="M28 60 q9 -30 18 0 t18 0 t18 0 t18 0" />
    <circle className="f-rose" cx="136" cy="46" r="11" />
    <path className="f-none" d="M136 46 L142 38" />
    <circle className="f-moss-soft" cx="136" cy="80" r="11" />
    <path className="f-none" d="M136 80 L128 76" />
  </svg>;
}

export function Atom() {
  return <svg className="ill" viewBox="0 0 80 80" aria-hidden="true">
    <ellipse className="f-none" cx="40" cy="40" rx="34" ry="13" />
    <ellipse className="f-none" cx="40" cy="40" rx="34" ry="13" transform="rotate(60 40 40)" />
    <ellipse className="f-none" cx="40" cy="40" rx="34" ry="13" transform="rotate(120 40 40)" />
    <circle className="f-rose" cx="40" cy="40" r="7" />
  </svg>;
}

export function Spark() {
  return <svg className="ill" viewBox="0 0 60 60" aria-hidden="true">
    <path className="f-glow" d="M30 4 C32 20 40 28 56 30 C40 32 32 40 30 56 C28 40 20 32 4 30 C20 28 28 20 30 4Z" />
  </svg>;
}

export function Resistor() {
  return <svg className="ill" viewBox="0 0 120 40" aria-hidden="true">
    <path className="f-none" d="M4 20 H28 L36 6 L48 34 L60 6 L72 34 L84 6 L92 20 H116" />
  </svg>;
}

export function Leaf() {
  return <svg className="ill" viewBox="0 0 70 70" aria-hidden="true">
    <path className="f-moss-soft" d="M10 60 C6 30 26 10 60 10 C60 44 40 64 10 60Z" />
    <path className="f-none" d="M10 60 L44 26" />
  </svg>;
}
