import { ArrowUp } from 'lucide-react';
import type { DocChapter } from '../types/docs';
import { getChapterTocHeadings } from '../lib/search';
import { CopyButton } from './CopyButton';

interface TableOfContentsProps {
  activeChapter: DocChapter;
  activeAnchorId: string;
  onNavigate: (anchorId: string) => void;
  onJumpTop: () => void;
}

export function TableOfContents({
  activeChapter,
  activeAnchorId,
  onNavigate,
  onJumpTop,
}: TableOfContentsProps) {
  const headings = getChapterTocHeadings(activeChapter);
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#${activeChapter.id}`
      : `#${activeChapter.id}`;

  return (
    <aside
      aria-label="On this page"
      className="no-print hidden w-[240px] shrink-0 border-l border-[var(--line)] bg-[var(--bg)] xl:block"
    >
      <div className="sticky top-[50px] flex h-[calc(100vh-50px)] flex-col justify-between px-5 py-7">
        <div className="docs-scroll overflow-y-auto">
          <div className="hud-label mb-3 text-[var(--faint)]">On This Page</div>
          <div className="mb-4 border-b border-[var(--line)] pb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
            {activeChapter.categoryLabel} · {activeChapter.number}
          </div>

          <ul className="space-y-1.5">
            {headings.map((heading) => {
              const isActive = activeAnchorId === heading.id;
              return (
                <li key={heading.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(heading.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block w-full text-left text-[0.8rem] leading-[1.45] transition-colors duration-120 cursor-pointer ${
                      heading.level === 3 ? 'pl-3.5' : 'pl-0'
                    } ${
                      isActive
                        ? 'font-medium text-[var(--accent-ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink-strong)]'
                    }`}
                  >
                    {heading.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Utility actions at bottom of TOC */}
        <div className="space-y-2 border-t border-[var(--line)] pt-4">
          <CopyButton
            value={shareUrl}
            label="Copy chapter link"
            className="w-full justify-center"
          />
          <button
            type="button"
            onClick={onJumpTop}
            className="invert-block inline-flex h-7 w-full items-center justify-center gap-1.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] cursor-pointer"
          >
            <ArrowUp className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
