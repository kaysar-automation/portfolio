import { getCollection, type CollectionEntry } from 'astro:content';
import { marked } from 'marked';

export type Project = CollectionEntry<'projects'>;
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => (/^(https?:|mailto:|#)/.test(p) ? p : BASE + (p.startsWith('/') ? p : '/' + p));

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

// Case-study sections are written as "## Heading" blocks in the Markdown body.
// Order and friendly names are fixed here so every case study looks the same.
const KNOWN: [RegExp, string][] = [
  [/overview/i, 'Project overview'],
  [/problem|objective|task/i, 'Business problem'],
  [/solution/i, 'Automation solution'],
  [/step|process/i, 'Workflow steps'],
  [/pattern/i, 'Workflow pattern'],
  [/tool|integration|node|trigger/i, 'Tools and integrations used'],
  [/setup/i, 'Setup note'],
  [/feature/i, 'Important features'],
  [/value|benefit/i, 'Business value'],
  [/input|output|example/i, 'Example input and output'],
  [/test|result/i, 'Testing and actual results'],
  [/error/i, 'Error handling'],
  [/limit/i, 'Limitations'],
  [/future|improve/i, 'Future improvements'],
];
// Sections up to this position appear BEFORE the screenshots and demo video.
export const BEFORE_MEDIA = 8;

export function parseSections(body = '') {
  const parts = body.split(/^##\s+/m).slice(1);
  return parts
    .map((p) => {
      const [first, ...rest] = p.split('\n');
      const md = rest.join('\n').replace(/<!--[\s\S]*?-->/g, '').trim();
      const idx = KNOWN.findIndex(([re]) => re.test(first));
      return { idx: idx === -1 ? 99 : idx, title: idx === -1 ? (first.trim() === '_' ? '' : first.trim()) : KNOWN[idx][1], md };
    })
    .filter((s) => s.md.length > 0) // empty sections are hidden automatically
    .sort((a, b) => a.idx - b.idx)
    .map((s) => ({
      idx: s.idx,
      id: (s.title || 'closing').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      title: s.title,
      html: marked.parse(s.md, { async: false }) as string,
    }));
}

export function relatedOf(p: Project, all: Project[]) {
  const pick = p.data.related.map((s) => all.find((x) => x.data.slug === s)).filter(Boolean) as Project[];
  if (pick.length) return pick.slice(0, 3);
  return all
    .filter((x) => x.data.slug !== p.data.slug)
    .map((x) => ({ x, score: x.data.technologies.filter((t) => p.data.technologies.includes(t)).length + (x.data.category === p.data.category ? 2 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.x);
}
