---
title: About DPUse
section: Get Started
tags: [overview, introduction, positioning, workbench, studio, assistant, sourcing, contextualising, presentations, cookbooks]
audience: user
---

# About DPUse

DPUse (Data Positioning & Use) is a browser-based app that prepares your data and helps you put it to use. You work with your data in three steps.

![Establish Data Views icon](./images/option-establish-data-views.svg) First, you gather your data by establishing data views. Each data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. It reads the item as a simple table, audits its data and, optionally, loads its records into DPUse.

![Contextualise Data icon](./images/option-contextualise-data.svg) Next, you contextualise your data against a context model, which describes entities, such as contacts, employees, orders or products, and the events in their lifecycle. You map each data view to one of these events. DPUse then places each record's event on a timeline with all the other events, and determines the required facts, observations or transactions across the whole timeline.

![Explore Presentations icon](./images/option-explore-presentations.svg) ![Build Data Apps icon](./images/option-build-data-apps.svg) Finally, you put your contextualised data to use, exploring it through presentations or following cookbooks to build your own data apps.

The DPUse **Workbench** offers two ways to work with your data. In the ![Studio icon](./images/studio-button.svg) **Studio**, you use screens and menus. In the ![Assistant icon](./images/assistant-button.svg) **Assistant**, you chat with an AI and browse this help library, which you can keep open beside the Studio or the chat as you work.

Two more features help you run DPUse. ![Manage Configuration icon](./images/option-manage-configuration.svg) **Manage Configuration** shows the connectors, context models and other parts DPUse uses. The ![Session icon](./images/session-button.svg) **Session** menu lets you sign in, manage your account and change the appearance and language.

## See what DPUse does with your data

Suppose your hires are recorded in an HR system and your sales in a spreadsheet. Each source names and structures its data in its own way, so the two don't line up. The HR system might store an employee's ID as the number 1042, while the spreadsheet has it as the text E-1042. The HR system might count contractors as staff, while the spreadsheet leaves them out. Until those differences are settled, you can't reliably compare hires with sales. DPUse helps you bring them together in three areas.

- **Gather your data**: Connectors reach your applications, databases, file stores and curated datasets. The more a source tells DPUse about its data, the less you have to set up. A file holds little beyond its contents, a database adds its structure, and an application can also say what the data is for. Through a connection, you establish a data view. Each data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. It reads the item as a simple table, audits its data and, optionally, loads its records into DPUse. In the Studio, you do this in **Establish Data Views**. See the [Connectors](/connectors/) section for every data source DPUse can reach.
- **Contextualise your data**: A context model describes what your data is about as entities and events. An entity is a thing your data is about, such as an employee or a product. An event is something that happens to an entity at a point in time, such as a hire or a sale. Mapping the data from each source to the same events contextualises it, so data from different systems can be combined and compared. A context model describes what your data is about rather than any one system, so the same model works whichever systems hold your data. Its entities also come with ready-made measures. In the Studio, you do this in **Contextualise Data**. Today, you can browse context models and create event queries there, but not yet link them to your data. See [Entities and Events](../concepts/entities-and-events.md).
- **Use your data**: Ready-made presentations show data as charts, tables and summaries. Today, they show sample data rather than your own. Cookbooks hold recipes that guide you through building data apps of your own with tools you already know. In the Studio, you do this in **Explore Presentations** and **Build Data Apps**. See the [Cookbooks](/cookbooks/) section.

## Understand why DPUse exists

"I need to work with data, but I don't have time to learn programming." DPUse exists for people who say this. Tools for storing and analysing data have improved a great deal, but getting data ready to use is still slow work. The work can be as simple as adding up sales for a month, or as involved as averaging headcount across several systems. Most of the effort goes into finding the data, checking it and putting it into a shape that fits the job. DPUse calls this work data positioning. It means moving data from where it's created to where it can be used, and shaping it along the way. The name Data Positioning & Use comes from it. See [Data Positioning](../concepts/data-positioning.md).

At the heart of DPUse is the context model. It describes what your data is about as entities, such as employees or products. Describing data this way is a widely used approach. Each entity has a set of events that make up its life, from when it's created, through each change, to when it ends. Entities are also related to each other, such as a position that belongs to an organisation, and these relationships complete the context. You map the data in your data views to these events. This puts your data in the context of what it describes, whichever system it came from. DPUse then turns the mapped data into facts, observations or transactions you can count and compare, such as how many people joined each month. Today, you can browse context models but not yet map your data to them. See [Entities and Events](../concepts/entities-and-events.md).

IT teams have long had tools for this work, such as ETL (extract, transform and load) pipelines that fill a data warehouse. These are built ahead of time to meet needs the team can foresee. They also expect you to know how each source stores its data, and languages such as SQL. People who work with data day to day need something quicker and more flexible, because their questions change from week to week. DPUse works alongside those tools rather than replacing them. It positions data just before you use it, so you spend more time using your data and less time preparing it.

Before you rely on data, you need to trust it. A source can hide a date written another way, a column that's empty near the end, or a value that doesn't fit. An audit in DPUse reads up to the whole item and checks every value, so you find these problems before they reach a report. See [Audit an Item](../studio/establish-data-views/audit-an-item.md).

Much of this preparation repeats. Each time a source is updated, someone fixes the same dates and numbers again before the report can be refreshed. In DPUse, a data view saves how to read an item and the column types you chose, so you set them up once. When the item changes, DPUse tells you, and **Refresh** reads and audits the new version. Your column types stay as long as the columns are the same.

DPUse puts people before technology. It gets your data ready, and then the analysis is up to you. No tool, however clever, can replace knowing what you're trying to find out.

## Meet the Workbench

The Workbench is the DPUse app you open in your browser. It has two main sections, the Studio and the Assistant, which appear side by side on a wide screen. Both let you work with your data, in different ways.

Use the **Studio**, on the left, to work through screens, menus and panels. It covers the three areas: gather your data in **Establish Data Views**, contextualise it in **Contextualise Data**, and use it in **Explore Presentations** and **Build Data Apps**. **Manage Configuration** shows the connectors, context models and other parts the three areas use.

Use the **Assistant**, on the right, to work by chatting. Its **Chat** does the work with the same tools the Studio uses, and you tell it what you're trying to achieve. Today it can look at your connections and preview their items, and answer questions about DPUse. Its **Library** lets you search or browse this help and the connectors, context models and data views available to you. Show it beside the Chat or the Studio to look things up while you work.

For a tour of the screen, see [Find Your Way Around](./find-your-way-around.md).

## Check whether DPUse suits you

DPUse is for people who work with data, such as analysts, data engineers and product managers. It suits organisations that need to combine data from several sources and make sense of it. Some people establish the data views and context models, and others use the results they lead to. You don't need to write code, although it helps to know how tables and columns work.

People come to data in two ways, much as people come to cars. Drivers want to get from A to B quickly, with little fuss and little risk. Mechanics want to look under the bonnet. DPUse suits both. When you open an item, DPUse works out how to read it, so you can move straight on. When you want more control, you can change how it's read, check each column and audit every value.

You can try DPUse with nothing set up. It runs in your browser, so there's nothing to install, and you don't need an account. Sample files come with it, so you can start right away. Data views you save without signing in stay in this browser. The [Quick Start Tutorial](./quick-start.md) guides you through your first data view with sample files.

## Related

- [Find Your Way Around](./find-your-way-around.md)
- [Quick Start Tutorial](./quick-start.md)
- [Set Up Your Account](./account-setup.md)
- [Connectors](/connectors/)
- [Cookbooks](/cookbooks/)
