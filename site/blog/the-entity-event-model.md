---
date: 2026-06-18
---

# The Entity/Event Model

DPUse integrates data with a simple idea: describe the things you want to report on, and the events that make up their lives. A customer is opened, changed and closed. An employee joins, moves and leaves. Once data from every source is mapped to the same events, it fits together, whichever system it came from.

The idea isn't new. It has a long history in systems design, and it's having a revival in modern analytics. This post looks at where it comes from and why DPUse builds on it.

## Start with the things you report on

An **entity** is a thing your data is about, such as a person, an organisation or a product. Entities are related to each other, such as a position that belongs to an organisation. These relationships are part of the context, because they let you follow your data from one entity to the next.

An **event** is a stage in an entity's life. Every entity follows a lifecycle, from when it's created, through each change, to when it ends. The events that matter differ from one entity to another, but the pattern is the same.

A **context model** describes the entities you wish to report on and the events that define their lifecycle. It describes them once, in plain terms, rather than in the column names and codes of any one system.

## Learn from SSADM

In the 1980s and 1990s, the UK government designed its systems with SSADM, the Structured Systems Analysis and Design Method. One of its core techniques was entity event modelling.

Analysts drew up a matrix of which events create, change or delete each entity. They then drew an entity life history for each one, showing every event that can affect it from creation to deletion. The aim was to understand how data changes over time before writing any code.

DPUse uses the same thinking, but for reporting rather than system design. Each entity in a context model has a fixed set of lifecycle stages, from creation to deletion.

## See it at work in a hospital

The approach has returned in modern analytics. Franz Inc., the company behind the AllegroGraph database, calls it an entity–event knowledge graph. Each entity sits at the centre, with a timeline of events branching off it.

Its best-known use is at Montefiore Health System in New York. There, the patient is the central entity, and visits, tests, medications and vital signs are events. Bringing a patient's whole history together this way supported Montefiore's work on predicting conditions such as respiratory failure. The team described the model in a [paper at the IEEE International Conference on Healthcare Informatics in 2022](https://allegrograph.com/wp-content/uploads/2022/06/Entity-Event-KG-for-Powerful-Health-Informatics-IEEE-ICHI-6-14-2022-copy.pdf).

The lesson for any organisation is the same. Data about one person, account or product is usually scattered across many systems. Arranging it around the entity and its events gives you one clear timeline.

## Connect it to facts and measures

Data warehouse designers will recognise the next step. In Ralph Kimball's dimensional modelling, events become rows in a fact table, and measures are worked out from them. Kimball describes [three kinds of fact table](https://en.wikipedia.org/wiki/Fact_table): transactions, periodic snapshots and accumulating snapshots, which follow a process through its milestones.

DPUse turns data mapped to events into facts, observations or transactions in the same spirit. The measures in a context model, such as a count or an average, are then worked out from them.

Accountants will recognise two more stage names. The [IFRS Conceptual Framework](https://www.ifrs.org/issued-standards/list-of-standards/conceptual-framework.html) uses recognition and derecognition for when an item starts and stops counting in the accounts. An entity's lifecycle in DPUse includes the same stages, because when something exists and when it counts aren't always the same moment.

## Know why DPUse builds on it

Systems change often. The things a business reports on change far less. A model built around entities and their events keeps working when you replace an HR system or add a new data source. You map the new source to the same events, and your reports carry on.

It also keeps every number traceable. A figure comes from events, each event comes from a data view, and each data view comes from an item in one of your sources.

Today, you can browse context models in DPUse and create event queries. Mapping your data to events is still being built. To learn more, read [Entities and Events](/guide/concepts/entities-and-events).

DPUse isn't connected with, or endorsed by, any of the organisations named in this post.
