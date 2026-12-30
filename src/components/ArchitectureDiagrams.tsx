import { useEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { DiagramId } from '../types/docs';
import { SectionTicks } from './SectionTicks';

interface ArchitectureDiagramProps {
  id: DiagramId;
  title: string;
  caption: string;
}

const EVOLUTION_TAB_NOTES = [
  {
    id: 'stage-01',
    label: 'Stage 01 — Protocol',
    scope: 'Existing EVM Networks',
    summary:
      'Operates as smart contract vaults on existing EVM chains. Post-quantum authorization governs protected withdrawals while conventional wallets may submit transactions and pay gas.',
  },
  {
    id: 'stage-02',
    label: 'Stage 02 — Engine',
    scope: 'Planned Execution Infrastructure',
    summary:
      'Moves post-quantum verification into a customized Geth-based execution client with a dedicated cryptographic engine, SDK/tooling, broader ecosystem, and planned native token.',
  },
  {
    id: 'stage-03',
    label: 'Stage 03 — Network',
    scope: 'Long-Term Independent Chain',
    summary:
      'Integrates the REVAULT Engine into an independent EVM-compatible blockchain featuring PQ-aware accounts, native validation, consensus, and independent node networking.',
  },
] as const;

function ThreeStageEvolutionSvg({ activeIdx }: { activeIdx: number }) {
  const strokeFor = (idx: number) => (idx === activeIdx ? 'var(--accent)' : 'var(--line-strong)');
  const bgFor = (idx: number) => (idx === activeIdx ? 'var(--bg)' : 'var(--bg-raised)');
  const labelFor = (idx: number) => (idx === activeIdx ? 'var(--accent-ink)' : 'var(--faint)');

  return (
    <svg
      viewBox="0 0 840 230"
      className="w-full h-auto block"
      role="img"
      aria-label="Diagram showing REVAULT three-stage progression from Protocol to Engine and Ecosystem to Network"
    >
      {/* Subtle baseline grid lines */}
      <line x1="20" y1="200" x2="820" y2="200" stroke="var(--line)" strokeWidth="1" />
      <text x="20" y="218" fill="var(--faint)" fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.4">
        INFRASTRUCTURE OWNERSHIP &amp; CRYPTOGRAPHIC INTEGRATION →
      </text>

      {/* Stage 01 Box */}
      <g>
        <rect x="20" y="24" width="236" height="154" fill={bgFor(0)} stroke={strokeFor(0)} strokeWidth={activeIdx === 0 ? 1.8 : 1.1} />
        <text x="38" y="48" fill={labelFor(0)} fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.5">STAGE 01 · EXISTING EVM</text>
        <text x="38" y="72" fill="var(--ink-strong)" fontSize="15" fontWeight="620" fontFamily="Archivo, sans-serif">REVAULT Protocol</text>
        <line x1="38" y1="86" x2="238" y2="86" stroke="var(--line)" strokeWidth="1" />
        <rect x="38" y="98" width="200" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="48" y="113" fill="var(--ink)" fontSize="10.5" fontFamily="Geist Mono, monospace">Smart Contract Vaults</text>
        <rect x="38" y="126" width="200" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="48" y="141" fill="var(--ink)" fontSize="10.5" fontFamily="Geist Mono, monospace">ML-DSA Auth &amp; Policies</text>
        <text x="38" y="166" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">Consensus: Existing EVM network</text>
      </g>

      {/* Arrow 1 -> 2 */}
      <line x1="256" y1="101" x2="296" y2="101" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="296,96 306,101 296,106" fill="var(--accent-ink)" />

      {/* Stage 02 Box */}
      <g>
        <rect x="306" y="24" width="236" height="154" fill={bgFor(1)} stroke={strokeFor(1)} strokeWidth={activeIdx === 1 ? 1.8 : 1.1} />
        <text x="324" y="48" fill={labelFor(1)} fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.5">STAGE 02 · PLANNED ENGINE</text>
        <text x="324" y="72" fill="var(--ink-strong)" fontSize="15" fontWeight="620" fontFamily="Archivo, sans-serif">Engine &amp; Ecosystem</text>
        <line x1="324" y1="86" x2="524" y2="86" stroke="var(--line)" strokeWidth="1" />
        <rect x="324" y="98" width="200" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="331" y="113" fill="var(--ink)" fontSize="9.6" fontFamily="Geist Mono, monospace">Geth-Based Client + Engine</text>
        <rect x="324" y="126" width="200" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="331" y="141" fill="var(--ink)" fontSize="9.6" fontFamily="Geist Mono, monospace">Native PQ Verify + Token</text>
        <text x="324" y="166" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">No independent consensus yet</text>
      </g>

      {/* Arrow 2 -> 3 */}
      <line x1="542" y1="101" x2="582" y2="101" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="582,96 592,101 582,106" fill="var(--accent-ink)" />

      {/* Stage 03 Box */}
      <g>
        <rect x="592" y="24" width="228" height="154" fill={bgFor(2)} stroke={strokeFor(2)} strokeWidth={activeIdx === 2 ? 1.8 : 1.1} />
        <text x="610" y="48" fill={labelFor(2)} fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.5">STAGE 03 · LONG-TERM</text>
        <text x="610" y="72" fill="var(--ink-strong)" fontSize="15" fontWeight="620" fontFamily="Archivo, sans-serif">REVAULT Network</text>
        <line x1="610" y1="86" x2="802" y2="86" stroke="var(--line)" strokeWidth="1" />
        <rect x="610" y="98" width="192" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="620" y="113" fill="var(--ink)" fontSize="10.5" fontFamily="Geist Mono, monospace">PQ-Aware Native Accounts</text>
        <rect x="610" y="126" width="192" height="22" fill="var(--bg-sunken)" stroke="var(--line)" />
        <text x="620" y="141" fill="var(--ink)" fontSize="10.5" fontFamily="Geist Mono, monospace">Consensus &amp; P2P Nodes</text>
        <text x="610" y="166" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">Independent EVM-compatible chain</text>
      </g>
    </svg>
  );
}

function StageOneProtocolSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      className="w-full h-auto block"
      role="img"
      aria-label="Diagram of Stage 01 REVAULT Protocol operating on existing EVM networks"
    >
      {/* Outer Existing EVM Boundary */}
      <rect x="290" y="20" width="510" height="220" fill="var(--bg-sunken)" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="5 4" />
      <text x="308" y="42" fill="var(--faint)" fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.4">
        EXISTING EVM-COMPATIBLE NETWORK (UNCHANGED CONSENSUS)
      </text>

      {/* User / Client Column */}
      <rect x="20" y="34" width="210" height="72" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="36" y="57" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.3">PROTECTED SIGNER</text>
      <text x="36" y="77" fill="var(--ink-strong)" fontSize="13.5" fontWeight="600" fontFamily="Archivo, sans-serif">Post-Quantum Key Pair</text>
      <text x="36" y="94" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Signs operation context (ML-DSA)</text>

      <rect x="20" y="146" width="210" height="72" fill="var(--bg-raised)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x="36" y="169" fill="var(--faint)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.3">SUBMISSION LAYER</text>
      <text x="36" y="189" fill="var(--ink-strong)" fontSize="13.5" fontWeight="600" fontFamily="Archivo, sans-serif">Existing EVM Wallet</text>
      <text x="36" y="206" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Relays tx &amp; pays network gas</text>

      {/* Arrows to On-Chain Contracts */}
      <line x1="230" y1="70" x2="314" y2="70" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="314,65 324,70 314,75" fill="var(--accent-ink)" />
      <text x="237" y="61" fill="var(--accent-ink)" fontSize="9" fontFamily="Geist Mono, monospace">PQ SIG</text>

      <line x1="230" y1="182" x2="314" y2="182" stroke="var(--line-strong)" strokeWidth="1.2" />
      <polygon points="314,177 324,182 314,187" fill="var(--line-strong)" />
      <text x="242" y="173" fill="var(--muted)" fontSize="9" fontFamily="Geist Mono, monospace">TX / GAS</text>

      {/* Verification & Policy Box */}
      <rect x="324" y="60" width="206" height="90" fill="var(--bg-raised)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x="340" y="82" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">VERIFICATION &amp; KEYS</text>
      <text x="340" y="102" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">PQ Verification</text>
      <text x="340" y="119" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Public key registry, nonce,</text>
      <text x="340" y="134" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">expiry &amp; policy checks</text>

      {/* Security Policies */}
      <rect x="324" y="164" width="206" height="54" fill="var(--bg-raised)" stroke="var(--line)" strokeWidth="1.1" />
      <text x="340" y="186" fill="var(--ink-strong)" fontSize="12" fontWeight="600" fontFamily="Archivo, sans-serif">Security Policies</text>
      <text x="340" y="203" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">Time delays · recovery · thresholds</text>

      {/* Connector to Vault */}
      <line x1="530" y1="105" x2="572" y2="105" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="572,100 582,105 572,110" fill="var(--accent-ink)" />
      <line x1="530" y1="191" x2="554" y2="191" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="554" y1="191" x2="554" y2="132" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="554" y1="132" x2="572" y2="132" stroke="var(--line-strong)" strokeWidth="1.2" />
      <polygon points="572,127 582,132 572,137" fill="var(--line-strong)" />

      {/* REVAULT Vault */}
      <rect x="582" y="64" width="194" height="150" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="598" y="80" width="8" height="8" fill="var(--accent)" />
      <text x="614" y="88" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">SMART CONTRACT</text>
      <text x="598" y="114" fill="var(--ink-strong)" fontSize="15" fontWeight="620" fontFamily="Archivo, sans-serif">REVAULT Vault</text>
      <line x1="598" y1="126" x2="760" y2="126" stroke="var(--line)" strokeWidth="1" />
      <text x="598" y="148" fill="var(--ink)" fontSize="11" fontFamily="Geist Mono, monospace">ETH &amp; ERC-20 Custody</text>
      <text x="598" y="168" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Executes withdrawal only</text>
      <text x="598" y="183" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">when PQ auth &amp; policy pass</text>
      <text x="598" y="201" fill="var(--faint)" fontSize="9.5" fontFamily="Geist Mono, monospace">NO WALLET BYPASS</text>
    </svg>
  );
}

function StageTwoEngineSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      className="w-full h-auto block"
      role="img"
      aria-label="Diagram of planned Stage 02 Geth-based REVAULT Engine execution client"
    >
      {/* Developer & Ecosystem Layer */}
      <rect x="20" y="20" width="780" height="58" fill="var(--bg-raised)" stroke="var(--line)" strokeWidth="1.1" />
      <text x="36" y="40" fill="var(--faint)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.4">
        ECOSYSTEM &amp; DEVELOPER LAYER (PLANNED STAGE 02 EXPANSION)
      </text>
      {['REVAULT Vault', 'REVAULT Key', 'REVAULT Shield', 'REVAULT SDK', 'Apps & Token'].map((label, i) => (
        <g key={label} transform={`translate(${36 + i * 150}, 49)`}>
          <rect width="138" height="20" fill="var(--bg-sunken)" stroke="var(--line)" />
          <text x="69" y="13.5" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="Geist Mono, monospace">
            {label}
          </text>
        </g>
      ))}

      {/* Down connector */}
      <line x1="410" y1="78" x2="410" y2="104" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="405,100 410,110 415,100" fill="var(--accent-ink)" />
      <text x="422" y="96" fill="var(--accent-ink)" fontSize="9" fontFamily="Geist Mono, monospace">EXECUTION INTERFACES &amp; APIs</text>

      {/* Main Engine Container */}
      <rect x="20" y="110" width="780" height="132" fill="var(--bg)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="38" y="133" fill="var(--accent-ink)" fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.4">
        REVAULT ENGINE — PLANNED GETH-BASED EXECUTION CLIENT
      </text>

      {/* Inner blocks */}
      <rect x="38" y="148" width="224" height="76" fill="var(--bg-raised)" stroke="var(--line-strong)" />
      <text x="54" y="170" fill="var(--faint)" fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="1.2">CLIENT CORE</text>
      <text x="54" y="190" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">Go-Ethereum Base</text>
      <text x="54" y="209" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">EVM execution &amp; gas accounting</text>

      <rect x="296" y="148" width="228" height="76" fill="var(--bg-sunken)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="312" y="170" fill="var(--accent-ink)" fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="1.2">NATIVE VERIFICATION</text>
      <text x="312" y="190" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">Cryptographic Engine</text>
      <text x="312" y="209" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Native ML-DSA signature checks</text>

      <rect x="558" y="148" width="224" height="76" fill="var(--bg-raised)" stroke="var(--line-strong)" />
      <text x="574" y="170" fill="var(--faint)" fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="1.2">VALIDATION FLOW</text>
      <text x="574" y="190" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">Transaction Validation</text>
      <text x="574" y="209" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Standardized PQ authorization</text>

      {/* Internal links */}
      <line x1="262" y1="186" x2="296" y2="186" stroke="var(--accent-ink)" strokeWidth="1.3" />
      <polygon points="290,181 296,186 290,191" fill="var(--accent-ink)" />
      <line x1="524" y1="186" x2="558" y2="186" stroke="var(--accent-ink)" strokeWidth="1.3" />
      <polygon points="552,181 558,186 552,191" fill="var(--accent-ink)" />
    </svg>
  );
}

