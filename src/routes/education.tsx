import { createFileRoute } from '@tanstack/react-router';
import { PersonalPage } from '@/components/site/personal-page';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/education')({
  head: () => pageHead('Education', 'Explore Konstantinos Zouridakis’s education in computer science, automation systems, and robotics.'),
  component: Page,
});

function Page() { return <PersonalPage initialSection="education" />; }
