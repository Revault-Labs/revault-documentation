interface SectionTicksProps {
  corners?: 'top' | 'bottom' | 'all';
}

/**
 * Minimal architectural crosshair corner tick marks from Designui section-shell.
 */
export function SectionTicks({ corners = 'top' }: SectionTicksProps) {
  const showTop = corners === 'top' || corners === 'all';
  const showBottom = corners === 'bottom' || corners === 'all';

  return (
    <>
      {showTop && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[4px] -top-[4px] h-[7px] w-[7px] select-none"
          >
            <span className="absolute left-[3px] top-0 h-[7px] w-px bg-[var(--line-strong)]" />
            <span className="absolute left-0 top-[3px] h-px w-[7px] bg-[var(--line-strong)]" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[4px] -top-[4px] h-[7px] w-[7px] select-none"
          >
            <span className="absolute left-[3px] top-0 h-[7px] w-px bg-[var(--line-strong)]" />
            <span className="absolute left-0 top-[3px] h-px w-[7px] bg-[var(--line-strong)]" />
          </span>
        </>
      )}
      {showBottom && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] select-none"
          >
            <span className="absolute left-[3px] top-0 h-[7px] w-px bg-[var(--line-strong)]" />
            <span className="absolute left-0 top-[3px] h-px w-[7px] bg-[var(--line-strong)]" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] select-none"
          >
            <span className="absolute left-[3px] top-0 h-[7px] w-px bg-[var(--line-strong)]" />
            <span className="absolute left-0 top-[3px] h-px w-[7px] bg-[var(--line-strong)]" />
          </span>
        </>
      )}
    </>
  );
}
