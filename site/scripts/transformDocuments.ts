import fs from 'node:fs';
import path from 'node:path';

const SOURCE_DIRECTORY = path.resolve(import.meta.dirname, '../../docs');
const GUIDE_DIRECTORY = path.resolve(import.meta.dirname, '../guide');
const SITE_DIRECTORY = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIRECTORY = path.join(SITE_DIRECTORY, 'public');
const IMAGE_EXTENSIONS = new Set(['.gif', '.jpg', '.jpeg', '.png', '.svg', '.webp']);

function copyDirectory(sourceDirectory: string, destinationDirectory: string, excludedNames: string[] = []) {
    fs.mkdirSync(destinationDirectory, { recursive: true });
    const entries = fs.readdirSync(sourceDirectory, { withFileTypes: true });
    for (const entry of entries) {
        if (excludedNames.includes(entry.name)) continue;
        const sourcePath = path.join(sourceDirectory, entry.name);
        const destinationPath = path.join(destinationDirectory, entry.name);
        if (entry.isDirectory()) {
            copyDirectory(sourcePath, destinationPath);
        } else if (entry.name.endsWith('.md')) {
            const content = fs.readFileSync(sourcePath, 'utf-8');
            fs.writeFileSync(destinationPath, transform(content));
        } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
            fs.copyFileSync(sourcePath, destinationPath); // Pages link their screenshots by a relative path, so each image goes where its page goes.
            // The build renames each image a page uses, so the site also serves a copy under the image's own name, at
            // the address the app's library loads it from.
            const publicPath = path.join(PUBLIC_DIRECTORY, path.relative(SITE_DIRECTORY, destinationPath));
            fs.mkdirSync(path.dirname(publicPath), { recursive: true });
            fs.copyFileSync(sourcePath, publicPath);
        }
    }
}

