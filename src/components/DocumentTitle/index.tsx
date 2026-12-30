import { useEffect } from 'react';
import { useMatches } from 'react-router-dom';

/** Per-route title, set as `handle.title` in the route table: a string, or a function of the loader data. */
export interface RouteHandle {
  title?: string | ((loaderData: unknown) => string | undefined);
}

const SITE_NAME = 'Lisa Herzberg';
// The static title from index.html, used for routes that don't set their own (Home).
const DEFAULT_TITLE = document.title;

/** Keeps the browser tab title in sync with the current route (DOM synchronization). */
export const DocumentTitle = () => {
  const matches = useMatches();
  const leaf = matches[matches.length - 1];
  // `handle` is typed `unknown` by the router; this app only ever sets a RouteHandle on it.
  const handle = leaf?.handle as RouteHandle | undefined;
  const pageTitle = typeof handle?.title === 'function' ? handle.title(leaf.data) : handle?.title;

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${SITE_NAME}` : DEFAULT_TITLE;
  }, [pageTitle]);

  return null;
};
