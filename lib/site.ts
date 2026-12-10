// Public origin of the site, used for canonical URLs, sitemap and JSON-LD.
// Set NEXT_PUBLIC_SITE_URL in .env.local (or the hosting env) when the domain differs.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://onehousing.vn').replace(/\/$/, '');
export const SITE_NAME = 'OneHousing';

// The share image is served from whichever host actually hosts this build (the Vercel production URL until the real
// domain points here), so crawlers never fetch it from a domain that serves something else.
const OG_ORIGIN = process.env.NEXT_PUBLIC_SITE_URL
  ? SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : SITE_URL;

// Share image for Open Graph / Twitter cards (public/og-image.jpg, 960x504).
export const OG_IMAGE = {
  url: OG_ORIGIN + '/og-image.jpg?v=3', // bump ?v= when the image changes so Facebook/Zalo/Slack refetch it
  width: 960,
  height: 504,
  alt: 'OneHousing - Phân phối chính thức dự án Masterise Homes'
};
