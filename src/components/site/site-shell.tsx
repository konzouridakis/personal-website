import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/lib/profile';
import { Lamp, Plant } from './illustrations';

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'interests', label: 'Interests' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
] as const;

export function SiteHeader() {
  return <header className="site-header">
    <Link to="/" className="wordmark" aria-label={`${profile.name} — home`}>KZ<span>.</span></Link>
    <nav aria-label="Main navigation" className="site-nav">
      {navigation.map(({ id, label }) => <Button asChild variant="nav" key={id}><a href={`#${id}`}>{label}</a></Button>)}
    </nav>
    <Button asChild variant="contact" className="header-contact"><a href={`mailto:${profile.email}`}>Say hello <ArrowUpRight /></a></Button>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer band band-rose" id="contact">
    <div className="band-inner footer-main">
      <div><span className="section-label">Let’s talk</span><h2>It’s nice<br /><em>to meet you.</em></h2><p>If we share an interest, or you just want to say hello, I’d be happy to hear from you.</p><Button asChild variant="editorial"><a href={`mailto:${profile.email}`}>Say hello <ArrowUpRight /></a></Button></div>
      <div className="footer-drawing"><span className="footer-plant"><Plant /></span><span className="footer-lamp"><Lamp lit /></span></div>
    </div>
    <div className="footer-bottom"><Link to="/" className="footer-name">{profile.name}</Link><span>{profile.location} · © 2026</span><Button asChild variant="contact"><a href="#about">Back to top ↑</a></Button></div>
  </footer>;
}
