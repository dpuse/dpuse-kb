---
title: About DPUse
section: Get Started
tags: [overview, introduction, positioning, workbench, studio, assistant, sourcing, contextualising, presentations, cookbooks]
audience: user
---

# About DPUse

DPUse (Data Positioning & Use) is a browser-based app that gathers your data and puts it in context. You can then explore it through ready-made presentations or follow recipes to build your own data apps. This page explains each step and who DPUse is for. For the thinking behind DPUse, see [Data Positioning](../concepts/data-positioning.md).

## Gather, contextualise and use your data

Suppose you want to know whether training your service engineers pays off. Do trained engineers fix more service calls on the first visit, and do the customers they help order again? No single system can tell you. Your HR system holds employees and their training. Your customer relationship management (CRM) system holds customers and their service calls. Your enterprise resource planning (ERP) system holds products and orders.

DPUse combines the three around what they share. A context model describes each thing your data is about once, as an entity. Here, the entities include customers, employees, products, orders and service calls. Each entity has events in its life, such as an employee completing a course, an order being placed or a service call being fixed. Entities are also related, so a service call refers to its customer, its product and the employee who attended. You map each system's data to these events. DPUse can then follow an engineer from a course, to the calls they attended, to the orders those customers placed afterwards. You do this in two steps, and then you put your data to use.

**Gather your data.** First, you establish a data view for each item you need, such as the service calls in the CRM, the orders in the ERP system and the training records in the HR system. A data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. DPUse reads the item as a simple table and audits every value. You see problems, such as a date written another way, before they reach a report. You can also load the item's records into DPUse. See [Connectors](/connectors/) for every data source DPUse can reach.

**Contextualise your data.** Next, you map each data view to an event in a context model, such as the training records to an employee completing a course. DPUse places every event on one timeline and works out the facts you need, such as whether an engineer had finished a product's course before a call about that product. See [Entities and Events](../concepts/entities-and-events.md).

**Explore your data.** Finally, you put your contextualised data to use. Explore it through ready-made presentations, such as charts, tables and summaries. For example, a chart could compare trained and untrained engineers by their first-visit fixes and by what their customers order next. See [Presenters](/presenters/).

**Build data apps.** You can also follow recipes in a cookbook to build your own data apps with tools you already know. See [Cookbooks](/cookbooks/).

## Use the Workbench

The Workbench is the DPUse app you open in your browser. It offers two ways to work with your data. Use the ![Studio icon](./images/studio-button.svg) **Studio**, on the left, to work through screens, menus and panels. The Studio has an option for each step: ![Establish Data Views icon](./images/option-establish-data-views.svg) **Establish Data Views**, ![Contextualise Data icon](./images/option-contextualise-data.svg) **Contextualise Data**, ![Explore Presentations icon](./images/option-explore-presentations.svg) **Explore Presentations** and ![Build Data Apps icon](./images/option-build-data-apps.svg) **Build Data Apps**. Use the ![Assistant icon](./images/assistant-button.svg) **Assistant**, on the right, to chat with an AI and search this help.

The ![Settings icon](./images/session-button.svg) settings menu helps you run DPUse. It lets you sign in, manage your account and data, and change the appearance and language. It also opens ![Manage Your Plugins icon](./images/option-manage-plugins.svg) **Manage Your Plugins**, which shows the contexts, connectors and other plugins DPUse uses.

For a tour of the screen and what each part can do today, see [Find Your Way Around](./find-your-way-around.md).

## Check whether DPUse suits you

DPUse is for people who work with data, such as analysts, data engineers and product managers. It suits organisations that need to combine data from several sources and make sense of it. Some people establish the data views and context models, and others use the results they lead to. You don't need to write code, although it helps to know how tables and columns work.

People come to data in two ways, much as people come to cars. Drivers want to get from A to B quickly, with little fuss and little risk. Mechanics want to look under the bonnet. DPUse suits both. When you open an item, DPUse works out how to read it, so you can move straight on. When you want more control, you can change how it's read, check each column and audit every value.

You can try DPUse with nothing set up. It runs in your browser, so there's nothing to install, and you don't need an account. Sample files come with it, so you can start right away. Data views you save without signing in stay in this browser. The [Quick Start Tutorial](./quick-start.md) guides you through your first data view with sample files.

## Related

- [Find Your Way Around](./find-your-way-around.md)
- [Quick Start Tutorial](./quick-start.md)
- [Set Up Your Optional Account](./account-setup.md)
- [Connectors](/connectors/)
- [Cookbooks](/cookbooks/)
