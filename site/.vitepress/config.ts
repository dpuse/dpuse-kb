// ── External Dependencies & Registrations
import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import mkcert from 'vite-plugin-mkcert';

// ── Local (KB Site) Framework
import { GUIDE_SIDEBAR } from './guideSidebar.ts';
import { readBlogPosts } from './blogPosts.ts';

// ── Connector Metadata ───────────────────────────────────────────────────────────────────────────────────────────────

const CONNECTOR_CATEGORIES: Record<string, string> = {
    application: 'Application',
    curatedDataset: 'Curated Dataset',
    database: 'Database',
    fileStore: 'File Store'
};
const CONNECTOR_CATEGORY_ORDER = ['Application', 'Curated Dataset', 'Database', 'File Store'];
const CONNECTOR_CATEGORY_SLUGS: Record<string, string> = {
    Application: 'application',
    'Curated Dataset': 'curated-dataset',
    Database: 'database',
    'File Store': 'file-store'
};

// ── VitePress Configuration ──────────────────────────────────────────────────────────────────────────────────────────

export default defineConfig({
    vite: { plugins: [mkcert()] },
    head: [['link', { rel: 'icon', href: '/images/favicon.ico' }]],
    title: 'DPUse',
    description: 'Data positioning for modern applications.',
    srcDir: '.',
    outDir: '.vitepress/dist',
    ignoreDeadLinks: true, // KB docs contain internal app links; transform script will rewrite these.

    // Screenshots are captured at twice their size on screen, so they stay sharp on high-resolution displays. Each is
    // shown at half its width in pixels, the size it has in the app, rather than enlarged to fill the column.
    markdown: {
        // A heading's anchor comes from its words alone, so the icon in front of it doesn't add its description.
        anchor: {
            getTokensText: (tokens) =>
                tokens
                    .filter((token) => token.type === 'text' || token.type === 'code_inline')
                    .map((token) => token.content)
                    .join('')
                    .trim()
        },
        config(md) {
            // An image in a heading is the icon of the button the heading names, so it sits in line with the heading's
            // text rather than framed as a screenshot. Images in a paragraph or a list item that also has words are the
            // icons of what those words name, so they sit in line with the text. Their alt text is dropped from the
            // page, because the words already name them and a screen reader would read the name twice. An image with no
            // words beside it is a screenshot, and is left as one.
            md.core.ruler.push('heading_icons', (state) => {
                for (const [index, token] of state.tokens.entries()) {
                    if (token.type === 'heading_open') {
                        for (const child of state.tokens[index + 1]?.children ?? []) if (child.type === 'image') child.attrJoin('class', 'icon');
                    } else if (token.type === 'paragraph_open') {
                        const children = state.tokens[index + 1]?.children ?? [];
                        if (!children.some((child) => child.type !== 'image' && !(child.type === 'text' && child.content.trim() === ''))) continue;
                        let isLeading = true; // Icons before the first word lead the paragraph, and stand a little apart from it.
                        for (const child of children) {
                            if (child.type !== 'image') {
                                if (!(child.type === 'text' && child.content.trim() === '')) isLeading = false;
                                continue;
                            }
                            child.attrJoin('class', isLeading ? 'icon is-inline is-leading' : 'icon is-inline');
                            child.children = []; // The alt text is rendered from these.
                        }
                    }
                }
            });
            // A list whose every item starts with one icon and then words has the icons as its markers, so it is marked
            // for 'custom.css' to drop its dots. A list with any other item keeps its dots, so no item loses its marker.
            md.core.ruler.push('icon_lists', (state) => {
                for (const [index, token] of state.tokens.entries()) {
                    if (token.type !== 'bullet_list_open') continue;
                    const leadingIconCounts: number[] = []; // One for each of the list's own items.
                    for (let itemIndex = index + 1; itemIndex < state.tokens.length; itemIndex++) {
                        const item = state.tokens[itemIndex]!;
                        if (item.type === 'bullet_list_close' && item.level === token.level) break;
                        if (item.type !== 'list_item_open' || item.level !== token.level + 1) continue;
                        const text = state.tokens[itemIndex + 2]; // After the item's opening and its paragraph's.
                        const children = (text?.type === 'inline' ? (text.children ?? []) : []).filter((child) => !(child.type === 'text' && child.content.trim() === ''));
                        const firstWordIndex = children.findIndex((child) => child.type !== 'image');
                        leadingIconCounts.push(firstWordIndex);
                    }
                    if (leadingIconCounts.length > 0 && leadingIconCounts.every((count) => count === 1)) token.attrJoin('class', 'is-icon-list');
                }
            });
            const renderImage = md.renderer.rules.image!;
            md.renderer.rules.image = (tokens, index, options, env: { path: string }, self) => {
                const source = tokens[index]!.attrGet('src') ?? '';
                if (/^\.{1,2}\/.+\.png$/i.test(source)) {
                    tokens[index]!.attrSet('width', String(readPngWidth(path.resolve(path.dirname(env.path), source)) / 2));
                    if (tokens[index]!.attrGet('class') !== 'icon') tokens[index]!.attrJoin('class', 'screenshot'); // Framed by 'custom.css'.
                }
                return renderImage(tokens, index, options, env, self);
            };
        }
    },

    themeConfig: {
        externalLinkIcon: true, // Adds an arrow icon next to external links automatically.
        footer: {
            message: 'Released under the MIT License.',
            copyright: 'Copyright © 2026-present Jonathan Terrell'
        },
        logo: '/images/favicon.svg',
        // siteTitle: 'DPUse',

        nav: [
            { text: 'Guide', link: '/guide/' },
            { text: 'Connectors', link: '/connectors/', activeMatch: '/connectors/' },
            { text: 'Context', link: '/context/' },
            { text: 'Presenters', link: '/presenters/' },
            { text: 'Cookbooks', link: '/cookbooks/' },
            { text: 'Tools', link: '/tools/' },
            { text: 'Developers', link: '/develop/app-architecture', activeMatch: '/develop/' },
            { text: 'Blog', link: '/blog/' }
        ],

        outline: [2, 3], // Shows heading levels H2 and H3 in the right-side table of contents.

        sidebar: {
            '/guide/': GUIDE_SIDEBAR,
            '/connectors/': [{ text: 'Introduction', items: [{ text: 'Connectors', link: '/connectors/' }] }, ...buildConnectorsSidebar()],
            '/context/': [
                {
                    text: 'Introduction',
                    items: [{ text: 'What is the Context?', link: '/context/' }]
                },
                {
                    text: 'Areas',
                    items: buildContextAreasSidebar()
                },
                {
                    text: 'Indexes',
                    items: [
                        { text: 'Characteristics', link: '' },
                        { text: 'Measures', link: '' },
                        { text: 'Dimensions', link: '' },
                        { text: 'Entities', link: '' },
                        { text: 'Events', link: '' },
                        { text: 'Models', link: '' }
                    ]
                }
            ],
            '/presenters/': [
                {
                    text: 'Introduction',
                    items: [{ text: 'What is a Presenter?', link: '/presenters/' }]
                }
            ],
            '/cookbooks/': [
                {
                    text: 'Introduction',
                    items: [{ text: 'What is a Recipe?', link: '/cookbooks/' }]
                }
            ],
            '/tools/': [
                {
                    text: 'Introduction',
                    items: [{ text: 'What is a Tool?', link: '/tools/' }]
                }
            ],
            '/develop/': [
                {
                    text: 'Architecture',
                    items: [{ text: 'App Architecture', link: '/develop/app-architecture' }]
                },
                {
                    text: 'Plugins',
                    items: [
                        { text: 'Connector Plugin', link: '/develop/connector-plugin' },
                        { text: 'Presenter Plugin', link: '/develop/presenter-plugin' }
                    ]
                },
                {
                    text: 'Connectors',
                    items: [{ text: 'Building Connectors', link: '/develop/building-connectors' }]
                }
            ],
            '/blog/': [
                {
                    text: 'Blog',
                    items: [{ text: 'All Posts', link: '/blog/' }, ...readBlogPosts().map((blogPost) => ({ text: blogPost.title, link: blogPost.url }))]
                }
            ]
        },

        socialLinks: [{ icon: 'github', link: 'https://github.com/dpuse' }]
    }
});

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// A PNG's width sits in its header, as four bytes from byte 16.
function readPngWidth(filePath: string): number {
    const header = Buffer.alloc(20);
    const fileDescriptor = fs.openSync(filePath, 'r');
    try {
        fs.readSync(fileDescriptor, header, 0, 20, 0);
    } finally {
        fs.closeSync(fileDescriptor);
    }
    return header.readUInt32BE(16);
}

