// ── External Dependencies & Registrations
import { type DefaultTheme, defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';
import mkcert from 'vite-plugin-mkcert';

// ── DPUse Framework
import { KNOWLEDGE_BASE_SEARCH_INDEX_OPTIONS } from '@dpuse/dpuse-shared';

// ── Local (KB Site) Framework
import { SITE_NAV, SITE_SIDEBAR } from './siteNavigation';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

// The site's look: 'dpuse' for the workbench's look, 'default' for VitePress's own. 'SITE_THEME=default' in the
// environment shows the default for one run without changing this file.
const SITE_THEME: 'default' | 'dpuse' = process.env.SITE_THEME === 'default' ? 'default' : 'dpuse';

// The sections that share the top bar's 'Plugins' menu, in the menu's order.
const PLUGIN_SECTION_LINKS = ['/connectors/', '/contexts/', '/presenters/', '/cookbooks/', '/tools/'];

// ── VitePress Configuration ──────────────────────────────────────────────────────────────────────────────────────────

export default defineConfig({
    vite: {
        plugins: [mkcert()],
        resolve: {
            alias: [
                // The theme imports '@site-theme.css', which is the stylesheet of the chosen look, so the other is never
                // built.
                { find: '@site-theme.css', replacement: path.resolve(import.meta.dirname, 'theme', `${SITE_THEME}.css`) },
                // The DPUse look swaps VitePress's light and dark switch for one that can also follow the system.
                ...(SITE_THEME === 'dpuse'
                    ? [
                          {
                              find: /^.*\/VPSwitchAppearance\.vue$/,
                              replacement: path.resolve(import.meta.dirname, 'theme/components/AppearanceSwitch.vue')
                          }
                      ]
                    : [])
            ]
        }
    },
    head: [
        ['link', { rel: 'icon', href: '/images/favicon.ico' }],
        // Cloudflare Web Analytics, added here by hand. Cloudflare's automatic injection covers every site on 'dpuse.app',
        // and the app's content security policy blocks the script. The token names the site and is not a secret.
        ['script', { type: 'module', src: 'https://static.cloudflareinsights.com/beacon.min.js', 'data-cf-beacon': '{"token": "3faa92197ba04ea5bce3f11a6c0fb872"}' }]
    ],
    title: 'DPUse',
    description: 'Data positioning for modern applications.',
    srcDir: '.',
    outDir: '.vitepress/dist',
    ignoreDeadLinks: true, // KB docs contain internal app links; transform script will rewrite these.

    // Cloudflare serves each page at its address without '.html' and redirects the '.html' address there, so the
    // sitemap lists the address that is served. 'public/robots.txt' points crawlers to the sitemap.
    sitemap: {
        hostname: 'https://www.dpuse.app',
        transformItems: (items) => items.map((item) => ({ ...item, url: item.url.replace(/\.html$/, '') }))
    },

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
            // text rather than framed as a screenshot. Images in a paragraph, a list item or a table cell that also has
            // words are the icons of what those words name, so they sit in line with the text. Their alt text is dropped
            // from the page, because the words already name them and a screen reader would read the name twice. An image
            // with no words beside it is a screenshot, and is left as one.
            md.core.ruler.push('heading_icons', (state) => {
                for (const [index, token] of state.tokens.entries()) {
                    if (token.type === 'heading_open') {
                        for (const child of state.tokens[index + 1]?.children ?? []) if (child.type === 'image') child.attrJoin('class', 'icon');
                    } else if (token.type === 'paragraph_open' || token.type === 'td_open') {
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
            // A screenshot can pass for part of the app. Each is set in a figure, which 'custom.css' puts on a grey mat,
            // and its description shows below it as a caption, as the app's library does. A screenshot sits alone in its
            // paragraph. The caption is hidden from screen readers, which already read the description from the image.
            md.core.ruler.push('screenshot_figures', (state) => {
                for (const [index, token] of state.tokens.entries()) {
                    if (token.type !== 'paragraph_open') continue;
                    const inline = state.tokens[index + 1];
                    const children = (inline?.children ?? []).filter((child) => !(child.type === 'text' && child.content.trim() === ''));
                    const [screenshot] = children;
                    if (screenshot === undefined || !children.every((child) => child.type === 'image' && /\.png$/i.test(child.attrGet('src') ?? ''))) continue;
                    const caption = new state.Token('html_inline', '', 0);
                    caption.content = `<figcaption aria-hidden="true">${md.utils.escapeHtml(screenshot.content)}</figcaption>`;
                    inline!.children!.push(caption);
                    token.tag = 'figure';
                    token.attrJoin('class', 'screenshot-figure');
                    state.tokens[index + 2]!.tag = 'figure'; // The paragraph's closing token.
                }
            });
            const renderImage = md.renderer.rules.image!;
            // An image with a copy for the dark appearance, named with '-dark' before its extension, is drawn twice, and
            // 'custom.css' shows only the one for the appearance in use.
            md.renderer.rules.image = (tokens, index, options, env: { path: string }, self) => {
                const token = tokens[index]!;
                const source = token.attrGet('src') ?? '';
                if (!/^\.{1,2}\/.+\.(png|svg)$/i.test(source)) return renderImage(tokens, index, options, env, self);
                // A PNG is a screenshot, captured at twice its size on screen. An SVG is an icon and takes its size from 'custom.css'.
                if (/\.png$/i.test(source)) {
                    token.attrSet('width', String(readPngWidth(path.resolve(path.dirname(env.path), source)) / 2));
                    if (token.attrGet('class') !== 'icon') token.attrJoin('class', 'screenshot'); // Framed by 'custom.css'.
                }
                const darkSource = source.replace(/\.(png|svg)$/i, '-dark.$1');
                if (!fs.existsSync(path.resolve(path.dirname(env.path), darkSource))) return renderImage(tokens, index, options, env, self);
                const sharedClass = token.attrGet('class') ?? '';
                token.attrSet('class', `${sharedClass} light-only`.trim());
                const lightImage = renderImage(tokens, index, options, env, self);
                token.attrSet('src', darkSource);
                token.attrSet('class', `${sharedClass} dark-only`.trim());
                return lightImage + renderImage(tokens, index, options, env, self);
            };
        }
    },

    themeConfig: {
        externalLinkIcon: true, // Adds an arrow icon next to external links automatically.
        footer: {
            // VitePress renders the message as HTML, so it can start with the status page's badge. The badge's text
            // colour is fixed by its 'theme', so there is one for each appearance and 'custom.css' shows the one in use.
            message:
                '<span class="status-badge">' +
                '<iframe class="light-only" src="https://status.dpuse.app/badge?theme=light" title="DPUse status" width="250" height="30" frameborder="0" scrolling="no" loading="lazy" style="color-scheme: normal"></iframe>' +
                '<iframe class="dark-only" src="https://status.dpuse.app/badge?theme=dark" title="DPUse status" width="250" height="30" frameborder="0" scrolling="no" loading="lazy" style="color-scheme: normal"></iframe>' +
                '</span>' +
                'The API and Engine projects are private, all other projects are open source and released under the MIT License.',
            copyright: 'Copyright © 2027-present Jonathan Terrell'
        },
        logo: '/images/favicon.svg',
        // siteTitle: 'DPUse',

        nav: buildTopBarNav(),

        outline: [2, 3], // Shows heading levels H2 and H3 in the right-side table of contents.

        // VitePress's own search, unchanged. The ingest script publishes the index it builds, and the app's library
        // searches that same index with these same options, so a search finds the same sections in both.
        search: { provider: 'local', options: { miniSearch: { searchOptions: KNOWLEDGE_BASE_SEARCH_INDEX_OPTIONS.searchOptions } } },

        sidebar: SITE_SIDEBAR,

        socialLinks: [{ icon: 'github', link: 'https://github.com/dpuse' }]
    }
});

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

// The top bar lists the plugin sections in one 'Plugins' menu, where the first of them stands in 'SITE_NAV'. 'SITE_NAV'
// stays a flat list, because the app's library is built from it and shows each plugin section as a section of its own.
function buildTopBarNav(): DefaultTheme.NavItem[] {
    const pluginItems = PLUGIN_SECTION_LINKS.flatMap((link) => SITE_NAV.filter((navItem) => navItem.link === link));
    const pluginsMenu: DefaultTheme.NavItem = { text: 'Plugins', items: pluginItems, activeMatch: `^(${PLUGIN_SECTION_LINKS.join('|')})` };
    return SITE_NAV.flatMap((navItem): DefaultTheme.NavItem[] => {
        if (!PLUGIN_SECTION_LINKS.includes(navItem.link)) return [navItem];
        return navItem.link === pluginItems[0]?.link ? [pluginsMenu] : [];
    });
}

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
