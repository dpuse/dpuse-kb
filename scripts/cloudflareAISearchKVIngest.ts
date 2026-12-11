import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import path from 'node:path';
import { readdir, readFile } from 'node:fs/promises';

import type { DefaultTheme } from 'vitepress';

import { readBlogPosts } from '../site/.vitepress/blogPosts.ts';
import { SITE_NAV, SITE_SIDEBAR } from '../site/.vitepress/siteNavigation.ts';

const isKVOnly = process.argv.includes('--kv-only');

const ACCOUNT_ID = process.env['CLOUDFLARE_ACCOUNT_ID'];
const AI_SEARCH_TOKEN = process.env['CLOUDFLARE_AI_SEARCH_TOKEN'];
const INSTANCE_ID = process.env['CLOUDFLARE_AI_SEARCH_INSTANCE_ID'];
if (!isKVOnly && (!ACCOUNT_ID || !AI_SEARCH_TOKEN || !INSTANCE_ID)) {
    console.error('Missing required environment variables: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_AI_SEARCH_TOKEN, CLOUDFLARE_AI_SEARCH_INSTANCE_ID');
    process.exit(1);
}

const KV_TOKEN = process.env['CLOUDFLARE_API_TOKEN'];
if (!ACCOUNT_ID || !KV_TOKEN) {
    console.error('Missing required environment variables: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN');
    process.exit(1);
}

const DOCS_DIRECTORY = path.join(import.meta.dirname, '..', 'docs');
const SITE_DIRECTORY = path.join(import.meta.dirname, '..', 'site');
// Sections whose pages are written in 'site/' rather than 'docs/', because they are not built from the guide.
const SITE_ONLY_SECTIONS = ['blog', 'contexts', 'cookbooks', 'presenters', 'tools'];
const KV_NAMESPACE_ID = '374cdb590edf445da6bcb0db59694d64'; // The 'KB' namespace dpuse-api reads. An id, not a secret.
const ITEMS_URL = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai-search/instances/${INSTANCE_ID ?? ''}/items`;
const SITE_URL = 'https://www.dpuse.app';
const KV_BASE_URL = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/storage/kv/namespaces/${KV_NAMESPACE_ID}/values`;

// ── File Discovery ────────────────────────────────────────────────────────────────────────────────────────────────────

async function findMarkdownFiles(directory: string): Promise<string[]> {
    const entries = await readdir(directory, { withFileTypes: true });
    const files: string[] = [];
    for (const entry of entries) {
        const fullPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            files.push(...(await findMarkdownFiles(fullPath)));
        } else if (entry.isFile() && path.extname(entry.name) === '.md') {
            files.push(fullPath);
        }
    }
    return files;
}

function toSlug(filePath: string, directory: string): string {
    return path.relative(directory, filePath).replace(/\.md$/, '');
}

// The site publishes the pages for developers, the connector pages and the site-only sections as their own sections,
// and every other page under the guide.
function toSitePath(slug: string): string {
    const section = ['connectors', 'develop', ...SITE_ONLY_SECTIONS].includes(slug.split('/', 1)[0] ?? '') ? '' : 'guide/';
    return `/${section}${slug.replace(/(^|\/)index$/, '$1')}`;
}

// ── Document Preparation ──────────────────────────────────────────────────────────────────────────────────────────────

// The app's library shows a page as plain markdown, away from the site, so the site's own components are replaced or
// taken out, and every link and image is given its full address on the site. A link to another page of the guide is
// opened in the library by the app, which recognises the page by that address.
function prepareDocument(slug: string, content: string, filePath: string): string {
    const directory = path.posix.dirname(slug);
    return (
        content
            .replaceAll(/<ConnectorHeader[\s\S]*?<\/ConnectorHeader>\n*/g, '') // Shows the title, which the library shows itself, and a logo.
            // A diagram becomes the image captured of it, which sits in the page's 'images' folder under its scene's name.
            .replaceAll(/<WorkbenchDiagram scene="([^"]+)" description="([^"]+)" \/>/g, '![$2](./images/workbench-$1.png)')
            // An image with a copy for the dark appearance, named with '-dark' before its extension, is followed by that
            // copy. The app shows only the one for the appearance in use, and tells the copy by its name.
            .replaceAll(/!\[([^\]]*)\]\((\.{1,2}\/[^)\s]+)\.png\)/g, (match, description: string, target: string) =>
                existsSync(path.resolve(path.dirname(filePath), `${target}-dark.png`)) ? `${match}![${description}](${target}-dark.png)` : match
            )
            .replaceAll(/<Badge[^>]*\stext="([^"]*)"[^>]*\/>/g, '`$1`')
            // A tip or warning box is the site's own syntax, so it becomes a quote headed by its title, or by its kind
            // when it has none.
            .replaceAll(/^::: ?(\w+)(?:[ \t]+(\S.*))?\n([\s\S]*?)\n:::[ \t]*$/gm, (_match, kind: string, title: string | undefined, body: string) => {
                const heading = title?.trim() ?? `${kind.charAt(0).toUpperCase()}${kind.slice(1)}`;
                return [`**${heading}**`, '', ...body.split('\n')].map((line) => `> ${line}`.trimEnd()).join('\n');
            })
            .replaceAll('<BlogPostList />', () =>
                readBlogPosts()
                    .map((blogPost) => `- [${blogPost.title}](${blogPost.url}) ─ ${blogPost.summary}`)
                    .join('\n')
            )
            .replaceAll(/\]\(([^)\s]+)\)/g, (match, target: string) => {
                if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(target)) return match; // Already a full address, or a heading on the same page.
                if (target.startsWith('/')) return `](${SITE_URL}${target})`;
                const anchorIndex = target.includes('#') ? target.indexOf('#') : target.length;
                const sitePath = toSitePath(path.posix.join(directory, target.slice(0, anchorIndex)).replace(/\.md$/, ''));
                return `](${SITE_URL}${sitePath}${target.slice(anchorIndex)})`;
            })
    );
}

