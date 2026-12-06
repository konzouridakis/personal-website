import { createFileRoute } from '@tanstack/react-router';
import { PersonalPage } from '@/components/site/personal-page';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/interests')({
  head: () => pageHead('Interests', 'Explore the electronics and health-science interests of Konstantinos Zouridakis and the curiosity connecting them.'),
  component: Page,
});

function Page() { return <PersonalPage initialSection="interests" />; }
