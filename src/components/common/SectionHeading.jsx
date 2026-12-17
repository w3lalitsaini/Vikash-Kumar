import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  rightSlot = null,
}) {
  const isCentered = align === 'center';

  return (
    <Reveal className={`mb-10 sm:mb-14 ${isCentered ? 'text-center mx-auto max-w-2xl' : ''}`}>
      <div
        className={
          rightSlot && !isCentered
            ? 'flex flex-col md:flex-row md:items-end justify-between gap-6'
            : ''
        }
      >
        <div className={isCentered ? '' : 'max-w-2xl'}>
          {eyebrow && (
            <div
              className={`inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[var(--accent)] mb-3 ${
                isCentered ? 'justify-center' : ''
              }`}
            >
              <span className="h-px w-5 bg-[var(--accent)] opacity-70" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-[var(--text-primary)] font-normal">
            {title}
          </h2>
          {description && (
            <p className="mt-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </Reveal>
  );
}
