// View values for the four pages (landing, contact, privacy, terms): page flags, navigation handlers and the hotline bubble.
// Pure function of (state, setState); used by the client <Site> only. Page metadata lives in lib/seo-data.js.
export function computeVals(s, setState) {
  const go = (p) => (ev) => {
    if (ev && ev.preventDefault) ev.preventDefault();
    setState({ page: p });
    try { window.scrollTo(0, 0); } catch {}
  };
  return {
    isHome: s.page === 'home', isContact: s.page === 'contact', isPrivacy: s.page === 'privacy', isTerms: s.page === 'terms', isReports: s.page === 'reports', isSurvey: s.page === 'survey',
    goHome: go('home'), goPrivacy: go('privacy'), goTerms: go('terms')
  };
}
