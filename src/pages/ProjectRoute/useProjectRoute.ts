import { useProject } from '@/hooks/useProject';
import { featureFlags } from '@/config/featureFlags';
import { projectPages } from '@/data/projectPages';

export const useProjectRoute = (): boolean => {
  const { project } = useProject();
  return featureFlags.newProjectPages && !!project && !!projectPages[project.slug];
};
