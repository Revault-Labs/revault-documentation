import { ArrowRight } from 'lucide-react';
import { STAGE_SUMMARIES } from '../data/revaultDocs';
import { SectionTicks } from './SectionTicks';

interface StagesShowcaseProps {
  onNavigate: (anchorId: string) => void;
}

/**
 * Minimal architectural schematic glyphs for each stage — equal visual weight,
 * square geometric instrument language matching Designui.
 */
function StageSchematic({ stageNumber }: { stageNumber: string }) {
  if (stageNumber === '01') {
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="text-[var(--ink)]"
        aria-hidden="true"
      >
        <rect x="2" y="26" width="40" height="16" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
        <rect x="10" y="8" width="24" height="18" stroke="currentColor" strokeWidth="1.4" />
        <rect x="19" y="14" width="6" height="6" fill="var(--accent)" />
        <line x1="22" y1="26" x2="22" y2="34" stroke="var(--accent-ink)" strokeWidth="1.2" />
        <line x1="16" y1="34" x2="28" y2="34" stroke="var(--line-strong)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (stageNumber === '02') {
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        className="text-[var(--ink)]"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="36" height="28" stroke="var(--line-strong)" strokeWidth="1.2" />
        <rect x="10" y="14" width="11" height="16" stroke="currentColor" strokeWidth="1.4" />
        <rect x="23" y="14" width="11" height="16" stroke="currentColor" strokeWidth="1.4" />
        <rect x="26" y="19" width="5" height="6" fill="var(--accent)" />
        <line x1="21" y1="22" x2="23" y2="22" stroke="var(--accent-ink)" strokeWidth="1.4" />
        <line x1="14" y1="4" x2="14" y2="8" stroke="var(--line-strong)" strokeWidth="1.2" />
        <line x1="30" y1="4" x2="30" y2="8" stroke="var(--line-strong)" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      className="text-[var(--ink)]"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
      <rect x="28" y="4" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
      <rect x="4" y="28" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
      <rect x="28" y="28" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
      <line x1="16" y1="10" x2="28" y2="10" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="16" y1="34" x2="28" y2="34" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="10" y1="16" x2="10" y2="28" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="34" y1="16" x2="34" y2="28" stroke="var(--line-strong)" strokeWidth="1.2" />
      <rect x="19" y="19" width="6" height="6" fill="var(--accent)" />
    </svg>
  );
}

/**
 * Equal-weight three-stage architecture progression cards using Designui's
 * gap-px bg-line hairline grid pattern and square instrument geometry.
 */
export function StagesShowcase({ onNavigate }: StagesShowcaseProps) {
  return (
    <div className="my-10">
      {/* Progression header strip */}
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
        <span className="text-[var(--ink)]">Progression Path</span>
        <span aria-hidden="true" className="text-[var(--faint)]">
          /
        </span>
        <span className="inline-flex flex-wrap items-center gap-2 text-[var(--ink)]">
          <span>REVAULT Protocol</span>
          <ArrowRight className="h-3 w-3 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>REVAULT Engine &amp; Ecosystem</span>
          <ArrowRight className="h-3 w-3 text-[var(--accent-ink)]" aria-hidden="true" />
          <span>REVAULT Network</span>
        </span>
      </div>

      {/* Equal-importance 3-column hairline cell grid */}
      <div className="relative border border-[var(--line)]">
        <SectionTicks corners="all" />
        <div className="grid grid-cols-1 gap-px bg-[var(--line)] md:grid-cols-3">
          {STAGE_SUMMARIES.map((stage, idx) => (
            <article
              key={stage.id}
              className="relative flex flex-col justify-between bg-[var(--bg-raised)] p-6 transition-colors duration-150 hover:bg-[var(--bg)]"
            >
              {/* Subtle horizontal progression connector on desktop */}
              {idx < STAGE_SUMMARIES.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden md:flex items-center justify-center absolute -right-[11px] top-11 z-10 h-5 w-5 border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent-ink)]"
                >
                  <ArrowRight className="h-3 w-3" strokeWidth={2} />
                </span>
              )}

              <div>
                <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
                  <div>
                    <div className="hud-label text-[var(--accent-ink)]">
                      Stage {stage.stageNumber}
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
                      {stage.statusLabel}
                    </div>
                  </div>
                  <StageSchematic stageNumber={stage.stageNumber} />
                </div>

                <h3 className="font-display text-[1.125rem] leading-[1.2] tracking-[-0.02em] text-[var(--ink-strong)]">
                  {stage.name}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.5] text-[var(--muted)]">
                  {stage.subtitle}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--line)] pt-4">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[0.875rem] leading-[1.45] text-[var(--ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 bg-[var(--accent)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--line)] pt-4">
                <div className="hud-label mb-1.5 text-[var(--faint)]">Objective</div>
                <p className="text-[0.84rem] leading-[1.55] text-[var(--muted)]">
                  {stage.objective}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(stage.targetAnchor)}
                  className="invert-block mt-4 inline-flex w-full items-center justify-between border border-[var(--line)] bg-[var(--bg)] px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)] cursor-pointer"
                >
                  <span>Read Stage {stage.stageNumber}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Compact inline evolution path band for Chapter 06 and Chapter 14.
 */
export function EvolutionPathBand() {
  const steps = [
    { num: '01', name: 'REVAULT Protocol', detail: 'Existing EVM Networks' },
    { num: '02', name: 'REVAULT Engine & Ecosystem', detail: 'Geth-Based Execution + Token' },
    { num: '03', name: 'REVAULT Network', detail: 'Independent EVM-Compatible Chain' },
  ];

  return (
    <div className="my-8 border border-[var(--line)] bg-[var(--bg-raised)]">
      <div className="grid grid-cols-1 gap-px bg-[var(--line)] md:grid-cols-3">
        {steps.map((step, i) => (
          <div
            key={step.num}
            className="relative flex flex-col justify-between bg-[var(--bg-raised)] px-5 py-4"
          >
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="pointer-events-none hidden md:flex items-center justify-center absolute -right-[10px] top-1/2 z-10 -translate-y-1/2 h-5 w-5 border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--accent-ink)]"
              >
                <ArrowRight className="h-3 w-3" strokeWidth={2} />
              </span>
            )}
            <div className="hud-label text-[var(--accent-ink)]">Stage {step.num}</div>
            <div className="mt-1.5 font-display text-[0.98rem] leading-tight text-[var(--ink-strong)]">
              {step.name}
            </div>
            <div className="mt-1 font-mono text-[11px] text-[var(--muted)]">{step.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
