import type { ProjectPageImage } from '@/types';
import { optimizedSrc, optimizedSrcSet } from '@/utils/optimizedImage';

export interface SectionImagesProps {
  images: ProjectPageImage[];
  /** Sizes hint for the browser, matching how wide the images render. */
  sizes: string;
}

export const SectionImages = ({ images, sizes }: SectionImagesProps) => (
  <div className="space-y-4">
    {images.map((image) => (
      <div
        key={image.src}
        className={`overflow-hidden rounded-2xl border border-ink/10 ${
          image.compact ? 'mx-auto max-w-4xl' : ''
        }`}
      >
        <img
          src={optimizedSrc(image.src)}
          srcSet={optimizedSrcSet(image.src)}
          sizes={sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
    ))}
  </div>
);
