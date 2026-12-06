import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus, Minus } from 'lucide-react';
import { Accordion, AccordionItem, AccordionContent } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { education, experience, skills } from '@/lib/profile';

function BackgroundEntry({ value, period, title, subtitle, children }: { value: string; period: string; title: string; subtitle: string; children: React.ReactNode }) {
  return <AccordionItem value={value} className="background-entry">
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger asChild>
        <Button variant="ghost" className="background-trigger">
          <span className="entry-period">{period}</span>
          <span className="entry-heading"><span className="entry-title">{title}</span><span className="entry-subtitle">{subtitle}</span></span>
          <span className="entry-toggle" aria-hidden="true"><Plus className="entry-plus" /><Minus className="entry-minus" /></span>
        </Button>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
    <AccordionContent className="entry-content">{children}</AccordionContent>
  </AccordionItem>;
}

export function BackgroundSection() {
  return <>
    <section id="education" className="background-section page-section" aria-labelledby="education-heading">
      <div className="section-heading"><span className="section-label">My education</span><h2 id="education-heading">Always learning.</h2><p>Computer science is where I started. Electronics and robotics are where I’m continuing to grow.</p></div>
      <Accordion type="multiple" className="background-list">
        {education.map(item => <BackgroundEntry key={item.degree} value={item.degree} period={item.period} title={item.degree} subtitle={item.institution}>
          <span className="entry-status">{item.status}</span><p>{item.description}</p><p>{item.department}</p>
        </BackgroundEntry>)}
        <BackgroundEntry value="certifications" period="Along the way" title="Languages & certifications" subtitle="English, German, and unified communications">
          <ul><li>English Proficiency — Michigan State University</li><li>German — B1 level</li><li>PBXact Certified Essentials — Sangoma University</li></ul>
        </BackgroundEntry>
      </Accordion>
    </section>
    <section id="experience" className="background-section page-section" aria-labelledby="experience-heading">
      <div className="section-heading"><span className="section-label">My experience</span><h2 id="experience-heading">Learning by doing.</h2><p>From communications and machine learning to microelectronics, these are the places I’ve put my curiosity to work.</p></div>
      <Accordion type="multiple" className="background-list">
        {experience.map(item => <BackgroundEntry key={item.company} value={item.company} period={item.period} title={item.company} subtitle={item.role}>
          <p className="entry-place">{item.location}</p><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </BackgroundEntry>)}
        <BackgroundEntry value="toolkit" period="My toolkit" title="A few tools I work with" subtitle="Programming, machine learning, electronics, and visualization">
          <div className="toolkit-grid">{skills.map(skill => <div key={skill.title}><h4>{skill.title}</h4><p>{skill.items}</p></div>)}</div>
        </BackgroundEntry>
      </Accordion>
    </section>
  </>;
}