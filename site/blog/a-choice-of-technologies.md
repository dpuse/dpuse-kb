---
date: 2026-06-18
---

# A Choice of Technologies

Every product is shaped by what it's built with. DPUse set out to let anyone work with data of any size on an ordinary computer, with nothing to install. That goal ruled out the usual answer of a cloud warehouse and a server farm, and it shaped every technology choice that followed.

## Run in the browser

DPUse is a web app. You open it in your browser, and there's nothing to download or keep up to date. A browser is also the one place almost everyone already has, on any operating system.

Modern browsers are far more capable than they look. They can run code in the background, store large amounts of data locally and run compiled programs at close to native speed. DPUse uses all three.

## Keep the screen responsive

Reading a large file takes time, and a busy web page freezes. To avoid that, DPUse runs its engine in a **web worker**, a separate background process in the browser. The engine reads, audits and loads your data there, while the screen stays free for you to scroll, type and change your mind. You can stop a long audit at any point, and DPUse keeps what it has read so far.

## Use real databases, inside the page

Your loaded records need somewhere to live. Rather than invent a format, DPUse uses proven databases that run inside the browser:

- **DuckDB**, an analytical database built for fast queries over large tables.
- **SQLite**, the most widely used database in the world.
- **IndexedDB**, the browser's own database, through the Dexie library.

DuckDB and SQLite run through **WebAssembly**, a way of running compiled code in the browser at close to native speed. The same approach lets DPUse use a CSV parser written in Rust, a language known for speed and safety.

## Load only what you need

DPUse is built from **plugins**: connectors for your data sources, tools for jobs such as parsing a file or drawing a chart, presenters for ready-made presentations and cookbooks for building data apps. Each plugin loads only when it's needed. Opening a CSV file doesn't load a chart library, and a source you never use costs you nothing.

Plugins also keep DPUse open to growth. A new data source or file format is a new plugin, not a change to the whole app.

## Build the screens with Vue

The Workbench is built with Vue and TypeScript, with Tailwind CSS for its look. Vue keeps every screen in step with your data as it changes. TypeScript catches whole classes of mistakes before they reach you.

## Keep the server small

Some things do need a server, such as keeping your saved work in your account and answering the Assistant's chat. DPUse runs its own server code on Cloudflare Workers, which run close to you around the world and need no servers to manage. Your records are still processed in your browser.

## Choose what lasts

Each of these technologies is widely used, open and well supported. None locks your data into a format only DPUse can read. That matters, because the point of DPUse is to make your data easier to use, wherever you take it next.

DPUse isn't connected with, or endorsed by, any of the projects or companies named in this post.
