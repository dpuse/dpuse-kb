---
title: About DPUse
section: Get Started
tags: [overview, introduction, positioning, workbench, studio, assistant, sourcing, contextualising, presentations, cookbooks]
audience: user
---

# About DPUse

DPUse (Data Positioning & Use) is a browser-based app that gathers your data and puts it in context. You can then explore it through ready-made presentations or follow recipes to build your own data apps. This page explains each step and why DPUse works this way.

## Gather, contextualise and use your data

Suppose your hires are recorded in an HR system and your sales in a spreadsheet. The two don't line up. The HR system stores an employee's ID as the number 1042, while the spreadsheet has it as the text E-1042. Until differences like these are settled, you can't reliably compare hires with sales. DPUse settles them in two steps, and then you put your data to use.

**Gather your data.** First, you establish a data view for each source, one for the hires and one for the sales. A data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. DPUse reads the item as a simple table and audits every value. You see problems, such as a date written another way, before they reach a report. You can also load the item's records into DPUse. See [Connectors](/connectors/) for every data source DPUse can reach.

**Contextualise your data.** Next, you map each data view to an event in a context model. A context model describes the things your data is about, such as employees and products, and the events in their lives, such as a hire or a sale. Mapping data from different systems to the same events means it can be combined and compared. DPUse places every event on one timeline and works out the facts you need, such as how many people joined each month. See [Entities and Events](../concepts/entities-and-events.md).

**Explore your data.** Finally, you put your contextualised data to use. Explore it through ready-made presentations, such as charts, tables and summaries. See [Presenters](/presenters/).

**Build data apps.** You can also follow recipes in a cookbook to build your own data apps with tools you already know. See [Cookbooks](/cookbooks/).

## Use the Workbench

The Workbench is the DPUse app you open in your browser. It offers two ways to work with your data. Use the ![Studio icon](./images/studio-button.svg) **Studio**, on the left, to work through screens, menus and panels. The Studio has an option for each step: ![Establish Data Views icon](./images/option-establish-data-views.svg) **Establish Data Views**, ![Contextualise Data icon](./images/option-contextualise-data.svg) **Contextualise Data**, ![Explore Presentations icon](./images/option-explore-presentations.svg) **Explore Presentations** and ![Build Data Apps icon](./images/option-build-data-apps.svg) **Build Data Apps**. Use the ![Assistant icon](./images/assistant-button.svg) **Assistant**, on the right, to chat with an AI and search this help.

Two more features help you run DPUse. ![Manage Configuration icon](./images/option-manage-configuration.svg) **Manage Configuration** shows the connectors, context models and other parts DPUse uses. The ![Session icon](./images/session-button.svg) **Session** menu lets you sign in, manage your account and change the appearance and language.

For a tour of the screen and what each part can do today, see [Find Your Way Around](./find-your-way-around.md).

## Check whether DPUse suits you

DPUse is for people who work with data, such as analysts, data engineers and product managers. It suits organisations that need to combine data from several sources and make sense of it. Some people establish the data views and context models, and others use the results they lead to. You don't need to write code, although it helps to know how tables and columns work.

People come to data in two ways, much as people come to cars. Drivers want to get from A to B quickly, with little fuss and little risk. Mechanics want to look under the bonnet. DPUse suits both. When you open an item, DPUse works out how to read it, so you can move straight on. When you want more control, you can change how it's read, check each column and audit every value.

You can try DPUse with nothing set up. It runs in your browser, so there's nothing to install, and you don't need an account. Sample files come with it, so you can start right away. Data views you save without signing in stay in this browser. The [Quick Start Tutorial](./quick-start.md) guides you through your first data view with sample files.

## Understand why DPUse exists

"I need to work with data, but I don't have time to learn programming." DPUse exists for people who say this. Tools for storing and analysing data have improved a great deal, but getting data ready to use is still slow work. The work can be as simple as adding up sales for a month, or as involved as averaging headcount across several systems. Most of the effort goes into finding the data, checking it and putting it into a shape that fits the job. DPUse calls this work data positioning. It means moving data from where it's created to where it can be used, and shaping it along the way. The name Data Positioning & Use comes from it. See [Data Positioning](../concepts/data-positioning.md).

At the heart of DPUse is the context model. Describing data as entities, such as employees or products, is a widely used approach. Each entity has a set of events that make up its life, from when it's created, through each change, to when it ends. Entities are also related to each other, such as a position that belongs to an organisation, and these relationships complete the context. You map the data in your data views to these events. This puts your data in the context of what it describes, whichever system it came from. DPUse then turns the mapped data into facts, observations or transactions you can count and compare, such as how many people joined each month. See [Entities and Events](../concepts/entities-and-events.md).

IT teams have long had tools for this work, such as ETL (extract, transform and load) pipelines that fill a data warehouse. These are built ahead of time to meet needs the team can foresee. They also expect you to know how each source stores its data, and languages such as SQL. People who work with data day to day need something quicker and more flexible, because their questions change from week to week. DPUse works alongside those tools rather than replacing them. It positions data just before you use it, so you spend more time using your data and less time preparing it.

Before you rely on data, you need to trust it. A source can hide a date written another way, a column that's empty near the end, or a value that doesn't fit. An audit in DPUse reads up to the whole item and checks every value, so you find these problems before they reach a report. See [Audit an Item](../studio/establish-data-views/audit-an-item.md).

Much of this preparation repeats. Each time a source is updated, someone fixes the same dates and numbers again before the report can be refreshed. In DPUse, a data view saves how to read an item and the column types you chose, so you set them up once. When the item changes, DPUse tells you, and **Refresh** reads and audits the new version. Your column types stay as long as the columns are the same.

DPUse puts people before technology. It gets your data ready, and then the analysis is up to you. No tool, however clever, can replace knowing what you're trying to find out.

## Related

- [Find Your Way Around](./find-your-way-around.md)
- [Quick Start Tutorial](./quick-start.md)
- [Set Up Your Account](./account-setup.md)
- [Connectors](/connectors/)
- [Cookbooks](/cookbooks/)

## Earlier version, for reference

![Establish Data Views icon](./images/option-establish-data-views.svg) First, you gather your data by establishing data views. Each data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. It reads the item as a simple table, audits its data and, optionally, loads its records into DPUse.

![Contextualise Data icon](./images/option-contextualise-data.svg) Next, you contextualise your data against a context model, which describes entities, such as contacts, employees, orders or products, and the events in their lifecycle. You map each data view to one of these events. DPUse then places each record's event on a timeline with all the other events, and determines the required facts, observations or transactions across the whole timeline.

![Explore Presentations icon](./images/option-explore-presentations.svg) ![Build Data Apps icon](./images/option-build-data-apps.svg) Finally, you put your contextualised data to use, exploring it through presentations or following cookbooks to build your own data apps.