// ── Navigation ────────────────────────────────────────────────────────────────────────────────────────────────────────

// One entry in the library's contents: a page, which has a slug and a title, or a group, which has items.
interface NavEntry {
    id: string; // Unique among the entries of one group, so the app can hold the user's place in the contents by id.
    label: string;
    slug?: string;
    title?: string;
    items?: NavEntry[];
}

// The contents follow the site: a group for each section of its top navigation, holding that section's sidebar. A page
// left out of a sidebar, such as work in progress, is left out of the library too. An entry with items is a group even
// when it also links to a page, as a context area does, so the pages inside it are kept. Its own page, when the library
// has it, comes first in the group.
function buildNavEntries(sidebarItems: DefaultTheme.SidebarItem[], documentTitles: Map<string, string>): NavEntry[] {
    const entries: NavEntry[] = [];
    for (const item of sidebarItems) {
        const label = (item.text ?? '').replaceAll(/<[^>]+>/g, ''); // Some labels carry the markup of an icon.
        if (item.items !== undefined || item.link === undefined) {
            const id = label
                .toLowerCase()
                .replaceAll(/[^a-z\d]+/g, '-')
                .replaceAll(/^-|-$/g, '');
            const groupSlug = item.link === undefined ? undefined : toNavSlug(item.link);
            const groupTitle = groupSlug === undefined ? undefined : documentTitles.get(groupSlug);
            const groupPage = groupSlug === undefined || groupTitle === undefined ? [] : [{ id: path.posix.basename(groupSlug), label, slug: groupSlug, title: groupTitle }];
            entries.push({ id, label, items: [...groupPage, ...buildNavEntries(item.items ?? [], documentTitles)] });
            continue;
        }
        const slug = toNavSlug(item.link);
        const title = documentTitles.get(slug);
        if (title === undefined) {
            console.warn(`skipped:  ${slug} — in the sidebar but has no page`);
            continue;
        }
        entries.push({ id: path.posix.basename(slug), label, slug, title });
    }
    const ids = entries.map((entry) => entry.id);
    const duplicateId = ids.find((id, index) => ids.indexOf(id) !== index);
    if (duplicateId !== undefined) throw new Error(`Two entries in one group of the sidebar share the id '${duplicateId}'.`);
    return entries;
}

function toNavSlug(link: string): string {
    return link.replace(/^\/(?:guide\/)?/, '').replace(/\/$/, '/index'); // The reverse of 'toSitePath'.
}

// Each section of the site's top navigation as a group holding its sidebar. A section's sidebar is the one whose path
// starts its link, as VitePress chooses it.
function buildSiteSections(): DefaultTheme.SidebarItem[] {
    return SITE_NAV.map((navItem) => {
        const sidebarPath = Object.keys(SITE_SIDEBAR).find((candidatePath) => navItem.link.startsWith(candidatePath));
        return { text: navItem.text, items: sidebarPath === undefined ? [] : SITE_SIDEBAR[sidebarPath] };
    });
}

// ── Search Index ──────────────────────────────────────────────────────────────────────────────────────────────────────

// One page as the app's library searches it. The app builds its search index from these in the browser, so a search
// there needs no request.
interface SearchDocument {
    slug: string;
    title: string;
    headings: string; // The page's section headings, one to a line, which the app ranks above the text.
    text: string;
}

// A page's words without its markup, so a search matches only what a reader sees: an image is dropped with its
// description, which names an icon rather than the page's subject, and a link keeps its words but not its address.
function buildSearchDocument(slug: string, title: string, content: string): SearchDocument {
    const text = content
        .replaceAll(/!\[[^\]]*\]\([^)\s]+\)/g, '')
        .replaceAll(/\[([^\]]*)\]\([^)\s]+\)/g, '$1')
        .replaceAll(/<[^>]+>/g, ' ')
        .replaceAll(/[ \t]+/g, ' ');
    const headings = text
        .matchAll(/^#{2,6} (\S.*)$/gm)
        .map((match) => match[1].trim())
        .toArray();
    return { slug, title, headings: headings.join('\n'), text };
}

// ── AI Search Upload ──────────────────────────────────────────────────────────────────────────────────────────────────

