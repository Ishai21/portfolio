export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-serif text-[1.9rem] font-semibold tracking-tight text-ink sm:text-[2.25rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
    </div>
  );
}
