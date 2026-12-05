import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, MoveUpRight } from 'lucide-react';
import { InterestNote } from '@/components/site/interest-note';
import { PageLink } from '@/components/site/site-shell';
import { profile, experience, interestNotes } from '@/lib/profile';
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
      <p className="hero-description">Driven by curiosity.<br />Exploring computation, electronics, and the physical world.</p>
      <div className="hero-bottom"><span>A CURIOUS MIND. A CONNECTED WORLD.</span><a href="#introduction" aria-label="Read my introduction" className="scroll-link"><ArrowDown /></a><span>COMPUTATION / ENGINEERING / SCIENCE</span></div>
    </section>

    <section className="editorial-section introduction" id="introduction">
      <span className="eyebrow">01 / A LITTLE ABOUT ME</span>
      <div className="section-body"><h2>It starts with<br /><em>curiosity.</em></h2><p>{profile.motivation}</p><p>{profile.bio}</p><PageLink to="/interests">What sparks my curiosity</PageLink></div>
      <div className="home-interest-notes">{interestNotes.slice(0, 2).map(note => <InterestNote key={note.topic} note={note} />)}</div>
    </section>

    <section className="current-section"><div className="current-label"><span className="status-dot" /><span className="eyebrow">CURRENTLY</span></div><div><h2>From computation<br />to <em>the physical world.</em></h2><p>Researching microelectronic circuit design at NTUA, while pursuing an MSc in Automation Systems & Robotics.</p><PageLink to="/education">My academic journey</PageLink></div><span className="current-year">2026<br /><span>— ONWARD</span></span></section>

    <section className="editorial-section home-experience"><div className="section-side"><span className="eyebrow">02 / ALONG THE WAY</span><h2>Ideas into<br /><em>practice.</em></h2></div><div className="section-body">{experience.slice(1, 3).map(item => <div className="experience-preview" key={item.company}><div><span className="eyebrow">{item.period}</span><h3>{item.company}</h3><p>{item.role}</p></div><MoveUpRight aria-hidden="true" /></div>)}<PageLink to="/experience">Explore my experience</PageLink></div></section>
  </>;
}
