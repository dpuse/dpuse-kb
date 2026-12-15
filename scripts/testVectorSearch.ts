// Searches the Assistant's knowledge base as dpuse-api does, and prints the passages a question finds, closest first.

import { callCloudflareWithJson, embedTexts, INDEX_NAME } from './cloudflareVectorize.ts';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

interface VectorizeMatches {
    matches: { score: number; metadata?: { heading?: string; slug?: string; text?: string; title?: string } }[];
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const MAX_RESULTS = 5; // As dpuse-api asks for ('MAX_RAG_RESULTS').

// ── Main ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

const query = process.argv[2];
if (query) {
    await search(query);
} else {
    console.error('Usage: npm run testVectorSearch -- "your query here"');
    process.exit(1);
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

async function search(question: string): Promise<void> {
    try {
        const [vector] = await embedTexts([question]);
        const { matches } = await callCloudflareWithJson<VectorizeMatches>(`/vectorize/v2/indexes/${INDEX_NAME}/query`, { vector, topK: MAX_RESULTS, returnMetadata: 'all' });
        for (const { metadata, score } of matches) {
            console.log(`── ${score.toFixed(3)} ─ ${metadata?.slug ?? ''} ─ ${metadata?.heading ?? ''}`);
            console.log(`${metadata?.text ?? ''}\n`);
        }
        if (matches.length === 0) console.log('No passages found.');
    } catch (error) {
        console.error(`failed: ${error instanceof Error ? error.message : String(error)}`);
        process.exit(1);
    }
}
