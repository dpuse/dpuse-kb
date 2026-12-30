---
title: Glossary
section: Concepts
tags: [glossary, terminology, definitions]
audience: user
---

# Glossary

Use this glossary to look up the terms used throughout the DPUse documentation. Where a term has its own page, the entry links to it.

## A

**Assistant**
The right-hand section of the Workbench, where you work with your data by chatting with an AI that uses the same tools as the Studio. To show the Assistant, select **Assistant** in the top-right corner. On a wide screen, you can show it beside the Studio or on its own.

**Audit**
Reading an item beyond its preview, up to the whole item, to check every value. An audit counts each column's values, finds issues and shows whether a column appears to be a key. See [Audit an Item](../studio/establish-data-views/audit-an-item.md).

## C

**Config**
A saved definition in DPUse, such as a connection, a data view or an event query. Your changes to a config are kept only when you select **Save**.

**Connection**
The stored details a connector uses to reach a data source. For a connector that needs you to sign in, the connection holds the details of one account, so you can have a connection for each account. For a connector that doesn't, such as an emulator, there's one connection with no account details.

See [Connectors and Connections](./connectors-vs-connections.md).

**Connector**
A plugin that lets DPUse work with a specific product as a data source, such as Dropbox or a database. It handles signing in to the product and reading its data. DPUse provides the connectors.

See [Connectors and Connections](./connectors-vs-connections.md).

**Context**
A plugin that holds context models, grouped into areas such as finance or human resources. See [Plugins](./plugins.md).

**Context Model**
A description of entities, such as contacts, employees, orders or products, and the events in their lifecycle. You map each data view to one of its events, so data from different systems can be combined and compared. See them in **Manage your plugins > Contexts**. See [Entities and Events](./entities-and-events.md).

**Contextualise Data**
The Studio option where you contextualise your data by mapping it to the events in a context model. Today, you can browse context models and create event queries there.

## D

**Data App**
An app, such as a dashboard, that you build on your data with tools you already use, by following a cookbook recipe. The Studio's **Build Data Apps** screen is still being built. See the [Cookbooks](/cookbooks/) section.

**Data Positioning**
The main idea behind DPUse. It's the process of moving data from where it's created to where it can be used, by gathering it, combining it and using it. See [Data Positioning](./data-positioning.md).

**Data View**
Links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. A data view records how DPUse reads the item as a simple table, audits its data and, optionally, loads its records into DPUse. You establish data views in **Establish Data Views**. See [Establish Data Views](../studio/establish-data-views/index.md).

## E

**Engine**
The part of DPUse that does the processing. It runs the connectors that preview, audit and load your items. It runs in the background in your browser, for the Studio and the chat alike.

**Entity**
A thing your data is about, such as a person, an organisation or a product, described in a context model. Entities are related to each other, such as a position that belongs to an organisation. Context models come with their entities. You can't yet build an entity from your data views.

See [Entities and Events](./entities-and-events.md).

**Event**
A stage in an entity's lifecycle, from when it's created, through each change, to when it ends. You map the data in your data views to events. A context model describes each event as part of an entity.

See [Entities and Events](./entities-and-events.md).

**Event Query**
A config in **Contextualise Data** that picks out one event from a context model, with a name and description. You can't yet link an event query to the records in your data views.

## F

**Fact**
What DPUse makes from data mapped to an event: a fact, observation or transaction that records what happened, to which entity, and when. You can't yet map your data to events.

See [Entities and Events](./entities-and-events.md).

## H

**Headers**
The setting that says whether the first line of a delimited text file holds column names. **Header lines** is the count of those lines, shown beside the other line counts.

## I

**Item**
The thing a data view reads from a connection: a file, a table or an API response. See [Select and Preview an Item](../studio/establish-data-views/select-item.md).

## L

**Library**
The panel on the right of the Workbench where you search or browse this help. It holds the same pages as the DPUse website and opens beside the Studio, the Assistant or both. To show or hide the Library, select **Library** in the top-right corner.

**Line**
One line of text in a file. A header, an empty line and a comment are lines but not records, so DPUse counts lines and records separately.

**Load**
Reading every record of an item into a store in your browser, so you can explore it. See [Load and Explore Data](../studio/establish-data-views/explore-data.md).

## M

**Measure**
A figure a context model works out from an entity's events, such as a count or an average.

See [Entities and Events](./entities-and-events.md).

## P

**Plugin**
A module that adds a capability to DPUse, loaded only when it's needed. DPUse has five types: contexts, connectors, presenters, cookbooks and tools. See [Plugins](./plugins.md).

**Presentation**
A ready-made view of data, such as a chart or a table, that you open in **Explore Presentations**. Today, each presentation shows sample data that comes with it, not your own data.

**Presenter**
A plugin that holds a set of presentations. See [Plugins](./plugins.md).

**Preview**
A quick first read of the start of an item, shown as soon as you select it. Use a preview to check that DPUse reads the item correctly before you audit or load it.

## R

**RAG (Retrieval-Augmented Generation)**
The technique DPUse's AI chat uses to base its answers on accurate, up-to-date information. When you ask the assistant a question, it finds relevant content in the knowledge base before it writes an answer. It doesn't rely only on what its language model was trained on.

**Read**
How DPUse interprets an item: its format, encoding, delimiters and headers. You see and change these choices above the preview. See [How DPUse Reads a File](../studio/establish-data-views/reading-a-file.md).

**Record**
One entry of data, such as one person in a staff list. A file's records are usually its lines, apart from any header, empty or comment lines.

## S

**Session**
The time you're signed in to DPUse. A session starts when you sign in and lasts for a set time. When it ends, DPUse signs you out. See [Set Up Your Optional Account](../getting-started/account-setup.md).

**Studio**
The left-hand section of the Workbench, where you work with your data through screens, menus and panels. It has four options: Establish Data Views, Contextualise Data, Explore Presentations and Build Data Apps.

## T

**Tool**
A plugin that does a specialist job for the rest of DPUse, such as reading a CSV file or drawing a chart. See [Plugins](./plugins.md).

## W

**Workbench**
The DPUse app you open in your browser. It gives you two ways to work with your data: the Studio, with its screens and menus, and the Assistant, where you chat with an AI. The **Library** opens beside them, so you can search or browse this help while you work. See [Find Your Way Around](../getting-started/find-your-way-around.md).

**Workspace**
Everything of yours in the Workbench: your account, your data, your activity and your plugins. The Workbench is the app, and your workspace is what you keep and use in it. To manage your workspace, select the settings button in the bottom-left corner, and then select an option under **Workspace** in the menu. See [Find Your Way Around](../getting-started/find-your-way-around.md).
