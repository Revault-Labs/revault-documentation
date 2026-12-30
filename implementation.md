# REVAULT Public Documentation — Content & Implementation Reference

This document captures the complete **authoritative content** and **technical implementation** of the REVAULT Public Documentation website (`REVAULT — Post-Quantum Blockchain Infrastructure`).

---

## 1. Project Overview & Official Links

- **Name:** REVAULT Documentation — Post-Quantum Blockchain Infrastructure
- **Tagline:** *Your Assets. Your Keys. Your Future.*
- **Purpose:** Public technical documentation portal presenting REVAULT's three-stage progression from post-quantum asset protection on existing EVM networks toward native cryptographic execution and an independent EVM-compatible blockchain.
- **Brand / Site Icon:** `/Artboard_1_95bbe4f5.png` (stored at `/public/Artboard_1_95bbe4f5.png`, referenced in `<link rel="icon">`, `<link rel="apple-touch-icon">`, `og:image`, `twitter:image`, and `RevaultLogo.tsx`).
- **Official External Links:**
  - **Main Website:** `https://www.revault-evm.xyz/`
  - **Dashboard Build Log:** `https://build.revault-evm.xyz/`
  - **GitHub:** `https://github.com/Revault-Labs`
  - **X (Twitter):** `https://x.com/Revault_EVM`
  - **Telegram:** `https://t.me/RevaultEVM`

---

## 2. Technology Stack & Scripts

- **Framework:** React `19.0.1` + Vite `8.3.0` (SPA)
- **Language:** TypeScript `7.0.2`
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/vite` (`@import "tailwindcss";` in `src/index.css`)
- **Icons:** `lucide-react` `0.546.0` (plus inline crisp SVG marks for GitHub and X)
- **Tests:** Node built-in test runner executed via `tsx` (`src/lib/search.test.ts`)
- **NPM Scripts (`package.json`):**
  - `npm run dev` — `vite --port=3000 --host=0.0.0.0`
  - `npm run build` — `vite build`
  - `npm run preview` — `vite preview`
  - `npm run lint` — `tsc --noEmit`
  - `npm run clean` — `rm -rf dist server.js`
- **Backend / Database:** None required. Documentation and search operate 100% client-side with zero external runtime API dependencies.

---

## 3. Repository Structure

```text
/
├── index.html                           # HTML entry, Google Fonts, SEO/OG tags, pre-paint theme script
├── metadata.json                        # App metadata (name, description, capabilities)
├── package.json                         # Dependencies and scripts
├── tsconfig.json                        # TypeScript configuration
├── vite.config.ts                       # Vite config (copies src/assets into dist/ if present)
├── advice.md                            # Improvement recommendations & guardrails
├── implementation.md                    # This complete content & implementation reference
├── public/
│   └── Artboard_1_95bbe4f5.png          # Brand icon & favicon asset (1024×1024 PNG)
└── src/
    ├── main.tsx                         # React root mount
    ├── App.tsx                          # App shell, theme state, scroll-spy, hash nav, Ctrl/⌘K modal
    ├── index.css                        # Tailwind v4 setup, theme tokens, typography & prose styles
    ├── types/
    │   └── docs.ts                      # TypeScript interfaces for chapters, blocks, diagrams, search
    ├── data/
    │   └── revaultDocs.ts               # Authoritative content (DOC_META, STAGE_SUMMARIES, NAV_CATEGORIES, DOC_CHAPTERS)
    ├── lib/
    │   ├── search.ts                    # Pure search index, tokenizer, ranker, snippets, highlights, TOC & anchor helpers
    │   └── search.test.ts               # Unit tests for search & navigation helpers (11 tests)
    └── components/
        ├── ArchitectureDiagrams.tsx     # 6 responsive theme-aware inline SVG diagrams (+ interactive stage tabs)
        ├── Callout.tsx                  # Toned technical/security/planned/info callout container
        ├── CodeBlock.tsx                # Monospace schema viewer with copy button & caption
        ├── CopyButton.tsx               # Clipboard copy button (link / text variants)
        ├── DocsArticle.tsx              # Hero intro + all 14 chapters, tables, grids, diagrams, pagination
        ├── DocsFooter.tsx               # 5-column bordered footer with links & Community section
        ├── DocsHeader.tsx               # Sticky 48px hairline header, breadcrumb, search, links, progress bar
        ├── DocsSidebar.tsx              # Persistent desktop left rail + mobile slide-over drawer
        ├── RevaultLogo.tsx              # Brand icon component
        ├── SearchModal.tsx              # Cmd/Ctrl+K modal with keyboard navigation & match highlighting
        ├── SectionTicks.tsx             # Subtle architectural crosshair corner ticks
        ├── StagesShowcase.tsx           # 3-stage summary cards + compact evolution path band
        ├── TableOfContents.tsx          # Sticky right contextual TOC (`xl:block`) with copy link & back-to-top
        └── ThemeToggle.tsx              # Light/dark toggle button