function StageThreeNetworkSvg() {
  return (
    <svg
      viewBox="0 0 820 268"
      className="w-full h-auto block"
      role="img"
      aria-label="Diagram of long-term Stage 03 independent REVAULT Network architecture"
    >
      <rect x="20" y="18" width="780" height="232" fill="var(--bg)" stroke="var(--line-strong)" strokeWidth="1.4" strokeDasharray="6 4" />
      <text x="38" y="42" fill="var(--accent-ink)" fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="1.4">
        REVAULT NETWORK — INDEPENDENT EVM-COMPATIBLE BLOCKCHAIN (LONG-TERM OBJECTIVE)
      </text>

      {/* Top layer: Accounts & Validation */}
      <rect x="40" y="60" width="234" height="66" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="56" y="81" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">ACCOUNT MODEL</text>
      <text x="56" y="101" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">PQ-Aware Accounts</text>
      <text x="56" y="116" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">Native post-quantum authorization</text>

      <rect x="293" y="60" width="234" height="66" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="309" y="81" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">EXECUTION CORE</text>
      <text x="309" y="101" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">Integrated REVAULT Engine</text>
      <text x="309" y="116" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">EVM + native cryptographic engine</text>

      <rect x="546" y="60" width="234" height="66" fill="var(--bg-raised)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="562" y="81" fill="var(--accent-ink)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">PROTOCOL CHECK</text>
      <text x="562" y="101" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">Native Tx Validation</text>
      <text x="562" y="116" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">Built-in validation pipeline</text>

      {/* Bottom layer: Consensus & Network */}
      <rect x="40" y="148" width="360" height="80" fill="var(--bg-sunken)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x="56" y="170" fill="var(--faint)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">CONSENSUS INFRASTRUCTURE</text>
      <text x="56" y="191" fill="var(--ink-strong)" fontSize="13.5" fontWeight="600" fontFamily="Archivo, sans-serif">Validator Coordination &amp; Finality</text>
      <text x="56" y="210" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Block production · consensus framework · validation</text>

      <rect x="420" y="148" width="360" height="80" fill="var(--bg-sunken)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x="436" y="170" fill="var(--faint)" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="1.2">NETWORK &amp; STATE INFRASTRUCTURE</text>
      <text x="436" y="191" fill="var(--ink-strong)" fontSize="13.5" fontWeight="600" fontFamily="Archivo, sans-serif">Independent Nodes, RPC &amp; P2P</text>
      <text x="436" y="210" fill="var(--muted)" fontSize="10.5" fontFamily="Inter, sans-serif">Tx propagation · state persistence · monitoring</text>

      {/* Vertical links */}
      <line x1="157" y1="126" x2="157" y2="148" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="410" y1="126" x2="410" y2="148" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="663" y1="126" x2="663" y2="148" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="274" y1="93" x2="293" y2="93" stroke="var(--accent-ink)" strokeWidth="1.3" />
      <line x1="527" y1="93" x2="546" y2="93" stroke="var(--accent-ink)" strokeWidth="1.3" />
    </svg>
  );
}

