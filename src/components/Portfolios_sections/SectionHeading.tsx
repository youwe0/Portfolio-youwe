interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  count?: number;
}

function SectionHeading({ eyebrow, title, count }: SectionHeadingProps) {
  return (
    <header className="mb-8 sm:mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
        {eyebrow}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {count !== undefined && (
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400">
            {count}
          </span>
        )}
      </div>
    </header>
  );
}

export default SectionHeading;