function buildContextAreasSidebar(): { text: string; link: string; items?: { text: string; link: string }[] }[] {
    const jsonPath = path.resolve(import.meta.dirname, '../scripts/defaultContext.json');
    if (!fs.existsSync(jsonPath)) return [];
    const { areas } = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    return areas.map((area: { id: string; label: string; models: { id: string; label: string }[] }) => ({
        text: area.label,
        link: `/context/${area.id}`,
        ...(area.models?.length > 0 && {
            collapsed: true,
            items: area.models.map((model) => ({
                text: model.label,
                link: `/context/${area.id}/${model.id}`
            }))
        })
    }));
}

function loadConnectorGroups(): Map<string, { text: string; link: string }[]> {
    const groups = new Map<string, { text: string; link: string }[]>();
    for (const cat of CONNECTOR_CATEGORY_ORDER) groups.set(cat, []);

    const dir = path.resolve(import.meta.dirname, '../connectors');
    if (!fs.existsSync(dir)) return groups;

    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'index.md')) {
        const content = fs.readFileSync(path.join(dir, f), 'utf-8');
        const titleMatch = content.match(/^title:\s*(.+)$/m);
        const tagsMatch = content.match(/^tags:\s*\[([^\]]+)\]/m);
        const text = titleMatch ? titleMatch[1]!.trim() : f.replace('.md', '');
        const tags = tagsMatch ? tagsMatch[1]!.split(',').map((t) => t.trim()) : [];
        const categoryKey = tags.find((t) => t in CONNECTOR_CATEGORIES) ?? 'application';
        const category = CONNECTOR_CATEGORIES[categoryKey]!;
        groups.get(category)!.push({ text, link: `/connectors/${f.replace('.md', '')}` });
    }

    for (const items of groups.values()) items.sort((a, b) => a.text.localeCompare(b.text));

    return groups;
}

function buildConnectorsSidebar(): { text: string; link?: string; items: { text: string; link: string }[] }[] {
    const groups = loadConnectorGroups();
    return CONNECTOR_CATEGORY_ORDER.filter((cat) => groups.get(cat)!.length > 0).map((cat) => ({
        text: cat,
        link: `/connectors/${CONNECTOR_CATEGORY_SLUGS[cat]!}/`,
        items: groups.get(cat)!
    }));
}
