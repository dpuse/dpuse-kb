// ── External Dependencies & Registrations
import type { DefaultTheme } from 'vitepress';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

// The guide follows the app: the studio's options in the order a user works through them, then the assistant and the
// Workspace menu, which also opens the plugins. Groups with no pages yet are kept so the outline stays visible. The
// list has its own file because the ingest script builds the contents of the app's library from it, so the site and
// the app list the guide's pages in one order.
export const GUIDE_SIDEBAR: DefaultTheme.SidebarItem[] = [
    {
        text: 'Get Started',
        items: [
            { text: 'About DPUse', link: '/guide/getting-started/what-is-dpuse' },
            { text: 'Find Your Way Around', link: '/guide/getting-started/find-your-way-around' },
            { text: 'Quick Start Tutorial', link: '/guide/getting-started/quick-start' },
            { text: 'Set Up Your Optional Account', link: '/guide/getting-started/account-setup' }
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
                            { text: 'File Reading Settings', link: '/guide/studio/establish-data-views/reading-settings' },
                            { text: 'Data Types', link: '/guide/studio/establish-data-views/data-types' }
                        ]
                    }
                ]
            },
            { text: '<span class="sidebar-option-icon is-contextualise-data"></span>Contextualise Data', items: [] },
            { text: '<span class="sidebar-option-icon is-explore-presentations"></span>Explore Presentations', items: [] },
            { text: '<span class="sidebar-option-icon is-build-data-apps"></span>Build Data Apps', items: [] }
        ]
    },
    { text: 'Use the Assistant', items: [] },
    {
        text: 'Manage Your Account and Settings',
        items: [
            { text: 'General Settings', link: '/guide/settings/general-settings' },
            { text: 'Manage Your Account', link: '/guide/settings/manage-account' },
            { text: 'Manage Your Data', link: '/guide/settings/manage-data' },
            { text: 'Data Privacy and Security', link: '/guide/concepts/data-privacy-security' },
            { text: '<span class="sidebar-option-icon is-manage-plugins"></span>Manage Your Plugins', link: '/guide/settings/manage-plugins' },
            { text: 'About DPUse', link: '/guide/settings/about-dpuse' }
        ]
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
];