function AuthorizationFlowSvg() {
  const steps = [
    { num: '01', title: 'Connect', desc: 'EVM wallet' },
    { num: '02', title: 'Key Pair', desc: 'Create PQ key' },
    { num: '03', title: 'Register', desc: 'Public key' },
    { num: '04', title: 'Deposit', desc: 'Into vault' },
    { num: '05', title: 'PQ Sign', desc: 'Bind context' },
    { num: '06', title: 'Submit', desc: 'Tx + auth' },
    { num: '07', title: 'Verify', desc: 'Sig & policy' },
    { num: '08', title: 'Execute', desc: 'Asset action' },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      className="w-full h-auto block"
      role="img"
      aria-label="Eight-step cryptographic authorization flow from wallet connection to protected execution"
    >
      {steps.map((step, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 20 + col * 198;
        const y = 20 + row * 94;
        const isCritical = step.num === '05' || step.num === '07';

        return (
          <g key={step.num}>
            <rect
              x={x}
              y={y}
              width="174"
              height="68"
              fill={isCritical ? 'var(--bg-sunken)' : 'var(--bg-raised)'}
              stroke={isCritical ? 'var(--accent)' : 'var(--line-strong)'}
              strokeWidth={isCritical ? 1.5 : 1.1}
            />
            <text
              x={x + 14}
              y={y + 22}
              fill={isCritical ? 'var(--accent-ink)' : 'var(--faint)'}
              fontSize="9.5"
              fontFamily="Geist Mono, monospace"
              letterSpacing="1.3"
            >
              STEP {step.num}
            </text>
            <text
              x={x + 14}
              y={y + 42}
              fill="var(--ink-strong)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="Archivo, sans-serif"
            >
              {step.title}
            </text>
            <text
              x={x + 14}
              y={y + 57}
              fill="var(--muted)"
              fontSize="10.5"
              fontFamily="Inter, sans-serif"
            >
              {step.desc}
            </text>

            {/* Horizontal connectors */}
            {col < 3 && (
              <>
                <line x1={x + 174} y1={y + 34} x2={x + 190} y2={y + 34} stroke="var(--accent-ink)" strokeWidth="1.2" />
                <polygon points={`${x + 190},${y + 30} ${x + 197},${y + 34} ${x + 190},${y + 38}`} fill="var(--accent-ink)" />
              </>
            )}
          </g>
        );
      })}

      {/* Wrap connector from Step 04 down and back to Step 05 */}
      <path
        d="M 788 54 L 802 54 L 802 101 L 10 101 L 10 148 L 16 148"
        fill="none"
        stroke="var(--line-strong)"
        strokeWidth="1.1"
        strokeDasharray="4 3"
      />
      <polygon points="14,144 20,148 14,152" fill="var(--line-strong)" />
    </svg>
  );
}

