import { createFileRoute } from '@tanstack/react-router';
import { PersonalPage } from '@/components/site/personal-page';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/experience')({
  head: () => pageHead('Experience', 'Discover Konstantinos Zouridakis’s research, machine learning, and communications engineering experience.'),
  component: Page,
});

function Page() { return <PersonalPage initialSection="experience" />; }
