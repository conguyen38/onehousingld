import Site from './Site';
import { PageJsonLd } from '@/lib/seo';
import { stateFor } from '@/lib/content';
import { parseRoute } from '@/lib/legacy/routes';
import { notFound } from 'next/navigation';

/** Server-rendered page for one path: full HTML content + its JSON-LD. */
export default function Page({ path }: { path: string }) {
  if (!stateFor(path)) notFound();
  return (
    <>
      <PageJsonLd path={path} />
      <Site key={path} route={parseRoute(path)} />
    </>
  );
}
