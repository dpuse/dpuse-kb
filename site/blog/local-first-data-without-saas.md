---
date: 2026-06-18
---

# Local First & Data without SaaS

For a decade, working with data has meant sending it somewhere else. You upload files to a cloud warehouse, pay for the compute and wait for the results. Yet the computer on your desk is now faster than many of the servers people rent. DPUse is built on a simple question: if your computer can do the work, why send your data away at all?

## Recognise the local-first movement

The idea has a name. In 2019, the research lab Ink & Switch set out the case for [local-first software](https://www.inkandswitch.com/local-first/): software that keeps your data on your own device, works without waiting on a server, and stays yours. The data community has taken up the same idea, often under the banner "data without SaaS".

Three things have made it practical:

- **Fast computers**: An ordinary laptop now has several processor cores and very fast storage. Work that once needed a cluster of servers fits on one machine.
- **Smarter engines**: Modern databases such as DuckDB read data in chunks, so they can work through files larger than the computer's memory.
- **Browsers that run databases**: WebAssembly lets a full database run inside a web page, at close to native speed.

The result is a growing frustration with "cloud tax": paying to upload and process data that a laptop could handle on its own.

## See how DPUse keeps your data local

DPUse is a web app, but it does its work on your computer. Nothing is installed, and the heavy lifting happens inside your browser:

- **The engine runs in your browser**: When you preview, audit or load an item, DPUse reads it in a background process on your own computer.
- **Your records stay in your browser**: When you load a data view, DPUse puts its records in a store inside your browser and doesn't send them anywhere else. You can choose the store: DuckDB, SQLite or the browser's own database.
- **You can start without an account**: Data views you save without signing in stay in that browser. Sign in when you want to keep your work in your account.

This gives you three benefits that the local-first movement cares about:

- **Privacy by default**: Your records don't pass through someone else's servers to be processed.
- **Predictable cost**: You use the computer you already have, so there's no bill that grows with every query.
- **Speed**: There's no upload to wait for, so you see results as soon as your computer has read the data.

## Know where data does leave your computer

Local first doesn't mean nothing ever leaves your computer, and it's worth being clear about where it does:

- **Your sources**: DPUse reads your data from wherever it lives. A connection to an online source fetches the data over the internet.
- **Your account**: When you sign in, the data views and other configs you save are kept in your DPUse account, so they're available in other browsers.
- **The Assistant's chat**: When you chat, your messages go to an AI service to be answered, along with anything the chat looks at for you, such as a preview of an item.

## Try it on your own computer

The fastest way to see local-first in action is to try it. Open DPUse, follow the [Quick Start Tutorial](/guide/getting-started/quick-start), and watch your first data view load in seconds, without leaving your browser.
