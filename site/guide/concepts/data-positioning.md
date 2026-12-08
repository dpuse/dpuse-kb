---
title: Data Positioning
section: Concepts
tags: [data positioning, pipeline, gather, combine, use]
audience: user
---

# Data Positioning

## Understand data positioning

Data positioning is the process of moving data from where it's created to where it can be used. At each step, the data is shaped so that it becomes more meaningful.

Raw data in a source system, such as a database, a SaaS platform or an API, is rarely in the form you need. It reflects the structure of the system that created it, not the questions you want to ask. Data positioning bridges that gap. You connect to the source, select what matters, put it in context by mapping it to the events in a context model, and make it visible and ready to act on.

DPUse is built around this process. The Studio guides you through it as three areas in order: gather your data, contextualise it and use it. You can also do this work in the Assistant's chat, which uses the same tools as the Studio. Today the chat can look at your connections and preview their items.

## See why DPUse exists

"I need to work with data, but I don't have time to learn programming." DPUse exists for people who say this. Tools for storing and analysing data have improved a great deal, but getting data ready to use is still slow work. The work can be as simple as adding up sales for a month, or as involved as averaging headcount across several systems. Most of the effort goes into finding the data, checking it and putting it into a shape that fits the job. This work is data positioning, and the name Data Positioning & Use comes from it.

IT teams have long had tools for this work, such as ETL (extract, transform and load) pipelines that fill a data warehouse. These are built ahead of time to meet needs the team can foresee. They also expect you to know how each source stores its data, and languages such as SQL. People who work with data day to day need something quicker and more flexible, because their questions change from week to week. DPUse works alongside those tools rather than replacing them. It positions data just before you use it, so you spend more time using your data and less time preparing it.

DPUse shortens the work in three ways:

- **It combines data from different systems.** A context model puts your data in the context of what it describes, whichever system it came from. See [Entities and Events](./entities-and-events.md).
- **It checks your data before you rely on it.** An audit checks every value, so you find problems before they reach a report. See [Audit an Item](../studio/establish-data-views/audit-an-item.md).
- **It saves work you'd otherwise repeat.** A data view saves how to read an item, so you set it up once and refresh it when the item changes. See [Manage Your Data Views](../studio/establish-data-views/manage-data-views.md).

DPUse puts people before technology. It gets your data ready, and then the analysis is up to you. No tool, however clever, can replace knowing what you're trying to find out.

## Follow the three areas

### Gather your data

Use **Establish Data Views** to choose the data you want to work with and check it. You choose a **connection** to one of your sources, select an item such as a file, check how DPUse reads it, audit it and load its records. The result is a **data view**, which links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. The data view reads the item as a simple table.

### Contextualise your data

Use **Contextualise Data** to contextualise your data, so data from different systems can be combined and compared. A **context model** describes entities, such as contacts, employees, orders or products, and the events in their lifecycle. You map each data view to one of these events. DPUse then places each record's event on a timeline with all the other events, and determines the required facts, observations or transactions across the whole timeline. An **event query** picks out one of those events for your data to fill. See [Entities and Events](./entities-and-events.md).

Today, you can browse the context models and create event queries. You can't yet map your data to events or link an event query to the records in your data views.

### Use your data

Use **Explore Presentations** to see data as ready-made charts and tables. Today, each presentation shows sample data that comes with it, not your own data.

Use **Build Data Apps** for cookbook recipes that guide you through building apps with tools you already use. This screen is still being built, so see the [Cookbooks](/cookbooks/) section for the recipes available.

## See why the areas stay separate

DPUse keeps the three areas separate, so each can change without breaking the others:

- **Changes at the source stay contained**: If a source changes, you update its data view, and the context model and presentations stay as they are.
- **Context models are shared**: A context model describes each entity and its events once, whichever system records them.
- **Every number can be traced**: Each figure is built from events, and each event from a data view, so it leads back to its source. Mapping your data to events isn't available yet.

## Related

- [About DPUse](../getting-started/what-is-dpuse.md)
- [Find Your Way Around](../getting-started/find-your-way-around.md)
- [Connectors and Connections](./connectors-vs-connections.md)
- [Entities and Events](./entities-and-events.md)
