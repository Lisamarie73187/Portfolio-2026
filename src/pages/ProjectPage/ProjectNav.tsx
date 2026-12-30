import { Link } from 'react-router-dom';
import type { Project } from '@/types';

export interface ProjectNavProps {
  prev: Project | undefined;
  next: Project | undefined;
}

export const ProjectNav = ({ prev, next }: ProjectNavProps) => (
  <nav
    aria-label="More projects"
    className="mt-16 flex items-center justify-between gap-4 border-t border-ink/10 pt-6 text-sm"
  >
    {prev ? (
      <Link to={`/projects/${prev.slug}`} className="group">
        <span className="block text-xs uppercase tracking-wider text-muted">Previous</span>
        <span className="font-display font-bold text-ink transition-colors group-hover:text-primary">
          ← {prev.title}
        </span>
      </Link>
    ) : (
      <span />
    )}
    {next ? (
      <Link to={`/projects/${next.slug}`} className="group text-right">
        <span className="block text-xs uppercase tracking-wider text-muted">Next</span>
        <span className="font-display font-bold text-ink transition-colors group-hover:text-primary">
          {next.title} →
        </span>
      </Link>
    ) : (
      <span />
    )}
  </nav>
);
