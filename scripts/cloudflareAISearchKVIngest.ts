import matter from 'gray-matter';

import { readLibraryDocuments } from './library.ts';

const ACCOUNT_ID = process.env['CLOUDFLARE_ACCOUNT_ID'];
const AI_SEARCH_TOKEN = process.env['CLOUDFLARE_AI_SEARCH_TOKEN'];
const INSTANCE_ID = process.env['CLOUDFLARE_AI_SEARCH_INSTANCE_ID'];
if (!ACCOUNT_ID || !AI_SEARCH_TOKEN || !INSTANCE_ID) {
    console.error('Missing required environment variables: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_AI_SEARCH_TOKEN, CLOUDFLARE_AI_SEARCH_INSTANCE_ID');
    process.exit(1);
}

const ITEMS_URL = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai-search/instances/${INSTANCE_ID}/items`;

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

// ── Main ──────────────────────────────────────────────────────────────────────────────────────────────────────────────

const documents = await readLibraryDocuments();
console.log(`Found ${String(documents.length)} markdown files\n`);

console.log('── AI Search upload ──');
let aiSearchFailed = 0;

for (const { slug, raw } of documents) {
    try {
        await uploadToAISearch(slug, raw);
        console.log(`uploaded: ${slug}`);
    } catch (error) {
        console.error(`failed:   ${slug} — ${error instanceof Error ? error.message : String(error)}`);
        aiSearchFailed++;
    }
}

console.log(`\nAI Search: ${String(documents.length - aiSearchFailed)} uploaded, ${String(aiSearchFailed)} failed`);

if (aiSearchFailed > 0) process.exit(1);
