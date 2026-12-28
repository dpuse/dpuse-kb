---
title: Choose the Table in a File
section: Establish Data Views
tags: [data view, json, json lines, structure, nested, read as table]
audience: user
---

# Choose the Table in a File

A JSON or JSON Lines file can hold data inside other data, such as a list of orders inside a customer. DPUse needs to know which part to read as the table. Use the **Structure** tab of the **Select Item** step to choose it.

## Open the Structure tab

Open the **Structure** tab to see the parts of your file.

1. Select a JSON or JSON Lines file.
2. Select the **Structure** tab above the preview.

The tab shows the file as a tree, starting from **Whole file**. Each list shows how many items it holds, and each object shows how many keys it has. Select a line to open the parts inside it.

![The Structure tab for people.json, with Whole file read as the table and the first of its 20 items listed below it](./images/structure-tab.png)

If the file has more than one part that could be a table, the status tells you, such as "3 tables found. Choose one to preview its records."

## Pick the part that reads as rows

Pick a list of objects, because it reads naturally as a table, with one record for each object. DPUse marks each part like this with a table icon.

1. Select the part you want.
2. Select **Read as table**.

DPUse reads that part and shows its records in the **Table** tab. The part in use is marked **Read as the table**.

## Change to another part

To read a different part, go back to the **Structure** tab, select that part, and select **Read as table** again. To read the file from the top, select **Whole file**, then **Read as table**.

If a part can't be read, the tree shows "This part could not be read. Select to try again." Any problem in the file's syntax appears with its line and column.

## Related

- [Select and Preview an Item](./select-item.md)
- [Supported File Formats](./file-formats.md)
