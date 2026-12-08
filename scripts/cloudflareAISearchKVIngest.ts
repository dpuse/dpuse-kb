import matter from 'gray-matter';
import path from 'node:path';
import { readdir, readFile } from 'node:fs/promises';

import type { DefaultTheme } from 'vitepress';

import { GUIDE_SIDEBAR } from '../site/.vitepress/guideSidebar.ts';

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

function toSlug(filePath: string): string {
    return path.relative(DOCS_DIRECTORY, filePath).replace(/\.md$/, '');
}

// The site publishes the pages for developers and the connector pages as their own sections, and every other page under
// the guide.
function toSitePath(slug: string): string {
    const section = /^(?:connectors|develop)\//.test(slug) ? '' : 'guide/';
    return `/${section}${slug.replace(/(^|\/)index$/, '$1')}`;
}

// ── Document Preparation ──────────────────────────────────────────────────────────────────────────────────────────────

// The app's library shows a page as plain markdown, away from the site, so the site's own components are replaced or
// taken out, and every link and image is given its full address on the site. A link to another page of the guide is
// opened in the library by the app, which recognises the page by that address.
function prepareDocument(slug: string, content: string): string {
    const directory = path.posix.dirname(slug);
    return (
        content
            .replaceAll(/<ConnectorHeader[\s\S]*?<\/ConnectorHeader>\n*/g, '') // Shows the title, which the library shows itself, and a logo.
            // A diagram becomes the image captured of it, which sits in the page's 'images' folder under its scene's name.
            .replaceAll(/<WorkbenchDiagram scene="([^"]+)" description="([^"]+)" \/>/g, '![$2](./images/workbench-$1.png)')
            .replaceAll(/<Badge[^>]*\stext="([^"]*)"[^>]*\/>/g, '`$1`')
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

// The contents follow the guide's sidebar, so a page left out of the sidebar, such as work in progress, is left out of
// the library too.
function buildNavEntries(sidebarItems: DefaultTheme.SidebarItem[], documentTitles: Map<string, string>): NavEntry[] {
    const entries: NavEntry[] = [];
    for (const item of sidebarItems) {
        const label = (item.text ?? '').replaceAll(/<[^>]+>/g, ''); // Some labels carry the markup of an icon.
        if (item.link === undefined) {
            const id = label
                .toLowerCase()
                .replaceAll(/[^a-z\d]+/g, '-')
                .replaceAll(/^-|-$/g, '');
            entries.push({ id, label, items: buildNavEntries(item.items ?? [], documentTitles) });
            continue;
        }
        const slug = item.link.replace(/^\/guide\//, '').replace(/\/$/, '/index');
        const title = documentTitles.get(slug);
        if (title === undefined) {
            console.warn(`skipped:  ${slug} — in the sidebar but not in docs/`);
            continue;
        }
        entries.push({ id: path.posix.basename(slug), label, slug, title });
    }
    const ids = entries.map((entry) => entry.id);
    const duplicateId = ids.find((id, index) => ids.indexOf(id) !== index);
    if (duplicateId !== undefined) throw new Error(`Two entries in one group of the sidebar share the id '${duplicateId}'.`);
    return entries;
}

// ── AI Search Upload ──────────────────────────────────────────────────────────────────────────────────────────────────

async function uploadToAISearch(filePath: string, raw: string): Promise<void> {
    const { data } = matter(raw);
    const slug = toSlug(filePath);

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

const files = await findMarkdownFiles(DOCS_DIRECTORY);
console.log(`Found ${String(files.length)} markdown files\n`);

// Phase 1: read files (+ AI Search upload if not --kv-only)
console.log(isKVOnly ? '── AI Search upload skipped (--kv-only) ──\n' : '── AI Search upload ──');
let aiSearchFailed = 0;
const documentTitles = new Map<string, string>();
const documentContents = new Map<string, string>();

for (const file of files) {
    const slug = toSlug(file);
    const raw = await readFile(file, 'utf-8');
    const { data, content } = matter(raw);

    documentTitles.set(slug, String(data['title'] ?? slug));
    documentContents.set(slug, prepareDocument(slug, content.trim()));

    if (!isKVOnly) {
        try {
            await uploadToAISearch(file, raw);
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

try {
    await writeKV('nav/index', JSON.stringify(buildNavEntries(GUIDE_SIDEBAR, documentTitles)));
    console.log('written:  nav/index');
} catch (error) {
    console.error(`failed:   nav/index — ${error instanceof Error ? error.message : String(error)}`);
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

const kvTotal = 1 + documentContents.size;
console.log(`\nKV: ${String(kvTotal - kvFailed)} written, ${String(kvFailed)} failed`);

if ((!isKVOnly && aiSearchFailed > 0) || kvFailed > 0) process.exit(1);
