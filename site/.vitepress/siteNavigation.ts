// ── External Dependencies & Registrations
import type { DefaultTheme } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';

// ── Local (KB Site) Framework
import { GUIDE_SIDEBAR } from './guideSidebar.ts';
import { readBlogPosts } from './blogPosts.ts';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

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

// The site's top-level sections and their sidebars. They have their own file because the ingest script builds the
// contents of the app's library from them, so the site and the app list the same sections in one order.
export const SITE_NAV: (DefaultTheme.NavItemWithLink & { link: string })[] = [
    // A link is always a path, which the ingest script matches to a sidebar.
    { text: 'Guide', link: '/guide/', activeMatch: '/guide/' },
    { text: 'Connectors', link: '/connectors/', activeMatch: '/connectors/' },
    { text: 'Contexts', link: '/contexts/' },
    { text: 'Presenters', link: '/presenters/' },
    { text: 'Cookbooks', link: '/cookbooks/' },
    { text: 'Tools', link: '/tools/' },
    { text: 'Developers', link: '/develop/app-architecture', activeMatch: '/develop/' },
    { text: 'Blog', link: '/blog/' }
];

export const SITE_SIDEBAR: Record<string, DefaultTheme.SidebarItem[]> = {
    '/guide/': GUIDE_SIDEBAR,
    '/connectors/': [{ text: 'Introduction', items: [{ text: 'Connectors', link: '/connectors/' }] }, ...buildConnectorsSidebar()],
    '/contexts/': [
        {
            text: 'Introduction',
            items: [{ text: 'What is the Context?', link: '/contexts/' }]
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
};

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function buildContextAreasSidebar(): { text: string; link: string; items?: { text: string; link: string }[] }[] {
    const jsonPath = path.resolve(import.meta.dirname, '../scripts/defaultContext.json');
    if (!fs.existsSync(jsonPath)) return [];
    const { areas } = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    return areas.map((area: { id: string; label: string; models: { id: string; label: string }[] }) => ({
        text: area.label,
        link: `/contexts/${area.id}`,
        ...(area.models?.length > 0 && {
            collapsed: true,
            items: area.models.map((model) => ({
                text: model.label,
                link: `/contexts/${area.id}/${model.id}`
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
