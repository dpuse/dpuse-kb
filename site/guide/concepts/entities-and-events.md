---
title: Entities and Events
section: Concepts
tags: [entity, event, lifecycle, context model, event query, mapping, measure]
audience: user
---

# Entities and Events

Entities and events are how DPUse contextualises data from any source. You gather your data by establishing data views. Each data view links DPUse to one item in a system that holds your data, such as a file, a database table or an API response. It reads the item as a simple table, audits its data and, optionally, loads its records into DPUse. A **context model** describes entities, such as contacts, employees, orders or products, and the events in their lifecycle. You map each data view to one of these events. DPUse then places each record's event on a timeline with all the other events, and determines the required facts, observations or transactions across the whole timeline. You can browse context models today, but you can't yet map your data to them.

## See how a context model brings data together

Suppose you want to know whether training your service engineers pays off. Your HR system records their training, your customer relationship management (CRM) system records service calls, and your enterprise resource planning (ERP) system records orders. Each stores its data in its own way, with its own column names and codes. A context model describes an employee, a customer and a product once, in business terms, whichever system holds the data. When you map the data from all three systems to the same events, such as an employee completing a course or a service call being fixed, they tell one story. You can then see whether trained engineers fix more calls on the first visit, and whether the customers they help order again.

Describing data as entities and events is a widely used approach in data modelling. The things your data is about change far less often than the systems that record them, so the same context model keeps working as your systems change.

## Know where the approach comes from

DPUse builds on established ways of modelling data. If you've worked with any of these, you'll recognise the ideas:

- **Entity event modelling**: Part of SSADM, a method the UK government used to design systems in the 1980s and 1990s. It records each entity's life history, which is every event that affects it from creation to deletion.
- **Entity–event knowledge graphs**: An approach from Franz Inc. that places each entity at the centre, with its events over time. Montefiore Health System used it to bring patient data together, with each patient as an entity and their visits, tests and medications as events.
- **Dimensional modelling**: Ralph Kimball's approach to data warehouses. It also turns records into facts and works out measures from them.
- **Financial reporting**: Accounting standards such as IFRS use recognition and derecognition for when an item starts and stops counting in the accounts. An entity's lifecycle in DPUse includes the same stages.

DPUse isn't connected with, or endorsed by, any of these organisations.

## Understand entities

An **entity** is a thing your data is about, such as a person, an organisation or a product. A context model describes each entity once, whichever system records it.

Entities are also related to each other, and these relationships are a key part of the context. An entity can belong to another, such as a position that belongs to an organisation. A data item can also refer to another entity, such as a service call that names the employee who attended it. The relationships let you follow your data from one entity to the next, such as from a position to its organisation.

Each entity in a context model lists:

- **Data Items**: the details recorded about it, such as a person's date of birth.
- **Events**: the stages of its life.
- **Parents**: the entities it belongs to, such as a position that belongs to an organisation.
- **Measures**: the figures worked out from its events, such as a count or an average.

To see the entities in a context model, select the settings button in the bottom-left corner, and then select **Manage your plugins**. Open the **Contexts** tab, select a context, and then select the model.

## Understand events

An **event** is a stage in an entity's life. Every entity in a context model follows the same lifecycle, from when it's created, through each change, to when it ends and is archived. An entity has only the events that apply to it, and each event is named to suit its entity.

Each event happens at a point in time, so it says what happened and when. That lets you answer questions such as:

- How many service calls were fixed on the first visit each month?
- Had the engineer completed the product's course before the call?

To see an entity's events, select the settings button in the bottom-left corner, and then select **Manage your plugins**. Open the **Contexts** tab, select a context and a model, and then select the entity.

## Turn your data into facts, observations or transactions

You map the data in your data views to the events in a context model. For example, the training records from your HR system map to the event when an employee completes a course. DPUse then turns each mapped record into a fact, observation or transaction, which records what happened, to which entity, and when.

Because every source maps to the same events, facts from different systems add up together. The measures in the context model then work out figures from those facts, such as how many service calls were fixed on the first visit each month.

Mapping isn't available yet, so DPUse can't yet turn your data into facts, observations or transactions.

## Pick out an event with an event query

An **event query** picks out one event from a context model for your data to fill. Create event queries in **Contextualise Data**, and give each one a name and a description.

You can't yet link an event query to the records in your data views, so it doesn't return events from your data yet.

## Know what isn't available yet

- **Building entities**: Entities come with their context models. You can't yet create an entity or change one.
- **Mapping your data**: You can't yet map the data in your data views to events, so DPUse can't yet turn your data into facts, observations or transactions.
- **Linking event queries**: You can't yet link an event query to the records in your data views.

## Related

- [About DPUse](../getting-started/what-is-dpuse.md)
- [Data Positioning](./data-positioning.md)
- [Plugins](./plugins.md)
