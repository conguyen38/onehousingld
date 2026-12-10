import Page from '@/components/Page';
import { metadataFor } from '@/lib/seo';

const PATH = '/lien-he';

// Re-rendered at most once a day, so server-rendered dates (footer year) never go stale.
export const revalidate = 86400;

export const metadata = metadataFor(PATH);

export default function Route() {
  return <Page path={PATH} />;
}
