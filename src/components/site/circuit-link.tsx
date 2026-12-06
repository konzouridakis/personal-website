import { useState } from 'react';
import { Zap } from 'lucide-react';

const wire = 'M40 55 H330 L345 55 L355 28 L367 82 L378 44 L386 55 H542';

export function CircuitLink() {
  const [on, setOn] = useState(false);

  return <div className="circuit" data-on={on}>
    <svg className="circuit-drawing" viewBox="0 0 600 112" aria-hidden="true">
      <path className="circuit-wire" d="M40 55 H90 M130 55 H330 L345 55 L355 28 L367 82 L378 44 L386 55 H542" />
      <path className="circuit-signal" d={wire} pathLength={1} />
      <path className="circuit-part" d="M28 36 V74 M40 46 V64" />
      <path className="circuit-part circuit-arm" d="M90 55 H130" />
      <circle className="circuit-node" cx="90" cy="55" r="5" />
      <circle className="circuit-node" cx="130" cy="55" r="5" />
      <path className="circuit-part" d="M212 32 V23 M230 32 V23 M248 32 V23 M212 78 V87 M230 78 V87 M248 78 V87" />
      <rect className="circuit-chip" x="200" y="32" width="60" height="46" rx="7" />
      <path className="circuit-heart" d="M470 76 C449 62 445 45 457 38 C464 34 470 39 470 46 C470 39 476 34 483 38 C495 45 491 62 470 76Z" />
      <path className="circuit-rays" d="M560 22 V14 M584 34 L590 28 M536 34 L530 28 M590 55 H597" />
      <rect className="circuit-node" x="552" y="68" width="16" height="12" rx="3" />
      <circle className="circuit-bulb" cx="560" cy="52" r="18" />
      <text x="230" y="107">electronics</text>
      <text x="470" y="107">health sciences</text>
    </svg>
    <div className="circuit-controls">
      <button type="button" className="circuit-switch" aria-pressed={on} onClick={() => setOn(value => !value)}>
        <Zap aria-hidden="true" /> {on ? 'Open the circuit' : 'Close the circuit'}
      </button>
      <p className="circuit-message" aria-live="polite">{on
        ? 'That’s the connection I keep coming back to: electronics and health sciences, on the same line.'
        : 'Two interests, one open circuit. Flip the switch to connect them.'}</p>
    </div>
  </div>;
}
