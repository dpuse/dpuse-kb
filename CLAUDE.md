# dpuse-kb

Conventions shared by all DPUse projects are in the parent folder's [CLAUDE.md](../CLAUDE.md). The rules below are for
writing the pages in `docs/`. What the project is and how pages are published is in [CONTEXT.md](CONTEXT.md).

## Writing user pages

These apply to every page whose frontmatter says `audience: user`. Pages are read on the website, in the app, and by
the AI chat, which may quote a single section on its own.

The primary goal is pages that are intuitive and quick to take in. Most readers want quick visual confirmation of an
answer with as little reading as possible, so they should only have to read on when they want more detail. Lead with
what can be seen at a glance, such as icons, short lists and diagrams, and keep the prose for the detail after it.

### Before writing

- **Name the reader and their task.** Write down, before drafting, who reads the page and what they are trying to do
  when they arrive: "A data analyst has opened a CSV file and the preview shows `CafÃ©`. They do not know what an
  encoding is." Every section must help that reader with that task.
- **Pick one page type** from [Diátaxis](https://diataxis.fr/):
    - **Tutorial** ─ a lesson that walks a new user through a first success.
    - **How-to** ─ steps to get one job done, for a user who already knows what they want.
    - **Explanation** ─ how and why something works, for a user who wants to understand it.
    - **Reference** ─ facts to look up, such as a list of every option.
- **Keep to that type.** Do not mix types through a page. An explanation the reader will act on may end with one short
  how-to section, clearly headed.
- **Trace the code first.** Every claim must match what the app does today. Read the code and the app's `TEXT` JSON
  files, not the code's comments.

### Structure

- **Open with the answer.** The first paragraph says what the page is about and why it matters to the reader, in two
  or three sentences.
- **Start from an example.** Show the problem or the result the reader will recognise (a garbled word, a screen
  they have seen) before explaining it.
- **Order by the reader's questions**, not by the order the code runs in: what is happening, why, what can I do.
- **Headings are tasks** that start with a verb, in the reader's words: "Choose an encoding", "Fix a preview that
  looks wrong". Never questions.
- **Capitalisation.** The page title in the front matter is Title Case, to match the app's own titles: "How File
  Encoding Works". Section headings are sentence case: "Choose an encoding".
- **Each section stands alone.** The AI chat may quote one section without the rest, so a section never depends on
  "above" or "below". Link to another page rather than repeating it.
- **No `---` between sections.** VitePress already draws a line above every `##` heading, so a horizontal rule
  adds a second line.
- **One home per fact.** Each fact is explained once, on the page whose type it fits: what DPUse does and why on an
  explanation, where things are on screen on a how-to. Another page gives it one sentence and links to its home, so a
  quoted section still makes sense. A page says each thing once, too. What the app can't do yet ("Today, …") lives only
  on the page that describes that screen, so it's updated in one place when the app changes.
- **Text before its image.** Introduce an image or diagram with a full sentence, and place it directly after that
  sentence. The text that comes after an image never describes it, because a reader takes it as the lead-in to the
  next one.
- **Tables only for lookups**, such as a list of options and what each means. Never put reasoning in a table cell.
  A table cell holds a few words.

### Language

Pages are written in a clear, professional voice, like Grammarly's Executive voice: direct, polished and easy to
follow. They also follow the [Microsoft Writing Style Guide](https://learn.microsoft.com/style-guide/welcome/): warm,
simple and human.

- **Lead with the instruction.** Open a section with what the reader does and what it's for: "Use the Studio to work
  with your data through its screens and menus." Not "The Studio is where you…".
- **Lead a step with the goal.** Say what the reader wants before the control that does it: "To show the Studio, select
  **Studio** in the top-left corner." Not "Select the **Studio** button to show the Studio."
- **"Select" for every control**, because it works with a mouse, a keyboard and touch alike. Never "click" or "tap".
- **Say what a thing does for the reader.** "The Assistant lets you ask questions and read these pages", "The Studio on
  the left is for working with your data".
- **Complete, polished sentences.** Write finished prose, not clipped notes. Join two closely related ideas with "and",
  "so" or "because" rather than leaving them as stubs. Aim for under 25 words, and split any sentence that needs a
  semicolon or a dash.
- **Familiar, professional words.** Plain but not casual: "two main sections", not "two halves"; "appear side by
  side", not "sit side by side". Prefer "read" to "decode", "start" to "initiate", "show" to "display", "open" to
  "access" and "use" to "utilise". Use a technical term only when the reader will meet it on screen or elsewhere, and
  explain it in plain words the first time.
- **Write as a fluent professional would.** Use the subject's standard terms ("metric", "75th percentile",
  "responsive") and never replace one with a paraphrase. Plain means clear, not simplified. Before handing text over,
  read it aloud as a native English speaker: if a sentence sounds translated or childlike, rewrite it.
- **Second person, active voice, present tense.** "You choose an encoding", "DPUse reads the first 64 KB". Never
  "the encoding is chosen" or "we".
- **Contractions**, as people speak: "don't", "can't", "it's". Never "do not" or "cannot", except for emphasis.
- **Only what the reader can see or do.** Name things by their exact label on screen, in bold: **Encoding**,
  **Compare encodings…**. Leave out internals: library names, thresholds, ids, the order of checks in the code. Keep
  one only when it changes what the reader should do, and then say what it means for them.
- **One term per idea**, the same term the app uses. Do not switch between "file", "item" and "object" on one page.
- **One verb per action**, across every page. A data view is added, as the app's own messages say ("Add a data view"):
  never "create", "establish", "build" or "set up" for it. "Establish" appears only in the name of the **Establish Data
  Views** option. Its button is **New data view**: "To add a data view, select **New data view**."
- **British English**, as in the app: "organisation", "recognise".

### Review before handing over

Re-read the finished page as the reader named above, and fix anything they would stumble on:

- a word they would not know, or one used before it is explained;
- a sentence they would need to read twice;
- a step that assumes something the page has not said;
- a claim the code does not back.

Then run `npx prettier --write` and `npx markdownlint-cli2` on the page, and `npm run lint`.
