import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { DOC_CHAPTERS } from './data/revaultDocs';
import { getAllAnchorMap } from './lib/search';
import { DocsArticle } from './components/DocsArticle';
import { DocsFooter } from './components/DocsFooter';
import { DocsHeader } from './components/DocsHeader';
import { DocsSidebar } from './components/DocsSidebar';
import { SearchModal } from './components/SearchModal';
import { TableOfContents } from './components/TableOfContents';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  try {
    const stored = localStorage.getItem('revault-theme');
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeChapterId, setActiveChapterId] = useState<string>(DOC_CHAPTERS[0].id);
  const [activeAnchorId, setActiveAnchorId] = useState<string>(DOC_CHAPTERS[0].id);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const anchorMap = useMemo(() => getAllAnchorMap(DOC_CHAPTERS), []);

  const activeChapter = useMemo(
    () => DOC_CHAPTERS.find((c) => c.id === activeChapterId) ?? DOC_CHAPTERS[0],
    [activeChapterId]
  );

  // Sync theme to document root with smooth 400ms cross-fade from Designui
  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      root.classList.add('theme-transition');
      root.setAttribute('data-theme', next);
      if (next === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');
      try {
        localStorage.setItem('revault-theme', next);
      } catch {
        // ignore storage errors
      }
      window.setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 450);
      return next;
    });
  }, []);

  // Navigate with reduced-motion respect and real browser history (pushState)
  const getScrollBehavior = useCallback((): ScrollBehavior => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'auto';
    }
    return 'smooth';
  }, []);

  const handleNavigate = useCallback(
    (anchorId: string, pushHistory = true) => {
      const el = document.getElementById(anchorId);
      if (!el) return;

      const entry = anchorMap.find((a) => a.anchorId === anchorId);
      if (entry) {
        setActiveAnchorId(entry.anchorId);
        setActiveChapterId(entry.chapterId);
      }

      if (pushHistory && window.history && window.history.pushState) {
        const nextHash = `#${anchorId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState({ anchorId }, '', nextHash);
        }
      }

      el.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    },
    [anchorMap, getScrollBehavior]
  );

  const handleJumpTop = useCallback(() => {
    if (window.history && window.history.pushState && window.location.hash) {
      window.history.pushState({}, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  }, [getScrollBehavior]);

  // Dynamic canonical URL and og:url sync
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Cmd/Ctrl + K global shortcut for search
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Initial URL hash jump + browser Back/Forward (popstate / hashchange)
  useEffect(() => {
    const jumpToHash = (behavior: ScrollBehavior) => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const el = document.getElementById(hash);
      if (!el) return;
      const entry = anchorMap.find((a) => a.anchorId === hash);
      if (entry) {
        setActiveAnchorId(entry.anchorId);
        setActiveChapterId(entry.chapterId);
      }
      el.scrollIntoView({ behavior, block: 'start' });
    };

    if (window.location.hash) {
      window.setTimeout(() => jumpToHash('auto'), 60);
    }

    const onHistoryChange = () => jumpToHash(getScrollBehavior());
    window.addEventListener('popstate', onHistoryChange);
    window.addEventListener('hashchange', onHistoryChange);
    return () => {
      window.removeEventListener('popstate', onHistoryChange);
      window.removeEventListener('hashchange', onHistoryChange);
    };
  }, [anchorMap, getScrollBehavior]);

  // Synchronize reading progress, back-to-top button, and active section via scroll position
  useEffect(() => {
    let ticking = false;

    function updateScrollState() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      setShowBackToTop(scrollTop > 520);

      // Determine active anchor using viewport threshold below sticky 48px header
      const threshold = 132;
      let currentAnchor = anchorMap[0];

      for (const item of anchorMap) {
        const el = document.getElementById(item.anchorId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          currentAnchor = item;
        } else {
          break;
        }
      }

      if (currentAnchor) {
        setActiveAnchorId(currentAnchor.anchorId);
        setActiveChapterId(currentAnchor.chapterId);
      }

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    }

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [anchorMap]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {/* Keyboard Skip Link */}
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:border focus:border-[var(--line-strong)] focus:bg-[var(--invert-bg)] focus:px-3.5 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.12em] focus:text-[var(--invert-fg)]"
      >
        Skip to main content
      </a>

      <DocsHeader
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        activeCategoryLabel={activeChapter.categoryLabel}
        activeChapterTitle={`${activeChapter.number}. ${activeChapter.navLabel}`}
        progress={progress}
        onJumpTop={handleJumpTop}
      />

      {/* Three-column documentation portal framed within a 1440px bordered rail */}
      <div className="mx-auto flex max-w-[1440px] border-x border-transparent 2xl:border-[var(--line)]">
        <DocsSidebar
          activeChapterId={activeChapterId}
          activeAnchorId={activeAnchorId}
          onNavigate={handleNavigate}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <DocsArticle activeChapterId={activeChapterId} onNavigate={handleNavigate} />

        <TableOfContents
          activeChapter={activeChapter}
          activeAnchorId={activeAnchorId}
          onNavigate={handleNavigate}
          onJumpTop={handleJumpTop}
        />
      </div>

      <DocsFooter onNavigate={handleNavigate} />

      {/* Mobile / Narrow-screen Back to Top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={handleJumpTop}
          aria-label="Back to top"
          className="no-print invert-block fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] bg-[var(--bg-raised)] text-[var(--ink)] xl:hidden cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={handleNavigate}
      />
    </div>
  );
}

export default App;
