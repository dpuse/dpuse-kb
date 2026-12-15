// Fills the Assistant's knowledge base: splits the library's pages into passages, embeds each one with Workers AI and
// writes it to the Vectorize index that dpuse-api searches. Passages left in the index by pages that have since been
// shortened or removed are deleted, so the Assistant never reads what the library no longer says.

import { readLibraryDocuments } from './library.ts';
import { splitIntoPassages } from './libraryPassages.ts';
import { callCloudflare, callCloudflareWithJson, EMBEDDING_DIMENSIONS, embedTexts, INDEX_NAME } from './cloudflareVectorize.ts';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

interface VectorizeIndex {
    name: string;
    config: { dimensions: number; metric: string };
}

interface VectorizeList {
    vectors: { id: string }[];
    isTruncated: boolean;
    nextCursor?: string;
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const INDEX_PATH = `/vectorize/v2/indexes/${INDEX_NAME}`;
const LIST_PAGE_SIZE = 1000; // The most ids Vectorize lists in one page, and a safe number to delete in one request.

// ── Main ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

try {
    const documents = await readLibraryDocuments();
    const passages = splitIntoPassages(documents);
    console.log(`Found ${String(documents.length)} pages, split into ${String(passages.length)} passages\n`);

    await ensureIndex();
    // The ids are read before anything is written, so the list is what earlier runs left behind.
    const previousIds = await listVectorIds();

    console.log('── Embedding ──');
    const vectors = await embedTexts(passages.map((passage) => passage.text));
    console.log(`embedded: ${String(vectors.length)} passages`);

    console.log('\n── Vectorize upload ──');
    const lines = passages.map(({ heading, id, slug, text, title }, index) => JSON.stringify({ id, values: vectors[index], metadata: { heading, slug, text, title } }));
    const form = new FormData();
    form.append('vectors', new Blob([lines.join('\n')], { type: 'application/x-ndjson' }), 'vectors.ndjson');
    await callCloudflare(`${INDEX_PATH}/upsert`, { method: 'POST', body: form });
    console.log(`uploaded: ${String(passages.length)} passages`);

    const currentIds = new Set(passages.map((passage) => passage.id));
    const staleIds = previousIds.filter((id) => !currentIds.has(id));
    for (let index = 0; index < staleIds.length; index += LIST_PAGE_SIZE) {
        await callCloudflareWithJson(`${INDEX_PATH}/delete_by_ids`, { ids: staleIds.slice(index, index + LIST_PAGE_SIZE) });
    }
    console.log(`deleted:  ${String(staleIds.length)} passages no longer in the library`);

    console.log('\nVectorize takes a few seconds to apply the changes before a search finds them.');
} catch (error) {
    console.error(`failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// The first run creates the index. An index cannot change the size of its vectors, so one made for another embedding
// model stops the run before anything is written to it.
async function ensureIndex(): Promise<void> {
    const indexes = await callCloudflare<VectorizeIndex[]>('/vectorize/v2/indexes');
    const index = indexes.find((candidate) => candidate.name === INDEX_NAME);
    if (index === undefined) {
        await callCloudflareWithJson('/vectorize/v2/indexes', {
            name: INDEX_NAME,
            description: 'The DPUse library as passages, searched by the Assistant.',
            config: { dimensions: EMBEDDING_DIMENSIONS, metric: 'cosine' }
        });
        console.log(`created: index '${INDEX_NAME}'\n`);
        return;
    }
    if (index.config.dimensions !== EMBEDDING_DIMENSIONS) {
        throw new Error(`index '${INDEX_NAME}' holds vectors of ${String(index.config.dimensions)} numbers, but the embedding model produces ${String(EMBEDDING_DIMENSIONS)}.`);
    }
}

async function listVectorIds(): Promise<string[]> {
    const ids: string[] = [];
    let cursor: string | undefined;
    do {
        const query = new URLSearchParams({ count: String(LIST_PAGE_SIZE), ...(cursor !== undefined && { cursor }) });
        const page = await callCloudflare<VectorizeList>(`${INDEX_PATH}/list?${query.toString()}`);
        ids.push(...page.vectors.map((vector) => vector.id));
        cursor = page.isTruncated ? page.nextCursor : undefined;
    } while (cursor !== undefined);
    return ids;
}
