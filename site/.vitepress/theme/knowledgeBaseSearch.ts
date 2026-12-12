// ── External Dependencies & Registrations
import MiniSearch from 'minisearch';

// ── DPUse Framework
import { KNOWLEDGE_BASE_SEARCH_INDEX_OPTIONS, type KnowledgeBaseSearchDocument } from '@dpuse/dpuse-shared';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const SEARCH_INDEX_URL = 'https://api.dpuse.app/kb/search-index';
// Sections published at their own path. Every other page is under 'guide/', as 'toSitePath' in the ingest script says.
const OWN_PATH_SECTIONS = ['blog', 'connectors', 'contexts', 'cookbooks', 'develop', 'presenters', 'tools'];

// ── State ────────────────────────────────────────────────────────────────────────────────────────────────────────────

// The search box is made each time it opens, so the index is kept here and fetched once a visit. A failed fetch is
// forgotten, so the next search tries again.
let searchIndexPromise: Promise<MiniSearch<KnowledgeBaseSearchDocument>> | undefined;

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

export function loadKnowledgeBaseSearchIndex(): Promise<MiniSearch<KnowledgeBaseSearchDocument>> {
    searchIndexPromise ??= fetchSearchIndex().catch((error: unknown) => {
        searchIndexPromise = undefined;
        throw error;
    });
    return searchIndexPromise;
}

// The page's address on the site, the reverse of the ingest script's slug. A folder's 'index' page is the folder.
export function resolveKnowledgeBaseSitePath(slug: string): string {
    const section = OWN_PATH_SECTIONS.includes(slug.split('/', 1)[0] ?? '') ? '' : 'guide/';
    return `/${section}${slug.replace(/(^|\/)index$/, '$1')}`;
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

async function fetchSearchIndex(): Promise<MiniSearch<KnowledgeBaseSearchDocument>> {
    const response = await fetch(SEARCH_INDEX_URL);
    if (!response.ok) throw new Error(`Failed to fetch the search index: ${String(response.status)} ${response.statusText}`);
    // The app's library builds its index with the same options, so a search gives the same pages in the same order on
    // both. Only 'storeFields' is added, because the search box shows each page's title, and it doesn't change a score.
    const index = new MiniSearch<KnowledgeBaseSearchDocument>({ ...KNOWLEDGE_BASE_SEARCH_INDEX_OPTIONS, storeFields: ['title'] });
    index.addAll((await response.json()) as KnowledgeBaseSearchDocument[]);
    return index;
}
