// The library's pages split into passages for the Assistant's knowledge base. 'cloudflareVectorizeIngest.ts' embeds each
// passage and writes it to the Vectorize index that dpuse-api searches.

import { createHash } from 'node:crypto';

import type { LibraryDocument } from './library.ts';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export interface LibraryPassage {
    id: string;
    slug: string;
    title: string;
    heading: string; // The page's section the passage comes from. Empty for the text before the first section.
    text: string; // What is embedded and what the Assistant reads: the page's title, the section's heading and the passage.
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

// A passage holds one subject, so a question lands near it, and stays well inside the 10 KiB of metadata Vectorize
// keeps with a vector. About 2,000 characters is 300 to 400 words.
const PASSAGE_MAX_LENGTH = 2000;
const IMAGE_PATTERN = /!\[[^\]]*\]\([^)\s]*\)/g;

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// A page is split at its sections ('##'), because each is written to stand alone. A section longer than a passage is
// split between its paragraphs, and every part repeats the title and heading so it still says what it is about.
export function splitIntoPassages(documents: LibraryDocument[]): LibraryPassage[] {
    const passages: LibraryPassage[] = [];
    for (const { content, slug, title } of documents) {
        let passageNumber = 0;
        for (const { heading, blocks } of splitIntoSections(content)) {
            for (const body of groupBlocks(blocks)) {
                const text = [`# ${title}`, ...(heading === '' ? [] : [`## ${heading}`]), body].join('\n\n');
                passages.push({ id: buildPassageId(slug, passageNumber++), slug, title, heading, text });
            }
        }
    }
    return passages;
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// A slug can be longer than the 64 bytes Vectorize allows an id, so the id is a hash of the slug and the passage's place
// on the page. A page that keeps its length keeps its ids, and its passages are overwritten in place.
function buildPassageId(slug: string, passageNumber: number): string {
    return createHash('sha256')
        .update(`${slug}#${String(passageNumber)}`)
        .digest('hex')
        .slice(0, 32);
}

// A block is a run of lines with no blank line in it, or a whole fenced code block, which may hold blank lines and lines
// starting with '#' that are not headings.
function splitIntoSections(content: string): { heading: string; blocks: string[] }[] {
    const sections: { heading: string; blocks: string[] }[] = [{ heading: '', blocks: [] }];
    let blockLines: string[] = [];
    let fence: string | undefined;

    const endBlock = (): void => {
        if (blockLines.length > 0) sections.at(-1)?.blocks.push(blockLines.join('\n'));
        blockLines = [];
    };

    for (const line of content.split('\n')) {
        const fenceMarker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
        if (fence !== undefined) {
            blockLines.push(line);
            if (fenceMarker?.startsWith(fence) === true) fence = undefined;
            continue;
        }
        if (fenceMarker !== undefined) {
            fence = fenceMarker;
            blockLines.push(line);
            continue;
        }
        const text = removeImages(line);
        const heading = /^## (.*)$/.exec(text)?.[1]?.trim();
        if (heading !== undefined && heading !== '') {
            endBlock();
            sections.push({ heading, blocks: [] });
        } else if (text.trim() === '') {
            endBlock();
        } else {
            blockLines.push(text);
        }
    }
    endBlock();
    return sections.filter((section) => section.blocks.length > 0);
}

// The Assistant reads text only, so an image adds nothing to a passage, and each one appears twice, once for the dark
// appearance. A line with no image is kept as written, so a table's columns stay lined up.
function removeImages(line: string): string {
    if (!line.includes('![')) return line;
    const indentation = /^\s*/.exec(line)?.[0] ?? '';
    return `${indentation}${line.replaceAll(IMAGE_PATTERN, '').trim().replaceAll(/ {2,}/g, ' ')}`.trimEnd();
}

// Blocks are joined into passages of up to the maximum length. A single block longer than that, such as a large table,
// is cut between its lines.
function groupBlocks(blocks: string[]): string[] {
    const groups: string[] = [];
    let group = '';
    const fittingBlocks = blocks.flatMap((block) => splitLongBlock(block));
    for (const block of fittingBlocks) {
        if (group !== '' && group.length + block.length + 2 > PASSAGE_MAX_LENGTH) {
            groups.push(group);
            group = '';
        }
        group = group === '' ? block : `${group}\n\n${block}`;
    }
    if (group !== '') groups.push(group);
    return groups;
}

function splitLongBlock(block: string): string[] {
    if (block.length <= PASSAGE_MAX_LENGTH) return [block];
    const parts: string[] = [];
    let part = '';
    for (const line of block.split('\n')) {
        if (part !== '' && part.length + line.length + 1 > PASSAGE_MAX_LENGTH) {
            parts.push(part);
            part = '';
        }
        part = part === '' ? line : `${part}\n${line}`;
    }
    if (part !== '') parts.push(part);
    return parts;
}
