// URL <-> page state. The site has four pages: the landing page, contact, privacy policy and terms of use.

export const DEFAULT_STATE = { page: 'home', phone: false };

export function routeFor(s) {
  switch (s.page) {
    case 'contact': return '/lien-he';
    case 'privacy': return '/chinh-sach-bao-mat';
    case 'terms': return '/dieu-khoan';
    case 'reports': return '/bao-cao-thi-truong';
    case 'survey': return '/khao-sat';
    default: return '/';
  }
}

/** Page state for a pathname, or null when the path is not a site route. */
export function parseRoute(path) {
  const parts = String(path || '/').split(/[?#]/)[0].split('/').filter(Boolean);
  if (!parts.length) return { page: 'home' };
  if (parts.length > 1) return null;
  if (parts[0] === 'lien-he') return { page: 'contact' };
  if (parts[0] === 'chinh-sach-bao-mat') return { page: 'privacy' };
  if (parts[0] === 'dieu-khoan') return { page: 'terms' };
  if (parts[0] === 'bao-cao-thi-truong') return { page: 'reports' };
  if (parts[0] === 'khao-sat') return { page: 'survey' };
  return null;
}
