// What the app's library shows, read from the pages and the built site: each page prepared for the library, the
// library's contents and the search index. 'libraryWrite.ts' writes them into the built site, and
// 'cloudflareVectorizeIngest.ts' writes the pages to the Assistant's knowledge base as passages.

import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readdir, readFile } from 'node:fs/promises';

import type { DefaultTheme } from 'vitepress';

import { readBlogPosts } from '../site/.vitepress/blogPosts.ts';
import { SITE_NAV, SITE_SIDEBAR } from '../site/.vitepress/siteNavigation.ts';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export interface LibraryDocument {
    slug: string;
    raw: string; // The page's file as written, front matter included.
    title: string;
    content: string; // The page as the library shows it.
}

// One entry in the library's contents: a page, which has a slug and a title, or a group, which has items.
export interface NavEntry {
    id: string; // Unique among the entries of one group, so the app can hold the user's place in the contents by id.
    label: string;
    slug?: string;
    title?: string;
    items?: NavEntry[];
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const DOCS_DIRECTORY = path.join(import.meta.dirname, '..', 'docs');
const SITE_DIRECTORY = path.join(import.meta.dirname, '..', 'site');
const SITE_CHUNKS_DIRECTORY = path.join(SITE_DIRECTORY, '.vitepress', 'dist', 'assets', 'chunks');
// Sections whose pages are written in 'site/' rather than 'docs/', because they are not built from the guide.
const SITE_ONLY_SECTIONS = ['blog', 'contexts', 'cookbooks', 'presenters', 'tools'];
const SITE_URL = 'https://www.dpuse.app';

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

export async function readLibraryDocuments(): Promise<LibraryDocument[]> {
    const documentsFilePaths = await findMarkdownFiles(DOCS_DIRECTORY);
    const files = documentsFilePaths.map((filePath) => ({ filePath, slug: toSlug(filePath, DOCS_DIRECTORY), isSiteOnly: false }));
    for (const section of SITE_ONLY_SECTIONS) {
        const sectionFilePaths = await findMarkdownFiles(path.join(SITE_DIRECTORY, section));
        files.push(...sectionFilePaths.map((filePath) => ({ filePath, slug: toSlug(filePath, SITE_DIRECTORY), isSiteOnly: true })));
    }

    const documents: LibraryDocument[] = [];
    for (const { filePath, slug, isSiteOnly } of files) {
        const raw = await readFile(filePath, 'utf-8');
        const { data, content } = matter(raw);
        // A site-only page opens with its title as a heading, which the library already shows above the page. Some have
        // no title in their front matter, so the heading is their title.
        const heading = isSiteOnly ? /^# (.+)\n+/.exec(content.trim()) : null;
        documents.push({
            slug,
            raw,
            title: String(data['title'] ?? heading?.[1] ?? slug),
            content: prepareDocument(slug, content.trim().slice(heading?.[0].length ?? 0), filePath)
        });
    }
    return documents;
}

// The contents follow the site: a group for each section of its top navigation, holding that section's sidebar.
export function buildLibraryContents(documents: LibraryDocument[]): NavEntry[] {
    return buildNavEntries(buildSiteSections(), new Map(documents.map((document) => [document.slug, document.title])));
}

// The search index VitePress built for the website, as MiniSearch saves it. The app's library loads this same index, so
// a search finds the same sections in the app as on the website. VitePress writes it into the built site as a module
// named '@localSearchIndexroot.<hash>.js', whose default export is the saved index, so the site must be built first.
export async function readSiteSearchIndex(): Promise<string> {
    const chunkFileNames = existsSync(SITE_CHUNKS_DIRECTORY) ? await readdir(SITE_CHUNKS_DIRECTORY) : [];
    const fileNames = chunkFileNames.filter((name) => name.startsWith('@localSearchIndexroot.'));
    if (fileNames.length !== 1) throw new Error(`expected one search index in the built site, found ${String(fileNames.length)}. Run 'npm run build' first.`);
    const { default: searchIndex } = (await import(pathToFileURL(path.join(SITE_CHUNKS_DIRECTORY, ...fileNames)).href)) as { default: string };
    return searchIndex;
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// ── File Discovery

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

// ── Document Preparation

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
            .replaceAll(/!\[([^\]]*)\]\((\.{1,2}\/[^)\s]+)\.(png|svg)\)/g, (match, description: string, target: string, extension: string) =>
                existsSync(path.resolve(path.dirname(filePath), `${target}-dark.${extension}`)) ? `${match}![${description}](${target}-dark.${extension})` : match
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

// ── Navigation

// A page left out of a sidebar, such as work in progress, is left out of the library too. An entry with items is a group
// even when it also links to a page, as a context area does, so the pages inside it are kept. Its own page, when the
// library has it, comes first in the group.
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
