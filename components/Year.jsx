'use client';
// Current year for the footer copyright, read in the browser so it never needs a manual edit on 1 January.
// The server-rendered HTML carries the year of the last build / daily revalidation (see `revalidate` in the pages).
import { useSyncExternalStore } from 'react';

const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};

export default function Year() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => BUILD_YEAR);
  return <span>{year}</span>;
}
