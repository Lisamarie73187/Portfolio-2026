import type { ProjectPageBullet } from '@/types';

export interface BulletListProps {
  bullets: ProjectPageBullet[];
  /** Stack the cards in one column instead of a two-column grid. */
  single?: boolean;
}

export const BulletList = ({ bullets, single = false }: BulletListProps) => (
  <ul className={`grid gap-4 ${single ? '' : 'sm:grid-cols-2'}`}>
    {bullets.map((bullet) => (
      <li key={bullet.title} className="rounded-2xl border border-ink/10 bg-surface p-5">
        <p className="font-display font-bold text-ink">{bullet.title}</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{bullet.description}</p>
      </li>
    ))}
  </ul>
);
