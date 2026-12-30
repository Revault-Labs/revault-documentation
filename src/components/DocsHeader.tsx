import { ArrowUpRight, Menu, Search, Send, X } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/revaultDocs';
import { RevaultLogo } from './RevaultLogo';
import { ThemeToggle } from './ThemeToggle';

interface DocsHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  activeCategoryLabel: string;
  activeChapterTitle: string;
  progress: number;
  onJumpTop: () => void;
}

const getLink = (id: (typeof EXTERNAL_LINKS)[number]['id']) =>
  EXTERNAL_LINKS.find((link) => link.id === id)!;

export function DocsHeader({
  theme,
  onToggleTheme,
  onOpenSearch,
  mobileMenuOpen,
  onToggleMobileMenu,
  activeCategoryLabel,
  activeChapterTitle,
  progress,
  onJumpTop,
}: DocsHeaderProps) {
  const isMac =
    typeof navigator !== 'undefined' && /mac|iphone|ipad/i.test(navigator.platform || '');

  const websiteLink = getLink('website');
  const buildLogLink = getLink('build-log');
  const githubLink = getLink('github');
  const xLink = getLink('x');
  const telegramLink = getLink('telegram');

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-[1440px] items-stretch">
        {/* Left Brand Cell with vertical hairline separator matching Designui */}
        <div className="flex shrink-0 items-center border-r border-[var(--line)] px-4 lg:w-[272px] lg:px-5">
          <button
            type="button"
            onClick={onJumpTop}
            className="flex items-center gap-2.5 whitespace-nowrap text-[var(--ink-strong)] cursor-pointer"
          >
            <RevaultLogo size={22} />
            <span className="font-display text-[0.95rem] tracking-[0.06em]">REVAULT</span>
          </button>
          <span
            aria-hidden="true"
            className="mx-2.5 hidden h-3.5 w-px bg-[var(--line-strong)] sm:inline-block"
          />
          <span className="hud-label hidden text-[var(--faint)] sm:inline">Docs</span>
        </div>

        {/* Center Breadcrumb Zone (hidden on narrow mobile) */}
        <div className="hidden min-w-0 flex-1 items-center gap-2 px-6 md:flex">
          <span className="hud-label shrink-0 text-[var(--faint)]">{activeCategoryLabel}</span>
          <span aria-hidden="true" className="text-[var(--faint)]">
            /
          </span>
          <span className="truncate text-[0.84rem] font-medium text-[var(--ink)]">
            {activeChapterTitle}
          </span>
        </div>

        {/* Right Controls Zone */}
        <div className="ml-auto flex shrink-0 items-center gap-2 px-3 sm:px-4">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search documentation"
            className="invert-block inline-flex h-8 items-center gap-2.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 sm:px-3 text-[var(--muted)] cursor-pointer whitespace-nowrap"
          >
            <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden text-[0.8rem] sm:inline">Search docs</span>
            <kbd className="hidden border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--faint)] sm:inline-block">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>

          <a
            href={websiteLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={websiteLink.ariaLabel}
            className="invert-block hidden h-8 items-center gap-1.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] whitespace-nowrap xl:inline-flex"
          >
            <span>{websiteLink.shortLabel}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href={buildLogLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={buildLogLink.ariaLabel}
            className="invert-block hidden h-8 items-center gap-1.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] whitespace-nowrap lg:inline-flex"
          >
            <span>{buildLogLink.shortLabel}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href={githubLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={githubLink.ariaLabel}
            title={githubLink.label}
            className="invert-block hidden h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] md:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>

          <a
            href={xLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={xLink.ariaLabel}
            title="X (Twitter)"
            className="invert-block hidden h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] md:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <a
            href={telegramLink.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={telegramLink.ariaLabel}
            title={telegramLink.label}
            className="invert-block hidden h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] md:inline-flex"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-docs-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="invert-block inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle reading progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-[var(--accent)] transition-[transform] duration-100 ease-out origin-left"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>
    </header>
  );
}
