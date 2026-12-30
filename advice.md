# REVAULT Documentation — Improvement Advice & Guardrails

This review covers what **must** be improved, what **should** be improved, and what **cannot / must not** be changed yet in the REVAULT Public Documentation site. All observations are based on the current codebase and authoritative content.

---

## 1. Must Improve (High Priority)

### A. Technical & Cryptographic Specification Depth
Right now, the documentation is a strong architectural overview, but engineers and security reviewers cannot integrate or audit against it yet. As soon as engineering decisions are finalized, add:
- **ML-DSA parameter selection & encoding** (`Chapter 04`): specify the chosen FIPS 204 profile(s) (e.g., `ML-DSA-44`, `ML-DSA-65`, or `ML-DSA-87`), exact public key/signature byte sizes, and canonical domain-separation encoding to replace the illustrative `authorization_context` pseudocode.
- **On-chain verification cost & trade-offs** (`Chapter 04` & `Stage 01`): document how Stage 01 verifies large ML-DSA signatures on existing EVM networks (gas cost profile, calldata/blob sizing, verifier contract approach, or precompile roadmap in Stage 02).
- **Recovery & policy threat boundaries** (`Chapters 09–10`): expand the Threat Model table with concrete failure scenarios (e.g., lost PQ key + compromised EVM wallet, malicious relayer, stale nonce/expiry edge cases, and recovery delay bypass attempts).
- **Stage 01 vs. Stage 02 verification flow**: clearly show where Stage 01's contract-level verification ends and Stage 02's native client interface (precompile / transaction type / RPC method) begins.

### B. Clear Maturity Status & Version Metadata
One of REVAULT's stated principles is **Transparent Development** (*"Proposed capabilities, active development, tested functionality, and production deployments should be distinguished clearly"*).
- Add explicit, factual status labels per chapter or milestone (linked to verified updates on `https://build.revault-evm.xyz/`).
- Add a lightweight **Document Version / Last Updated** indicator and a **Changelog** section once revisions begin.
- Keep it strictly factual—never display placeholder release dates or synthetic completion percentages.

### C. Developer Quickstart & Integration Section (When Code Is Ready)
Once public repositories under `https://github.com/Revault-Labs` and Stage 01 contracts/SDK reach usable milestones, add a dedicated **Developers** category covering:
- Repository links, license, and build instructions.
- SDK installation and minimal end-to-end vault deposit / PQ-sign / withdraw example.
- Verified contract addresses and supported EVM testnets/networks (with chain IDs and block explorer links).
- Reference test vectors for ML-DSA signing and verification.

### D. SEO & Social Sharing Metadata (`index.html`)
- Replace the relative `og:image` / `twitter:image` path (`/Artboard_1_95bbe4f5.png`) with an **absolute HTTPS URL** on the production docs domain—many crawlers (X, Telegram, Discord, Slack) ignore relative URLs.
- Generate a dedicated **1200×630 landscape social preview image** for `twitter:card="summary_large_image"` instead of reusing the square `1024×1024` app icon.
- Add `<link rel="canonical">`, `robots.txt`, `sitemap.xml`, and basic `JSON-LD` (`TechArticle` / `Organization`) metadata once the final docs domain is confirmed.

### E. Browser History & Multi-Route Indexing (`src/App.tsx`)
- Currently all 14 chapters live on a single page and navigation uses `window.history.replaceState(null, '', '#anchor')`.
- **Must fix for usability:** switching `replaceState` to `pushState` (with a `hashchange` / `popstate` listener) lets readers use the browser **Back** button after jumping between chapters or clicking pagination.
- **Long-term improvement:** if individual chapters need to rank independently in search engines (e.g., `/architecture/stage-01-protocol`, `/security/threat-model`), migrate to dedicated routes with prerendered HTML per page.

---

## 2. Should Improve (Medium Priority)

### A. Centralize External Links
The same 5 external URLs (`Website`, `Build Log`, `GitHub`, `X`, `Telegram`) are currently repeated across `DocsHeader.tsx`, `DocsFooter.tsx`, and `DocsSidebar.tsx`. Moving them into a single `EXTERNAL_LINKS` constant in `src/data/revaultDocs.ts` prevents drift and broken links during updates.

### B. Accessibility & Motion Polish
- Add a **"Skip to main content"** keyboard link as the first focusable element before the sticky header (`#main` already exists on `<main>` in `DocsArticle.tsx`).
- Respect `prefers-reduced-motion` inside `handleNavigate` and `handleJumpTop` in `src/App.tsx` (currently CSS respects reduced motion, but `scrollIntoView({ behavior: 'smooth' })` still forces smooth scrolling).
- Add a **mobile tap-to-expand / fullscreen viewer** for the 6 inline SVG diagrams in `ArchitectureDiagrams.tsx`, since `min-w-[600px]` requires horizontal scrolling on phones.

