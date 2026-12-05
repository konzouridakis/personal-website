import { createFileRoute } from '@tanstack/react-router';
import { Atom, CircuitBoard, Binary, Radio } from 'lucide-react';
import { PageIntro } from '@/components/site/site-shell';
import { InterestNote } from '@/components/site/interest-note';
import { interests, interestNotes } from '@/lib/profile';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/interests')({ head: () => pageHead('Interests', 'Explore Konstantinos Zouridakis’s interests in computation, machine learning, electronics, robotics, signals, and science.'), component: Interests });
const icons = { computation: Binary, electronics: CircuitBoard, signals: Radio, science: Atom };
function Interests() {
  return <><PageIntro number="01" title="Curiosity" accent=", connected." description="Curiosity draws me to these fields: computation, electronics, signals, and the science of living systems." /><section className="interest-grid">{interests.map((item, index) => { const Icon = icons[item.icon as keyof typeof icons]; const note = interestNotes[index]; return <article className="interest-item" key={item.number}><div className="interest-top"><span className="eyebrow">{item.number}</span><Icon aria-hidden="true" /></div><h2>{item.title}</h2><p>{item.description}</p><ul className="topic-list">{item.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>{note && <InterestNote note={note} />}</article>; })}</section></>;
}