import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { JsonLd } from '@/lib/seo';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/seo-data';
import orgLd from '@/lib/org-ld.json';
import CookieConsent from '@/components/CookieConsent';
import CopyGuard from '@/components/CopyGuard';
import Motion from '@/components/Motion';
import ScrollRuler from '@/components/ScrollRuler';
import Preloader from '@/components/Preloader';
import './legacy.css';
import './globals.css';

// Manrope — the typeface used across onehousing.vn (brand consistency). Variable font: weights 200–800.
const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin', 'vietnamese'],
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: '%s | OneHousing' },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'OneHousing', 'Masterise Homes', 'phân phối dự án Masterise Homes', 'Branded Residences', 'LUMIÈRE Series', 'Masteri Collection',
    'căn hộ hạng sang', 'bất động sản hàng hiệu', 'One Mount Real Estate'
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: 'Công ty Cổ phần One Mount Real Estate',
  category: 'real estate',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: true, email: false, address: false },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'vi_VN', url: SITE_URL, title: SITE_TITLE, description: SITE_DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION, images: [OG_IMAGE.url] }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={manrope.variable}>
      <head>
        {/* Consent Mode v2: analytics allowed by default, ads denied; restores the visitor's saved choice before GTM loads */}
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
              "gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});" +
              "try{var c=JSON.parse(localStorage.getItem('oh-cookie-consent')||'null');if(c){var g=function(b){return b?'granted':'denied'};gtag('consent','update',{analytics_storage:g(c.analytics),ad_storage:g(c.marketing),ad_user_data:g(c.marketing),ad_personalization:g(c.marketing)});}}catch(e){}" +
              "gtag('js',new Date());"
          }}
        />
        {/* Google tag (GTM-WGRJZD9J) */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WGRJZD9J" />
      </head>
      <body>
        <Preloader />
        <JsonLd data={orgLd} />
        {children}
        <CookieConsent />
        <CopyGuard />
        <Motion />
        <ScrollRuler />
      </body>
    </html>
  );
}
