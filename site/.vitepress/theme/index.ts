// ── External Dependencies & Registrations
import mediumZoom, { type Zoom } from 'medium-zoom';
import { useRoute } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { type App, nextTick, onMounted, watch } from 'vue';

// ── Local (KB Site) Framework
import ConnectorHeader from './components/ConnectorHeader.vue';
import './custom.css';

export default {
    extends: DefaultTheme,
    enhanceApp({ app }: { app: App }) {
        app.component('ConnectorHeader', ConnectorHeader);
    },
    // Screenshots are shrunk to fit the page's text column, so a click or tap opens one full screen to read it. The
    // zoom is made once the page is in the browser, because the build renders pages where there is no document. Each
    // page change brings new images, so the zoom lets go of the old ones and takes the new ones.
    setup() {
        const route = useRoute();
        let zoom: Zoom | undefined;
        const attachZoom = (): void => {
            zoom?.detach();
            zoom?.attach('.vp-doc img');
        };
        onMounted(() => {
            zoom = mediumZoom({ background: 'var(--vp-c-bg)' });
            attachZoom();
        });
        watch(
            () => route.path,
            () => nextTick(attachZoom)
        );
    }
};
