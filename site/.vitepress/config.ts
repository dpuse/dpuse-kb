// ── External Dependencies & Registrations
import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import mkcert from 'vite-plugin-mkcert';

// ── Local (KB Site) Framework
import { readBlogPosts } from './blogPosts';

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

        // The guide follows the app: the studio's options in the order a user works through them, then the assistant
        // and the session menu. Groups with no pages yet are kept so the outline stays visible.
        sidebar: {
            '/guide/': [
                {
                    text: 'Get Started',
                    items: [
                        { text: 'About DPUse', link: '/guide/getting-started/what-is-dpuse' },
                        { text: 'Find Your Way Around', link: '/guide/getting-started/find-your-way-around' },
                        { text: 'Quick Start Tutorial', link: '/guide/getting-started/quick-start' },
                        { text: 'Set Up Your Account', link: '/guide/getting-started/account-setup' }
                    ]
                },
                {
                    text: 'Use the Studio',
                    items: [
                        {
                            text: '<span class="sidebar-option-icon is-establish-data-views"></span>Establish Data Views',
                            items: [
                                { text: 'Overview', link: '/guide/studio/establish-data-views/' },
                                { text: 'Manage Your Data Views', link: '/guide/studio/establish-data-views/manage-data-views' },
                                {
                                    text: '1. Select Connection',
                                    collapsed: false,
                                    items: [{ text: 'Select a Connection', link: '/guide/studio/establish-data-views/select-connection' }]
                                },
                                {
                                    text: '2. Select File',
                                    collapsed: false,
                                    items: [
                                        { text: 'Select and Preview an Item', link: '/guide/studio/establish-data-views/select-item' },
                                        { text: 'How DPUse Reads a File', link: '/guide/studio/establish-data-views/reading-a-file' },
                                        { text: 'How File Encoding Works', link: '/guide/studio/establish-data-views/file-encoding' },
                                        { text: 'Choose the Table in a File', link: '/guide/studio/establish-data-views/choose-a-table' },
                                        { text: 'Audit an Item', link: '/guide/studio/establish-data-views/audit-an-item' },
                                        { text: 'Check Column Types', link: '/guide/studio/establish-data-views/check-column-types' }
                                    ]
                                },
                                {
                                    text: '3. Explore Data',
                                    collapsed: false,
                                    items: [
                                        { text: 'Load and Explore Data', link: '/guide/studio/establish-data-views/explore-data' },
                                        { text: 'Column Details', link: '/guide/studio/establish-data-views/column-details' }
                                    ]
                                },
                                {
                                    text: 'Reference',
                                    collapsed: false,
                                    items: [
                                        { text: 'Supported File Formats', link: '/guide/studio/establish-data-views/file-formats' },
                                        { text: 'Data Types', link: '/guide/studio/establish-data-views/data-types' }
                                    ]
                                }
                            ]
                        },
                        { text: '<span class="sidebar-option-icon is-contextualise-data"></span>Contextualise Data', items: [] },
                        { text: '<span class="sidebar-option-icon is-explore-presentations"></span>Explore Presentations', items: [] },
                        { text: '<span class="sidebar-option-icon is-build-data-apps"></span>Build Data Apps', items: [] },
                        { text: '<span class="sidebar-option-icon is-manage-configuration"></span>Manage Configuration', items: [] }
                    ]
                },
                { text: 'Use the Assistant', items: [] },
                {
                    text: 'Manage Your Account and Data',
                    items: [{ text: 'Data Privacy and Security', link: '/guide/concepts/data-privacy-security' }]
                },
                {
                    text: 'Concepts',
                    items: [
                        { text: 'Data Positioning', link: '/guide/concepts/data-positioning' },
                        { text: 'Entities and Events', link: '/guide/concepts/entities-and-events' },
                        { text: 'Connectors and Connections', link: '/guide/concepts/connectors-vs-connections' },
                        { text: 'Plugins', link: '/guide/concepts/plugins' }
                    ]
                },
                {
                    text: 'Reference',
                    items: [{ text: 'Glossary', link: '/guide/concepts/glossary' }]
                }
            ],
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
