/** Anchor id for a section heading, e.g. "Key decisions" -> "key-decisions". */
export const sectionId = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section';

/** One id per heading, in order. Repeated headings get "-2", "-3"... so ids never collide. */
export const uniqueSectionIds = (headings: string[]): string[] => {
  const seen = new Map<string, number>();
  return headings.map((heading) => {
    const base = sectionId(heading);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  });
};
