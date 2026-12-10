// Server-side access to page content: per-route state, SEO fields and the route catalog.
import { DEFAULT_STATE, parseRoute } from './legacy/routes';
export { seoFor, allPaths } from './seo-data';

export function stateFor(path) {
  const r = parseRoute(path);
  return r ? { ...DEFAULT_STATE, ...r } : null;
}