```

---

## 4. Design System & Styling (`index.html` & `src/index.css`)

### Typography
Loaded via Google Fonts in `index.html`:
- **Display (`.font-display`):** `Archivo` (`wdth 100..125`, `wght 400..800`), stretched `118%`, weight `620`
- **Serif Accent (`.font-serif-accent`):** `Instrument Serif` (italic, weight `400`)
- **Body:** `Inter` (`wght 400..700`)
- **Monospace (`.hud-label`, code, indices):** `Geist Mono` (`wght 400..600`)

### Geometry & Interaction
- **Square Architectural Corners:** `--radius-*: initial` (0px border radius throughout).
- **Hairline Borders:** `1px` crisp dividers (`--line`, `--line-strong`) across header, sidebars, tables, callouts, and grids.
- **Hover Inversion (`.invert-block`):** Linear `120ms` color/background inversion (`--invert-bg` / `--invert-fg`).
- **Blueprint Grid (`.blueprint-grid`):** `28px × 28px` subtle scanline grid used behind SVG diagrams.
- **Reading Comfort:** `max-w-3xl` editorial column, `scroll-margin-top: 4.75rem` on `[data-doc-anchor]` to clear the sticky `48px` header, dark-mode optical tracking adjustment (`0.008em`).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables CSS transitions/animations and sets `scroll-behavior: auto`.

### Theme Tokens
| Token | Light ("Blueprint") | Dark ("Viewport") |
| --- | --- | --- |
| `--bg` | `#f2f1ee` | `#121316` |
| `--bg-raised` | `#faf9f7` | `#101014` |
| `--bg-sunken` | `#e9e8e4` | `#060607` |
| `--ink` | `#101014` | `#f2f1ee` |
| `--ink-strong` | `#000000` | `#ffffff` |
| `--muted` | `rgba(16, 16, 20, 0.62)` | `rgba(242, 241, 238, 0.60)` |
| `--faint` | `rgba(16, 16, 20, 0.42)` | `rgba(242, 241, 238, 0.38)` |
| `--line` | `rgba(16, 16, 20, 0.16)` | `rgba(242, 241, 238, 0.15)` |
| `--line-strong` | `rgba(16, 16, 20, 0.40)` | `rgba(242, 241, 238, 0.40)` |
| `--accent` | `#2d81ff` | `#2d81ff` |
| `--accent-ink` | `#1659c4` | `#74aaff` |
| `--invert-bg` | `#101014` | `#ffffff` |
| `--invert-fg` | `#f2f1ee` | `#0b0b0c` |
| `--danger` | `#b3261e` | `#ff6259` |
| `--scanline` | `rgba(16, 16, 20, 0.03)` | `rgba(255, 255, 255, 0.025)` |

### Theme Persistence & Pre-Paint Script
- Inline `<script>` in `index.html` checks `localStorage.getItem('revault-theme')`, falls back to `prefers-color-scheme: dark`, and sets `data-theme` and `.dark` before first paint to prevent theme flicker.
- Toggling in `App.tsx` adds `.theme-transition` for `450ms` to cross-fade colors smoothly (`0.4s ease`).
- Tailwind v4 dark variant is configured via:
  ```css
  @custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *, .dark, .dark *));
  ```

---

## 5. TypeScript Data Model (`src/types/docs.ts`)

