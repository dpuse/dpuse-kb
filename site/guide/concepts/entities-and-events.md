---
title: Entities and Events
section: Concepts
tags: [entity, event, event query, context model]
audience: user
---

# Entities and Events

## Model how your business works

Use entities and events to describe your business in a way that data from every system can share. Both come from a **context model**, which is a shared description of your business as areas, models, entities and events.

- An **entity** is a thing your business deals with, such as an employee or a product.
- An **event** is something that happens to an entity at a point in time, such as a hire or a sale.

## Understand entities

An entity describes something your business deals with in business terms, whichever system records it. For example, an HR system and a payroll system each store employees in their own way. An Employee entity describes an employee once, so data from both systems can mean the same thing.

To see the entities in a context model, open **Manage Configuration**, and then **Context**. Each entity lists its **Data Items**, **Events**, **Parents** and **Measures**.

## Understand events and event queries

An event is something that happens to an entity at a point in time. Entities describe what exists, and events describe what happened and when. Together, they let you answer questions such as:

- How has the number of hires changed over the year?
- Which products sold more this quarter than last?

An **event query** picks out one event from a context model, such as a hire, for your data to fill. Create event queries in **Contextualise Data**, and give each one a name and a description.

## Know what isn't available yet

- **Building entities**: Entities come with their context models. You can't yet create an entity or change one.
- **Linking your data**: You can't yet link an event query to the records in your data views, so it doesn't return events from your data yet.

## Related

- [Data Positioning](./data-positioning.md)
- [Plugins](./plugins.md)
