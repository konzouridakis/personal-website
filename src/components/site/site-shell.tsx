import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { NotebookDiagram } from './notebook-diagram';
import { Button } from '@/components/ui/button';
import { profile } from '@/lib/profile';

const navigation = [
  { to: '/', label: 'About' },
  { to: '/interests', label: 'Interests' },
  { to: '/education', label: 'Education' },
  { to: '/experience', label: 'Experience' },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return <header className="site-header">
    <Link to="/" className="wordmark" aria-label={`${profile.name} — home`}><span className="monogram-k">k</span><span className="monogram-z">z</span><span className="monogram-dot">.</span></Link>
    <span className="bookmark-accent" aria-hidden="true" />
    <nav aria-label="Main navigation" className="site-nav">
      {navigation.map(({ to, label }) => <Button asChild variant="nav" key={to}><Link to={to} activeOptions={{ exact: true }} aria-current={pathname.replace(/\/$/, '') === to.replace(/\/$/, '') ? 'page' : undefined}>{label}</Link></Button>)}
    </nav>
    <Button asChild variant="contact" className="header-contact"><a href={`mailto:${profile.email}`}>Say hello <ArrowUpRight /></a></Button>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-main"><div><span className="eyebrow">LET’S CONNECT</span><h2>Good things start<br />with a <em>conversation.</em></h2></div><Button asChild variant="editorial"><a href={`mailto:${profile.email}`}>Say hello <ArrowUpRight /></a></Button></div><div className="footer-bottom"><Link to="/" className="footer-name">{profile.name}</Link><span>{profile.location}</span><span>© 2026</span></div></footer>;
}

export function PageIntro({ number, title, accent, description }: { number: string; title: string; accent: string; description: string }) {
  return <section className="page-intro"><span className="eyebrow"><span className="scientific-mark" aria-hidden="true">{number === '02' ? '∑' : number === '03' ? '∆' : '→'}</span>{number} / {title.toUpperCase()}</span><h1>{title}<span className="title-accent">{accent}</span></h1><p>{description}</p><div className="page-notebook"><NotebookDiagram variant={number === '02' ? 'geometry' : 'signal'} /></div></section>;
}

export function PageLink({ to, children }: { to: '/interests' | '/education' | '/experience'; children: React.ReactNode }) {
  return <Button asChild variant="editorial"><Link to={to}>{children}<ArrowUpRight /></Link></Button>;
}