Core types driving rendering, navigation, TOC, and search:
- `NavCategoryId`: `'getting-started' | 'architecture' | 'ecosystem' | 'security' | 'development' | 'closing'`
- `CalloutTone`: `'info' | 'technical' | 'security' | 'planned'`
- `DiagramId`: `'three-stage-evolution' | 'stage-one-protocol' | 'stage-two-engine' | 'stage-three-network' | 'authorization-flow' | 'ecosystem-map'`
- `DocChapter`: chapter metadata (`id`, `number`, `navLabel`, `title`, `category`, `categoryLabel`), optional prose/lists (`paragraphs`, `orderedList`, `list`, `emphasisBanner`), structured blocks (`table`, `callout`, `diagram`, `showStagesShowcase`, `showEvolutionPath`, `closingTagline`), and `subsections: DocSubsection[]`.
- `DocSubsection`: anchor `id`, optional `index` (e.g., `Stage 01`), `title`, `level: 2 | 3`, `subtitle`, prose/lists, `specGrid` (`2 | 3` columns), `codeBlock`, `callout`, `table`, `diagram`, `emphasisStatement`, `stageObjective`, and optional `parentId`.
- `StageSummary`: card summary linking directly to Stage 01–03 anchors.
- `SearchEntry` / `SearchResult`: normalized index entry and scored result with snippet and match terms.

---

## 6. Layout & Component Implementation

### Three-Column Shell (`src/App.tsx`)
Framed within `max-w-[1440px]` (`2xl:border-x border-[var(--line)]`):
1. **Sticky Top Header (`DocsHeader.tsx`, `h-12`):**
   - Left brand cell (`lg:w-[272px]`) with `RevaultLogo` (`size={22}`), `REVAULT`, and `DOCS` label.
   - Center breadcrumb (`activeCategoryLabel / {number}. {navLabel}`, hidden below `md`).
   - Right controls: `Search docs` (`⌘K` / `Ctrl K`), `Website` (`xl:inline-flex`), `Build Log` (`lg:inline-flex`), `GitHub` icon (`md:inline-flex`), `X` icon (`md:inline-flex`), `Telegram` icon (`md:inline-flex`), `ThemeToggle`, and mobile drawer toggle (`lg:hidden`).
   - Bottom `2px` reading progress bar scaled with `transform: scaleX(progress)`.
2. **Left Navigation Rail (`DocsSidebar.tsx`, `w-[272px]`, `lg:block`):**
   - Desktop omits the duplicate brand header so all 14 chapters fit visibly at `1440×900`.
   - Independently scrollable (`h-[calc(100vh-50px)]`, `sticky top-[50px]`).
   - Displays all 6 categories and 14 chapters with active invert highlight (`aria-current="location"`).
   - Nested children under `05 REVAULT Architecture`: `01 Protocol`, `02 Engine & Ecosystem`, `03 Network` (with full stage `aria-label`s).
   - Mobile slide-over drawer (`showHeader`) displays the brand mark, chapters, and all 5 external links (`Website`, `Build Log`, `GitHub`, `X`, `Telegram`) above the tagline.
3. **Main Article (`DocsArticle.tsx`, `flex-1`):**
   - Hero section (`REVAULT / DOCUMENTATION`, display + serif italic headline, intro, unboxed metadata row).
   - All 14 chapters rendered in reading order with copy-link buttons, spec grids, tables (horizontal scroll wrappers), callouts, code block, 6 diagrams, ordered milestone lists, stage objective bars, emphasis statements, and closing banner.
   - Bottom Previous / Next chapter pagination grid.
4. **Right Contextual Table of Contents (`TableOfContents.tsx`, `xl:block`):**
   - Dynamically lists headings for the currently active chapter, highlights active anchor, offers **Copy Chapter Link** and **Back to Top**.
5. **Footer (`DocsFooter.tsx`):**
   - 5-column desktop grid: brand column (`RevaultLogo`, summary, `Main Website`, `Build Log`, `GitHub`, hairline divider, `Community`: `X` and `Telegram`) + 4 documentation navigation columns (`Getting Started`, `Architecture`, `Ecosystem & Security`, `Development`).
   - Bottom bar: `REVAULT Documentation` and `Your Assets. Your Keys. Your Future.`
6. **Mobile Back-to-Top Button:** Fixed bottom-right button (`xl:hidden`) appearing after `scrollY > 520`.
7. **Search Modal (`SearchModal.tsx`):** Opened via header button or `Cmd/Ctrl + K`, with quick topics, ArrowUp/ArrowDown/Enter/Escape keyboard navigation, safe JSX match highlighting (no `dangerouslySetInnerHTML`), empty/no-result states, and focus restoration.

---

