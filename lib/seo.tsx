import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { seoFor } from './content';
import { OG_IMAGE } from './site';
import { SITE_NAME, SITE_URL } from './site';

type Seo = { title: string; description: string; ld: unknown };

function seoOrNotFound(path: string): Seo {
  const seo = seoFor(path) as Seo | null;
  if (!seo) notFound();
  return seo;
}

/** Title, description, canonical, Open Graph and Twitter tags for one path. */
export function metadataFor(path: string): Metadata {
  const { title, description } = seoOrNotFound(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'vi_VN', url: SITE_URL + path, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] }
  };
}

/** Page-level structured data (WebPage / ContactPage, breadcrumbs, project list). */
export function PageJsonLd({ path }: { path: string }) {
  const { ld } = seoOrNotFound(path);
  return <JsonLd data={ld} />;
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
