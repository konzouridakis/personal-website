import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BackgroundSection } from './background-section';
import { CircuitLink } from './circuit-link';
import { Atom, Leaf, Resistor, Spark } from './illustrations';
import { WorkspaceScene } from './workspace-scene';
import { profile } from '@/lib/profile';
import electronicsImage from '@/assets/electronics.jpg';
import healthImage from '@/assets/health-sciences.jpg';

// Publishes the scroll position as --drift so a few drawings can move gently while scrolling.
function useScrollDrift() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let frame = 0;
    const update = () => { frame = 0; root.style.setProperty('--drift', String(Math.round(window.scrollY))); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); root.style.removeProperty('--drift'); };
  }, []);
}

export function PersonalPage({ initialSection }: { initialSection?: string }) {
  useScrollDrift();
  useEffect(() => {
    if (!initialSection) return;
    const frame = requestAnimationFrame(() => document.getElementById(initialSection)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [initialSection]);

  return <>
    <section className="personal-intro" id="about" aria-labelledby="name-heading">
      <span className="doodle doodle-intro-spark"><Spark /></span>
      <span className="doodle doodle-intro-atom"><Atom /></span>
      <div className="intro-grid">
        <div className="intro-copy">
          <span className="intro-location">Hello from {profile.location}</span>
          <h1 id="name-heading">Konstantinos<br /><em>Zouridakis.</em></h1>
          <span className="intro-role">{profile.role}</span>
          <p>{profile.intro}</p>
          <Button asChild variant="editorial" className="intro-scroll"><a href="#interests">A little more about me <ArrowDown /></a></Button>
        </div>
        <WorkspaceScene />
      </div>
    </section>

    <section id="interests" className="band band-moss interests-section" aria-labelledby="interests-heading">
      <span className="doodle doodle-interests-resistor"><Resistor /></span>
      <span className="doodle doodle-interests-leaf"><Leaf /></span>
      <div className="band-inner">
        <div className="section-heading section-heading-wide"><div><span className="section-label">What draws me in</span><h2 id="interests-heading">Curiosity,<br /><em>with a purpose.</em></h2></div><p>{profile.bio}</p></div>
        <CircuitLink />
        <div className="interest-pair">
          <article className="personal-interest"><figure><img src={electronicsImage} width="1472" height="1104" loading="lazy" alt="Close-up of electronic components and copper traces on a circuit board" /><span className="photo-sticker"><Spark /></span><figcaption>from ideas to working systems</figcaption></figure><h3>Electronics</h3><p>I like that electronics asks you to be both creative and precise. There’s science behind every circuit, but also room to explore, experiment, and find a different way forward.</p><span className="interest-topics">Microelectronics · Circuit design · Robotics</span></article>
          <article className="personal-interest"><figure><img src={healthImage} width="1472" height="1104" loading="lazy" alt="Microscope objective lenses above a specimen on a glass slide" /><span className="photo-sticker"><Atom /></span><figcaption>understanding living systems</figcaption></figure><h3>Health sciences</h3><p>I’m drawn to the possibility of using science to improve people’s lives. The connections between electronics, computation, and health are something I’d like to keep exploring.</p><span className="interest-topics">Biomedical signals · Bioinformatics · Computational chemistry</span></article>
        </div>
        <p className="broader-interests">Alongside these, I’m interested in machine learning, signal processing, and how information moves through connected systems.</p>
      </div>
    </section>

    <BackgroundSection />
  </>;
}
