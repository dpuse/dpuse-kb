<script setup lang="ts">
// Shows the blog's posts as cards. The title is the card's only link, and its hit area is stretched over the whole card,
// so the card can be selected anywhere while screen readers hear just the title.

// ── External Dependencies & Registrations
import { withBase } from 'vitepress';

// ── Local (KB Site) Framework
import { data as blogPosts } from '../blogPosts.data';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC', year: 'numeric' }); // UTC, so a date never shifts a day in a time zone behind it.

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function formatDate(date: string): string {
    return DATE_FORMAT.format(new Date(date));
}
</script>

<template>
    <ul class="blog-posts">
        <li v-for="blogPost in blogPosts" :key="blogPost.url" class="blog-post">
            <p class="blog-post-title">
                <a :href="withBase(blogPost.url)" class="blog-post-link">{{ blogPost.title }}</a>
            </p>
            <time :datetime="blogPost.date" class="blog-post-date">{{ formatDate(blogPost.date) }}</time>
            <p class="blog-post-summary">{{ blogPost.summary }}</p>
        </li>
    </ul>
</template>

<style scoped>
.blog-posts {
    display: grid;
    gap: 16px;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    list-style: none;
    margin: 24px 0 0;
    padding: 0;
}

/* Matches the feature cards on the site's home page. */
.blog-post {
    background-color: var(--vp-c-bg-soft);
    border: 1px solid var(--vp-c-bg-soft);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 24px;
    position: relative;
    transition: border-color 0.25s;
}

.blog-post:hover {
    border-color: var(--vp-c-brand-1);
}

.blog-post:focus-within {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 2px;
}

.blog-post-title {
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    margin: 0;
}

.blog-post-link {
    color: var(--vp-c-text-1);
    text-decoration: none;
}

/* Stretches the link over the whole card. */
.blog-post-link::after {
    content: '';
    inset: 0;
    position: absolute;
}

.blog-post-link:focus-visible {
    outline: none; /* The card shows the focus instead, through ':focus-within'. */
}

.blog-post-date {
    color: var(--vp-c-text-3);
    font-size: 13px;
    line-height: 20px;
    margin-top: 4px;
}

.blog-post-summary {
    color: var(--vp-c-text-2);
    font-size: 14px;
    line-height: 22px;
    margin: 12px 0 0;
}
</style>
