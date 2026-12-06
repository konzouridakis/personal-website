import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BackgroundSection } from './background-section';
import { profile } from '@/lib/profile';
import electronicsImage from '@/assets/electronics.jpg';
import healthImage from '@/assets/health-sciences.jpg';

export function PersonalPage({ initialSection }: { initialSection?: string }) {
  useEffect(() => {
    if (!initialSection) return;
    const frame = requestAnimationFrame(() => document.getElementById(initialSection)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [initialSection]);

  return <>
    <section className="personal-intro" id="about" aria-labelledby="name-heading">
      <span className="intro-location">{profile.location}</span>
      <h1 id="name-heading">Konstantinos<br /><em>Zouridakis.</em></h1>
      <span className="intro-role">{profile.role}</span>
      <p>{profile.intro}</p>
      <Button asChild variant="editorial" className="intro-scroll"><a href="#interests">A little more about me <ArrowDown /></a></Button>
    </section>

    <section id="interests" className="interests-section page-section" aria-labelledby="interests-heading">
      <div className="section-heading"><span className="section-label">What draws me in</span><h2 id="interests-heading">Curiosity, with a purpose.</h2><p>{profile.bio}</p></div>
      <div className="interest-pair">
        <article className="personal-interest"><figure><img src={electronicsImage} width="1472" height="1104" alt="Close-up of electronic components and copper traces on a circuit board" /><figcaption>Electronics · from ideas to working systems</figcaption></figure><h3>Electronics</h3><p>I like that electronics asks you to be both creative and precise. There’s science behind every circuit, but also room to explore, experiment, and find a different way forward.</p><span className="interest-topics">Microelectronics · Circuit design · Robotics</span></article>
        <article className="personal-interest"><figure><img src={healthImage} width="1472" height="1104" alt="Microscope objective lenses above a specimen on a glass slide" /><figcaption>Health sciences · understanding living systems</figcaption></figure><h3>Health sciences</h3><p>I’m drawn to the possibility of using science to improve people’s lives. The connections between electronics, computation, and health are something I’d like to keep exploring.</p><span className="interest-topics">Biomedical signals · Bioinformatics · Computational chemistry</span></article>
      </div>
      <p className="broader-interests">Alongside these, I’m interested in machine learning, signal processing, and how information moves through connected systems.</p>
    </section>

    <BackgroundSection />
  </>;
}