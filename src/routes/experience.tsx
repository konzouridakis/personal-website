import { createFileRoute } from '@tanstack/react-router';
import { PageIntro } from '@/components/site/site-shell';
import { experience, skills } from '@/lib/profile';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/experience')({ head: () => pageHead('Experience', 'Research and engineering experience of Konstantinos Zouridakis at NTUA, Space Hellas, Core Innovation, and modulus.'), component: Experience });
function Experience() {
  return <><PageIntro number="03" title="Theory" accent=" into practice." description="Research, engineering, and the lessons learned by building things in the real world." /><section className="timeline">{experience.map(item => <article className="timeline-item" key={item.company}><div className="timeline-meta"><span className="eyebrow">{item.period}</span>{item.current && <span className="study-status"><span className="status-dot" />Ongoing research</span>}</div><div className="timeline-content"><h2>{item.company}</h2><h3>{item.role}</h3><p className="department">{item.location}</p><p>{item.description}</p><ul className="experience-details">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div></article>)}</section><section className="editorial-section skills-section"><div className="section-side"><span className="eyebrow">MY TOOLKIT</span><h2>Tools for<br /><em>the thinking.</em></h2></div><div className="skill-list">{skills.map(skill => <div key={skill.title}><h3>{skill.title}</h3><p>{skill.items}</p></div>)}</div></section></>;
}