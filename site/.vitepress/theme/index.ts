// ── External Dependencies & Registrations
import mediumZoom, { type Zoom } from 'medium-zoom';
import { useRoute } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { type App, nextTick, onMounted, watch } from 'vue';

// ── Local (KB Site) Framework
import BlogPostList from './components/BlogPostList.vue';
import ConnectorHeader from './components/ConnectorHeader.vue';
import WorkbenchDiagram from './components/WorkbenchDiagram.vue';
import './custom.css';
import '@site-theme.css'; // 'dpuse.css' or 'default.css', as 'SITE_THEME' in 'config.ts' chooses.

export default {
    extends: DefaultTheme,
    enhanceApp({ app }: { app: App }) {
        app.component('BlogPostList', BlogPostList);
        app.component('ConnectorHeader', ConnectorHeader);
        app.component('WorkbenchDiagram', WorkbenchDiagram);
    },
    // Screenshots are shrunk to fit the page's text column, so a click or tap opens one full screen to read it. Icons in
    // headings and diagrams are already their full size, so they don't open. The zoom is made once the page is in the
    // browser, because the build renders pages where there is no document. Each page change brings new images, so the
    // zoom lets go of the old ones and takes the new ones.
    setup() {
        const route = useRoute();
        let zoom: Zoom | undefined;
        const attachZoom = (): void => {
            zoom?.detach();
            zoom?.attach('.vp-doc img:not(.icon, .diagram img)');
        };
        onMounted(() => {
            zoom = mediumZoom({ background: 'var(--vp-c-bg)' });
            attachZoom();
            // The sidebar is a drawer that slides in and out below 60rem, and a fixed column from 60rem. When the window
            // is resized across 60rem it would slide across the page's lines, so 'dpuse.css' stills it for that moment.
            globalThis.matchMedia('(min-width: 60rem)').addEventListener('change', () => {
                document.documentElement.classList.add('dpuse-sidebar-still');
                requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('dpuse-sidebar-still')));
            });
        });
        watch(
            () => route.path,
            () => nextTick(attachZoom)
        );
    }
};
