import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOC_CHAPTERS, DOC_META, EXTERNAL_LINKS } from '../data/revaultDocs';
import { getAdjacentChapters } from '../lib/search';
import type { DocTable } from '../types/docs';
import { ArchitectureDiagram } from './ArchitectureDiagrams';
import { Callout } from './Callout';
import { CodeBlock } from './CodeBlock';
import { CopyButton } from './CopyButton';
import { SectionTicks } from './SectionTicks';
import { EvolutionPathBand, StagesShowcase } from './StagesShowcase';

interface DocsArticleProps {
  activeChapterId: string;
  onNavigate: (anchorId: string) => void;
}

function getSectionUrl(anchorId: string): string {
  if (typeof window === 'undefined') return `#${anchorId}`;
  return `${window.location.origin}${window.location.pathname}#${anchorId}`;
}

function DocTableBlock({ table }: { table: DocTable }) {
  return (
    <figure className="my-7 border border-[var(--line)] bg-[var(--bg-raised)]">
      {table.caption && (
        <figcaption className="border-b border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
          {table.caption}
        </figcaption>
      )}
      <div className="docs-scroll overflow-x-auto">
        <table className={`w-full border-collapse text-left ${table.minWidthClass ?? 'min-w-[600px]'}`}>
          <thead>
            <tr className="border-b border-[var(--line-strong)] bg-[var(--bg)]">
              {table.headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.13em] text-[var(--ink-strong)]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {table.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="transition-colors duration-100 hover:bg-[var(--bg)]"
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`px-4 py-3 align-top text-[0.875rem] leading-[1.55] ${
                      cellIdx === 0
                        ? 'font-medium text-[var(--ink-strong)]'
                        : 'text-[var(--ink)]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function DocsArticle({ activeChapterId, onNavigate }: DocsArticleProps) {
  const { prev, next } = getAdjacentChapters(DOC_CHAPTERS, activeChapterId);

  return (
    <main id="main" className="min-w-0 flex-1 bg-[var(--bg)]">
      {/* Refined Documentation Introduction Header */}
      <section className="relative border-b border-[var(--line)] bg-[var(--bg)] px-6 py-12 sm:px-10 md:py-16 lg:px-12">
        <SectionTicks corners="bottom" />
        <div className="mx-auto max-w-3xl">
          <div className="hud-label text-[var(--accent-ink)]">{DOC_META.eyebrow}</div>
          <h1 className="font-display mt-4 text-3xl leading-[1.04] tracking-[-0.03em] text-[var(--ink-strong)] sm:text-4xl md:text-[2.85rem] text-balance">
            {DOC_META.titlePrefix}{' '}
            <span className="font-serif-accent text-[1.08em] font-normal tracking-[-0.01em]">
              {DOC_META.titleAccent}
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.68] text-[var(--muted)] sm:text-[1.125rem]">
            {DOC_META.intro}
          </p>

          {/* Subtle unboxed metadata row + live engineering status links */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[var(--line)] pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--faint)]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {DOC_META.tags.map((tag, i) => (
                <span key={tag} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span>{tag}</span>
                  {i < DOC_META.tags.length - 1 && (
                    <span aria-hidden="true" className={i === 1 ? 'hidden sm:inline' : ''}>
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <div className="no-print flex flex-wrap items-center gap-x-4 gap-y-1">
              {EXTERNAL_LINKS.filter((l) => l.id === 'build-log' || l.id === 'github').map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--muted)] transition-colors duration-120 hover:text-[var(--accent-ink)] whitespace-nowrap"
                >
                  <span>{link.id === 'build-log' ? 'Live Build Log' : 'Source'}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Long-Form Technical Documentation */}
      <article className="doc-prose px-6 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-3xl">
          {DOC_CHAPTERS.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              data-doc-anchor
              data-chapter-id={chapter.id}
              className="border-b border-[var(--line)] pt-10 pb-12 md:pt-12 md:pb-16 last:border-b-0"
            >
              {/* Chapter Eyebrow & Heading */}
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--faint)]">
                    <span className="tabular-nums text-[var(--accent-ink)]">
                      {chapter.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{chapter.categoryLabel}</span>
                    {chapter.statusLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--muted)]">{chapter.statusLabel}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display mt-2 text-[1.625rem] leading-[1.12] tracking-[-0.025em] text-[var(--ink-strong)] sm:text-[1.875rem] text-balance">
                    {chapter.title}
                  </h2>
                </div>
                <CopyButton
                  value={getSectionUrl(chapter.id)}
                  label={chapter.title}
                  variant="link"
                  className="no-print mt-4"
                />
              </div>

              {/* Chapter Paragraphs */}
              {chapter.paragraphs && (
                <div className="space-y-4">
                  {chapter.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              )}

              {/* Chapter Ordered List */}
              {chapter.orderedList && (
                <ol className="my-6 space-y-2.5 border border-[var(--line)] bg-[var(--bg-raised)] p-5">
                  {chapter.orderedList.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-[0.95rem] leading-[1.6] text-[var(--ink)]"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-medium tabular-nums text-[var(--accent-ink)] shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              )}

              {/* Chapter Bullet List */}
              {chapter.list && (
                <ul className="my-5 space-y-2 pl-1">
                  {chapter.list.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-[0.96rem] leading-[1.6] text-[var(--ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Three-Stage Dedicated Presentation */}
              {chapter.showStagesShowcase && <StagesShowcase onNavigate={onNavigate} />}

              {/* Chapter Architecture Diagram */}
              {chapter.diagram && (
                <ArchitectureDiagram
                  id={chapter.diagram.id}
                  title={chapter.diagram.title}
                  caption={chapter.diagram.caption}
                />
              )}

              {/* Chapter Table */}
              {chapter.table && <DocTableBlock table={chapter.table} />}

              {/* Compact Evolution Path Band */}
              {chapter.showEvolutionPath && <EvolutionPathBand />}

              {/* Chapter Callout */}
              {chapter.callout && <Callout callout={chapter.callout} />}

              {/* Emphasis Banner (Conclusion) */}
              {chapter.emphasisBanner && (
                <p className="mt-6 font-serif-accent text-[1.45rem] leading-[1.35] text-[var(--ink-strong)] sm:text-[1.65rem]">
                  {chapter.emphasisBanner}
                </p>
              )}

              {/* Closing Brand Tagline */}
              {chapter.closingTagline && (
                <div className="mt-10 border border-[var(--line)] bg-[var(--bg-raised)] px-6 py-8 text-center">
                  <div className="hud-label text-[var(--accent-ink)]">REVAULT</div>
                  <div className="font-display mt-3 text-[1.3rem] uppercase tracking-[0.04em] text-[var(--ink-strong)] sm:text-[1.5rem]">
                    {chapter.closingTagline.headline}
                  </div>
                  <div className="mt-2 text-[0.9375rem] text-[var(--muted)]">
                    {chapter.closingTagline.subline}
                  </div>
                </div>
              )}

              {/* Subsections */}
              {chapter.subsections.length > 0 && (
                <div className="mt-8 space-y-11">
                  {chapter.subsections.map((sub) => (
                    <div
                      key={sub.id}
                      id={sub.id}
                      data-doc-anchor
                      data-chapter-id={chapter.id}
                      className={
                        sub.index
                          ? 'border-t border-[var(--line)] pt-9 first:border-t-0 first:pt-0'
                          : ''
                      }
                    >
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <div>
                          {sub.index && (
                            <div className="hud-label mb-1.5 text-[var(--accent-ink)]">
                              {sub.index}
                            </div>
                          )}
                          {sub.level === 2 ? (
                            <h3 className="font-display text-[1.275rem] leading-[1.2] tracking-[-0.02em] text-[var(--ink-strong)] sm:text-[1.375rem]">
                              {sub.title}
                            </h3>
                          ) : (
                            <h4 className="font-display text-[1.05rem] leading-[1.25] tracking-[-0.015em] text-[var(--ink-strong)]">
                              {sub.title}
                            </h4>
                          )}
                          {sub.subtitle && (
                            <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-[var(--muted)]">
                              {sub.subtitle}
                            </p>
                          )}
                        </div>
                        <CopyButton
                          value={getSectionUrl(sub.id)}
                          label={sub.title}
                          variant="link"
                          className="no-print"
                        />
                      </div>

                      {sub.paragraphs && (
                        <div className="space-y-4">
                          {sub.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      )}

                      {/* Component / Ecosystem / Principle Grid */}
                      {sub.specGrid && (
                        <div className="my-6 border border-[var(--line)]">
                          <div
                            className={`grid grid-cols-1 gap-px bg-[var(--line)] ${
                              sub.specGridColumns === 1
                                ? ''
                                : sub.specGridColumns === 3
                                  ? 'md:grid-cols-3'
                                  : 'md:grid-cols-2'
                            }`}
                          >
                            {sub.specGrid.map((item) => (
                              <div
                                key={item.title}
                                className="bg-[var(--bg-raised)] p-5"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <h5 className="font-display text-[0.975rem] leading-snug text-[var(--ink-strong)]">
                                    {item.title}
                                  </h5>
                                  {item.tag && (
                                    <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--accent-ink)]">
                                      {item.tag}
                                    </span>
                                  )}
                                </div>
                                {item.subtitle && (
                                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
                                    {item.subtitle}
                                  </div>
                                )}
                                <p className="mt-2.5 text-[0.875rem] leading-[1.6] text-[var(--muted)]">
                                  {item.description}
                                </p>
                                {item.items && (
                                  <ul className="mt-3.5 space-y-1 border-t border-[var(--line)] pt-3">
                                    {item.items.map((bullet) => (
                                      <li
                                        key={bullet}
                                        className="flex items-center gap-2 text-[0.82rem] text-[var(--ink)]"
                                      >
                                        <span
                                          aria-hidden="true"
                                          className="h-1 w-1 shrink-0 bg-[var(--line-strong)]"
                                        />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {sub.codeBlock && <CodeBlock block={sub.codeBlock} />}

                      {sub.diagram && (
                        <ArchitectureDiagram
                          id={sub.diagram.id}
                          title={sub.diagram.title}
                          caption={sub.diagram.caption}
                        />
                      )}

                      {sub.table && <DocTableBlock table={sub.table} />}

                      {sub.orderedList && (
                        <div className="my-6">
                          {sub.orderedListTitle && (
                            <div className="hud-label mb-3 text-[var(--faint)]">
                              {sub.orderedListTitle}
                            </div>
                          )}
                          <ol className="divide-y divide-[var(--line)] border border-[var(--line)] bg-[var(--bg-raised)]">
                            {sub.orderedList.map((step, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3.5 px-4 py-2.5 text-[0.9rem] leading-[1.55] text-[var(--ink)]"
                              >
                                <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--accent-ink)] shrink-0">
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {sub.list && (
                        <div className="my-5">
                          {sub.listTitle && (
                            <div className="hud-label mb-2.5 text-[var(--faint)]">
                              {sub.listTitle}
                            </div>
                          )}
                          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                            {sub.list.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-[0.92rem] leading-[1.55] text-[var(--ink)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {sub.callout && <Callout callout={sub.callout} />}

                      {sub.emphasisStatement && (
                        <p className="mt-5 font-medium text-[var(--ink-strong)]">
                          {sub.emphasisStatement}
                        </p>
                      )}

                      {sub.stageObjective && (
                        <div className="mt-5 flex flex-col gap-1 border border-[var(--line)] bg-[var(--bg-sunken)] px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3">
                          <span className="hud-label shrink-0 text-[var(--accent-ink)]">
                            Objective
                          </span>
                          <p className="text-[0.875rem] leading-[1.55] text-[var(--ink)]">
                            {sub.stageObjective}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Previous / Next Chapter Navigation Bar */}
      <nav
        aria-label="Chapter pagination"
        className="no-print border-t border-[var(--line)] bg-[var(--bg)] px-6 py-8 sm:px-10 lg:px-12"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigate(prev.id)}
              className="invert-block group flex flex-col items-start bg-[var(--bg-raised)] px-5 py-4 text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1.5 font-display text-[1rem] leading-tight">
                {prev.number}. {prev.navLabel}
              </span>
            </button>
          ) : (
            <div className="hidden bg-[var(--bg)] sm:block" />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => onNavigate(next.id)}
              className="invert-block group flex flex-col items-end bg-[var(--bg-raised)] px-5 py-4 text-right cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
                Next
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="mt-1.5 font-display text-[1rem] leading-tight">
                {next.number}. {next.navLabel}
              </span>
            </button>
          ) : (
            <div className="hidden bg-[var(--bg)] sm:block" />
          )}
        </div>
      </nav>
    </main>
  );
}