## 7. Interactive & Algorithmic Behavior

### Scroll-Spy & Hash Navigation (`src/App.tsx`)
- Builds ordered anchor list via `getAllAnchorMap(DOC_CHAPTERS)`.
- Uses `requestAnimationFrame`-throttled scroll listener with `threshold = 132px` below the top of the viewport to update `activeAnchorId`, `activeChapterId`, `progress`, and `showBackToTop`.
- Reads initial `window.location.hash` on mount and scrolls directly to the target anchor after `60ms`.
- Smooth-scrolls on navigation clicks and updates URL hash via `history.replaceState`.

### Client-Side Search (`src/lib/search.ts`)
- `buildSearchIndex(chapters)` indexes chapters, tables, subsections, spec grids, lists, code blocks, callouts, and subsection diagram titles/captions.
- `tokenizeQuery(query)` lowercases, splits whitespace, and deduplicates terms.
- `searchDocs(entries, query, limit = 14)` requires all terms to match somewhere across heading/chapter/category/body, scoring:
  - Heading exact match: `+120` | startsWith: `+75` | includes: `+55`
  - Chapter title match: `+24`
  - Category match: `+10`
  - Body match: `+14` + up to `4 × 3` repeat bonus
  - Exact phrase bonus (`length >= 2`): heading `+60`, body `+25`
  - Tie-breakers: `stage` `+8`, `chapter` `+4`
- `extractSnippet(text, terms, maxLen = 148)` centers context around the earliest term match.
- `splitHighlightSegments(text, terms)` splits matched tokens safely for React rendering.
- `getAdjacentChapters(chapters, activeChapterId)` drives Previous/Next pagination.
- `getChapterTocHeadings(chapter)` drives the right-hand contextual TOC.

### SVG Architecture Diagrams (`src/components/ArchitectureDiagrams.tsx`)
Six theme-aware inline SVG diagrams using CSS custom properties so they automatically adapt to light and dark modes (wrapped in `min-w-[600px]` horizontal scroll containers with blueprint grids):
1. `three-stage-evolution` — Interactive `01` / `02` / `03` stage tab switcher highlighting each box with an explanatory tab panel.
2. `stage-one-protocol` — Existing EVM boundary showing PQ key pair signing vs. conventional wallet tx/gas submission, verification & policy contracts, and REVAULT Vault (`NO WALLET BYPASS`).
3. `stage-two-engine` — Planned Geth-based execution client connecting Ecosystem Layer (`Vault`, `Key`, `Shield`, `SDK`, `Apps & Token`) to Go-Ethereum Base, Cryptographic Engine, and Transaction Validation.
4. `stage-three-network` — Long-term independent blockchain combining PQ-Aware Accounts, Integrated REVAULT Engine, Native Tx Validation, Consensus Infrastructure, and Independent Nodes/RPC/P2P.
5. `authorization-flow` — 8-step wrapped grid flow (`01 Connect` → `08 Execute`), highlighting critical steps `05 PQ Sign` and `07 Verify`.
6. `ecosystem-map` — Logical stack mapping `Vault`, `Key`, `Shield`, and `SDK` → `REVAULT Engine (Stage 02)` → `REVAULT Network (Stage 03)`.

---

## 8. Complete Authoritative Documentation Content (`src/data/revaultDocs.ts`)

### Document Header (`DOC_META`)
- **Eyebrow:** `REVAULT / DOCUMENTATION`
- **Title:** `Post-Quantum Blockchain Infrastructure`
- **Intro:** REVAULT is developing post-quantum security infrastructure, progressing from protected asset authorization on existing EVM networks toward native cryptographic execution and an independent EVM-compatible blockchain.
- **Metadata Tags:** `Documentation` · `Project Architecture` · `Development Overview`

### Stage Summaries (`STAGE_SUMMARIES`)
| Stage | Name | Status Label | Subtitle | Objective |
| --- | --- | --- | --- | --- |
| `01` | REVAULT Protocol | Existing EVM Ecosystems | Post-Quantum Asset Protection on Existing EVM Networks | Establish a practical post-quantum asset protection protocol operating within existing EVM ecosystems. |
| `02` | REVAULT Engine & Ecosystem | Planned Execution Layer | Geth-Based Post-Quantum Execution Infrastructure | Bring post-quantum verification into execution infrastructure while developing the broader REVAULT ecosystem. |
| `03` | REVAULT Network | Long-Term Objective | Independent EVM-Compatible Blockchain | Build an independent REVAULT blockchain with post-quantum capabilities integrated into its core protocol. |