// VitePress uses the front matter's 'title' only for the browser tab, so the page gets it as its heading here. The
// pages leave the heading out because the app's library panel already shows the title above them. A page with its
// own heading, or a 'ConnectorHeader' that shows the title, is left as it is.
function transform(content: string): string {
    const fields = extractFrontmatter(content);
    const frontmatterMatch = /^---\n[\s\S]*?\n---\n/.exec(content);
    if (frontmatterMatch == null || !Object.hasOwn(fields, 'title') || /^(?:# |<ConnectorHeader)/m.test(content)) return content;
    const frontmatter = frontmatterMatch[0];
    return `${frontmatter}\n# ${fields['title']}\n${content.slice(frontmatter.length)}`;
}

function extractFrontmatter(content: string): Record<string, string> {
    const match = /^---\n([\s\S]*?)\n---/.exec(content);
    if (!match) return {};
    return Object.fromEntries(
        match[1].split('\n').flatMap((line) => {
            const [key, ...rest] = line.split(':');
            return key && rest.length > 0 ? [[key.trim(), rest.join(':').trim()]] : [];
        })
    );
}

// The guide's index lists the pages the sidebar shows, in the sidebar's order, under their sections. Pages left out of
// the sidebar, such as work in progress, are left out of the index too.
function generateIndex(destinationDirectory: string): void {
    const configText = fs.readFileSync(path.resolve(import.meta.dirname, '../.vitepress/guideSidebar.ts'), 'utf-8');
    const sidebarLinks = configText
        .matchAll(/link: '\/guide\/(?<link>[^']+)'/g)
        .map((match) => {
            const link = match.groups?.['link'] ?? '';
            return link.endsWith('/') ? `${link}index` : link;
        })
        .toArray();
    const sections = new Map<string, { title: string; link: string }[]>();
    for (const link of sidebarLinks) {
        const filePath = path.join(destinationDirectory, `${link}.md`);
        if (!fs.existsSync(filePath)) continue;
        const fields = extractFrontmatter(fs.readFileSync(filePath, 'utf-8'));
        const section = fields['section'] ?? 'Other';
        const items = sections.get(section) ?? [];
        items.push({ title: fields['title'] ?? path.basename(link), link: link.replace(/\/index$/, '/') });
        sections.set(section, items);
    }

    const lines = ['# Guide', ''];
    for (const [section, items] of sections) {
        lines.push(`## ${section}`, '');
        for (const { title, link } of items) lines.push(`- [${title}](${link})`);
        lines.push('');
    }
    fs.writeFileSync(path.join(destinationDirectory, 'index.md'), lines.join('\n'));
}

fs.rmSync(GUIDE_DIRECTORY, { recursive: true, force: true });
fs.rmSync(path.join(PUBLIC_DIRECTORY, 'guide'), { recursive: true, force: true });
copyDirectory(SOURCE_DIRECTORY, GUIDE_DIRECTORY, ['connectors', 'develop']); // connectors/ has its own pipeline below
console.log(`Transformed docs from ${SOURCE_DIRECTORY} → ${GUIDE_DIRECTORY}`);

// Pages for developers get their own top-level section, so the guide holds only pages for users.
const DEVELOP_SOURCE_DIRECTORY = path.join(SOURCE_DIRECTORY, 'develop');
const DEVELOP_DIRECTORY = path.resolve(import.meta.dirname, '../develop');
fs.rmSync(DEVELOP_DIRECTORY, { recursive: true, force: true });
fs.rmSync(path.join(PUBLIC_DIRECTORY, 'develop'), { recursive: true, force: true });
copyDirectory(DEVELOP_SOURCE_DIRECTORY, DEVELOP_DIRECTORY);
console.log(`Transformed docs from ${DEVELOP_SOURCE_DIRECTORY} → ${DEVELOP_DIRECTORY}`);

generateIndex(GUIDE_DIRECTORY);
console.log(`Generated guide/index.md`);

const CONNECTORS_SRC = path.resolve(import.meta.dirname, '../../docs/connectors');
const CONNECTORS_DEST = path.resolve(import.meta.dirname, '../connectors');

const CONNECTOR_CATEGORY_LABELS: Record<string, string> = {
    application: 'Application',
    curatedDataset: 'Curated Dataset',
    database: 'Database',
    fileStore: 'File Store'
};

const CONNECTOR_CATEGORY_SLUGS: Record<string, string> = {
    application: 'application',
    curatedDataset: 'curated-dataset',
    database: 'database',
    fileStore: 'file-store'
};

if (fs.existsSync(CONNECTORS_SRC)) {
    fs.rmSync(CONNECTORS_DEST, { recursive: true, force: true });
    copyDirectory(CONNECTORS_SRC, CONNECTORS_DEST);
    console.log(`Transformed connectors from ${CONNECTORS_SRC} → ${CONNECTORS_DEST}`);
}

generateConnectorCategories();
console.log(`Generated connector category pages`);

generateConnectorsIndex();
console.log(`Generated connectors index`);

generateContextAreas();
console.log(`Generated context area pages`);

// ── Connectors Index ──────────────────────────────────────────────────────

function generateConnectorsIndex(): void {
    if (!fs.existsSync(CONNECTORS_DEST)) return;

    const connectors: { title: string; file: string; category: string }[] = [];

    for (const f of fs.readdirSync(CONNECTORS_DEST)) {
        if (f === 'index.md' || !f.endsWith('.md')) continue;
        const content = fs.readFileSync(path.join(CONNECTORS_DEST, f), 'utf-8');
        const fm = extractFrontmatter(content);
        const categoryId = fm['category'] ?? '';
        connectors.push({
            title: fm['title'] ?? f.replace('.md', ''),
            file: f.replace('.md', ''),
            category: CONNECTOR_CATEGORY_LABELS[categoryId] ?? categoryId
        });
    }

    connectors.sort((a, b) => a.title.localeCompare(b.title));

    const intro = fs.readFileSync(path.join(CONNECTORS_SRC, 'index.md'), 'utf-8');
    const introBody = intro.replace(/^---[\s\S]*?---\n/, '').trimStart();

    const lines = [
        `---`,
        `title: Connectors`,
        `section: connectors`,
        `---`,
        ``,
        `# Connectors`,
        ``,
        introBody.trimEnd(),
        ``,
        `## All Connectors`,
        ``,
        `| Connector | Category |`,
        `| --------- | -------- |`,
        ...connectors.map((c) => `| [${c.title}](/connectors/${c.file}) | ${c.category} |`),
        ``
    ];

    fs.writeFileSync(path.join(CONNECTORS_DEST, 'index.md'), lines.join('\n'));
}

// ── Connector Categories ──────────────────────────────────────────────────

function generateConnectorCategories(): void {
    if (!fs.existsSync(CONNECTORS_DEST)) return;

    const groups = new Map<string, { title: string; file: string; description: string }[]>();

    for (const f of fs.readdirSync(CONNECTORS_DEST)) {
        if (f === 'index.md' || !f.endsWith('.md')) continue;
        const content = fs.readFileSync(path.join(CONNECTORS_DEST, f), 'utf-8');
        const fm = extractFrontmatter(content);
        const categoryId = fm['category'] ?? '';
        if (!categoryId || !Object.hasOwn(CONNECTOR_CATEGORY_SLUGS, categoryId)) continue;

        const body = content.slice(content.indexOf('---', 3) + 3);
        const description =
            body
                .split(/\n{2,}/)
                .map((p) => p.trim())
                .find((p) => p && !p.startsWith('#') && !p.startsWith('<') && !p.startsWith('|')) ?? '';

        const items = groups.get(categoryId) ?? [];
        items.push({ title: fm['title'] ?? f.replace('.md', ''), file: f.replace('.md', ''), description });
        groups.set(categoryId, items);
    }

    for (const [categoryId, connectors] of groups) {
        const label = CONNECTOR_CATEGORY_LABELS[categoryId] ?? categoryId;
        const slug = CONNECTOR_CATEGORY_SLUGS[categoryId];
        const categoryDirectory = path.join(CONNECTORS_DEST, slug);
        fs.mkdirSync(categoryDirectory, { recursive: true });

        connectors.sort((a, b) => a.title.localeCompare(b.title));

        const lines = [
            `---`,
            `title: ${label} Connectors`,
            `section: connectors`,
            `---`,
            ``,
            `# ${label} Connectors`,
            ``,
            ...connectors.map((c) => {
                const descriptionSuffix = c.description ? ` — ${c.description}` : '';
                return `- [${c.title}](/connectors/${c.file})${descriptionSuffix}`;
            }),
            ``
        ];

        fs.writeFileSync(path.join(categoryDirectory, 'index.md'), lines.join('\n'));
    }
}

// ── Context Areas ─────────────────────────────────────────────────────────────

interface ContextModel {
    id: string;
    label: string;
    description: string;
}

interface ContextArea {
    id: string;
    label: string;
    description: string;
    models: ContextModel[];
}

function generateContextAreas(): void {
    const jsonPath = path.resolve(import.meta.dirname, 'defaultContext.json');
    if (!fs.existsSync(jsonPath)) return;

    const { areas } = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as { areas: ContextArea[] };
    const contextDirectory = path.resolve(import.meta.dirname, '../contexts');
    fs.mkdirSync(contextDirectory, { recursive: true });

    for (const area of areas) {
        const areaLines = [`---`, `title: ${area.label}`, `---`, ``, `# ${area.label}`, ``];

        if (area.description) areaLines.push(area.description, ``);

        if (area.models.length > 0) {
            areaLines.push(`## Models`, ``, `| Model | Description |`, `| --- | --- |`);
            for (const model of area.models) {
                const desc = model.description || '';
                areaLines.push(`| [${model.label}](./${area.id}/${model.id}) | ${desc} |`);
            }
            areaLines.push(``);
        }

        fs.writeFileSync(path.join(contextDirectory, `${area.id}.md`), areaLines.join('\n'));

        for (const model of area.models) {
            const modelDirectory = path.join(contextDirectory, area.id);
            fs.mkdirSync(modelDirectory, { recursive: true });

            const modelLines = [`---`, `title: ${model.label}`, `---`, ``, `# ${model.label}`, ``];

            if (model.description) modelLines.push(model.description, ``);

            fs.writeFileSync(path.join(modelDirectory, `${model.id}.md`), modelLines.join('\n'));
        }
    }
}
