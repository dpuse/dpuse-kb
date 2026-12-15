// Calls to Cloudflare for the Assistant's knowledge base, shared by 'cloudflareVectorizeIngest.ts', which fills its
// Vectorize index, and 'testVectorSearch.ts', which searches it.

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

interface CloudflareResponse<Result> {
    success: boolean;
    errors?: { code: number; message: string }[];
    result: Result;
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

// dpuse-api turns each question into a vector with the same model ('src/ai/knowledgeBase.ts') and searches the same index
// ('wrangler.jsonc'). A question only lands near its passages when both use one model. Changing the model means a new
// index, because an index holds vectors of one size.
export const EMBEDDING_MODEL_ID = '@cf/baai/bge-m3';
export const EMBEDDING_DIMENSIONS = 1024;
export const INDEX_NAME = 'dpuse-kb';

const EMBEDDING_BATCH_SIZE = 50; // Workers AI takes up to 100 texts in one request.

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

export async function callCloudflare<Result>(path: string, init: RequestInit = {}): Promise<Result> {
    const accountId = process.env['CLOUDFLARE_ACCOUNT_ID'];
    const token = process.env['CLOUDFLARE_VECTORIZE_TOKEN'];
    if (!accountId || !token) throw new Error('Missing required environment variables: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_VECTORIZE_TOKEN');

    const headers = new Headers(init.headers);
    headers.set('Authorization', `Bearer ${token}`);
    const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}${path}`, { ...init, headers });
    const bodyText = await response.text();
    let body: CloudflareResponse<Result> | undefined;
    try {
        body = JSON.parse(bodyText) as CloudflareResponse<Result>;
    } catch {
        // A failure from a gateway in front of the API is not JSON, so it is reported as it came.
    }
    if (!response.ok || body?.success !== true) {
        const message = body?.errors?.map((error) => `${String(error.code)} ${error.message}`).join('; ');
        throw new Error(`${String(response.status)} — ${message === undefined || message === '' ? bodyText : message}`);
    }
    return body.result;
}

export async function callCloudflareWithJson<Result>(path: string, body: unknown): Promise<Result> {
    return callCloudflare<Result>(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

// One vector for each text, in the order given.
export async function embedTexts(texts: string[]): Promise<number[][]> {
    const vectors: number[][] = [];
    for (let index = 0; index < texts.length; index += EMBEDDING_BATCH_SIZE) {
        const batch = texts.slice(index, index + EMBEDDING_BATCH_SIZE);
        const { data } = await callCloudflareWithJson<{ data?: number[][] }>(`/ai/run/${EMBEDDING_MODEL_ID}`, { text: batch });
        if (data?.length !== batch.length) throw new Error(`Workers AI returned ${String(data?.length ?? 0)} vectors for ${String(batch.length)} texts.`);
        vectors.push(...data);
    }
    return vectors;
}
