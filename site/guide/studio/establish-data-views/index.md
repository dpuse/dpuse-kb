---
title: Establish Data Views
section: Establish Data Views
tags: [data view, establish data views, studio, steps, list, diagram]
audience: user
---

# Establish Data Views

Use a data view to bring data into DPUse. A data view takes one item from one of your sources, such as a file or a table, and reads it as records you can check and use. You establish and keep your data views in **Establish Data Views**, the first option in the Studio.

## See what a data view gives you

A data view lets you set up an item once and use it again. For example, your HR team might keep a file of staff engagements in a file store. A data view of that file records where it lives, how to read it and what each column holds. It then loads every record into a store in your browser, so you can explore them.

Once you've established a data view, you don't need to repeat that work. When you open the data view, DPUse reads the item the same way each time.

## Follow the three steps

Establish a data view in three steps. They appear along the top of the screen, and you usually work through them in order.

1. **Select Connection**: Choose where the data comes from. See [Select a Connection](./select-connection.md).
2. **Select File**: Choose the file, table or API endpoint, and check that DPUse reads it correctly. For a connection that holds tables or API endpoints, the step is named **Select Table** or **Select API Endpoint** instead. See [Select and Preview an Item](./select-item.md).
3. **Explore Data**: Load the records and look through them. See [Load and Explore Data](./explore-data.md).

A step you've finished shows a tick, and a step you can't open yet is dimmed. For example, **Explore Data** stays dimmed until DPUse has previewed an item.

## Establish a data view

Start a new data view from either the list or the diagram.

- In the list, select **Data View**. The new data view opens at **Select Connection**.
- In the diagram, select a connection, then select **New data view**. The new data view opens at the next step, because you've already chosen the connection.

DPUse doesn't keep a new data view until you save it. See [Manage Your Data Views](./manage-data-views.md).

## Switch between List and Diagram

Select **List** or **Diagram** at the top of the screen to change how your data views are shown. The data view you've selected stays selected when you switch.

- **List** shows a card for each data view.
- **Diagram** shows how your data views connect to their sources. It starts from the blue **Data Views** node. Select a node to open the level below it: connectors, then connections, then folders, then data views. A connector or folder gets its own node only when it helps tell your data views apart.

An open connection also has a **+** node. Select it to start a new data view on that connection, at the item step.

Select a data view in either view to see its detail beside the list or diagram.

![The Diagram view, with the DPUse File Store Emulator connection linked to engagements.csv and its store](./images/data-view-diagram.png)

## Read a data view card

Use the cards in the list to see each data view at a glance. Each card shows:

- the data view's name and the category of its connector, such as **File Store**
- its connection, folder and item
- the store its records load into, with "not loaded yet" until you load them

![A data view card for engagements.csv, from the DPUse File Store Emulator connection](./images/data-view-card.png)

A bar along the bottom of the card shows how much of the item has been audited. It's green when the whole item has been audited and blue when only part of it has. When DPUse can't tell an item's size, such as for a table in a database, the card shows **Partly audited** instead. See [Audit an Item](./audit-an-item.md).

## Related

- [Quick Start Tutorial](../../getting-started/quick-start.md)
- [Manage Your Data Views](./manage-data-views.md)
- [Connectors and Connections](../../concepts/connectors-vs-connections.md)
