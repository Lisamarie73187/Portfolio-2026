import { useProject } from '@/hooks/useProject';
import { projectPages } from '@/data/projectPages';
import type { Project, ProjectPageContent, ProjectPageSection } from '@/types';
import { uniqueSectionIds } from './sectionId';

export interface IdentifiedSection {
  id: string;
  section: ProjectPageSection;
}

export interface UseProjectPageResult {
  project: Project | undefined;
  prev: Project | undefined;
  next: Project | undefined;
  content: ProjectPageContent | undefined;
  /** The content sections paired with a unique anchor id each. */
  sections: IdentifiedSection[];
}

export const useProjectPage = (): UseProjectPageResult => {
  const { project, prev, next } = useProject();
  const content = project ? projectPages[project.slug] : undefined;
  const sectionList = content?.sections ?? [];
  const ids = uniqueSectionIds(sectionList.map((section) => section.heading));
  const sections = sectionList.map((section, position) => ({
    id: ids[position],
    section,
  }));
  return { project, prev, next, content, sections };
};
