import type { DocCodeBlock } from '../types/docs';
import { CopyButton } from './CopyButton';

interface CodeBlockProps {
  block: DocCodeBlock;
}

/**
 * Renders a restrained token-highlighted technical specification line using pure JSX.
 */
function renderSpecLine(line: string) {
  if (!line.trim()) return <span>{'\u00A0'}</span>;

  // Function / signature line
  if (line.includes(' = ')) {
    const [lhs, rhs] = line.split(' = ');
    return (
      <>
        <span className="text-[var(--ink-strong)]">{lhs}</span>
        <span className="text-[var(--faint)]"> = </span>
        <span className="text-[var(--accent-ink)]">{rhs}</span>
      </>
    );
  }

  // Key : description line
  const colonIdx = line.indexOf(' : ');
  if (colonIdx !== -1) {
    const keyPart = line.slice(0, colonIdx);
    const descPart = line.slice(colonIdx + 3);
    return (
      <>
        <span className="text-[var(--accent-ink)]">{keyPart}</span>
        <span className="text-[var(--faint)]"> : </span>
        <span className="text-[var(--muted)]">{descPart}</span>
      </>
    );
  }

  // Block delimiter
  return <span className="font-medium text-[var(--ink-strong)]">{line}</span>;
}

export function CodeBlock({ block }: CodeBlockProps) {
  const fullText = block.lines.join('\n');

  return (
    <figure className="my-6 border border-[var(--line)] bg-[var(--bg-sunken)]">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--bg-raised)] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="hud-label truncate text-[var(--ink)]">{block.title}</span>
          <span aria-hidden="true" className="hidden text-[var(--faint)] sm:inline">
            /
          </span>
          <span className="hud-label hidden text-[var(--faint)] sm:inline">{block.language}</span>
        </div>
        <CopyButton value={fullText} label="Copy" />
      </div>

      <div className="docs-scroll overflow-x-auto px-4 py-4">
        <pre className="m-0 font-mono text-[13px] leading-[1.7] text-[var(--ink)]">
          <code>
            {block.lines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                <span
                  aria-hidden="true"
                  className="mr-4 inline-block w-5 select-none text-right text-[11px] tabular-nums text-[var(--faint)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                {renderSpecLine(line)}
              </div>
            ))}
          </code>
        </pre>
      </div>

      {block.caption && (
        <figcaption className="border-t border-[var(--line)] px-4 py-2.5 text-[12.5px] leading-relaxed text-[var(--muted)]">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