### Navigation Categories & All 14 Chapters

#### Getting Started
- **01 · Introduction** (`#introduction`)
  - Defines REVAULT's progressive path: (1) REVAULT Protocol on existing EVM networks, (2) REVAULT Engine & Ecosystem with native cryptographic execution and planned token, (3) REVAULT Network as an independent EVM-compatible blockchain.
  - Renders `StagesShowcase` cards.
  - *Scope Clarification callout (`info`):* distinguishes planned execution infrastructure, ecosystem products, native token introduction, and the independent network as staged objectives.
- **02 · The Problem** (`#the-problem`)
  - `#cryptographic-challenge` — *The Cryptographic Challenge Facing Blockchain Infrastructure*: elliptic-curve signatures threatened long-term by fault-tolerant quantum computers across 7 domains (asset ownership, transaction authorization, contract access control, treasury/institutional custody, validator authentication, blockchain infrastructure, cross-chain communication).
  - `#revault-approach` — *The REVAULT Approach*: progressive post-quantum integration.
  - *Important Technical Distinction callout (`security`):* protecting specific vault operations does not make the underlying EVM network fully post-quantum secure.
- **03 · Project Vision** (`#project-vision`)
  - `#from-protection-to-infrastructure` — *From Asset Protection to Post-Quantum Blockchain Infrastructure*: 7 combined pillars and 3-step development sequence (protocol → engine & ecosystem → independent network).

#### Architecture
- **04 · Core Technology** (`#core-technology`)
  - `#pq-cryptographic-authorization` — *Post-Quantum Cryptographic Authorization*: ML-DSA-first signature direction validated against reference test vectors and independent implementations (`technical` callout).
  - `#cryptographic-key-management` — *Cryptographic Key Management* (level 3): generation, registration, signing, verification, rotation, backup, recovery, parameter management; private keys remain under user control.
  - `#transaction-authorization` — *Transaction Authorization* (level 3): includes illustrative `authorization_context` schema (`network_identity`, `vault_or_account_id`, `operation_type`, `asset_and_amount`, `destination_address`, `transaction_nonce`, `expiration`, `security_policy`) and `authorization-flow` diagram.
  - `#cryptographic-verification` — *Cryptographic Verification* (level 3): evolving from contract-based verification to native execution-client capabilities.
- **05 · REVAULT Architecture** (`#revault-architecture`)
  - Overview diagram: `three-stage-evolution`.
  - `#stage-01-revault-protocol` — **Stage 01 — REVAULT Protocol**: 5 component cards (Vault, PQ Authorization, Key Management, Security Policies, Developer Integration), 8-step *How It Works* flow, *Transaction Submission Boundary* callout (`security`), `stage-one-protocol` diagram, 8 development focus items.
  - `#stage-02-revault-engine-ecosystem` — **Stage 02 — REVAULT Engine & Ecosystem**: 6 component cards (Geth-Based Client, Cryptographic Engine, Native PQ Verification, Transaction Validation, Execution Interfaces, Developer Infrastructure), `stage-two-engine` diagram, *Ecosystem & Native Token Timing* callout (`planned`), 10 development focus items.
  - `#stage-03-revault-network` — **Stage 03 — REVAULT Network**: 6 component cards (Dedicated EVM Execution, Native Cryptographic Infrastructure, PQ-Aware Accounts, Transaction Validation, Consensus Infrastructure, Network Infrastructure), `stage-three-network` diagram, 8 development focus items.
- **06 · Architectural Evolution** (`#architectural-evolution`)
  - Comparison table across 9 capabilities (`Deployment`, `Asset protection`, `PQ authorization`, `Signature verification`, `Transaction validation`, `Cryptographic infrastructure`, `Ecosystem`, `Native token`, `Consensus`).
  - Renders `EvolutionPathBand` and `#the-evolution-path` summary.

#### Ecosystem
- **07 · REVAULT Ecosystem** (`#revault-ecosystem`)
  - Overview diagram: `ecosystem-map`.
  - `#ecosystem-components` — 5 component spec cards: `REVAULT Vault`, `REVAULT Key`, `REVAULT Shield`, `REVAULT SDK`, and `REVAULT Network` (tagged `Stage 03 Objective`).
