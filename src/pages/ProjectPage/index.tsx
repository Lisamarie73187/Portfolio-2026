import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/Button';
import { optimizedSrc, optimizedSrcSet } from '@/utils/optimizedImage';
import { BuiltWith } from './BuiltWith';
import { ContentSection } from './ContentSection';
import { FactsBar } from './FactsBar';
import { ProjectNav } from './ProjectNav';
import { Columns } from './Columns';
import { useProjectPage } from './useProjectPage';

export const ProjectPage = () => {
  const { project, prev, next, content, sections } = useProjectPage();

  if (!project || !content) {
    return null;
  }

  return (
    <PageTransition>
      <article className="mx-auto max-w-6xl px-6 py-10 sm:py-16">
        <Link to="/projects" className="text-sm text-muted transition-colors hover:text-primary">
          ← All projects
        </Link>

        <header className="mt-8">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-sm font-semibold text-primary">{project.title}</span>
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {content.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{content.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links?.map((link, index) => (
              <Button key={link.url} href={link.url} variant={index === 0 ? 'primary' : 'outline'}>
                {link.label}
                {' ↗'}
              </Button>
            ))}
          </div>
          {content.headerImages && content.headerImages.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {content.headerImages.map((image, position) => (
                <div key={image.src} className="overflow-hidden rounded-2xl border border-ink/10">
                  <img
                    src={optimizedSrc(image.src)}
                    srcSet={optimizedSrcSet(image.src)}
                    sizes="(min-width: 1152px) 548px, (min-width: 640px) 50vw, 100vw"
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    fetchPriority={position === 0 ? 'high' : undefined}
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          )}
        </header>

        {content.facts && content.facts.length > 0 && (
          <div className="mt-8">
            <FactsBar facts={content.facts} />
          </div>
        )}

        {content.builtWith && content.builtWith.length > 0 && (
          <div className="mt-10">
            <BuiltWith items={content.builtWith} />
          </div>
        )}

        <div className="mt-14 space-y-14">
          {sections.map(({ id, section }) => (
            <ContentSection key={id} id={id} section={section} />
          ))}
        </div>

        {content.columns && content.columns.length > 0 && (
          <div className="mt-14">
            <Columns columns={content.columns} />
          </div>
        )}

        <ProjectNav prev={prev} next={next} />
      </article>
    </PageTransition>
  );
};
