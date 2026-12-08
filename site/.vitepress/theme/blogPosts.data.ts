// Gives the blog's home page its list of posts. Watching the posts means an edited or new post shows at once in development.

// ── External Dependencies & Registrations
import { defineLoader } from 'vitepress';

// ── Local (KB Site) Framework
import { type BlogPost, readBlogPosts } from '../blogPosts.ts';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

declare const data: BlogPost[];
export { data };

// ── Loader ───────────────────────────────────────────────────────────────────────────────────────────────────────────

export default defineLoader({
    watch: ['../../blog/*.md'],
    load: (watchedFiles: string[]): BlogPost[] => readBlogPosts(watchedFiles)
});
