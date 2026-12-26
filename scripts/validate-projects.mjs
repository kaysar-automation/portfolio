// Runs before every build. Stops the build with plain-English messages if a project file is broken.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import matter from 'gray-matter';

const DIR = 'projects';
const errors = [];
const slugs = new Map();
const files = readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
const need = ['title', 'slug', 'description', 'category', 'technologies', 'thumbnail'];
const pub = (p) => existsSync('public' + (p.startsWith('/') ? p : '/' + p));

for (const f of files) {
  const err = (m) => errors.push(`  ✗ projects/${f}: ${m}`);
  let data, content;
  const rawText = readFileSync(`${DIR}/${f}`, 'utf8').replace(/^\uFEFF/, '');
  const first = rawText.split(/\r?\n/).find((l) => l.trim() !== '') || '';
  if (/^\\+---/.test(first.trim()) || (/\\\[\]|\\---/.test(rawText) && !/^---/.test(first.trim()))) {
    err('The file was saved with "escaped" characters (for example \\--- instead of ---). This happens when the text is pasted through a chat window, Word or a Markdown/rich-text editor. Fix: open the file in VS Code or Notepad, delete every backslash \\ before ---, [ and ], and make sure line 1 is exactly ---. Or copy project-template.md again and paste only your text under the ## headings.');
    continue;
  }
  try { ({ data, content } = matter(readFileSync(`${DIR}/${f}`, 'utf8'))); }
  catch (e) { err(`The top section (between the --- lines) is not valid. Check colons, quotes and indentation. (${e.reason || e.message})`); continue; }

  for (const k of need) {
    const v = data[k];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) err(`Missing required field "${k}". Copy it from project-template.md and fill it in.`);
  }
  if (data.slug) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.slug)) err(`Slug "${data.slug}" must use only lowercase letters, numbers and single hyphens (e.g. my-new-project).`);
    if (slugs.has(data.slug)) err(`Slug "${data.slug}" is already used by projects/${slugs.get(data.slug)}. Every project needs a unique slug (it becomes the web address).`);
    else slugs.set(data.slug, f);
  }
  if (data.difficulty && !['Beginner', 'Intermediate', 'Advanced'].includes(data.difficulty)) err(`difficulty must be Beginner, Intermediate or Advanced (found "${data.difficulty}").`);
  if (data.technologies && !Array.isArray(data.technologies)) err('technologies must be a list: one item per line starting with "- ".');
  if (data.featured !== undefined && typeof data.featured !== 'boolean') err('featured must be true or false (no quotes).');
  const imgs = [data.thumbnail, ...(data.screenshots || [])].filter(Boolean);
  for (const p of imgs) if (!pub(p)) err(`Image not found: "${p}". It must exist inside the public/ folder (e.g. public${p.startsWith('/') ? p : '/' + p}).`);
  if (data.video && !pub(data.video)) err(`Video not found: "${data.video}". Put the .mp4 inside public/videos/<your-project>/ (for example public/videos/my-new-project/demo.mp4).`);
  if (data.video && !/\.(mp4|webm)$/i.test(data.video)) err('video must be an .mp4 or .webm file.');
  if (data.workflowFile && !pub(data.workflowFile)) err(`Workflow download not found: "${data.workflowFile}". Put the .json file in public/downloads/workflows/.`);
  for (const k of ['github']) if (data[k] && !/^https?:\/\//.test(data[k])) err(`${k} must be a full link starting with https://`);
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.*)$/);
    if (m && (m[1].length > 60 || /[.!?:]$/.test(m[1].trim()))) { err(`This line starts with "##" but reads like a normal paragraph, not a section title: "${m[1].slice(0, 70)}…". Remove the "## " at the start. Only short section titles (like ## Business problem) should start with ##.`); break; }
  }
  if (!/^##\s/m.test(content)) err('No "## Heading" sections found in the body, so the case-study page would be empty.');
}
// related-project references
for (const f of files) {
  try {
    const { data } = matter(readFileSync(`${DIR}/${f}`, 'utf8'));
    for (const r of data.related || []) if (!slugs.has(r)) errors.push(`  ✗ projects/${f}: related project "${r}" does not exist.`);
  } catch {}
}
if (errors.length) {
  console.error('\n❌ Project check failed. Fix these, then run the build again:\n\n' + errors.join('\n') + '\n');
  process.exit(1);
}
console.log(`✅ Project check passed: ${files.length} project(s) look good.`);
