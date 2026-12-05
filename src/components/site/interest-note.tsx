import { ArrowRight } from 'lucide-react';
import { interestNotes } from '@/lib/profile';

export function InterestNote({ note }: { note: (typeof interestNotes)[number] }) {
  return <figure className="interest-note">
    <figcaption><span className="eyebrow">OPEN QUESTION / {note.topic.toUpperCase()}</span><p>{note.question}</p></figcaption>
    <ol className="note-sequence" aria-label={`${note.topic} sequence`}>
      {note.steps.map((step, index) => <li key={step}>{index > 0 && <ArrowRight aria-hidden="true" />}<span>{step}</span></li>)}
    </ol>
  </figure>;
}