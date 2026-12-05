import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, MoveUpRight } from 'lucide-react';
import { NotebookDiagram } from '@/components/site/notebook-diagram';
import { PageLink } from '@/components/site/site-shell';
import { profile, experience } from '@/lib/profile';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/')({
  head: () => pageHead('About', 'Meet Konstantinos Zouridakis, a computer scientist and engineer exploring computation, electronics, and robotics in Athens, Greece.'),
  component: Index,
});

function Index() {
  return <>
    <section className="home-intro" aria-labelledby="name-heading">
      <div className="hero-location"><span className="status-dot" />ATHENS, GREECE</div>
      <h1 id="name-heading">Konstantinos<br /><em>Zouridakis<span className="name-period">.</span></em></h1>
      <p className="hero-role">{profile.role}</p>
      <p className="hero-description">Exploring the space between computation,<br className="desktop-break" /> electronics, and the physical world.</p>
      <div className="hero-bottom"><span>A CURIOUS MIND. A CONNECTED WORLD.</span><a href="#introduction" aria-label="Read my introduction" className="scroll-link"><ArrowDown /></a><span>COMPUTATION / ENGINEERING / SCIENCE</span></div>
      <div className="hero-note hero-note-left"><NotebookDiagram /></div>
      <div className="hero-note hero-note-right"><NotebookDiagram variant="geometry" /></div>
      <span className="notebook-margin notebook-margin-left" aria-hidden="true">[ observation → understanding ]</span>
      <span className="notebook-margin notebook-margin-right" aria-hidden="true">φ / a work in progress</span>
    </section>

    <section className="editorial-section introduction" id="introduction">
      <div className="section-side"><span className="eyebrow"><span className="scientific-mark" aria-hidden="true">∴</span>01 / A LITTLE ABOUT ME</span><div className="section-notebook"><NotebookDiagram variant="geometry" /></div></div>
      <div className="section-body"><h2>Not just one discipline.<br /><em>A world of connections.</em></h2><p>{profile.bio}</p><p>I’m drawn to problems that cross boundaries — where theory becomes something tangible, and an idea becomes a working system.</p><PageLink to="/interests">What sparks my curiosity</PageLink></div>
    </section>

    <section className="current-section"><div className="current-label"><span className="status-dot" /><span className="eyebrow">CURRENTLY</span></div><div><h2>From computation<br />to <em>the physical world.</em></h2><p>Researching microelectronic circuit design at NTUA, while pursuing an MSc in Automation Systems & Robotics.</p><PageLink to="/education">My academic journey</PageLink></div><span className="current-year">2026<br /><span>— ONWARD</span></span></section>

    <section className="editorial-section home-experience"><div className="section-side"><span className="eyebrow">02 / ALONG THE WAY</span><h2>Ideas into<br /><em>practice.</em></h2></div><div className="section-body">{experience.slice(1, 3).map(item => <div className="experience-preview" key={item.company}><div><span className="eyebrow">{item.period}</span><h3>{item.company}</h3><p>{item.role}</p></div><MoveUpRight aria-hidden="true" /></div>)}<PageLink to="/experience">Explore my experience</PageLink></div></section>
  </>;
}
