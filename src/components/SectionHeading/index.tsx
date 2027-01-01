export interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  /** Heading level. Use "h1" once per page. */
  as?: 'h1' | 'h2';
}

export const SectionHeading = ({
  title,
  eyebrow,
  align = 'center',
  as: Heading = 'h2',
}: SectionHeadingProps) => (
  <div className={align === 'center' ? 'text-center' : 'text-left'}>
    {eyebrow && (
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
    )}
    <Heading className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</Heading>
  </div>
);
