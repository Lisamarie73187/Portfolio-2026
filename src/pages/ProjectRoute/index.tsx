import { lazy, Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';
import { useProjectRoute } from './useProjectRoute';

const ProjectPage = lazy(() =>
  import('@/pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
);
const ProjectDetail = lazy(() =>
  import('@/pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
);

export const ProjectRoute = () => {
  const showProjectPage = useProjectRoute();

  return (
    <Suspense fallback={<PageLoader />}>
      {showProjectPage ? <ProjectPage /> : <ProjectDetail />}
    </Suspense>
  );
};
