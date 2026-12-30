import { ArrowUpRight, X } from 'lucide-react';
import { DOC_CHAPTERS, EXTERNAL_LINKS, NAV_CATEGORIES } from '../data/revaultDocs';
import { RevaultLogo } from './RevaultLogo';

interface DocsSidebarProps {
  activeChapterId: string;
  activeAnchorId: string;
  onNavigate: (anchorId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({
  activeChapterId,
  activeAnchorId,
  onNavigate,
  showHeader = false,
}: {
  activeChapterId: string;
  activeAnchorId: string;
  onNavigate: (anchorId: string) => void;
  showHeader?: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      {/* Sidebar brand header (shown inside mobile drawer; desktop already shows brand in top rail) */}
      {showHeader && (
        <div className="border-b border-[var(--line)] px-5 py-4">
          <div className="flex items-center gap-2.5 text-[var(--ink-strong)]">
            <RevaultLogo size={22} />
            <span className="font-display text-[0.9rem] tracking-[0.05em]">REVAULT</span>
          </div>
          <div className="mt-1.5 hud-label text-[var(--faint)]">Public Documentation</div>
        </div>
      )}

      {/* Independently scrollable navigation tree */}
      <nav aria-label="Documentation chapters" className="docs-scroll flex-1 overflow-y-auto px-3 py-5">
        <div className="space-y-5">
          {NAV_CATEGORIES.map((category) => {
            const chapters = category.chapterIds
              .map((id) => DOC_CHAPTERS.find((c) => c.id === id))
              .filter((c): c is NonNullable<typeof c> => Boolean(c));

            return (
              <div key={category.id}>
                <div className="hud-label mb-1.5 px-2 text-[var(--faint)]">{category.label}</div>
                <ul className="space-y-0.5">
                  {chapters.map((chapter) => {
                    const isChapterActive = activeChapterId === chapter.id;
                    const hasStageChildren = chapter.id === 'revault-architecture';

                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => onNavigate(chapter.id)}
                          aria-current={isChapterActive ? 'location' : undefined}
                          className={`flex w-full items-center gap-2.5 px-2 py-1.5 text-left text-[0.845rem] leading-snug transition-colors duration-120 cursor-pointer ${
                            isChapterActive
                              ? 'bg-[var(--invert-bg)] font-medium text-[var(--invert-fg)]'
                              : 'text-[var(--muted)] hover:bg-[var(--bg-raised)] hover:text-[var(--ink-strong)]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] tabular-nums shrink-0 ${
                              isChapterActive ? 'opacity-75' : 'text-[var(--faint)]'
                            }`}
                          >
                            {chapter.number}
                          </span>
                          <span className="truncate">{chapter.navLabel}</span>
                        </button>

                        {/* Nested Stage 01-03 navigation under REVAULT Architecture */}
                        {hasStageChildren && (
                          <ul className="mt-1 space-y-0.5 border-l border-[var(--line)] ml-4 pl-2.5">
                            {chapter.subsections.map((sub) => {
                              const isSubActive = activeAnchorId === sub.id;
                              const shortTitle = sub.title
                                .replace(/^Stage \d+ — REVAULT /, '');
                              const stageDigits = sub.index?.replace('Stage ', '') ?? '';
                              return (
                                <li key={sub.id}>
                                  <button
                                    type="button"
                                    onClick={() => onNavigate(sub.id)}
                                    aria-current={isSubActive ? 'location' : undefined}
                                    aria-label={sub.title}
                                    className={`flex w-full items-center gap-2 px-2 py-1 text-left text-[0.79rem] leading-snug transition-colors duration-120 cursor-pointer whitespace-nowrap ${
                                      isSubActive
                                        ? 'font-medium text-[var(--accent-ink)]'
                                        : 'text-[var(--muted)] hover:text-[var(--ink-strong)]'
                                    }`}
                                  >
                                    <span className="font-mono text-[10px] tabular-nums text-[var(--faint)]">
                                      {stageDigits}
                                    </span>
                                    <span>{shortTitle}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Bottom tagline / external links */}
      <div className="border-t border-[var(--line)] px-5 py-3">
        {showHeader && (
          <div className="mb-3 space-y-2 border-b border-[var(--line)] pb-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {EXTERNAL_LINKS.filter((l) => l.id === 'website' || l.id === 'build-log').map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.12em] ${
                    link.id === 'website' ? 'text-[var(--accent-ink)]' : 'text-[var(--ink)]'
                  }`}
                >
                  <span>{link.shortLabel}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {EXTERNAL_LINKS.filter((l) => l.id !== 'website' && l.id !== 'build-log').map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]"
                >
                  <span>{link.shortLabel}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
          ML-DSA-First · EVM-Compatible
        </div>
      </div>
    </div>
  );
}

export function DocsSidebar({
  activeChapterId,
  activeAnchorId,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: DocsSidebarProps) {
  function handleSelect(anchorId: string) {
    onNavigate(anchorId);
    onCloseMobile();
  }

  return (
    <>
      {/* Persistent Desktop Left Rail */}
      <aside className="no-print hidden w-[272px] shrink-0 border-r border-[var(--line)] bg-[var(--bg)] lg:block">
        <div className="sticky top-[50px] h-[calc(100vh-50px)]">
          <SidebarContent
            activeChapterId={activeChapterId}
            activeAnchorId={activeAnchorId}
            onNavigate={onNavigate}
          />
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Documentation navigation">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            id="mobile-docs-drawer"
            className="relative flex h-full w-[min(86vw,300px)] flex-col border-r border-[var(--line-strong)] bg-[var(--bg)]"
          >
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation drawer"
              className="invert-block absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <SidebarContent
              activeChapterId={activeChapterId}
              activeAnchorId={activeAnchorId}
              onNavigate={handleSelect}
              showHeader
            />
          </aside>
        </div>
      )}
    </>
  );
}
