// Reads the blog's posts, newest first, for the blog's sidebar and the cards on its home page. Each post's heading is its
// title and its first paragraph its summary, so a new post appears in both without editing either.

// ── External Dependencies & Registrations
import fs from 'node:fs';
import path from 'node:path';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export interface BlogPost {
    date: string; // As 'YYYY-MM-DD'.
    summary: string;
    title: string;
    url: string;
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

export const BLOG_DIRECTORY = path.resolve(import.meta.dirname, '../blog');
const BLOG_HOME_FILE_NAME = 'index.md';

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// Without file paths, reads every post in the blog folder. A data loader passes the files it watches instead.
export function readBlogPosts(filePaths?: string[]): BlogPost[] {
    const postFilePaths = (filePaths ?? fs.readdirSync(BLOG_DIRECTORY).map((fileName) => path.join(BLOG_DIRECTORY, fileName))).filter(
        (filePath) => filePath.endsWith('.md') && path.basename(filePath) !== BLOG_HOME_FILE_NAME
    );
    return postFilePaths.map((filePath) => constructBlogPost(filePath)).sort((left, right) => right.date.localeCompare(left.date) || left.title.localeCompare(right.title));
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function constructBlogPost(filePath: string): BlogPost {
    const source = fs.readFileSync(filePath, 'utf-8');
    const slug = path.basename(filePath, '.md');
    return {
        date: /^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m.exec(source)?.[1] ?? '',
        summary: extractSummary(source),
        title: /^# (.+)$/m.exec(source)?.[1] ?? slug,
        url: `/blog/${slug}`
    };
}

// The first paragraph of prose after the heading, as plain text. Links keep their text, and emphasis marks are dropped.
function extractSummary(source: string): string {
    const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
    const paragraph = body
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .find((block) => block !== '' && !/^[#<>!|-]/.test(block));
    return (paragraph ?? '')
        .replaceAll(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replaceAll(/\*\*|__|`/g, '')
        .replaceAll(/\s+/g, ' ');
}
