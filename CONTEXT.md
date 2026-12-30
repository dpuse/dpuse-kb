# dpuse-kb — Project Context

## What this project is

`dpuse-kb` is the documentation source for DPUse and its app, the Workbench. It contains markdown files that are:

1. **Published with the site as static files** under `www.dpuse.app/kb/`, which the app's library reads
2. **Written to a Cloudflare Vectorize index** as passages, which the Assistant's chat searches
3. **Built into the public site** at [www.dpuse.app](https://www.dpuse.app), a VitePress site in `site/`

The markdown files in `docs/` are the source of truth. Connector pages in `docs/connectors/` are generated from the live connector list by `scripts/connectorsFetch.ts`.

---

## The three DPUse projects

| Project     | Role                                                              |
| ----------- | ----------------------------------------------------------------- |
| `dpuse-app` | Vue 3 frontend — the Workbench (Studio and Assistant)             |
| `dpuse-api` | Cloudflare Workers backend — API, auth, AI chat, RAG, D1          |
| `dpuse-kb`  | This project — documentation markdown files and ingestion scripts |

---

## Ingestion pipeline

```text
.md files in docs/, and in site/ for blog, context, cookbooks, presenters and tools
  → scripts/libraryWrite.ts, run by `npm run build` after the site is built
  → writes each doc into the built site as kb/doc/<slug>.md, prepared for the app's library
  → writes kb/nav.json, the library's contents, built from the site's navigation
  → writes kb/search-index.json, each page's title, headings and words, which the library searches in the browser

  → scripts/cloudflareVectorizeIngest.ts
  → splits each doc into passages at its sections (scripts/libraryPassages.ts)
  → embeds each passage with Workers AI and writes it to the Vectorize index 'dpuse-kb', which dpuse-api searches
  → deletes passages the library no longer has
```

The site serves the `kb/` files as static files, which cost nothing per request. `site/public/_headers` lets the app,
which is on another domain, fetch them.

A doc is the page as the app's library shows it: a Workbench diagram becomes the image captured of it, a tip
or warning box becomes a quote headed by its title, the site's other components are taken out, and every link and image has its full address on `www.dpuse.app`. The diagram images are
captured by `scripts/captureGuideDiagrams.ts` in dpuse-app, and are captured again when a diagram changes. `kb/nav.json` is a tree of groups and pages: one group for each section of the site's top navigation
(Guide, Connectors, Context and so on), holding that section's sidebar. Both come from `site/.vitepress/siteNavigation.ts`,
which the site's own nav and sidebars also read, so the app's library always mirrors the site. A page left out of a sidebar
is left out of the library. The Blog, Context, Cookbooks, Presenters and Tools pages are written in `site/`, not `docs/`,
so they are read from there. Their leading `# Title` is dropped, because the library shows the title above the
page, and the blog's post list becomes a plain list of links.

`npm run cloudflareVectorizeIngest` fills the index locally, with secrets from 1Password, and creates the index on its
first run. It needs `CLOUDFLARE_VECTORIZE_TOKEN` in `.env`: an API token with the Vectorize Edit and Workers AI Read
permissions. It is run by hand, not by a release. `npm run testVectorSearch -- "a question"` prints the passages a
question finds. dpuse-api embeds each question with the same model, named in `scripts/cloudflareVectorize.ts` and in
dpuse-api's `src/ai/knowledgeBase.ts`, so the two change together. Releases build the site, with the library's files, and deploy it from the `publish.yml` workflow, through the
`deploy` script.

---

## DPUse application architecture

The DPUse app is the **Workbench**. It gives users two ways to work with their data, the Studio and the Assistant, which share a common functional core, plus a session layer that underpins both. The Studio is a traditional app: menus, panels and routes. The Assistant's chat does the same work by conversation, through AI tools that run the same code as the Studio. The full description,
for developers, is in [docs/develop/app-architecture.md](docs/develop/app-architecture.md). User pages describe only what
the app does today, never the plans below.

### The Studio (left pane)

Four options. The first three are the workflow, numbered as steps 1 to 3 on the Studio home screen:

1. Establish Data Views
2. Contextualise Data
3. Explore Presentations

**Build Data Apps** (cookbook recipes, still a placeholder screen) supports the workflow. Connections are added in the
Select Connection step of Establish Data Views.

### The Assistant (right pane)

- **Chat** — an AI assistant that works with the user's data. Its tools are client tools: they run in the browser and
  call the same engine worker as the Studio (the preview tool sends the same `previewObject` request). Today they list
  and show connectors and connections, browse a connection's items, preview an item and tell the local time. They
  can't yet build or save a data view.
- **Library** — search and navigation over the knowledge base (this help) and the connectors, context models and data
  views. It supports work in both the Studio and the chat by showing beside either: beside the chat when the Assistant
  is at least 640px wide (otherwise a Chat/Library switch shows one at a time), and beside the Studio when the screen
  is wide enough for both sections.

**Aim, not yet true:** the chat's tools cover everything the Studio does, so anything a user can do in the Studio they
can also do through the chat. User pages describe only the tools the chat has today.

### Settings (shared foundation)

The round button in the bottom-left corner opens the **Settings** menu. It holds sign-in, registration, sign-out,
appearance and language, and opens three dialogs: **Manage account**, **Manage data** and **Manage Plugins** (contexts,
connectors, presenters, cookbooks and tools). Not part of the Studio or the Assistant. Signing in is optional: data
views are kept in the browser, in one store shared by signed-in and signed-out use.

### Open questions (document with placeholders, do not resolve prematurely)

- Where does **knowledge management** belong — a Studio configuration concern, the Assistant, or a future AI-tooled area?

---

## Plugin system

DPUse is extended through dynamically loaded **plugins**. Four types, each listed in Manage Plugins:

| Plugin type   | Purpose                                                                                |
| ------------- | -------------------------------------------------------------------------------------- |
| **Connector** | Enables communication with a vendor product as a data source. Functions like a driver. |
| **Presenter** | Holds the ready-made presentations shown in Explore Presentations                      |
| **Cookbook**  | Holds recipes for building data apps with other tools                                  |
| **Tool**      | Does a specialist job, such as parsing a file, decoding text or drawing a chart        |

Custom plugin development is a planned future capability.

### Connectors, vendors, products

- **Vendor** — an organisation providing data products (e.g. Dropbox, Google, Microsoft)
- **Product** — a specific service by a vendor (e.g. Google Drive, Microsoft OneDrive)
- **Connector plugin** — one per product; implements the protocol/auth for that product (driver model)
- **Connection** — stored config (credentials, account identifiers) used by the plugin to open a live channel
    - Authenticated connectors: multiple connections per plugin (one per account)
    - Unauthenticated connectors (e.g. Application Emulator, File Store Emulator): exactly one connection per plugin, no credentials required

---

## Documentation structure

```text
docs/
├── getting-started/
│   ├── what-is-dpuse.md
│   ├── find-your-way-around.md
│   ├── quick-start.md
│   └── account-setup.md
├── studio/
│   ├── overview.md
│   ├── establish-data-views/
│   │   ├── index.md
│   │   ├── manage-data-views.md
│   │   ├── select-connection.md
│   │   ├── select-item.md
│   │   ├── reading-a-file.md
│   │   ├── file-encoding.md
│   │   ├── choose-a-table.md
│   │   ├── audit-an-item.md
│   │   ├── check-column-types.md
│   │   ├── explore-data.md
│   │   ├── column-details.md
│   │   ├── file-formats.md
│   │   └── data-types.md
│   ├── assemble-dimensions/
│   ├── contextualise-data/
│   ├── explore-presentations/
│   └── build-data-apps/
├── manage-configs/
│   ├── overview.md
│   ├── connectors.md
│   ├── connections.md
│   └── contexts.md
├── knowledge-pane/
│   ├── overview.md
│   ├── chat.md
│   └── library.md
├── develop/                  ← published as its own section, not under the guide
│   ├── app-architecture.md
│   ├── building-connectors.md ← stub
│   ├── connector-plugin.md   ← stub
│   └── presenter-plugin.md   ← stub
├── account/
│   ├── authentication.md
│   ├── subscription.md
│   └── tokens-and-access.md
├── api/
│   ├── overview.md
│   ├── authentication.md
│   ├── endpoints/
│   └── websockets.md
└── concepts/
    ├── data-positioning.md
    ├── connectors-vs-connections.md
    ├── entities-and-events.md
    ├── plugins.md
    └── glossary.md
```

---

## Files written so far

- `docs/getting-started/what-is-dpuse.md`
- `docs/getting-started/find-your-way-around.md`
- `docs/getting-started/quick-start.md`
- `docs/getting-started/account-setup.md`
- `docs/studio/establish-data-views/index.md`
- `docs/studio/establish-data-views/manage-data-views.md`
- `docs/studio/establish-data-views/select-connection.md`
- `docs/studio/establish-data-views/select-item.md`
- `docs/studio/establish-data-views/reading-a-file.md`
- `docs/studio/establish-data-views/file-encoding.md`
- `docs/studio/establish-data-views/choose-a-table.md`
- `docs/studio/establish-data-views/audit-an-item.md`
- `docs/studio/establish-data-views/check-column-types.md`
- `docs/studio/establish-data-views/explore-data.md`
- `docs/studio/establish-data-views/column-details.md`
- `docs/studio/establish-data-views/file-formats.md`
- `docs/studio/establish-data-views/data-types.md`
- `docs/concepts/data-positioning.md`
- `docs/concepts/connectors-vs-connections.md`
- `docs/concepts/entities-and-events.md`
- `docs/concepts/plugins.md`
- `docs/concepts/glossary.md`
- `docs/develop/app-architecture.md`
- `docs/develop/building-connectors.md` (stub)
- `docs/develop/connector-plugin.md` (stub)
- `docs/develop/presenter-plugin.md` (stub)

---

## Phased build plan

| Phase | Content                            | Status      |
| ----- | ---------------------------------- | ----------- |
| 1     | Concepts + Getting Started         | Done        |
| 2     | Studio user guides (one per stage) | In progress |
| 3     | Account + Manage Plugins           | Not started |
| 4     | API reference                      | Not started |
| 5     | Ingest script (Vectorize)          | Done        |

---

## Writing guidelines

Each `.md` file uses this frontmatter:

```yaml
---
title:
section:
tags: []
audience: user | developer | admin
---
```

**Style rules:**

- Second person ("you"), active voice
- Describe _what things are_ not _where to click_ — avoids churn as the UI evolves
- Each file covers one topic and is self-contained (important for RAG chunk quality)
- Split at headings — each H2 section should be semantically focused
- No jargon without definition; link to glossary on first use of a key term
- Cross-link related docs with relative markdown links
- Use `> **Open question:**` blockquotes for unresolved architectural decisions — do not resolve them prematurely

**Early-stage strategy:** The project is in active development. Write concepts and overviews at a level of abstraction that is stable. Step-by-step UI guides are the most churn-prone — write those only once a feature stabilises, or write them abstractly and add specifics in a revision pass.

---

## Key DPUse concepts (vocabulary)

| Term                | Definition                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| Data Positioning    | Moving raw data from source systems through Source → Transform → Visualise layers                    |
| Plugin              | A dynamically loaded module that extends DPUse capabilities at runtime                               |
| Connector plugin    | A plugin that functions as a driver for a specific vendor product                                    |
| Connection          | Stored config (credentials, account identifiers) used by a connector plugin to open a live channel   |
| Vendor              | An organisation providing data products (e.g. Dropbox, Google, Microsoft)                            |
| Product             | A specific data service from a vendor (e.g. Google Drive, Microsoft OneDrive)                        |
| Data View           | A scoped selection of data from a connection                                                         |
| Entity              | A curated business-entity model built from data views                                                |
| Event / Event Query | A time-based occurrence captured from data, linked to entities                                       |
| Presentation        | A structured space for exploring and documenting data                                                |
| Data App            | A packaged application built on top of data models                                                   |
| Workbench           | The DPUse app: two ways to work with data, the Studio and the Assistant                              |
| Studio              | The left-hand section of the Workbench: work with data through screens, menus and panels             |
| Assistant           | The right-hand section of the Workbench: work with data through AI chat; built-in help and resources |
| RAG                 | Retrieval-Augmented Generation — how the AI chat grounds answers in KB content                       |
| Tool (AI)           | A structured capability the AI chat can invoke — the AI-surface equivalent of a UI action            |
