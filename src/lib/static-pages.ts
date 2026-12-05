export const contentPaths = ['/', '/interests', '/education', '/experience'] as const;

export function staticPages(base: string) {
  const prefix = base.replace(/\/$/, '');
  return contentPaths.map((path) => ({ path: `${prefix}${path}` }));
}