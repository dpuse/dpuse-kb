// Writes what the app's library reads into the built site, under 'kb/', so the site serves it as static files: the
// library's contents, the search index and each page as the library shows it. The knowledge base's config goes with
// them, because the app shows its version as the website's. Static files cost nothing per request, where the API and its
// KV store are charged for each one. Runs after the site is built, because the search index is part of the build.

import path from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

import { buildLibraryContents, readLibraryDocuments, readSiteSearchIndex } from './library.ts';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const CONFIG_PATH = path.join(import.meta.dirname, '..', 'config.json');
const LIBRARY_DIRECTORY = path.join(import.meta.dirname, '..', 'site', '.vitepress', 'dist', 'kb');

// ── Main ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

const documents = await readLibraryDocuments();

await writeLibraryFile('config.json', await readFile(CONFIG_PATH, 'utf-8'));
await writeLibraryFile('nav.json', JSON.stringify(buildLibraryContents(documents)));
await writeLibraryFile('search-index.json', await readSiteSearchIndex());
for (const { slug, content } of documents) await writeLibraryFile(`doc/${slug}.md`, content);

console.log(`Library: ${String(documents.length)} pages, the contents, the search index and the config written to ${LIBRARY_DIRECTORY}`);

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

async function writeLibraryFile(name: string, content: string): Promise<void> {
    const filePath = path.join(LIBRARY_DIRECTORY, name);
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, content);
}
