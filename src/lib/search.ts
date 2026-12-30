import type { DocChapter, SearchEntry, SearchResult } from '../types/docs';

export interface TocHeading {
  id: string;
  title: string;
  level: 2 | 3;
}

/**
 * Builds a flat client-side search index across all chapters, subsections,
 * component cards, ordered/unordered lists, tables, and code specifications.
 */
export function buildSearchIndex(chapters: DocChapter[]): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const chapter of chapters) {
    const chapterParts: string[] = [];
    if (chapter.statusLabel) chapterParts.push(chapter.statusLabel);
    if (chapter.lead) chapterParts.push(chapter.lead);
    if (chapter.paragraphs) chapterParts.push(...chapter.paragraphs);
    if (chapter.list) chapterParts.push(...chapter.list);
    if (chapter.orderedList) chapterParts.push(...chapter.orderedList);
    if (chapter.boldStatements) chapterParts.push(...chapter.boldStatements);
    if (chapter.emphasisBanner) chapterParts.push(chapter.emphasisBanner);
    if (chapter.diagram) chapterParts.push(chapter.diagram.title, chapter.diagram.caption);
    if (chapter.callout) chapterParts.push(chapter.callout.label, chapter.callout.body);

    entries.push({
      id: chapter.id,
      chapterId: chapter.id,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      categoryLabel: chapter.categoryLabel,
      heading: chapter.title,
      text: chapterParts.join(' '),
      kind: 'chapter',
    });

    if (chapter.table) {
      const tableText = [
        chapter.table.caption ?? '',
        chapter.table.headers.join(' | '),
        ...chapter.table.rows.map((r) => r.join(' — ')),
      ].join(' ');
      entries.push({
        id: chapter.id,
        chapterId: chapter.id,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        categoryLabel: chapter.categoryLabel,
        heading: chapter.table.caption ?? `${chapter.title} Table`,
        parentHeading: chapter.title,
        text: tableText,
        kind: 'table',
      });
    }

    for (const sub of chapter.subsections) {
      const subParts: string[] = [];
      if (sub.subtitle) subParts.push(sub.subtitle);
      if (sub.paragraphs) subParts.push(...sub.paragraphs);
      if (sub.listTitle) subParts.push(sub.listTitle);
      if (sub.list) subParts.push(...sub.list);
      if (sub.orderedListTitle) subParts.push(sub.orderedListTitle);
      if (sub.orderedList) subParts.push(...sub.orderedList);
      if (sub.emphasisStatement) subParts.push(sub.emphasisStatement);
      if (sub.stageObjective) subParts.push(`Objective: ${sub.stageObjective}`);
      if (sub.callout) subParts.push(sub.callout.label, sub.callout.body);
      if (sub.codeBlock) {
        subParts.push(sub.codeBlock.title, sub.codeBlock.lines.join(' '));
      }
      if (sub.specGrid) {
        for (const item of sub.specGrid) {
          subParts.push(
            item.title,
            item.subtitle ?? '',
            item.description,
            ...(item.items ?? [])
          );
        }
      }
      if (sub.diagram) {
        subParts.push(sub.diagram.title, sub.diagram.caption);
      }

      entries.push({
        id: sub.id,
        chapterId: chapter.id,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
        categoryLabel: chapter.categoryLabel,
        heading: sub.title,
        parentHeading: chapter.title,
        text: subParts.filter(Boolean).join(' '),
        kind: sub.index ? 'stage' : sub.level === 3 ? 'subsection' : 'section',
      });
    }
  }

  return entries;
}

/**
 * Maps common cryptographic and EVM aliases to canonical terminology used in the docs.
 */
const QUERY_SYNONYMS: Record<string, string[]> = {
  'fips': ['ml-dsa'],
  'fips204': ['ml-dsa'],
  'dilithium': ['ml-dsa'],
  'pqc': ['post-quantum'],
  'go-ethereum': ['geth'],
  'goethereum': ['geth'],
  'tokenomics': ['native token'],
  'economics': ['native token', 'economics'],
  'ecdsa': ['elliptic-curve'],
};

/**
 * Extracts normalized search tokens (deduplicated, lowercased).
 */
export function tokenizeQuery(query: string): string[] {
  return Array.from(
    new Set(
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .filter((token) => token.length > 0)
    )
  );
}

function expandTerm(term: string): string[] {
  const aliases = QUERY_SYNONYMS[term];
  return aliases ? [term, ...aliases] : [term];
}

/**
 * Generates a readable snippet centered around the earliest term match.
 */
export function extractSnippet(text: string, terms: string[], maxLen = 148): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (terms.length === 0) {
    return clean.length > maxLen ? `${clean.slice(0, maxLen).trimEnd()}…` : clean;
  }

  const lower = clean.toLowerCase();
  let firstIdx = -1;
  for (const term of terms) {
    const idx = lower.indexOf(term);
    if (idx !== -1 && (firstIdx === -1 || idx < firstIdx)) {
      firstIdx = idx;
    }
  }

  if (firstIdx === -1) {
    return clean.length > maxLen ? `${clean.slice(0, maxLen).trimEnd()}…` : clean;
  }

  const lead = 42;
  const start = Math.max(0, firstIdx - lead);
  const end = Math.min(clean.length, start + maxLen);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

