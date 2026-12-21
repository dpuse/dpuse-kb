---
title: Select and Preview an Item
section: Establish Data Views
tags: [data view, select item, select file, preview, format, encoding, delimiter, headers, step 2]
audience: user
---

# Select and Preview an Item

**Select File** is the second step of a data view. Use it to choose the file, table or API endpoint you want, and to check that DPUse reads it correctly. For a connection that holds tables or API endpoints, the step is named **Select Table** or **Select API Endpoint** instead.

## Find your item

Browse the list to find the item you want. The list shows what's in your connection, and each folder shows how many items it holds.

1. Select a folder to open it. The folders you've opened appear along the top, after the connection's icon.
2. Select a folder in that trail to go back up to it.
3. Select the item you want.

On a narrow screen, the preview replaces the list. To return to the list, select the back button, which is named after the folder you were in.

## Check the preview

Check the preview to make sure DPUse reads your item correctly. DPUse starts a preview as soon as you select an item. A preview reads only the start of the item, so it's quick even for a large file. For a file, that's about the first 64 KB, and for a table, it's the first 50 records.

The status at the bottom tells you how many records the preview shows, such as "Showing the first 120 records" or "Showing all 20 records".

![The Select File step showing engagements.csv from Application, HR, Workforce, with its records in the Table tab](./images/select-item.png)

The preview has up to four tabs:

- **Table**: the records, under their column names. Select a column name to see its detail. See [Check Column Types](./check-column-types.md).
- **Text**: the file as plain text, with any lines that have a problem shown in colour. Only files have this tab.
- **Structure**: the parts of a JSON or JSON Lines file. See [Choose the Table in a File](./choose-a-table.md).
- **Details**: a summary of the item, how it's read, and what the audit and load found. To see its **Columns** table at full width, see [Manage Your Data Views](./manage-data-views.md#see-the-whole-columns-table).

A tab that doesn't apply to your item is dimmed.

## Change how a file is read

Review how DPUse reads a file, and change any choice that isn't right. DPUse works out how to read the file and shows what it found above the preview. Each choice shows **(auto)** and, where possible, how DPUse found it, such as "(auto, file extension)". You can change any of these:

- **Format**: the kind of file, such as delimited text or JSON. See [Supported File Formats](./file-formats.md).
- **Encoding**: how the file stores its letters. To see the text read several ways side by side, select **Compare encodings…**, the button beside it. See [How File Encoding Works](./file-encoding.md).
- **Parser**: the tool that reads the format. Most files only need the parser DPUse picks.
- **Value delimiter**: the character between values in delimited text, such as a comma or a tab.
- **Headers**: whether the first line of delimited text holds column names.

Changing **Format**, **Encoding**, **Parser** or **Value delimiter** reads the file again, but changing **Headers** doesn't.

A table or API endpoint has none of these choices, because its source already says how to read it. Any setting the source fixes appears as plain text.

For what every option of each setting means, see [File Reading Settings](./reading-settings.md). If the preview looks wrong, see [How DPUse Reads a File](./reading-a-file.md).

## Fix issues the preview finds

Use the issues DPUse lists to find and fix problems in your item. When DPUse finds a problem while reading, it lists the issue above the tabs, such as "A quote opens here and is never closed." Each issue shows where it is, such as "Line 12". Select the line to see it in the **Text** tab.

On the **Table** tab, problems that made DPUse skip records are grouped into one line. Select **Show in text view** to see them.

An error stops DPUse reading the item as a table, so the **Table** tab is dimmed. To fix it, try a different **Format**, **Encoding** or **Value delimiter**, or fix the file at its source.

## Choose where the records will be stored

Choose the store that holds your records when you load the data view. DPUse puts the records in a store in your browser. If more than one store is available, the **Store** list appears with the other choices. **Auto** picks the store DPUse uses by default.

You can change the store later, on **Explore Data**. See [Load and Explore Data](./explore-data.md).

## Move on to Explore Data

Select **Explore** when the preview looks right. DPUse moves to **Explore Data** and starts loading every record.

**Explore** is dimmed when:

- an audit is running: "Wait for the audit to finish"
- the item doesn't read as a table, or it has an error: "Open an item that reads as a table"

Before you load a large item, you may want to audit it first. See [Audit an Item](./audit-an-item.md).

## Related

- [How DPUse Reads a File](./reading-a-file.md)
- [How File Encoding Works](./file-encoding.md)
- [Audit an Item](./audit-an-item.md)
- [Check Column Types](./check-column-types.md)
