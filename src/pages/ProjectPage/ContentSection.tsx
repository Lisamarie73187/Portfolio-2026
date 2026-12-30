import type { ProjectPageSection } from '@/types';
import { BulletList } from './BulletList';
import { RichText } from './RichText';
import { SectionImages } from './SectionImages';

export interface ContentSectionProps {
  /** Unique anchor id for this section (see `uniqueSectionIds`). */
  id: string;
  section: ProjectPageSection;
}

export const ContentSection = ({ id, section }: ContentSectionProps) => {
  const { heading, paragraphs, bullets, images, layout } = section;
  const split = layout === 'split';

  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2
        id={`${id}-heading`}
        className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
      >
        {heading}
      </h2>

      {paragraphs.length > 0 && (
        <div className="mt-4 space-y-4">
          {paragraphs.map((text) => (
            <p key={text} className="text-lg leading-relaxed text-ink">
              <RichText text={text} />
            </p>
          ))}
        </div>
      )}

      {split ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          {bullets && <BulletList bullets={bullets} single />}
          {images && (
            <SectionImages
              images={images}
              sizes="(min-width: 1152px) 548px, (min-width: 1024px) 45vw, 100vw"
            />
          )}
        </div>
      ) : (
        <>
          {bullets && bullets.length > 0 && (
            <div className="mt-6">
              <BulletList bullets={bullets} />
            </div>
          )}
          {images && images.length > 0 && (
            <div className="mt-8">
              <SectionImages images={images} sizes="(min-width: 1152px) 1104px, 100vw" />
            </div>
          )}
        </>
      )}
    </section>
  );
};