function EcosystemMapSvg() {
  const products = [
    { x: 20, title: 'REVAULT Vault', sub: 'Asset custody & policies' },
    { x: 222, title: 'REVAULT Key', sub: 'PQ key management' },
    { x: 424, title: 'REVAULT Shield', sub: 'Monitoring & alerts' },
    { x: 626, title: 'REVAULT SDK', sub: 'Developer interfaces' },
  ];

  return (
    <svg
      viewBox="0 0 820 246"
      className="w-full h-auto block"
      role="img"
      aria-label="Diagram showing relationships between REVAULT ecosystem components, Engine, and Network"
    >
      {/* Top 4 ecosystem components */}
      {products.map((p) => (
        <g key={p.title}>
          <rect x={p.x} y="20" width="174" height="66" fill="var(--bg-raised)" stroke="var(--line-strong)" strokeWidth="1.2" />
          <text x={p.x + 14} y="43" fill="var(--accent-ink)" fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="1.2">
            PRODUCT / LAYER
          </text>
          <text x={p.x + 14} y="61" fill="var(--ink-strong)" fontSize="13" fontWeight="600" fontFamily="Archivo, sans-serif">
            {p.title}
          </text>
          <text x={p.x + 14} y="76" fill="var(--muted)" fontSize="10" fontFamily="Inter, sans-serif">
            {p.sub}
          </text>
          <line x1={p.x + 87} y1="86" x2={p.x + 87} y2="112" stroke="var(--line-strong)" strokeWidth="1.1" />
        </g>
      ))}

      {/* Bus line */}
      <line x1="107" y1="112" x2="713" y2="112" stroke="var(--line-strong)" strokeWidth="1.2" />
      <line x1="410" y1="112" x2="410" y2="132" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="405,127 410,136 415,127" fill="var(--accent-ink)" />

      {/* Middle layer: REVAULT Engine */}
      <rect x="60" y="136" width="700" height="42" fill="var(--bg-sunken)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="410" y="161" textAnchor="middle" fill="var(--ink-strong)" fontSize="10.5" fontFamily="Geist Mono, monospace" letterSpacing="0.6">
        REVAULT ENGINE · GETH-BASED EXECUTION &amp; CRYPTOGRAPHIC ENGINE (STAGE 02)
      </text>

      {/* Connector to Network */}
      <line x1="410" y1="178" x2="410" y2="196" stroke="var(--accent-ink)" strokeWidth="1.4" />
      <polygon points="405,191 410,200 415,191" fill="var(--accent-ink)" />

      {/* Bottom layer: REVAULT Network */}
      <rect x="60" y="200" width="700" height="36" fill="var(--bg-raised)" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="5 3" />
      <text x="410" y="222" textAnchor="middle" fill="var(--muted)" fontSize="10.5" fontFamily="Geist Mono, monospace" letterSpacing="0.6">
        REVAULT NETWORK · INDEPENDENT EVM-COMPATIBLE BLOCKCHAIN (STAGE 03 OBJECTIVE)
      </text>
    </svg>
  );
}

