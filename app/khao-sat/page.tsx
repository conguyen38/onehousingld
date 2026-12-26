import Page from '@/components/Page';
import { metadataFor } from '@/lib/seo';

const PATH = '/khao-sat';

export const revalidate = 86400;

export const metadata = metadataFor(PATH);

export default function Route() {
  return <Page path={PATH} />;
}
