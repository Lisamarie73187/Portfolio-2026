import type { ProjectPageColumn } from '@/types';
import { RichText } from './RichText';

export interface ColumnsProps {
  columns: ProjectPageColumn[];
}

export const Columns = ({ columns }: ColumnsProps) => (
  <div
    className={`grid gap-10 border-t border-ink/10 pt-10 lg:gap-0 lg:divide-x lg:divide-ink/10 ${
      columns.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
    }`}
  >
    {columns.map((column) => (
      <section
        key={column.heading}
        aria-label={column.heading}
        className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
      >
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {column.heading}
        </h2>

        {column.paragraphs && (
          <div className="mt-4 space-y-4">
            {column.paragraphs.map((text) => (
              <p key={text} className="text-lg leading-relaxed text-ink">
                <RichText text={text} />
              </p>
            ))}
          </div>
        )}

        {column.items && (
          <ul className="mt-4 space-y-3">
            {column.items.map((item) => (
              <li key={item.title} className="flex gap-3 text-lg leading-relaxed text-ink">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                <p>
                  <strong className="font-bold">{item.title}</strong> {item.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    ))}
  </div>
);
