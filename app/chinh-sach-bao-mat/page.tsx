import Page from '@/components/Page';
import { metadataFor } from '@/lib/seo';

const PATH = '/chinh-sach-bao-mat';

// Re-rendered at most once a day, so server-rendered dates (footer year) never go stale.
export const revalidate = 86400;

export const metadata = metadataFor(PATH);

export default function Route() {
  return <Page path={PATH} />;
}
