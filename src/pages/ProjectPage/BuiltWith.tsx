export interface BuiltWithProps {
  items: string[];
}

export const BuiltWith = ({ items }: BuiltWithProps) => (
  <section aria-labelledby="built-with-heading">
    <h2
      id="built-with-heading"
      className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
    >
      Built with
    </h2>
    <ul className="mt-5 flex flex-wrap gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-bold text-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  </section>
);
