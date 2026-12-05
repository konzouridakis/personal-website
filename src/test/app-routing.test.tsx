import { QueryClient } from "@tanstack/react-query";
import { createRouter, createMemoryHistory, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { staticPages } from '@/lib/static-pages';

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it('prerenders every personal website page for static hosting', () => {
    expect(staticPages('/')).toEqual([{ path: '/' }, { path: '/interests' }, { path: '/education' }, { path: '/experience' }]);
  });
  it('keeps static output reachable under a GitHub project subdirectory', async () => {
    expect(staticPages('/personal-site/')).toEqual([{ path: '/personal-site/' }, { path: '/personal-site/interests' }, { path: '/personal-site/education' }, { path: '/personal-site/experience' }]);
    const router = createRouter({ routeTree, basepath: '/personal-site/', history: createMemoryHistory({ initialEntries: ['/personal-site/education'] }), context: { queryClient: new QueryClient() } });
    await router.load();
    expect(router.state.matches.at(-1)?.routeId).toBe('/education');
  });
});