export function ArchitectureDiagram({ id, title, caption }: ArchitectureDiagramProps) {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setExpanded(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerBtnRef.current?.focus?.();
    };
  }, [expanded]);

  const renderSvg = () => (
    <>
      {id === 'three-stage-evolution' && <ThreeStageEvolutionSvg activeIdx={selectedStageIdx} />}
      {id === 'stage-one-protocol' && <StageOneProtocolSvg />}
      {id === 'stage-two-engine' && <StageTwoEngineSvg />}
      {id === 'stage-three-network' && <StageThreeNetworkSvg />}
      {id === 'authorization-flow' && <AuthorizationFlowSvg />}
      {id === 'ecosystem-map' && <EcosystemMapSvg />}
    </>
  );

  return (
    <>
      <figure className="relative my-8 border border-[var(--line)] bg-[var(--bg-raised)]">
        <SectionTicks corners="top" />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg)] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="hud-label text-[var(--accent-ink)]">Diagram</span>
            <span aria-hidden="true" className="text-[var(--faint)]">
              /
            </span>
            <span className="text-[0.84rem] font-medium text-[var(--ink-strong)]">{title}</span>
          </div>

          <div className="no-print flex items-center gap-2">
            {id === 'three-stage-evolution' && (
              <div role="tablist" aria-label="Highlight architecture stage" className="flex flex-wrap items-center gap-px border border-[var(--line)] bg-[var(--line)]">
                {EVOLUTION_TAB_NOTES.map((item, idx) => {
                  const active = idx === selectedStageIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedStageIdx(idx)}
                      className={`px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[var(--invert-bg)] text-[var(--invert-fg)]'
                          : 'bg-[var(--bg-raised)] text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={`Expand ${title} diagram`}
              title="Expand diagram"
              className="invert-block inline-flex h-7 items-center gap-1.5 border border-[var(--line)] bg-[var(--bg-raised)] px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] cursor-pointer"
            >
              <Maximize2 className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>

        <div className="blueprint-grid docs-scroll overflow-x-auto p-4 sm:p-6">
          <div className="min-w-[600px] print:min-w-0">
            {renderSvg()}
          </div>
        </div>

        {id === 'three-stage-evolution' && (
          <div
            role="tabpanel"
            className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-3 sm:px-5"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="hud-label text-[var(--accent-ink)]">
                {EVOLUTION_TAB_NOTES[selectedStageIdx].label}
              </span>
              <span aria-hidden="true" className="hidden text-[var(--faint)] sm:inline">
                ·
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--faint)]">
                {EVOLUTION_TAB_NOTES[selectedStageIdx].scope}
              </span>
            </div>
            <p className="mt-1.5 text-[0.875rem] leading-[1.6] text-[var(--ink)]">
              {EVOLUTION_TAB_NOTES[selectedStageIdx].summary}
            </p>
          </div>
        )}

        <figcaption className="border-t border-[var(--line)] px-4 py-2.5 text-[12.5px] leading-relaxed text-[var(--muted)]">
          {caption}
        </figcaption>
      </figure>

      {expanded && (
        <div
          className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} expanded view`}
          onClick={() => setExpanded(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-6xl flex-col border border-[var(--line-strong)] bg-[var(--bg-raised)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--bg)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="hud-label shrink-0 text-[var(--accent-ink)]">Diagram</span>
                <span aria-hidden="true" className="text-[var(--faint)]">
                  /
                </span>
                <span className="truncate text-[0.9rem] font-medium text-[var(--ink-strong)]">
                  {title}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close expanded diagram"
                className="invert-block inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--bg-raised)] text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <div className="blueprint-grid docs-scroll overflow-auto p-5 sm:p-8">
              <div className="min-w-[760px]">
                {renderSvg()}
              </div>
            </div>
            <div className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-[12.5px] leading-relaxed text-[var(--muted)]">
              {caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
