<script setup lang="ts">
// Draws a part of the Workbench at the app's own sizes, with the app's own icons, so a guide page can show where a
// control is without a screenshot. A corner fades out on its open sides, so it reads as part of a larger screen.

// ── External Dependencies & Registrations
import { computed } from 'vue';

// ── Local (KB Site) Framework
import assistantButtonImageURL from '../../../../docs/getting-started/images/assistant-button.svg';
import libraryButtonImageURL from '../../../../docs/getting-started/images/library-button.svg';
import studioButtonImageURL from '../../../../docs/getting-started/images/studio-button.svg';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

type Scene =
    'assistant-button' | 'assistant-narrow' | 'library-button' | 'library-narrow' | 'option-bar-narrow' | 'sections-wide' | 'session-button' | 'studio-button' | 'studio-narrow';

type Highlight = 'assistantButton' | 'libraryButton' | 'sessionButton' | 'studioButton';

interface SceneConfig {
    frame: 'bottomLeft' | 'phone' | 'topLeft' | 'topRight' | 'wide';
    height: number;
    highlights: Highlight[];
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const SCENE_CONFIGS: Record<Scene, SceneConfig> = {
    'studio-button': { frame: 'topLeft', height: 200, highlights: ['studioButton'] },
    'option-bar-narrow': { frame: 'phone', height: 200, highlights: ['studioButton'] },
    'assistant-button': { frame: 'topRight', height: 110, highlights: ['assistantButton'] },
    'library-button': { frame: 'topRight', height: 110, highlights: ['libraryButton'] },
    'sections-wide': { frame: 'wide', height: 170, highlights: ['studioButton', 'assistantButton', 'libraryButton'] },
    'assistant-narrow': { frame: 'phone', height: 170, highlights: ['studioButton'] },
    'studio-narrow': { frame: 'phone', height: 170, highlights: ['assistantButton'] },
    'library-narrow': { frame: 'phone', height: 170, highlights: ['libraryButton'] },
    'session-button': { frame: 'bottomLeft', height: 190, highlights: ['sessionButton'] }
};

// The option bar's icons, as 'useStudioOptions' and 'StudioHomeIcon' in the app draw them, from the home screen down.
const OPTION_ICONS = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.62 2.09 20.76 19.54" fill="none" stroke="#71717a" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="2.37 1.38 20.25 21.26" fill="none" stroke="#5686d6" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 15 21.84"/><path d="M21 5V8"/><path d="M21 12L18 17H22L19 22"/><path d="M3 12A9 3 0 0 0 14.59 14.87"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.38 1.38 21.25 21.25" fill="none" stroke="#bc904d" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.58 2.59 20.83 19.04" fill="none" stroke="#488f86" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="1.38 1.38 21.25 21.25" fill="none" stroke="#488f86" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/></svg>'
].map((svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`);

// ── Options, Props, Slots & Emits ────────────────────────────────────────────────────────────────────────────────────

const { description, scene } = defineProps<{ description: string; scene: Scene }>(); // The description is read by screen readers, and by the AI chat, which sees the page's markdown.

// ── Derived State ────────────────────────────────────────────────────────────────────────────────────────────────────

const sceneConfig = computed(() => SCENE_CONFIGS[scene]);
const isNarrow = computed(() => sceneConfig.value.frame === 'phone');

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function isHighlighted(highlight: Highlight): boolean {
    return sceneConfig.value.highlights.includes(highlight);
}
</script>

<template>
    <div :aria-label="description" class="diagram" :class="`is-${sceneConfig.frame}`" role="img" :style="{ height: `${sceneConfig.height}px` }">
        <!-- Studio Pane ─ Beside the Assistant in the wide scene, and alone on a phone unless the Assistant is showing. -->
        <div v-if="scene !== 'assistant-narrow' && sceneConfig.frame !== 'topRight'" class="pane" :class="{ 'has-option-bar': !isNarrow }">
            <div v-if="!isNarrow" class="option-bar">
                <!-- The bottom-left corner shows the foot of the bar, below its options. -->
                <template v-if="sceneConfig.frame !== 'bottomLeft'">
                    <span v-for="(iconURL, index) in OPTION_ICONS" :key="index" class="option" :class="{ 'is-selected': index === 0 }"><img alt="" :src="iconURL" /></span>
                </template>
            </div>
            <template v-if="sceneConfig.frame !== 'bottomLeft'">
                <div class="header" :class="{ 'is-centred': isNarrow }">Studio</div>
                <div class="content">
                    <span class="line is-heading" />
                    <span class="line" />
                    <span class="line is-short" />
                </div>
            </template>
        </div>

        <!-- Assistant Pane ─ Beside the Studio in the wide scene, and alone in its own corner and on a phone. -->
        <div v-if="scene === 'assistant-narrow' || scene === 'sections-wide' || scene === 'assistant-button'" class="pane">
            <div class="header" :class="{ 'is-centred': isNarrow }">Assistant</div>
            <div class="content">
                <span class="line is-heading" />
                <span class="line" />
                <span class="line is-short" />
            </div>
        </div>

        <!-- Library Pane ─ A narrower panel on the right in the wide scene, and alone in its own corner. -->
        <div v-if="scene === 'sections-wide' || scene === 'library-button'" class="pane" :class="{ 'is-side-panel': scene === 'sections-wide' }">
            <div class="header">Library</div>
            <div class="content">
                <span class="line is-heading" />
                <span class="line" />
                <span class="line is-short" />
            </div>
        </div>

        <!-- Option Bar Overlay ─ On a phone the option bar opens over the Studio, which dims behind it. -->
        <template v-if="scene === 'option-bar-narrow'">
            <span class="scrim" />
            <div class="option-bar is-overlay">
                <span v-for="(iconURL, index) in OPTION_ICONS" :key="index" class="option" :class="{ 'is-selected': index === 0 }"><img alt="" :src="iconURL" /></span>
            </div>
        </template>

        <!-- Buttons ─ Fixed in the app's corners, over the panes. -->
        <span v-if="sceneConfig.frame !== 'topRight' && sceneConfig.frame !== 'bottomLeft'" class="button is-studio" :class="{ 'is-highlighted': isHighlighted('studioButton') }">
            <img alt="" class="is-studio-logo" :src="studioButtonImageURL" />
        </span>
        <span
            v-if="sceneConfig.frame !== 'topLeft' && sceneConfig.frame !== 'bottomLeft'"
            class="button is-assistant"
            :class="{ 'is-highlighted': isHighlighted('assistantButton'), 'is-dimmed': scene === 'option-bar-narrow' }"
        >
            <img alt="" class="is-assistant-logo" :src="assistantButtonImageURL" />
        </span>
        <span
            v-if="sceneConfig.frame !== 'topLeft' && sceneConfig.frame !== 'bottomLeft'"
            class="button is-library"
            :class="{ 'is-highlighted': isHighlighted('libraryButton'), 'is-dimmed': scene === 'option-bar-narrow' }"
        >
            <img alt="" class="is-library-logo" :src="libraryButtonImageURL" />
        </span>
        <span v-if="sceneConfig.frame === 'bottomLeft'" class="button is-session" :class="{ 'is-highlighted': isHighlighted('sessionButton') }">
            <svg viewBox="3.75 1.5 16.5 21">
                <path
                    clip-rule="evenodd"
                    d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                    fill-rule="evenodd"
                />
            </svg>
        </span>
    </div>
</template>

<style scoped>
/* ── Frame ─ Each corner fades out on the sides that open onto the rest of the screen. */
.diagram {
    --highlight: #bc4c00; /* The outline the guide's screenshots used. */
    --selected-fill: rgb(0 0 0 / 10%);
    --session-border: #e4e4e7;
    --scrim: color-mix(in srgb, #e4e4e7 75%, transparent);

    background-color: var(--vp-c-bg);
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    display: flex;
    margin: 16px 0;
    overflow: hidden;
    position: relative;

    &.is-topLeft,
    &.is-bottomLeft,
    &.is-topRight {
        max-width: 420px;
    }

    &.is-topLeft {
        mask-image: linear-gradient(to right, #000 60%, transparent), linear-gradient(to bottom, #000 60%, transparent);
        mask-composite: intersect;
    }

    &.is-topRight {
        mask-image: linear-gradient(to left, #000 60%, transparent), linear-gradient(to bottom, #000 60%, transparent);
        mask-composite: intersect;
    }

    &.is-bottomLeft {
        mask-image: linear-gradient(to right, #000 50%, transparent), linear-gradient(to top, #000 60%, transparent);
        mask-composite: intersect;
    }

    &.is-wide,
    &.is-phone {
        mask-image: linear-gradient(to bottom, #000 60%, transparent);
    }

    &.is-phone {
        max-width: 390px;
    }
}

.dark .diagram {
    --selected-fill: rgb(255 255 255 / 12%);
    --session-border: #a1a1aa;
    --scrim: color-mix(in srgb, black 60%, transparent);
}

/* ── Panes */
.pane {
    display: grid;
    flex: 1;
    grid-template-rows: 54px 1fr;
    min-width: 0;

    & + & {
        border-left: 1px solid var(--vp-c-divider);
    }

    &.has-option-bar {
        grid-template-columns: 61px 1fr;
    }

    &.is-side-panel {
        flex: none;
        width: 30%;
    }
}

.header {
    align-items: center;
    border-bottom: 1px solid var(--vp-c-divider);
    color: var(--vp-c-text-1);
    display: flex;
    font-size: 18px;
    padding: 0 20px;

    &.is-centred {
        justify-content: center;
    }
}

.content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px;

    > .line {
        background-color: var(--vp-c-default-soft);
        border-radius: 4px;
        height: 10px;

        &.is-heading {
            height: 16px;
            margin-bottom: 4px;
            width: 40%;
        }

        &.is-short {
            width: 70%;
        }
    }
}

/* ── Option Bar ─ Its options start under the line that meets the header, as in the app. */
.option-bar {
    background-color: var(--vp-c-bg);
    border-right: 1px solid var(--vp-c-divider);
    display: flex;
    flex-direction: column;
    gap: 8px;
    grid-row: 1 / 3;
    padding: 0 8px;

    &::before {
        border-bottom: 1px solid var(--vp-c-divider);
        content: '';
        flex: none;
        height: 54px;
        margin: 0 -8px;
    }

    &.is-overlay {
        bottom: 0;
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 10%);
        left: 0;
        position: absolute;
        top: 0;
        width: 61px;
    }

    > .option {
        align-items: center;
        border-radius: 4px;
        display: flex;
        flex: none;
        height: 40px;
        justify-content: center;

        &.is-selected {
            background-color: var(--selected-fill);
        }

        > img {
            height: 22px;
            width: 22px;
        }
    }
}

.diagram.is-bottomLeft .option-bar::before {
    display: none;
}

.scrim {
    background-color: var(--scrim);
    inset: 0;
    position: absolute;
}

/* ── Buttons ─ 40px circles, 7px from the top and 10px from the side, as in the app. The Assistant's is one button and a
   4px gap in from the corner, which holds the Library's. */
.button {
    align-items: center;
    border-radius: 50%;
    display: flex;
    height: 40px;
    justify-content: center;
    position: absolute;
    width: 40px;

    &.is-studio {
        left: 10px;
        top: 7px;
    }

    &.is-assistant {
        right: 54px;
        top: 7px;
    }

    &.is-library {
        right: 10px;
        top: 7px;
    }

    &.is-session {
        align-items: flex-end;
        background-color: var(--vp-c-bg);
        border: 1px solid var(--session-border);
        bottom: 48px;
        left: 10px;
        overflow: hidden;

        > svg {
            fill: var(--vp-c-text-2);
            height: 30px;
        }
    }

    &.is-dimmed {
        opacity: 0.25;
    }

    > .is-assistant-logo,
    > .is-library-logo,
    > .is-studio-logo {
        height: 22px;
        width: 22px;
    }
}

.is-highlighted:is(.button, .option) {
    outline: 2px solid var(--highlight);
    outline-offset: 2px;
}
</style>
