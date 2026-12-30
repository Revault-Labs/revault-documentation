import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { DOC_CHAPTERS } from '../data/revaultDocs';
import { buildSearchIndex, searchDocs, splitHighlightSegments } from '../lib/search';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (anchorId: string) => void;
}

const SUGGESTED_QUERIES = ['ML-DSA', 'Stage 01', 'Geth', 'Native token', 'Threat model', 'Recovery'];

export function SearchModal({ open, onClose, onSelect }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const searchIndex = useMemo(() => buildSearchIndex(DOC_CHAPTERS), []);
  const results = useMemo(() => searchDocs(searchIndex, query), [searchIndex, query]);

  useEffect(() => {
    if (open) {
      restoreFocusRef.current = document.activeElement as HTMLElement | null;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());

      return () => {
        document.body.style.overflow = previousOverflow;
        restoreFocusRef.current?.focus?.();
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault();
        const target = results[activeIndex] ?? results[0];
        if (target) {
          onSelect(target.entry.id);
          onClose();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, results, activeIndex, onClose, onSelect]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
      onClick={onClose}
    >
      <div
        className="flex max-h-[75vh] w-full max-w-2xl flex-col border border-[var(--line-strong)] bg-[var(--bg-raised)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-[var(--line)] bg-[var(--bg)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" strokeWidth={1.75} aria-hidden="true" />
          <label htmlFor="docs-search-input" className="sr-only">
            Search REVAULT documentation
          </label>
          <input
            ref={inputRef}
            id="docs-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, stages, ML-DSA, threats, milestones..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[0.95rem] text-[var(--ink-strong)] placeholder:text-[var(--faint)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--line)] text-[var(--muted)] hover:bg-[var(--bg-raised)] hover:text-[var(--ink)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="invert-block inline-flex h-7 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] px-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--ink)] cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Results / Suggestions */}
        <div className="docs-scroll overflow-y-auto">
          {!query.trim() ? (
            <div className="p-5">
              <div className="hud-label mb-3 text-[var(--faint)]">Quick Topics</div>
              <div className="grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
                {SUGGESTED_QUERIES.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setQuery(topic)}
                    className="invert-block flex items-center justify-between bg-[var(--bg-raised)] px-3.5 py-2.5 text-left font-mono text-[11px] text-[var(--ink)] cursor-pointer"
                  >
                    <span>{topic}</span>
                    <ArrowRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[12.5px] text-[var(--muted)]">
                Search covers all 14 chapters, stages, diagrams, status labels, security principles, tables, and common aliases (such as FIPS 204, Dilithium, PQC, or tokenomics).
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <div className="hud-label text-[var(--faint)]">No Matches</div>
              <p className="mt-2 text-[0.9375rem] text-[var(--ink)]">
                No documentation sections matched <span className="font-mono text-[var(--accent-ink)]">{query}</span>.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="invert-block mt-4 inline-flex items-center border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink)] cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="divide-y divide-[var(--line)]">
              {results.map((res, idx) => {
                const isActive = idx === activeIndex;
                const headingParts = splitHighlightSegments(res.entry.heading, res.matchTerms);
                const snippetParts = splitHighlightSegments(res.snippet, res.matchTerms);

                return (
                  <li key={`${res.entry.id}-${res.entry.kind}-${idx}`} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        onSelect(res.entry.id);
                        onClose();
                      }}
                      className={`flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-100 cursor-pointer ${
                        isActive ? 'bg-[var(--bg-sunken)]' : 'bg-[var(--bg-raised)] hover:bg-[var(--bg)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
                          <span>{res.entry.categoryLabel}</span>
                          <span aria-hidden="true">/</span>
                          <span>
                            {res.entry.chapterNumber}. {res.entry.chapterTitle}
                          </span>
                        </div>
                        <div className="mt-1 font-display text-[0.98rem] leading-snug text-[var(--ink-strong)]">
                          {headingParts.map((seg, i) =>
                            seg.highlight ? (
                              <mark
                                key={i}
                                className="bg-[var(--accent)]/20 px-0.5 text-[var(--accent-ink)]"
                              >
                                {seg.text}
                              </mark>
                            ) : (
                              <span key={i}>{seg.text}</span>
                            )
                          )}
                        </div>
                        <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-[var(--muted)]">
                          {snippetParts.map((seg, i) =>
                            seg.highlight ? (
                              <mark
                                key={i}
                                className="bg-[var(--accent)]/18 px-0.5 text-[var(--ink-strong)]"
                              >
                                {seg.text}
                              </mark>
                            ) : (
                              <span key={i}>{seg.text}</span>
                            )
                          )}
                        </p>
                      </div>
                      <CornerDownLeft
                        className={`mt-5 h-3.5 w-3.5 shrink-0 ${
                          isActive ? 'text-[var(--accent-ink)] opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] bg-[var(--bg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>Enter Open</span>
            <span>Esc Close</span>
          </div>
          {query.trim() && (
            <span className="tabular-nums text-[var(--muted)]">
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
