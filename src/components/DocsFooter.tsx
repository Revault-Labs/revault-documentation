import { ArrowUpRight } from 'lucide-react';
import { DOC_META, EXTERNAL_LINKS } from '../data/revaultDocs';
import { RevaultLogo } from './RevaultLogo';

interface DocsFooterProps {
  onNavigate: (anchorId: string) => void;
}

const FOOTER_GROUPS = [
  {
    title: 'Getting Started',
    links: [
      { label: 'Introduction', id: 'introduction' },
      { label: 'The Problem', id: 'the-problem' },
      { label: 'Project Vision', id: 'project-vision' },
    ],
  },
  {
    title: 'Architecture',
    links: [
      { label: 'Core Technology', id: 'core-technology' },
      { label: 'Stage 01 — Protocol', id: 'stage-01-revault-protocol' },
      { label: 'Stage 02 — Engine', id: 'stage-02-revault-engine-ecosystem' },
      { label: 'Stage 03 — Network', id: 'stage-03-revault-network' },
    ],
  },
  {
    title: 'Ecosystem & Security',
    links: [
      { label: 'REVAULT Ecosystem', id: 'revault-ecosystem' },
      { label: 'Native Token', id: 'native-token' },
      { label: 'Security Architecture', id: 'security-architecture' },
      { label: 'Threat Model', id: 'threat-model' },
    ],
  },
  {
    title: 'Development',
    links: [
      { label: 'Development Strategy', id: 'development-strategy' },
      { label: 'Long-Term Direction', id: 'long-term-direction' },
      { label: 'Project Principles', id: 'project-principles' },
      { label: 'Conclusion', id: 'conclusion' },
    ],
  },
];

export function DocsFooter({ onNavigate }: DocsFooterProps) {
  const primaryLinks = EXTERNAL_LINKS.filter((link) => link.group === 'primary');
  const communityLinks = EXTERNAL_LINKS.filter((link) => link.group === 'community');

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1440px] border-x-0 px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand block */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 text-[var(--ink-strong)]">
              <RevaultLogo size={22} />
              <span className="font-display text-[0.95rem] tracking-[0.06em]">REVAULT</span>
            </div>
            <p className="mt-3 max-w-xs text-[0.82rem] leading-[1.6] text-[var(--muted)]">
              Post-quantum blockchain infrastructure progressing from protected asset authorization on existing EVM networks toward native execution and an independent chain.
            </p>
            <div className="mt-4 flex flex-col items-start gap-2">
              {primaryLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                    link.id === 'website'
                      ? 'text-[var(--accent-ink)] transition-opacity duration-120 hover:opacity-80'
                      : 'text-[var(--ink)] transition-colors duration-120 hover:text-[var(--accent-ink)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--line)] pt-3.5">
              <div className="hud-label mb-2 text-[var(--faint)]">Community</div>
              <div className="flex flex-wrap items-center gap-4">
                {communityLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)] transition-colors duration-120 hover:text-[var(--ink-strong)]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Link groups mirroring Designui footer rhythm */}
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="no-print">
              <div className="hud-label mb-3 text-[var(--faint)]">{group.title}</div>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="text-left text-[0.83rem] text-[var(--muted)] transition-colors duration-120 hover:text-[var(--ink-strong)] cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--line)] pt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--faint)] sm:flex-row sm:items-center">
          <span>REVAULT Documentation</span>
          <span>{DOC_META.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