- **08 · Native Token & Economics** (`#native-token`)
  - Planned under Stage 02 — REVAULT Engine & Ecosystem for ecosystem services, protocol-related payments, developer/infrastructure participation, appropriate governance, and ecosystem coordination.
  - *Design & Readiness Position callout (`planned`):* final utility/supply/distribution require separate design; token must **not** be required to protect assets; launch depends on technical, operational, legal, and security readiness.

#### Security
- **09 · Security Architecture** (`#security-architecture`)
  - `#security-principles` — 7 numbered principles: (1) Independent Asset Authorization, (2) Secure Key Management, (3) Replay Protection, (4) Controlled Recovery, (5) Verifier Integrity, (6) Infrastructure Security, (7) Progressive Security Development.
- **10 · Threat Model** (`#threat-model`)
  - 10-row threat table covering: conventional signature compromise, forged authorization, replay attacks, key compromise, key loss, unauthorized withdrawals, malicious application services, smart contract vulnerabilities, network attacks, and cross-chain replay.
  - *Evaluation Boundary callout (`security`):* security claims apply strictly to actual implementation and deployment environment.

#### Development
- **11 · Development Strategy** (`#development-strategy`)
  - Milestone-based plans (10 ordered milestones each) for:
    - `#dev-stage-01` — Stage 01 — Protocol Development
    - `#dev-stage-02` — Stage 02 — Engine & Ecosystem Development
    - `#dev-stage-03` — Stage 03 — Network Development
- **12 · Long-Term Direction** (`#long-term-direction`)
  - `#building-toward-ecosystem` — making post-quantum cryptographic authorization a native capability within EVM-compatible blockchain environments.
- **13 · Project Principles** (`#project-principles`)
  - `#guiding-principles` — 6 foundational principles: Security Before Expansion, Infrastructure Before Speculation, Compatibility Before Migration, Progressive Decentralization, Transparent Development, Open Developer Integration.

#### Closing
- **14 · Conclusion** (`#conclusion`)
  - Summary paragraphs, `EvolutionPathBand`, emphasis banner (*"From protecting digital assets to developing the infrastructure behind the next generation of post-quantum blockchain systems."*), and closing tagline box (`REVAULT` — **Your Assets. Your Keys. Your Future.** — *Post-Quantum Blockchain Infrastructure.*).

---

## 9. Conceptual Authorization Schema (Exact Content)

```spec
authorization_context {
  network_identity     : target EVM chain / network identifier
  vault_or_account_id  : protected vault or PQ-aware account address
  operation_type       : requested action (e.g. protected withdrawal)
  asset_and_amount     : asset contract / native unit and exact value
  destination_address  : authorized recipient address
  transaction_nonce    : monotonic replay-protection nonce
  expiration           : authorization validity boundary
  security_policy      : applicable delay, threshold, or policy rules
}

signature = ML_DSA.sign(pq_private_key, domain_bind(authorization_context))
```

*Note:* Illustrative summary only; does not define a frozen wire encoding.

---

## 10. Verification Checklist

- **Unit tests:** `npx --yes tsx --test src/lib/search.test.ts` (11/11 tests covering indexing, ranking, phrase bonus, snippets, highlight segmentation, TOC extraction, pagination, and anchor maps).
- **Type check / Lint:** `npm run lint` (`tsc --noEmit`).
- **Production build:** `npm run build` (`vite build`).
- **Browser checks (desktop `1440×900` & mobile `390×844`):**
  - Zero horizontal overflow (`scrollWidth === clientWidth`).
  - All 5 external links resolve to exact URLs across header, mobile drawer, and footer.
  - Brand icon loads cleanly (`Artboard_1_95bbe4f5.png`, `1024×1024`).
  - Light/dark theme switching, scroll-spy sync, `Cmd/Ctrl + K` search modal, interactive Stage `01`/`02`/`03` diagram switcher, and copy-link actions operate with zero console errors or warnings.

---

## 11. Known Next Steps

See `advice.md` for prioritized improvements (real ML-DSA parameter specs, `pushState` history support, absolute `1200×630` OG preview card, centralized `EXTERNAL_LINKS`, skip-to-content link, `@media print` stylesheet, and strict accuracy guardrails).
