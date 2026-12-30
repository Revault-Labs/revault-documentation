import test from 'node:test';
import assert from 'node:assert/strict';
import { DOC_CHAPTERS } from '../data/revaultDocs';
import {
  buildSearchIndex,
  extractSnippet,
  getAdjacentChapters,
  getAllAnchorMap,
  getChapterTocHeadings,
  searchDocs,
  splitHighlightSegments,
  tokenizeQuery,
} from './search';

const index = buildSearchIndex(DOC_CHAPTERS);

test('search index includes all 14 REVAULT chapters and stage subsections', () => {
  assert.equal(DOC_CHAPTERS.length, 14);
  assert.ok(index.some((e) => e.id === 'stage-01-revault-protocol'));
  assert.ok(index.some((e) => e.id === 'stage-02-revault-engine-ecosystem'));
  assert.ok(index.some((e) => e.id === 'stage-03-revault-network'));
  assert.ok(index.some((e) => e.kind === 'table' && e.chapterId === 'threat-model'));
});

test('searchDocs finds ML-DSA inside Core Technology with high rank', () => {
  const results = searchDocs(index, 'ML-DSA');
  assert.ok(results.length > 0);
  assert.equal(results[0].entry.chapterId, 'core-technology');
});

test('searchDocs finds Geth-based execution client under Stage 02', () => {
  const results = searchDocs(index, 'Geth execution');
  assert.ok(results.length > 0);
  assert.ok(results.some((r) => r.entry.id === 'stage-02-revault-engine-ecosystem'));
});

test('searchDocs finds native token timing and positions it in Stage 02 / Native Token', () => {
  const results = searchDocs(index, 'native token');
  assert.ok(results.length > 0);
  assert.equal(results[0].entry.chapterId, 'native-token');
});

test('searchDocs returns empty array on blank or non-matching queries', () => {
  assert.deepEqual(searchDocs(index, '   '), []);
  assert.deepEqual(searchDocs(index, 'xyzzyquantumfoobar999'), []);
});

test('tokenizeQuery deduplicates and lowercases terms', () => {
  assert.deepEqual(tokenizeQuery('  ML-DSA   Vault  ml-dsa '), ['ml-dsa', 'vault']);
});

test('extractSnippet centers text around match term', () => {
  const text = 'Intro text filler '.repeat(10) + 'ML-DSA is the primary signature direction.' + ' trailing text'.repeat(6);
  const snippet = extractSnippet(text, ['ml-dsa'], 90);
  assert.ok(snippet.includes('ML-DSA'));
  assert.ok(snippet.startsWith('…'));
});

test('splitHighlightSegments splits matches safely for JSX rendering', () => {
  const segments = splitHighlightSegments('Protect assets with ML-DSA authorization.', ['ml-dsa']);
  assert.equal(segments.length, 3);
  assert.equal(segments[1].text, 'ML-DSA');
  assert.equal(segments[1].highlight, true);
});

test('getAdjacentChapters returns proper prev/next boundaries', () => {
  const first = getAdjacentChapters(DOC_CHAPTERS, 'introduction');
  assert.equal(first.prev, null);
  assert.equal(first.next?.id, 'the-problem');

  const last = getAdjacentChapters(DOC_CHAPTERS, 'conclusion');
  assert.equal(last.prev?.id, 'project-principles');
  assert.equal(last.next, null);
});

test('getChapterTocHeadings preserves nested h2/h3 hierarchy for Architecture', () => {
  const core = DOC_CHAPTERS.find((c) => c.id === 'core-technology');
  assert.ok(core);
  const toc = getChapterTocHeadings(core);
  assert.ok(toc.some((h) => h.id === 'pq-cryptographic-authorization' && h.level === 2));
  assert.ok(toc.some((h) => h.id === 'transaction-authorization' && h.level === 3));
});

test('getAllAnchorMap maps every subsection back to its parent chapter', () => {
  const anchors = getAllAnchorMap(DOC_CHAPTERS);
  const stageTwo = anchors.find((a) => a.anchorId === 'stage-02-revault-engine-ecosystem');
  assert.equal(stageTwo?.chapterId, 'revault-architecture');
});

test('search index includes chapter-level diagrams and status labels', () => {
  const ecosystem = index.find((e) => e.id === 'revault-ecosystem' && e.kind === 'chapter');
  assert.ok(ecosystem);
  assert.ok(ecosystem.text.includes('REVAULT Ecosystem Relationships'));
  assert.ok(ecosystem.text.includes('Stage 02–03 Scope'));
});

test('searchDocs resolves common cryptographic and ecosystem synonyms', () => {
  const dilithium = searchDocs(index, 'Dilithium');
  assert.ok(dilithium.length > 0);
  assert.equal(dilithium[0].entry.chapterId, 'core-technology');
  assert.ok(dilithium[0].matchTerms.includes('ml-dsa'));

  const tokenomics = searchDocs(index, 'tokenomics');
  assert.ok(tokenomics.length > 0);
  assert.equal(tokenomics[0].entry.chapterId, 'native-token');

  const pqc = searchDocs(index, 'pqc');
  assert.ok(pqc.length > 0);
});
