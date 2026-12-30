import type { DocChapter, ExternalLinkItem, NavCategory, StageSummary } from '../types/docs';

export const DOC_META = {
  eyebrow: 'REVAULT / DOCUMENTATION',
  titlePrefix: 'Post-Quantum Blockchain',
  titleAccent: 'Infrastructure',
  intro:
    'REVAULT is developing post-quantum security infrastructure, progressing from protected asset authorization on existing EVM networks toward native cryptographic execution and an independent EVM-compatible blockchain.',
  tags: ['Documentation', 'Project Architecture', 'Development Overview'],
  tagline: 'Your Assets. Your Keys. Your Future.',
};

export const EXTERNAL_LINKS: ExternalLinkItem[] = [
  {
    id: 'website',
    label: 'Main Website',
    shortLabel: 'Website',
    href: 'https://www.revault-evm.xyz/',
    ariaLabel: 'Visit REVAULT main website',
    group: 'primary',
  },
  {
    id: 'build-log',
    label: 'Build Log',
    shortLabel: 'Build Log',
    href: 'https://build.revault-evm.xyz/',
    ariaLabel: 'Open REVAULT Build Log dashboard',
    group: 'primary',
  },
  {
    id: 'github',
    label: 'GitHub',
    shortLabel: 'GitHub',
    href: 'https://github.com/Revault-Labs',
    ariaLabel: 'REVAULT on GitHub',
    group: 'primary',
  },
  {
    id: 'x',
    label: 'X',
    shortLabel: 'X',
    href: 'https://x.com/Revault_EVM',
    ariaLabel: 'REVAULT on X',
    group: 'community',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    shortLabel: 'Telegram',
    href: 'https://t.me/RevaultEVM',
    ariaLabel: 'REVAULT on Telegram',
    group: 'community',
  },
];

export const STAGE_SUMMARIES: StageSummary[] = [
  {
    id: 'stage-01-card',
    targetAnchor: 'stage-01-revault-protocol',
    stageNumber: '01',
    name: 'REVAULT Protocol',
    shortName: 'Protocol',
    subtitle: 'Post-Quantum Asset Protection on Existing EVM Networks',
    statusLabel: 'Existing EVM Ecosystems',
    points: [
      'Smart contract vaults',
      'PQ signature authorization',
      'Key registration and management',
      'Recovery and security policies',
      'Developer SDK and integrations',
    ],
    objective:
      'Establish a practical post-quantum asset protection protocol operating within existing EVM ecosystems.',
  },
  {
    id: 'stage-02-card',
    targetAnchor: 'stage-02-revault-engine-ecosystem',
    stageNumber: '02',
    name: 'REVAULT Engine & Ecosystem',
    shortName: 'Engine & Ecosystem',
    subtitle: 'Geth-Based Post-Quantum Execution Infrastructure',
    statusLabel: 'Planned Execution Layer',
    points: [
      'Geth-based execution client',
      'Native PQ signature verification',
      'Standardized PQ transaction validation',
      'Cryptographic engine',
      'SDK and developer tooling',
      'Ecosystem integrations',
      'Native token development and launch',
    ],
    objective:
      'Bring post-quantum verification into execution infrastructure while developing the broader REVAULT ecosystem.',
  },
  {
    id: 'stage-03-card',
    targetAnchor: 'stage-03-revault-network',
    stageNumber: '03',
    name: 'REVAULT Network',
    shortName: 'Network',
    subtitle: 'Independent EVM-Compatible Blockchain',
    statusLabel: 'Long-Term Objective',
    points: [
      'Dedicated EVM-compatible blockchain',
      'Native PQ-aware accounts and transactions',
      'Integrated cryptographic engine',
      'Native transaction validation',
      'Consensus and network infrastructure',
      'Independent infrastructure and ecosystem',
    ],
    objective:
      'Build an independent REVAULT blockchain with post-quantum capabilities integrated into its core protocol.',
  },
];

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    chapterIds: ['introduction', 'the-problem', 'project-vision'],
  },
  {
    id: 'architecture',
    label: 'Architecture',
    chapterIds: ['core-technology', 'revault-architecture', 'architectural-evolution'],
  },
  {
    id: 'ecosystem',
    label: 'Ecosystem',
    chapterIds: ['revault-ecosystem', 'native-token'],
  },
  {
    id: 'security',
    label: 'Security',
    chapterIds: ['security-architecture', 'threat-model'],
  },
  {
    id: 'development',
    label: 'Development',
    chapterIds: ['development-strategy', 'long-term-direction', 'project-principles'],
  },
  {
    id: 'closing',
    label: 'Closing',
    chapterIds: ['conclusion'],
  },
];

