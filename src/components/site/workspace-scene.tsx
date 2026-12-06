import { useState } from 'react';
import { Books, CircuitBoard, Lamp, Microscope, Oscilloscope, Plant } from './illustrations';

const objects = [
  { id: 'lamp', label: 'Desk lamp', title: 'Curiosity', note: 'It starts here. I like understanding how something works — and then finding a way to make it work.' },
  { id: 'books', label: 'Stack of books', title: 'Always learning', note: 'Computer science is where I started. Electronics and robotics are where I’m continuing to grow.' },
  { id: 'plant', label: 'Potted plant', title: 'Athens, Greece', note: 'Home, and where I study. A good place for ideas to grow.' },
  { id: 'scope', label: 'Oscilloscope', title: 'Signals', note: 'I’m interested in signal processing, and in how information moves through connected systems.' },
  { id: 'board', label: 'Circuit board', title: 'Electronics', note: 'My favourite mix of creativity and science: precise, but with plenty of room to experiment.' },
  { id: 'microscope', label: 'Microscope', title: 'Health sciences', note: 'I’m drawn to using science to improve people’s lives, and I’d like to keep exploring where it meets electronics.' },
] as const;

type ObjectId = (typeof objects)[number]['id'];

function Drawing({ id, active }: { id: ObjectId; active: boolean }) {
  switch (id) {
    case 'lamp': return <Lamp lit={active} />;
    case 'books': return <Books />;
    case 'plant': return <Plant />;
    case 'scope': return <Oscilloscope />;
    case 'board': return <CircuitBoard lit={active} />;
    case 'microscope': return <Microscope />;
  }
}

export function WorkspaceScene() {
  const [activeId, setActiveId] = useState<ObjectId | null>(null);
  const active = objects.find(item => item.id === activeId);

  return <div className="workspace">
    <div className="workspace-scene">
      <svg className="ill workspace-backdrop" viewBox="0 0 600 500" aria-hidden="true">
        <path className="f-rose" d="M70 470 V262 a230 230 0 0 1 460 0 V470Z" />
        <path className="f-none s-paper backdrop-dots" d="M150 300 h.1 M210 330 h.1 M420 150 h.1 M470 200 h.1 M440 260 h.1 M300 90 h.1 M390 330 h.1" />
        <rect className="f-paper" x="150" y="185" width="225" height="14" rx="6" />
        <path className="f-none" d="M180 199 V214 M345 199 V214" />
        <path className="f-none" d="M62 406 V490 M538 406 V490" />
        <rect className="f-paper" x="20" y="380" width="560" height="26" rx="10" />
      </svg>
      {objects.map(item => <button
        key={item.id}
        type="button"
        className={`desk-object desk-${item.id}`}
        aria-pressed={activeId === item.id}
        aria-label={`${item.label} — read a note`}
        onClick={() => setActiveId(current => current === item.id ? null : item.id)}
      ><Drawing id={item.id} active={activeId === item.id} /></button>)}
    </div>
    <div className="desk-note" aria-live="polite">
      <div className="desk-note-card" key={active?.id ?? 'welcome'} data-active={active ? 'true' : 'false'}>
        <h2>{active ? active.title : 'Welcome to my desk'}</h2>
        <p>{active ? active.note : 'Point at or tap anything here — each object holds a short note about what I’m curious about.'}</p>
      </div>
    </div>
  </div>;
}
