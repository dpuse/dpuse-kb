<script setup lang="ts">
// Takes the place of VitePress's light and dark switch in the DPUse look, with System as a third choice. VitePress's
// switch follows the system only until it's first pressed, and then can't go back. The choice is kept under VitePress's
// own key, which VitePress reads to apply it, so this control only stores it and tells VitePress it has changed.

// ── External Dependencies & Registrations
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

type AppearanceId = 'auto' | 'dark' | 'light';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const APPEARANCE_STORAGE_KEY = 'vitepress-theme-appearance'; // VitePress's own key, which its script reads before the page shows.

// Lucide's monitor, sun and moon icons.
const APPEARANCE_OPTIONS: { id: AppearanceId; label: string; paths: string[] }[] = [
    {
        id: 'auto',
        label: 'System',
        paths: ['M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z', 'M8 21h8', 'M12 17v4']
    },
    {
        id: 'light',
        label: 'Light',
        paths: [
            'M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
            'M12 2v2',
            'M12 20v2',
            'm4.93 4.93 1.41 1.41',
            'm17.66 17.66 1.41 1.41',
            'M2 12h2',
            'M20 12h2',
            'm6.34 17.66-1.41 1.41',
            'm19.07 4.93-1.41 1.41'
        ]
    },
    { id: 'dark', label: 'Dark', paths: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'] }
];

// ── State ────────────────────────────────────────────────────────────────────────────────────────────────────────────

const optionElements = useTemplateRef<HTMLButtonElement[]>('option');
const selectedAppearanceId = ref<AppearanceId>('auto'); // Read once the page is in the browser, because the build has no storage.

// ── Side Effects ─────────────────────────────────────────────────────────────────────────────────────────────────────

// The switch shows in the navigation bar and in the menus, and the choice can change in another tab, so each copy
// follows the stored choice.
onMounted(() => {
    syncSelectedAppearance();
    globalThis.addEventListener('storage', syncSelectedAppearance);
});

onBeforeUnmount(() => globalThis.removeEventListener('storage', syncSelectedAppearance));

// ── Event Handlers ───────────────────────────────────────────────────────────────────────────────────────────────────

// VitePress keeps the choice through VueUse, which hears a 'storage' event for changes made in other tabs. The same
// event, sent in this tab, makes it apply the new choice at once.
function handleSelectAppearance(appearanceId: AppearanceId): void {
    const oldValue = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    localStorage.setItem(APPEARANCE_STORAGE_KEY, appearanceId);
    globalThis.dispatchEvent(new StorageEvent('storage', { key: APPEARANCE_STORAGE_KEY, newValue: appearanceId, oldValue, storageArea: localStorage }));
}

// The arrow keys move the choice along the group, as in any radio group, and wrap at its ends.
function handleMoveAppearance(event: KeyboardEvent, index: number): void {
    const step = { ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const nextIndex = (index + step + APPEARANCE_OPTIONS.length) % APPEARANCE_OPTIONS.length;
    handleSelectAppearance(APPEARANCE_OPTIONS[nextIndex]!.id);
    optionElements.value?.[nextIndex]?.focus();
}

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function syncSelectedAppearance(): void {
    const storedValue = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    selectedAppearanceId.value = storedValue === 'dark' || storedValue === 'light' ? storedValue : 'auto';
}
</script>

<template>
    <div class="appearance-switch" role="radiogroup" aria-label="Appearance">
        <button
            v-for="(option, index) in APPEARANCE_OPTIONS"
            :key="option.id"
            ref="option"
            type="button"
            role="radio"
            class="appearance-option"
            :aria-checked="option.id === selectedAppearanceId"
            :aria-label="option.label"
            :tabindex="option.id === selectedAppearanceId ? 0 : -1"
            :title="option.label"
            @click="handleSelectAppearance(option.id)"
            @keydown="handleMoveAppearance($event, index)"
        >
            <svg
                class="appearance-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path v-for="path in option.paths" :key="path" :d="path" />
            </svg>
        </button>
    </div>
</template>

<style scoped>
/* The app's segmented control: a bordered group with a line between its segments, so the icons read as one choice. The
   group has no fill of its own. The chosen segment takes a tint of the brand colour and its icon the brand colour
   itself. Its height and border match the search button beside it in the navigation bar ('dpuse.css'). */
.appearance-switch {
    display: inline-flex;
    flex-shrink: 0;
    height: 2.25rem;
    overflow: hidden;
    border: 1px solid var(--vp-c-divider);
    border-radius: 0.5rem;
}

.appearance-option {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.125rem;
    height: 100%;
    color: var(--vp-c-text-2);
    transition:
        color 0.25s,
        background-color 0.25s;

    & + & {
        border-left: 1px solid var(--vp-c-divider);
    }

    /* Grey, as every other control's hover is, so it is never taken for the chosen segment. */
    &:hover {
        color: var(--vp-c-text-1);
        background-color: var(--dpuse-hover);
    }

    &[aria-checked='true'] {
        color: var(--vp-c-brand-1);
        background-color: color-mix(in srgb, var(--vp-c-brand-1) 16%, transparent);
    }

    &[aria-checked='true']:hover {
        background-color: color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent);
    }

    &:focus-visible {
        outline-offset: -2px; /* Inside the segment, because the group clips an outside ring. */
    }
}

.appearance-icon {
    width: 1.125rem;
    height: 1.125rem;
}
</style>
