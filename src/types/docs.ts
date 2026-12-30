export type NavCategoryId =
  | 'getting-started'
  | 'architecture'
  | 'ecosystem'
  | 'security'
  | 'development'
  | 'closing';

export type CalloutTone = 'info' | 'technical' | 'security' | 'planned';

export type DiagramId =
  | 'three-stage-evolution'
  | 'stage-one-protocol'
  | 'stage-two-engine'
  | 'stage-three-network'
  | 'authorization-flow'
  | 'ecosystem-map';

export interface DocCallout {
  tone: CalloutTone;
  label: string;
  body: string;
}

export interface DocCodeBlock {
  title: string;
  language: string;
  lines: string[];
  caption?: string;
}

export interface DocTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  minWidthClass?: string;
}

export interface ComponentSpecItem {
  title: string;
  subtitle?: string;
  description: string;
  items?: string[];
  tag?: string;
}

export interface DocSubsection {
  id: string;
  index?: string;
  title: string;
  level: 2 | 3;
  subtitle?: string;
  paragraphs?: string[];
  list?: string[];
  listTitle?: string;
  orderedList?: string[];
  orderedListTitle?: string;
  specGrid?: ComponentSpecItem[];
  specGridColumns?: 1 | 2 | 3;
  codeBlock?: DocCodeBlock;
  callout?: DocCallout;
  table?: DocTable;
  diagram?: {
    id: DiagramId;
    title: string;
    caption: string;
  };
  emphasisStatement?: string;
  stageObjective?: string;
  parentId?: string;
}

export interface ExternalLinkItem {
  id: 'website' | 'build-log' | 'github' | 'x' | 'telegram';
  label: string;
  shortLabel: string;
  href: string;
  ariaLabel: string;
  group: 'primary' | 'community';
}

export interface DocChapter {
  id: string;
  number: string;
  navLabel: string;
  title: string;
  category: NavCategoryId;
  categoryLabel: string;
  statusLabel?: string;
  lead?: string;
  paragraphs?: string[];
  orderedList?: string[];
  list?: string[];
  boldStatements?: string[];
  emphasisBanner?: string;
  table?: DocTable;
  callout?: DocCallout;
  diagram?: {
    id: DiagramId;
    title: string;
    caption: string;
  };
  showStagesShowcase?: boolean;
  showEvolutionPath?: boolean;
  subsections: DocSubsection[];
  closingTagline?: {
    headline: string;
    subline: string;
  };
}

export interface NavCategory {
  id: NavCategoryId;
  label: string;
  chapterIds: string[];
}

export interface StageSummary {
  id: string;
  targetAnchor: string;
  stageNumber: string;
  name: string;
  shortName: string;
  subtitle: string;
  statusLabel: string;
  points: string[];
  objective: string;
}

export interface SearchEntry {
  id: string;
  chapterId: string;
  chapterNumber: string;
  chapterTitle: string;
  categoryLabel: string;
  heading: string;
  parentHeading?: string;
  text: string;
  kind: 'chapter' | 'section' | 'subsection' | 'table' | 'stage';
}

export interface SearchResult {
  entry: SearchEntry;
  score: number;
  snippet: string;
  matchTerms: string[];
}