### C. Print / Export & Reading Utilities
- Add `@media print` styling (hide sticky header, sidebars, search trigger, and theme toggle; expand SVG diagrams and tables cleanly) so researchers and auditors can print or export the documentation as a clean PDF.
- Expand client-side search (`src/lib/search.ts`) to also index diagram titles/captions and support simple typo-tolerance or synonym mapping (e.g., `FIPS 204` / `Dilithium` → `ML-DSA`, `Go-Ethereum` → `Geth`, `tokenomics` → `Native Token`) without adding external search services.

### D. Responsive Header Visibility for GitHub / X / Telegram
On desktop (`>=1280px`), all links (`Website`, `Build Log`, `GitHub`, `X`, `Telegram`) appear cleanly. Between `768px` and `1023px`, `Build Log` is hidden (`lg:inline-flex`) and `Website` is hidden until `xl` (`xl:inline-flex`), while GitHub/X/Telegram remain visible. Verify whether you want `Build Log` prioritized over social icons at tablet widths if developers are the primary audience.

---

## 3. Cannot / Must Not Change Right Now (Hard Constraints & Guardrails)

### A. Do Not Fabricate Unverified Technical Facts
Until engineering artifacts exist and are verified, **cannot** add:
- Invented ML-DSA parameter sets, gas benchmarks, throughput numbers, or latency claims.
- Fabricated audit results, formal verification claims, or "quantum-proof" guarantees.
- Speculative launch dates, roadmaps with quarters/years, mainnet addresses, or unannounced partnerships.
- Unfinalized token supply, allocation percentages, emission schedules, or price/investment language.

### B. Do Not Weaken Security Disclaimers
These distinctions are core to REVAULT's credibility and **must remain prominent**:
- Stage 01 post-quantum authorization protects **specific vault operations**—it does **not** make the underlying EVM network, consensus, mempool, or external contracts fully post-quantum secure.
- Conventional EVM wallets may submit transactions and pay gas, but must **not** independently bypass post-quantum withdrawal rules.
- Stage 02 (Geth-based execution client + ecosystem + native token) and Stage 03 (independent blockchain) **must stay clearly framed as staged/planned objectives**, never presented as already deployed.

### C. Do Not Position the Native Token as Required for Security
Preserve the explicit rule in Chapter 08: users must **not** be required to hold a native token to protect their assets, and security value must come from cryptography and functioning infrastructure—not token speculation.

### D. Do Not Turn Technical Docs Into a Marketing Site or Bloated App
- Avoid flashy Web3 landing-page visuals, hype copy, popups, newsletters, or unnecessary animations.
- Avoid adding backends, user logins, databases, or chatbots unless a real documentation need exists—fast, static delivery is a feature for infrastructure docs.
- Keep the existing **REVAULT blueprint visual identity** (hairline borders, square corners, restrained accent blue `#2d81ff`, crisp light/dark themes, and three-column reading rhythm).

### E. Do Not Break Content & UX Integrity
- Keep the exact three-stage taxonomy consistent everywhere (`Stage 01: REVAULT Protocol`, `Stage 02: REVAULT Engine & Ecosystem`, `Stage 03: REVAULT Network`).
- Keep the current link honesty rule: never label an X profile as GitHub, and verify every new URL under `revault-evm.xyz`, `Revault-Labs`, `Revault_EVM`, and `RevaultEVM` before publishing.

---

## 4. Recommended Order of Execution

1. **Immediate (no engineering blockers):**
   - Switch `replaceState` → `pushState` + `popstate` in `src/App.tsx`.
   - Respect `prefers-reduced-motion` for JS smooth scrolling and add a "Skip to main content" link.
   - Centralize `EXTERNAL_LINKS` in `src/data/revaultDocs.ts`.
   - Add `@media print` rules for clean PDF exports.
2. **At docs domain deployment:**
   - Replace `og:image` / `twitter:image` with an absolute URL pointing to a `1200×630` landscape social card.
   - Add canonical URL, `robots.txt`, `sitemap.xml`, and `JSON-LD` metadata.
3. **As Stage 01 engineering milestones ship:**
   - Publish real ML-DSA parameter specs, canonical signing schema, gas/size benchmarks, and threat-model mitigations.
   - Add verified status labels, changelog/version metadata, GitHub repo links, SDK quickstart, and testnet contract addresses.
4. **Before Stage 02 / multi-version docs:**
   - Move from single-page hash anchors to prerendered multi-route documentation with versioned specs (e.g., `Protocol v1` vs. `Engine`).