/**
 * Scores and ranks matching documentation entries for a user query.
 */
export function searchDocs(
  entries: SearchEntry[],
  query: string,
  limit = 14
): SearchResult[] {
  const terms = tokenizeQuery(query);
  if (terms.length === 0) return [];

  const phrase = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const entry of entries) {
    const headingLower = entry.heading.toLowerCase();
    const chapterLower = entry.chapterTitle.toLowerCase();
    const categoryLower = entry.categoryLabel.toLowerCase();
    const textLower = entry.text.toLowerCase();

    let score = 0;
    let matchedAll = true;
    const matchedTerms = new Set<string>();

    for (const term of terms) {
      const variants = expandTerm(term);
      let termMatched = false;

      for (const variant of variants) {
        const isAlias = variant !== term;
        const weightFactor = isAlias ? 0.8 : 1;

        if (headingLower.includes(variant)) {
          score +=
            (headingLower === variant ? 120 : headingLower.startsWith(variant) ? 75 : 55) *
            weightFactor;
          termMatched = true;
          matchedTerms.add(variant);
        }
        if (chapterLower.includes(variant)) {
          score += 24 * weightFactor;
          termMatched = true;
          matchedTerms.add(variant);
        }
        if (categoryLower.includes(variant)) {
          score += 10 * weightFactor;
          termMatched = true;
          matchedTerms.add(variant);
        }
        if (textLower.includes(variant)) {
          score += 14 * weightFactor;
          const parts = textLower.split(variant);
          score += Math.min(parts.length - 2, 4) * 3 * weightFactor;
          termMatched = true;
          matchedTerms.add(variant);
        }
      }

      if (!termMatched) {
        matchedAll = false;
        break;
      }
    }

    if (!matchedAll || score === 0) continue;

    // Exact phrase bonus
    if (phrase.length >= 2) {
      if (headingLower.includes(phrase)) score += 60;
      else if (textLower.includes(phrase)) score += 25;
    }

    // Prefer stages and headings slightly on ties
    if (entry.kind === 'stage') score += 8;
    else if (entry.kind === 'chapter') score += 4;

    const highlightTerms = Array.from(matchedTerms);
    results.push({
      entry,
      score,
      snippet: extractSnippet(entry.text || entry.heading, highlightTerms),
      matchTerms: highlightTerms,
    });
  }

  return results
    .sort((a, b) => b.score - a.score || a.entry.chapterNumber.localeCompare(b.entry.chapterNumber))
    .slice(0, limit);
}

/**
 * Returns adjacent previous/next chapters for bottom navigation controls.
 */
export function getAdjacentChapters(
  chapters: DocChapter[],
  activeChapterId: string
): { prev: DocChapter | null; next: DocChapter | null } {
  const index = chapters.findIndex((c) => c.id === activeChapterId);
  if (index === -1) {
    return { prev: null, next: chapters[1] ?? null };
  }
  return {
    prev: index > 0 ? chapters[index - 1] : null,
    next: index < chapters.length - 1 ? chapters[index + 1] : null,
  };
}

/**
 * Builds the contextual Table of Contents headings for the currently active chapter.
 */
export function getChapterTocHeadings(chapter: DocChapter): TocHeading[] {
  const headings: TocHeading[] = [
    {
      id: chapter.id,
      title: `${chapter.number}. ${chapter.title}`,
      level: 2,
    },
  ];

  for (const sub of chapter.subsections) {
    headings.push({
      id: sub.id,
      title: sub.title,
      level: sub.level,
    });
  }

  return headings;
}

/**
 * Splits a string into safe highlight segments without injecting raw HTML.
 */
export function splitHighlightSegments(
  text: string,
  terms: string[]
): Array<{ text: string; highlight: boolean }> {
  if (!text || terms.length === 0) return [{ text, highlight: false }];
  const escaped = terms
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (escaped.length === 0) return [{ text, highlight: false }];

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const rawParts = text.split(regex);
  return rawParts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlight: terms.some((t) => part.toLowerCase() === t.toLowerCase()),
    }));
}

/**
 * Returns a list of all anchor IDs in document reading order along with their owning chapter ID.
 */
export function getAllAnchorMap(
  chapters: DocChapter[]
): Array<{ anchorId: string; chapterId: string }> {
  const list: Array<{ anchorId: string; chapterId: string }> = [];
  for (const ch of chapters) {
    list.push({ anchorId: ch.id, chapterId: ch.id });
    for (const sub of ch.subsections) {
      list.push({ anchorId: sub.id, chapterId: ch.id });
    }
  }
  return list;
}