export const DOC_CHAPTERS: DocChapter[] = [
  {
    id: 'introduction',
    number: '01',
    navLabel: 'Introduction',
    title: 'Introduction',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    paragraphs: [
      'REVAULT is a post-quantum blockchain infrastructure project focused on protecting digital assets and evolving EVM-compatible infrastructure through advanced cryptographic authorization.',
      'The project follows a progressive development strategy, beginning with a security protocol deployed on existing EVM networks, advancing toward native post-quantum execution infrastructure, and ultimately developing an independent EVM-compatible blockchain.',
      'Rather than requiring users and applications to migrate immediately to a new blockchain, REVAULT aims to introduce post-quantum asset protection within the existing blockchain ecosystem while progressively developing its own infrastructure.',
      'Its long-term direction is to establish a unified ecosystem for post-quantum asset security, cryptographic verification, programmable authorization, and blockchain execution.',
    ],
    orderedList: [
      'REVAULT Protocol — Post-quantum asset protection on existing EVM networks.',
      'REVAULT Engine & Ecosystem — Native cryptographic execution infrastructure, ecosystem development, and native token introduction.',
      'REVAULT Network — An independent EVM-compatible blockchain with integrated post-quantum capabilities.',
    ],
    showStagesShowcase: true,
    callout: {
      tone: 'info',
      label: 'Scope Clarification',
      body: 'This documentation presents REVAULT’s technical architecture and development direction across all three stages. Planned execution infrastructure, ecosystem products, native token introduction, and the independent REVAULT Network are distinguished as staged development objectives.',
    },
    subsections: [],
  },
  {
    id: 'the-problem',
    number: '02',
    navLabel: 'The Problem',
    title: 'The Problem',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    subsections: [
      {
        id: 'cryptographic-challenge',
        title: 'The Cryptographic Challenge Facing Blockchain Infrastructure',
        level: 2,
        paragraphs: [
          'Today’s blockchain infrastructure relies heavily on conventional public-key cryptography for account authentication, transaction authorization, and other security-critical operations.',
          'Many widely used EVM accounts rely on elliptic-curve digital signatures.',
          'The development of sufficiently capable fault-tolerant quantum computers could threaten the security assumptions behind conventional elliptic-curve cryptography.',
          'This creates a long-term challenge for blockchain infrastructure, particularly for digital assets that require secure ownership and authorization over extended periods.',
          'The challenge extends beyond individual wallets.',
        ],
        listTitle: 'Potentially affected infrastructure domains',
        list: [
          'Digital asset ownership',
          'Transaction authorization',
          'Smart contract access control',
          'Treasury and institutional custody',
          'Validator authentication',
          'Blockchain infrastructure',
          'Cross-chain communication',
        ],
        emphasisStatement:
          'As blockchain adoption expands, cryptographic migration becomes an important infrastructure consideration.',
      },
      {
        id: 'revault-approach',
        title: 'The REVAULT Approach',
        level: 2,
        paragraphs: [
          'REVAULT approaches this challenge through a progressive integration of post-quantum cryptographic capabilities.',
          'The initial objective is to protect specific asset operations without requiring an immediate replacement of existing blockchain infrastructure.',
          'Over time, these capabilities will evolve from application-level authorization into native execution infrastructure and ultimately into an independent blockchain architecture.',
        ],
        callout: {
          tone: 'security',
          label: 'Important Technical Distinction',
          body: 'Protecting specific vault operations through post-quantum authorization does not make an underlying existing EVM network fully post-quantum secure. Underlying network consensus, transaction submission, and external contracts continue to operate under their existing cryptographic assumptions.',
        },
      },
    ],
  },
  {
    id: 'project-vision',
    number: '03',
    navLabel: 'Project Vision',
    title: 'Project Vision',
    category: 'getting-started',
    categoryLabel: 'Getting Started',
    subsections: [
      {
        id: 'from-protection-to-infrastructure',
        title: 'From Asset Protection to Post-Quantum Blockchain Infrastructure',
        level: 2,
        paragraphs: [
          'REVAULT is designed to evolve beyond a standalone smart contract vault.',
          'Its long-term vision is to develop an integrated infrastructure ecosystem that combines:',
        ],
        list: [
          'Post-quantum asset protection',
          'Cryptographic key management',
          'Programmable authorization',
          'Native cryptographic verification',
          'EVM-compatible execution',
          'Developer infrastructure',
          'Independent blockchain networking',
        ],
        orderedListTitle: 'Development Sequence',
        orderedList: [
          'First, establish a working security protocol.',
          'Then, develop the cryptographic engine and supporting ecosystem.',
          'Finally, integrate these capabilities into an independent blockchain network.',
        ],
        emphasisStatement:
          'This approach allows REVAULT to pursue long-term infrastructure development while maintaining a practical starting point within established EVM ecosystems.',
      },
    ],
  },
  {
    id: 'core-technology',
    number: '04',
    navLabel: 'Core Technology',
    title: 'Core Technology',
    category: 'architecture',
    categoryLabel: 'Architecture',
    statusLabel: 'Specification Direction',
    subsections: [
      {
        id: 'pq-cryptographic-authorization',
        title: 'Post-Quantum Cryptographic Authorization',
        level: 2,
        paragraphs: [
          'Cryptographic authorization is a central component of REVAULT.',
          'The project adopts ML-DSA as its primary post-quantum digital signature direction.',
          'ML-DSA is intended to provide the cryptographic foundation for signing and verifying protected asset operations and, progressively, native blockchain transactions.',
          'Its integration is designed to evolve across the three development stages.',
        ],
        callout: {
          tone: 'technical',
          label: 'ML-DSA-First Cryptographic Direction',
          body: 'ML-DSA serves as the primary signature direction across REVAULT’s protocol, execution client, and long-term independent network architecture. Implementation details and parameter sets are validated during development against reference test vectors and independent implementations.',
        },
      },
      {
        id: 'cryptographic-key-management',
        title: 'Cryptographic Key Management',
        level: 3,
        parentId: 'pq-cryptographic-authorization',
        paragraphs: [
          'REVAULT is designed around a dedicated cryptographic key management model.',
        ],
        listTitle: 'Intended capabilities',
        list: [
          'Post-quantum key generation',
          'Public key registration',
          'Digital signature generation',
          'Signature verification',
          'Key rotation',
          'Secure key backup',
          'Recovery mechanisms',
          'Cryptographic parameter management',
        ],
        emphasisStatement:
          'Private keys should remain under the user’s control and should not be exposed to ordinary application backend services.',
      },
      {
        id: 'transaction-authorization',
        title: 'Transaction Authorization',
        level: 3,
        parentId: 'pq-cryptographic-authorization',
        paragraphs: [
          'Protected operations require an authorization mechanism independent of conventional wallet transaction signing.',
          'The authorization process is designed to bind a signature to the specific operation being requested. This helps prevent unauthorized operations, replay attacks, and signature reuse across unrelated transactions.',
        ],
        codeBlock: {
          title: 'Conceptual Authorization Context Schema',
          language: 'spec',
          caption:
            'Illustrative grouping of the authorization fields specified in the REVAULT architecture. This schema summarizes required domain-binding context and does not define a frozen wire encoding.',
          lines: [
            'authorization_context {',
            '  network_identity     : target EVM chain / network identifier',
            '  vault_or_account_id  : protected vault or PQ-aware account address',
            '  operation_type       : requested action (e.g. protected withdrawal)',
            '  asset_and_amount     : asset contract / native unit and exact value',
            '  destination_address  : authorized recipient address',
            '  transaction_nonce    : monotonic replay-protection nonce',
            '  expiration           : authorization validity boundary',
            '  security_policy      : applicable delay, threshold, or policy rules',
            '}',
            '',
            'signature = ML_DSA.sign(pq_private_key, domain_bind(authorization_context))',
          ],
        },
        diagram: {
          id: 'authorization-flow',
          title: 'Cryptographic Authorization Flow',
          caption:
            'Protected operations bind an ML-DSA signature to full operation context before submission. Conventional wallet signing may relay transactions and pay gas, but cannot bypass vault authorization requirements.',
        },
      },
      {
        id: 'cryptographic-verification',
        title: 'Cryptographic Verification',
        level: 3,
        parentId: 'pq-cryptographic-authorization',
        paragraphs: [
          'Verification is an essential part of the REVAULT architecture.',
          'The project intends to evolve verification from smart contract-based mechanisms into native execution-client capabilities.',
          'This provides a foundation for broader integration across applications and blockchain infrastructure.',
        ],
      },
    ],
  },
  {
    id: 'revault-architecture',
    number: '05',
    navLabel: 'REVAULT Architecture',
    title: 'REVAULT Architecture',
    category: 'architecture',
    categoryLabel: 'Architecture',
    statusLabel: 'Staged Architecture',
    paragraphs: [
      'REVAULT follows three distinct architectural stages. Each stage introduces additional capabilities while building upon the previous development foundation.',
    ],
    diagram: {
      id: 'three-stage-evolution',
      title: 'Three-Stage Architecture Overview',
      caption:
        'Each stage expands cryptographic integration and infrastructure independence without implying that all planned capabilities are currently deployed.',
    },
    subsections: [
      {
        id: 'stage-01-revault-protocol',
        index: 'Stage 01',
        title: 'Stage 01 — REVAULT Protocol',
        level: 2,
        subtitle: 'Post-Quantum Asset Protection on Existing EVM Networks',
        paragraphs: [
          'The first stage establishes REVAULT as a security protocol operating on existing EVM-compatible blockchain networks.',
          'Its primary objective is to provide protected digital asset custody and post-quantum authorization without requiring users to migrate to a new blockchain.',
        ],
        specGridColumns: 2,
        specGrid: [
          {
            title: 'REVAULT Vault',
            description:
              'Smart contract-based asset custody for supported digital assets, including ETH and ERC-20 tokens.',
          },
          {
            title: 'Post-Quantum Authorization',
            description:
              'A dedicated cryptographic authorization mechanism for protected asset operations.',
          },
          {
            title: 'Key Management',
            description:
              'Registration, management, rotation, and recovery of post-quantum public keys.',
          },
          {
            title: 'Security Policies',
            description:
              'Programmable withdrawal conditions, authorization requirements, time delays, and recovery procedures.',
          },
          {
            title: 'Developer Integration',
            description:
              'SDKs and integration interfaces that allow applications and developers to interact with REVAULT.',
          },
        ],
        orderedListTitle: 'How It Works',
        orderedList: [
          'Users connect an existing EVM wallet.',
          'Users establish a dedicated post-quantum key pair.',
          'The corresponding public key is registered with the REVAULT vault.',
          'Supported assets are deposited into the vault.',
          'A protected operation is prepared and signed using the post-quantum key.',
          'The authorization is submitted to the appropriate verification mechanism.',
          'The vault checks the authorization and applicable security policies.',
          'The requested asset operation is executed if all required conditions are satisfied.',
        ],
        callout: {
          tone: 'security',
          label: 'Transaction Submission Boundary',
          body: 'The conventional EVM wallet may still be used to submit transactions and pay network fees. However, it must not independently bypass the post-quantum authorization requirements for protected withdrawals.',
        },
        diagram: {
          id: 'stage-one-protocol',
          title: 'Existing EVM + REVAULT Protocol',
          caption:
            'Stage 01 operates as smart contract infrastructure within existing EVM-compatible networks. Gas submission remains separate from post-quantum withdrawal authorization.',
        },
        listTitle: 'Development Focus',
        list: [
          'Smart contract vault architecture',
          'Post-quantum signature authorization',
          'Cryptographic key registration and management',
          'Signature verification',
          'Recovery and security policies',
          'ETH and ERC-20 asset support',
          'Developer SDK and integrations',
          'Multi-chain EVM compatibility',
        ],
        stageObjective:
          'Establish a practical post-quantum asset protection protocol that can operate within existing EVM ecosystems.',
      },
      {
        id: 'stage-02-revault-engine-ecosystem',
        index: 'Stage 02',
        title: 'Stage 02 — REVAULT Engine & Ecosystem',
        level: 2,
        subtitle: 'Geth-Based Post-Quantum Execution Infrastructure',
        paragraphs: [
          'The second stage expands REVAULT beyond smart contract-level security. Its primary objective is to develop dedicated execution infrastructure capable of integrating post-quantum cryptographic verification directly into the EVM execution environment.',
          'This stage also introduces the broader REVAULT ecosystem and its native token.',
          'The REVAULT Engine is planned as a Geth-based execution client incorporating native post-quantum cryptographic capabilities. Instead of relying exclusively on smart contract-level signature verification, the execution infrastructure is designed to support cryptographic verification as a native client capability.',
        ],
        specGridColumns: 2,
        specGrid: [
          {
            title: 'Geth-Based Execution Client',
            description:
              'A customized Go-Ethereum-based execution environment designed to support REVAULT’s cryptographic architecture.',
          },
          {
            title: 'Cryptographic Engine',
            description:
              'A dedicated cryptographic infrastructure for key-related operations, signature verification, and integration with the execution client.',
          },
          {
            title: 'Native PQ Verification',
            description:
              'Integration of post-quantum signature verification into the execution environment.',
          },
          {
            title: 'Transaction Validation',
            description:
              'Development of standardized mechanisms for validating post-quantum authorization within supported transaction flows.',
          },
          {
            title: 'Execution Interfaces',
            description:
              'Interfaces that allow the EVM and supported applications to access native cryptographic verification capabilities.',
          },
          {
            title: 'Developer Infrastructure',
            description:
              'SDKs, APIs, libraries, documentation, and integration tooling for developers.',
          },
        ],
        diagram: {
          id: 'stage-two-engine',
          title: 'Geth-Based REVAULT Engine Architecture',
          caption:
            'Stage 02 moves post-quantum verification from contract-level mechanisms into a planned Geth-based execution client. Execution infrastructure does not by itself establish independent network consensus.',
        },
        callout: {
          tone: 'planned',
          label: 'Ecosystem & Native Token Timing',
          body: 'Alongside execution infrastructure development, Stage 02 introduces the broader product ecosystem (REVAULT Vault, Key, Shield, SDK, developer tools, and partnerships) and the planned REVAULT native token, subject to final economic design, technical requirements, legal considerations, and security readiness.',
        },
        listTitle: 'Development Focus',
        list: [
          'Geth-based execution client development',
          'Native post-quantum signature verification',
          'Standardized transaction validation',
          'Cryptographic engine development',
          'Native verification interfaces',
          'Execution and verification performance',
          'Gas accounting and resource management',
          'SDK and developer tooling',
          'Ecosystem integrations',
          'Native token development and launch',
        ],
        stageObjective:
          'Bring post-quantum cryptographic verification from the smart contract layer into dedicated EVM execution infrastructure while establishing the broader REVAULT ecosystem.',
      },
      {
        id: 'stage-03-revault-network',
        index: 'Stage 03',
        title: 'Stage 03 — REVAULT Network',
        level: 2,
        subtitle: 'Independent EVM-Compatible Blockchain',
        paragraphs: [
          'The third stage represents the long-term infrastructure objective of REVAULT. It involves developing an independent EVM-compatible blockchain built around the REVAULT execution infrastructure and cryptographic architecture.',
          'Unlike the first stage, which operates on existing EVM networks, REVAULT Network is intended to operate as its own blockchain infrastructure.',
          'The development of an independent network requires more than an execution client. It also involves establishing node architecture, validator infrastructure, consensus framework, peer-to-peer networking, RPC infrastructure, block production and validation, state persistence, network monitoring, and developer and application infrastructure.',
        ],
        specGridColumns: 2,
        specGrid: [
          {
            title: 'Dedicated EVM Execution',
            description:
              'An independent execution environment based on the REVAULT Engine.',
          },
          {
            title: 'Native Cryptographic Infrastructure',
            description:
              'Integration of post-quantum verification capabilities into the blockchain’s core execution and transaction architecture.',
          },
          {
            title: 'PQ-Aware Accounts',
            description:
              'Account architecture designed to support post-quantum authorization mechanisms.',
          },
          {
            title: 'Transaction Validation',
            description:
              'Native transaction validation mechanisms that support REVAULT’s cryptographic authorization model.',
          },
          {
            title: 'Consensus Infrastructure',
            description:
              'Blockchain consensus, validator coordination, block production, and finality mechanisms.',
          },
          {
            title: 'Network Infrastructure',
            description:
              'Independent node operation, RPC services, transaction propagation, state management, and blockchain data storage.',
          },
        ],
        diagram: {
          id: 'stage-three-network',
          title: 'Independent REVAULT Network Architecture',
          caption:
            'Stage 03 is the long-term independent blockchain objective combining the REVAULT Engine, PQ-aware accounts, native validation, consensus, and independent node networking.',
        },
        listTitle: 'Development Focus',
        list: [
          'Dedicated EVM-compatible blockchain',
          'Integrated REVAULT Engine',
          'Native post-quantum account authorization',
          'Native transaction validation',
          'Cryptographic execution integration',
          'Consensus and network infrastructure',
          'Independent node and validator ecosystem',
          'Developer adoption and ecosystem expansion',
        ],
        stageObjective:
          'Build an independent REVAULT blockchain with post-quantum capabilities integrated into its core protocol and execution infrastructure.',
      },
    ],
  },
  {
    id: 'architectural-evolution',
    number: '06',
    navLabel: 'Architectural Evolution',
    title: 'Architectural Evolution',
    category: 'architecture',
    categoryLabel: 'Architecture',
    paragraphs: [
      'The three stages represent a progression in infrastructure ownership and cryptographic integration. Each stage expands REVAULT’s technical capabilities and infrastructure independence.',
    ],
    table: {
      caption: 'Comparison of architectural capabilities across Stages 01–03',
      minWidthClass: 'min-w-[700px]',
      headers: [
        'Capability',
        'Stage 01: Protocol',
        'Stage 02: Engine',
        'Stage 03: Network',
      ],
      rows: [
        ['Deployment', 'Existing EVM', 'Geth-based execution client', 'Independent blockchain'],
        ['Asset protection', 'Smart contract vaults', 'Engine-integrated capabilities', 'Native network capabilities'],
        ['PQ authorization', 'Protocol-level', 'Execution-integrated', 'Native account architecture'],
        ['Signature verification', 'Contract-level mechanism', 'Native client capability', 'Native execution capability'],
        ['Transaction validation', 'EVM transaction + protected authorization', 'Extended validation', 'Native network validation'],
        ['Cryptographic infrastructure', 'Protocol integration', 'Dedicated cryptographic engine', 'Integrated network infrastructure'],
        ['Ecosystem', 'Protocol integrations', 'SDK, tooling, applications', 'Independent ecosystem'],
        ['Native token', 'Not required', 'Planned introduction', 'Ecosystem integration'],
        ['Consensus', 'Existing network', 'Execution infrastructure does not establish independent consensus', 'Independent network consensus'],
      ],
    },
    showEvolutionPath: true,
    subsections: [
      {
        id: 'the-evolution-path',
        title: 'The Evolution Path',
        level: 2,
        specGridColumns: 1,
        specGrid: [
          {
            title: 'Stage 01 — Establish the Security Protocol',
            description:
              'Deploy REVAULT Protocol on existing EVM networks, introducing post-quantum asset authorization, protected vaults, and security infrastructure.',
          },
          {
            title: 'Stage 02 — Build the Engine and Launch the Ecosystem',
            description:
              'Develop the Geth-based REVAULT Engine with native post-quantum verification, establish the supporting developer ecosystem, and introduce the REVAULT native token.',
          },
          {
            title: 'Stage 03 — Establish the Independent Network',
            description:
              'Integrate the developed cryptographic and execution infrastructure into an independent EVM-compatible blockchain with native post-quantum capabilities.',
          },
        ],
        emphasisStatement:
          'REVAULT Protocol → REVAULT Engine & Ecosystem → REVAULT Network',
      },
    ],
  },
  {
    id: 'revault-ecosystem',
    number: '07',
    navLabel: 'REVAULT Ecosystem',
    title: 'REVAULT Ecosystem',
    category: 'ecosystem',
    categoryLabel: 'Ecosystem',
    statusLabel: 'Stage 02–03 Scope',
    paragraphs: [
      'REVAULT is intended to develop a collection of interconnected products and infrastructure components. Each component serves a distinct purpose within the broader ecosystem.',
    ],
    diagram: {
      id: 'ecosystem-map',
      title: 'REVAULT Ecosystem Relationships',
      caption:
        'Logical relationship between user-facing asset protection, key management, security monitoring, developer tooling, execution infrastructure, and the long-term independent network.',
    },
    subsections: [
      {
        id: 'ecosystem-components',
        title: 'Ecosystem Components',
        level: 2,
        specGridColumns: 2,
        specGrid: [
          {
            title: 'REVAULT Vault',
            subtitle: 'Digital Asset Protection',
            description:
              'The primary asset protection product. Provides smart contract-based custody and protected asset operations using post-quantum authorization.',
            items: [
              'Personal asset vaults',
              'ETH and ERC-20 support',
              'Protected withdrawals',
              'Programmable authorization',
              'Recovery mechanisms',
              'Security policies',
            ],
          },
          {
            title: 'REVAULT Key',
            subtitle: 'Cryptographic Key Management',
            description:
              'A dedicated key management component for generating, managing, and protecting post-quantum cryptographic identities.',
            items: [
              'Key generation',
              'Public key registration',
              'Secure backup',
              'Key rotation',
              'Recovery support',
              'Cryptographic identity management',
            ],
          },
          {
            title: 'REVAULT Shield',
            subtitle: 'Security Monitoring and Protection',
            description:
              'A security component designed to support monitoring and management of protected asset operations.',
            items: [
              'Security monitoring',
              'Authorization policy management',
              'Suspicious activity alerts',
              'Key status monitoring',
              'Withdrawal notifications',
              'Security event tracking',
            ],
          },
          {
            title: 'REVAULT SDK',
            subtitle: 'Developer Integration Infrastructure',
            description:
              'A developer-facing toolkit designed to make REVAULT capabilities accessible to third-party applications.',
            items: [
              'Cryptographic signing interfaces',
              'Authorization preparation',
              'Verification interfaces',
              'Vault interaction',
              'Contract integration',
              'Developer documentation',
            ],
          },
          {
            title: 'REVAULT Network',
            subtitle: 'Independent Blockchain Infrastructure',
            description:
              'The long-term blockchain infrastructure supporting the REVAULT ecosystem.',
            tag: 'Stage 03 Objective',
            items: [
              'EVM-compatible execution',
              'Native cryptographic verification',
              'PQ-aware accounts',
              'Transaction validation',
              'Independent network infrastructure',
              'Developer and application deployment',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'native-token',
    number: '08',
    navLabel: 'Native Token & Economics',
    title: 'Native Token and Ecosystem Economics',
    category: 'ecosystem',
    categoryLabel: 'Ecosystem',
    statusLabel: 'Planned · Stage 02',
    paragraphs: [
      'The REVAULT native token is planned as part of Stage 02 — REVAULT Engine & Ecosystem. Its introduction is intended to support the development of the broader ecosystem.',
      'The token’s final design should follow a clearly defined economic and technical model.',
    ],
    list: [
      'Ecosystem services',
      'Protocol-related payments',
      'Developer and infrastructure participation',
      'Governance mechanisms, where appropriate',
      'Ecosystem coordination',
    ],
    callout: {
      tone: 'planned',
      label: 'Design & Readiness Position',
      body: 'The actual utility model, supply structure, distribution, issuance, and economic parameters will require separate design decisions. The token should not be positioned as a requirement for users to protect their assets. REVAULT’s security value must come from its cryptographic architecture and functioning infrastructure rather than speculative token incentives. Token-related development and launch will be subject to technical, operational, legal, and security readiness.',
    },
    subsections: [],
  },
  {
    id: 'security-architecture',
    number: '09',
    navLabel: 'Security Architecture',
    title: 'Security Architecture',
    category: 'security',
    categoryLabel: 'Security',
    statusLabel: 'Security Model',
    paragraphs: [
      'Security is a foundational requirement across every REVAULT development stage.',
      'The project is designed around separating asset custody, cryptographic authorization, transaction submission, and application infrastructure.',
    ],
    subsections: [
      {
        id: 'security-principles',
        title: 'Security Principles',
        level: 2,
        specGridColumns: 2,
        specGrid: [
          {
            title: '1. Independent Asset Authorization',
            description:
              'Protected asset operations must be governed by their defined cryptographic authorization requirements. Conventional transaction submission must not automatically grant unrestricted access to protected assets.',
          },
          {
            title: '2. Secure Key Management',
            description:
              'Cryptographic private keys must remain under appropriate user control. Key generation, backup, storage, rotation, and recovery must be treated as security-critical operations.',
          },
          {
            title: '3. Replay Protection',
            description:
              'Authorization must be bound to its intended network, account or vault, operation, and transaction context. Nonces and expiration mechanisms help prevent unauthorized reuse.',
          },
          {
            title: '4. Controlled Recovery',
            description:
              'Recovery mechanisms must not become an unrestricted alternative to cryptographic authorization. Recovery procedures should include appropriate authorization thresholds, delays, and safeguards.',
          },
          {
            title: '5. Verifier Integrity',
            description:
              'Cryptographic verification implementations must be validated against appropriate test vectors and independent implementations.',
          },
          {
            title: '6. Infrastructure Security',
            description:
              'Execution clients, network nodes, smart contracts, and supporting services must be designed with appropriate security boundaries.',
          },
          {
            title: '7. Progressive Security Development',
            description:
              'Security requirements must expand as REVAULT evolves from a protocol into execution infrastructure and eventually an independent blockchain.',
          },
        ],
      },
    ],
  },
  {
    id: 'threat-model',
    number: '10',
    navLabel: 'Threat Model',
    title: 'Threat Model and Security Considerations',
    category: 'security',
    categoryLabel: 'Security',
    statusLabel: 'Evaluation Model',
    paragraphs: [
      'REVAULT’s security architecture considers several categories of potential threats across key custody, authorization, smart contract execution, application services, and blockchain networking.',
    ],
    table: {
      caption: 'Threat categories and corresponding security considerations',
      minWidthClass: 'min-w-[580px]',
      headers: ['Threat', 'Security Consideration'],
      rows: [
        ['Conventional signature compromise', 'Independent post-quantum authorization for protected operations'],
        ['Forged authorization', 'Cryptographic signature verification'],
        ['Replay attacks', 'Nonces, expiration, and domain separation'],
        ['Key compromise', 'Key rotation and recovery'],
        ['Key loss', 'Controlled recovery mechanisms'],
        ['Unauthorized withdrawals', 'Vault authorization policies'],
        ['Malicious application services', 'Separation of backend services from asset authorization'],
        ['Smart contract vulnerabilities', 'Testing, formal properties, and independent audits'],
        ['Network attacks', 'Infrastructure and consensus security'],
        ['Cross-chain replay', 'Network-specific authorization context'],
      ],
    },
    callout: {
      tone: 'security',
      label: 'Evaluation Boundary',
      body: 'Security claims must be evaluated according to the actual implementation and deployment environment. Post-quantum authorization for a particular operation should not be interpreted as protection for every component of the underlying blockchain.',
    },
    subsections: [],
  },
  {
    id: 'development-strategy',
    number: '11',
    navLabel: 'Development Strategy',
    title: 'Development Strategy',
    category: 'development',
    categoryLabel: 'Development',
    statusLabel: 'Milestone Plan',
    paragraphs: [
      'REVAULT follows a milestone-based development approach. Each stage introduces additional complexity and requires appropriate technical validation.',
    ],
    subsections: [
      {
        id: 'dev-stage-01',
        index: 'Stage 01',
        title: 'Stage 01 — Protocol Development',
        level: 2,
        subtitle: 'Primary objective: Establish the REVAULT Protocol on existing EVM infrastructure.',
        orderedListTitle: 'Key milestones',
        orderedList: [
          'Finalize protocol architecture.',
          'Establish cryptographic authorization specifications.',
          'Develop cryptographic key management.',
          'Develop signature verification mechanisms.',
          'Implement vault and authorization contracts.',
          'Implement recovery and security policies.',
          'Integrate wallet and application interfaces.',
          'Develop SDK and developer integrations.',
          'Conduct security testing.',
          'Prepare public deployment.',
        ],
        stageObjective:
          'A functioning REVAULT asset protection protocol operating on supported EVM networks.',
      },
      {
        id: 'dev-stage-02',
        index: 'Stage 02',
        title: 'Stage 02 — Engine & Ecosystem Development',
        level: 2,
        subtitle:
          'Primary objective: Develop native cryptographic execution capabilities and expand the REVAULT ecosystem.',
        orderedListTitle: 'Key milestones',
        orderedList: [
          'Establish the Geth-based execution client architecture.',
          'Develop the cryptographic engine.',
          'Integrate native signature verification.',
          'Define standardized transaction validation.',
          'Develop execution and verification interfaces.',
          'Benchmark cryptographic performance and execution costs.',
          'Expand SDK and developer tooling.',
          'Develop ecosystem integrations.',
          'Finalize native token design.',
          'Prepare and execute the native token launch when readiness requirements are satisfied.',
        ],
        stageObjective:
          'A dedicated post-quantum execution infrastructure and an expanding REVAULT ecosystem.',
      },
      {
        id: 'dev-stage-03',
        index: 'Stage 03',
        title: 'Stage 03 — Network Development',
        level: 2,
        subtitle: 'Primary objective: Build an independent EVM-compatible blockchain.',
        orderedListTitle: 'Key milestones',
        orderedList: [
          'Define the network architecture.',
          'Integrate the REVAULT Engine.',
          'Establish native account and transaction models.',
          'Implement execution and validation infrastructure.',
          'Select and integrate an appropriate consensus framework.',
          'Develop node and validator infrastructure.',
          'Establish RPC and P2P networking.',
          'Deploy development and public test environments.',
          'Conduct infrastructure and security testing.',
          'Prepare independent network launch.',
        ],
        stageObjective:
          'An independently operated EVM-compatible blockchain with integrated post-quantum capabilities.',
      },
    ],
  },
  {
    id: 'long-term-direction',
    number: '12',
    navLabel: 'Long-Term Direction',
    title: 'Long-Term Direction',
    category: 'development',
    categoryLabel: 'Development',
    subsections: [
      {
        id: 'building-toward-ecosystem',
        title: 'Building Toward a Post-Quantum Blockchain Ecosystem',
        level: 2,
        paragraphs: [
          'REVAULT’s long-term objective is to develop infrastructure that makes post-quantum cryptographic authorization a native capability within EVM-compatible blockchain environments.',
          'The project begins by addressing a specific and practical problem: protecting digital assets through independent cryptographic authorization.',
          'It then expands into execution infrastructure capable of providing native verification capabilities.',
          'Ultimately, REVAULT aims to establish its own blockchain ecosystem, where cryptographic authorization, transaction execution, developer infrastructure, and network operations are designed to work together.',
          'This progression allows REVAULT to develop practical security applications while building toward a more independent infrastructure platform.',
        ],
      },
    ],
  },
  {
    id: 'project-principles',
    number: '13',
    navLabel: 'Project Principles',
    title: 'Project Principles',
    category: 'development',
    categoryLabel: 'Development',
    paragraphs: [
      'REVAULT’s development is guided by six foundational principles.',
    ],
    subsections: [
      {
        id: 'guiding-principles',
        title: 'Guiding Principles',
        level: 2,
        specGridColumns: 2,
        specGrid: [
          {
            title: 'Security Before Expansion',
            description:
              'Security and cryptographic correctness take priority over rapid feature expansion.',
          },
          {
            title: 'Infrastructure Before Speculation',
            description:
              'The project’s value should be established through functioning technology, useful products, and real ecosystem adoption.',
          },
          {
            title: 'Compatibility Before Migration',
            description:
              'The initial protocol should work within established EVM ecosystems rather than requiring immediate migration to a new network.',
          },
          {
            title: 'Progressive Decentralization',
            description:
              'Network independence and validator infrastructure should evolve through clearly defined technical milestones.',
          },
          {
            title: 'Transparent Development',
            description:
              'Proposed capabilities, active development, tested functionality, and production deployments should be distinguished clearly.',
          },
          {
            title: 'Open Developer Integration',
            description:
              'Developer infrastructure should make REVAULT capabilities accessible to applications and services across the ecosystem.',
          },
        ],
      },
    ],
  },
  {
    id: 'conclusion',
    number: '14',
    navLabel: 'Conclusion',
    title: 'Conclusion',
    category: 'closing',
    categoryLabel: 'Closing',
    paragraphs: [
      'REVAULT is developing a progressive path toward post-quantum blockchain infrastructure.',
      'Its strategy begins with post-quantum asset protection on existing EVM networks, advances through native cryptographic execution infrastructure and ecosystem development, and ultimately aims to establish an independent EVM-compatible blockchain.',
      'The three stages provide a unified direction for the project’s technology, products, and long-term infrastructure development.',
    ],
    showEvolutionPath: true,
    emphasisBanner:
      'From protecting digital assets to developing the infrastructure behind the next generation of post-quantum blockchain systems.',
    closingTagline: {
      headline: 'Your Assets. Your Keys. Your Future.',
      subline: 'Post-Quantum Blockchain Infrastructure.',
    },
    subsections: [],
  },
];
