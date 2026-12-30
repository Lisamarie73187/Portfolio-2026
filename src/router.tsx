import { lazy, Suspense, type ReactElement } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { App } from '@/App';
import { PageLoader } from '@/components/PageLoader';
import { projectsLoader, projectLoader } from '@/data/loaders';
import type { UseProjectResult } from '@/hooks/useProject';

const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
const Resume = lazy(() => import('@/pages/Resume').then((m) => ({ default: m.Resume })));
const Projects = lazy(() => import('@/pages/Projects').then((m) => ({ default: m.Projects })));
const ProjectRoute = lazy(() =>
  import('@/pages/ProjectRoute').then((m) => ({ default: m.ProjectRoute })),
);
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));

const withSuspense = (node: ReactElement) => <Suspense fallback={<PageLoader />}>{node}</Suspense>;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: withSuspense(<Home />), loader: projectsLoader },
      { path: 'about', element: withSuspense(<About />), handle: { title: 'About' } },
      { path: 'resume', element: withSuspense(<Resume />), handle: { title: 'Resume' } },
      {
        path: 'projects',
        element: withSuspense(<Projects />),
        loader: projectsLoader,
        handle: { title: 'Projects' },
      },
      {
        path: 'projects/:slug',
        element: withSuspense(<ProjectRoute />),
        loader: projectLoader,
        // Loader data is `unknown` here; this route's loader always returns UseProjectResult.
        handle: {
          title: (data: unknown) => (data as UseProjectResult | undefined)?.project?.title,
        },
      },
      { path: '*', element: withSuspense(<NotFound />), handle: { title: 'Page not found' } },
    ],
  },
]);
