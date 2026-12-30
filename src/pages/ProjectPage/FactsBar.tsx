import type { ProjectPageFact } from '@/types';

export interface FactsBarProps {
  facts: ProjectPageFact[];
}

export const FactsBar = ({ facts }: FactsBarProps) => (
  <dl className="grid gap-6 rounded-2xl bg-ink/5 px-6 py-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink/10 sm:px-0">
    {facts.map((fact) => (
      <div key={fact.label} className="sm:px-8">
        <dt className="text-sm text-muted">{fact.label}</dt>
        <dd className="mt-1 text-lg font-bold leading-snug text-ink">{fact.value}</dd>
      </div>
    ))}
  </dl>
);
