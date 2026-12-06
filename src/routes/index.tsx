import { createFileRoute } from '@tanstack/react-router';
import { PersonalPage } from '@/components/site/personal-page';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/')({
  head: () => pageHead('Hello', 'Meet Konstantinos Zouridakis, a curious computer scientist and engineer in Athens exploring electronics, health sciences, and research.'),
  component: Page,
});

function Page() { return <PersonalPage />; }
