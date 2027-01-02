import type { Article, ArticleSection } from '@/components/ArticleBlock';

const files = import.meta.glob('/content/articles/*.article.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const SECTION_MAP: Record<string, ArticleSection> = {
  accounting: 'Accounting',
  finance: 'Finance',
  ai: 'AI',
  'ai-technologie': 'AI',
  semiconductors: 'Semiconductors',
  defi: 'DeFi',
};

function parseList(value: string | undefined): string[] | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/^\[|\]$/g, '');
  const parsed = cleaned
    .split(',')
    .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
  return parsed.length ? parsed : undefined;
}

function normalizeSection(rawSection: string | undefined): ArticleSection | undefined {
  if (!rawSection) return undefined;
  return SECTION_MAP[rawSection.trim().toLowerCase()];
}

function parseBoolean(value: string | undefined): boolean {
  if (!value) return false;
  return value.trim().toLowerCase() === 'true';
}

function parseArticle(path: string, raw: string): Article | undefined {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return undefined;

  const [, rawFrontMatter, rawBody] = match;
  const metadata = Object.fromEntries(
    rawFrontMatter
      .split('\n')
      .map((line) => line.match(/^([A-Za-z][\w-]*):\s*(.*)$/))
      .filter((entry): entry is RegExpMatchArray => Boolean(entry))
      .map((entry) => [entry[1].toLowerCase(), entry[2].trim().replace(/^['"]|['"]$/g, '')]),
  );

  if (parseBoolean(metadata.draft)) return undefined;

  const section = normalizeSection(metadata.section);
  if (!metadata.title || !section || !metadata.date) return undefined;

  const body = rawBody.trim();
  if (!body) return undefined;

  const excerptLines = body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/^#+\s+/, '').trim())
    .filter(Boolean)
    .slice(0, 5);

  const filename = path.split('/').pop()?.replace(/\.article\.md$/, '') || 'article';

  return {
    id: metadata.id || filename,
    section,
    title: metadata.title,
    author: metadata.author || 'World of Finance',
    date: metadata.date,
    tags: parseList(metadata.tags),
    body,
    excerptLines,
    related: parseList(metadata.related),
  };
}

export const markdownArticles: Article[] = Object.entries(files)
  .map(([path, raw]) => parseArticle(path, raw))
  .filter((article): article is Article => Boolean(article))
  .sort((a, b) => b.date.localeCompare(a.date));