async function uploadToAISearch(slug: string, raw: string): Promise<void> {
    const { data } = matter(raw);

    const form = new FormData();
    form.append('file', new Blob([raw], { type: 'text/plain' }), `${slug}.md`); // The item's key. A bare file name would let the two 'index.md' pages overwrite each other.

    // NOTE: metadata field format is not fully documented by Cloudflare.
    // If uploads succeed but metadata is missing, check the Items API reference
    // for the correct field name and structure.
    form.append(
        'metadata',
        JSON.stringify({
            slug,
            title: String(data['title'] ?? ''),
            section: String(data['section'] ?? ''),
            audience: String(data['audience'] ?? ''),
            tags: Array.isArray(data['tags']) ? data['tags'].join(', ') : ''
        })
    );

    const response = await fetch(ITEMS_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${AI_SEARCH_TOKEN ?? ''}` },
        body: form
    });

    if (response.ok) return;
    const body = await response.text();
    throw new Error(`${String(response.status)} — ${body}`);
}

// ── KV Writes ─────────────────────────────────────────────────────────────────────────────────────────────────────────

async function writeKV(key: string, value: string): Promise<void> {
    const response = await fetch(`${KV_BASE_URL}/${encodeURIComponent(key)}`, {
        method: 'PUT',
        headers: {
            Authorization: `Bearer ${KV_TOKEN ?? ''}`,
            'Content-Type': 'text/plain'
        },
        body: value
    });

    if (response.ok) return;
    const body = await response.text();
    throw new Error(`${String(response.status)} — ${body}`);
}

// ── Main ──────────────────────────────────────────────────────────────────────────────────────────────────────────────

const documentsFilePaths = await findMarkdownFiles(DOCS_DIRECTORY);
const files = documentsFilePaths.map((filePath) => ({ filePath, slug: toSlug(filePath, DOCS_DIRECTORY), isSiteOnly: false }));
for (const section of SITE_ONLY_SECTIONS) {
    const sectionFilePaths = await findMarkdownFiles(path.join(SITE_DIRECTORY, section));
    files.push(...sectionFilePaths.map((filePath) => ({ filePath, slug: toSlug(filePath, SITE_DIRECTORY), isSiteOnly: true })));
}
console.log(`Found ${String(files.length)} markdown files\n`);

// Phase 1: read files (+ AI Search upload if not --kv-only)
console.log(isKVOnly ? '── AI Search upload skipped (--kv-only) ──\n' : '── AI Search upload ──');
let aiSearchFailed = 0;
const documentTitles = new Map<string, string>();
const documentContents = new Map<string, string>();

for (const { filePath, slug, isSiteOnly } of files) {
    const raw = await readFile(filePath, 'utf-8');
    const { data, content } = matter(raw);
    // A site-only page opens with its title as a heading, which the library already shows above the page. Some have no
    // title in their front matter, so the heading is their title.
    const heading = isSiteOnly ? /^# (.+)\n+/.exec(content.trim()) : null;

    documentTitles.set(slug, String(data['title'] ?? heading?.[1] ?? slug));
    documentContents.set(slug, prepareDocument(slug, content.trim().slice(heading?.[0].length ?? 0), filePath));

    if (!isKVOnly) {
        try {
            await uploadToAISearch(slug, raw);
            console.log(`uploaded: ${slug}`);
        } catch (error) {
            console.error(`failed:   ${slug} — ${error instanceof Error ? error.message : String(error)}`);
            aiSearchFailed++;
        }
    }
}

if (!isKVOnly) console.log(`\nAI Search: ${String(files.length - aiSearchFailed)} uploaded, ${String(aiSearchFailed)} failed\n`);

// Phase 2: write to KV
console.log('── KV write ──');
let kvFailed = 0;

const navEntries = buildNavEntries(buildSiteSections(), documentTitles);
try {
    await writeKV('nav/index', JSON.stringify(navEntries));
    console.log('written:  nav/index');
} catch (error) {
    console.error(`failed:   nav/index — ${error instanceof Error ? error.message : String(error)}`);
    kvFailed++;
}

const searchDocuments = [...documentContents].map(([slug, content]) => buildSearchDocument(slug, documentTitles.get(slug) ?? slug, content));
try {
    await writeKV('search/index', JSON.stringify(searchDocuments));
    console.log('written:  search/index');
} catch (error) {
    console.error(`failed:   search/index — ${error instanceof Error ? error.message : String(error)}`);
    kvFailed++;
}

for (const [slug, content] of documentContents) {
    try {
        await writeKV(`docs/${slug}`, content);
        console.log(`written:  docs/${slug}`);
    } catch (error) {
        console.error(`failed:   docs/${slug} — ${error instanceof Error ? error.message : String(error)}`);
        kvFailed++;
    }
}

const kvTotal = 2 + documentContents.size;
console.log(`\nKV: ${String(kvTotal - kvFailed)} written, ${String(kvFailed)} failed`);

if ((!isKVOnly && aiSearchFailed > 0) || kvFailed > 0) process.exit(1);
