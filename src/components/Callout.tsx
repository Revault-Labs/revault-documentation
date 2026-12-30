import { AlertTriangle, Info, Layers, ShieldAlert } from 'lucide-react';
import type { CalloutTone, DocCallout } from '../types/docs';

interface CalloutProps {
  callout: DocCallout;
}

const TONE_META: Record<
  CalloutTone,
  { icon: typeof Info; accentClass: string; surfaceClass: string }
> = {
  info: {
    icon: Info,
    accentClass: 'text-[var(--accent-ink)]',
    surfaceClass: 'bg-[var(--bg-raised)]',
  },
  technical: {
    icon: AlertTriangle,
    accentClass: 'text-[var(--accent-ink)]',
    surfaceClass: 'bg-[var(--bg-raised)]',
  },
  security: {
    icon: ShieldAlert,
    accentClass: 'text-[var(--ink-strong)]',
    surfaceClass: 'bg-[var(--bg-sunken)]',
  },
  planned: {
    icon: Layers,
    accentClass: 'text-[var(--muted)]',
    surfaceClass: 'bg-[var(--bg-raised)]',
  },
};

/**
 * Restrained square-edged callout with 1px hairline border and subtle surface contrast.
 * Avoids thick colored left-border stripes and excessive background tints.
 */
export function Callout({ callout }: CalloutProps) {
  const { icon: Icon, accentClass, surfaceClass } = TONE_META[callout.tone];

  return (
    <aside
      aria-label={callout.label}
      className={`my-6 border border-[var(--line)] ${surfaceClass} px-5 py-4`}
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon className={`h-3.5 w-3.5 shrink-0 ${accentClass}`} strokeWidth={1.75} aria-hidden="true" />
        <span className={`hud-label ${accentClass}`}>{callout.label}</span>
      </div>
      <p className="text-[0.9375rem] leading-[1.65] text-[var(--ink)]">{callout.body}</p>
    </aside>
  );
}
