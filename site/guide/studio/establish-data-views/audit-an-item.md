---
title: Audit an Item
section: Establish Data Views
tags: [data view, audit, column types, issues, key, unique, mandatory]
audience: user
---

# Audit an Item

A preview reads only the start of an item. An audit reads further, up to the whole item, and checks every value it reads. Audit an item when you want to trust its column types and spot problems before you load it.

## Know why to audit

Say a file has 50,000 records and the preview shows the first few hundred. The preview can't see a date written another way on record 30,000, or a column that's empty near the end. An audit can.

An audit:

- counts the values in each column again, across everything it reads
- finds issues past the preview, such as a quote that's never closed
- can find a header line the preview missed
- tells you whether a column appears to be a key, unique or mandatory, once it has read the whole item

DPUse doesn't audit for you. You choose when, and how much.

## Choose how much to audit

1. In the item step, select **Audit**.
2. Choose a size, or **All** for the whole item.

A size larger than the item is dimmed. A larger audit takes longer, but tells you more.

![The Audit menu open below the toolbar, with the Audit button outlined and sizes from 64 KiB to All](./images/audit-menu.png)

## Follow an audit

The status at the bottom shows how many records the audit has read, and how long it has taken.

- Select **Stop** to end it early. DPUse keeps what it read so far.
- While an audit runs, you can't change how the item is read or its column types, and **Explore** is dimmed.
- Selecting another item, or leaving the step, stops the audit and drops its results.

When it finishes, the status says how many records it read, and how many issues it found.

## Audit the whole item again

Once the whole item has been audited, **Audit** changes to **Audit again**. Select it to read the whole item again.

## Read the results

- **Issues** appear above the tabs. See [Select and Preview an Item](./select-item.md).
- **Column marks** appear on the column names after a full audit: a key for a column that appears to be a key, and an asterisk for one that appears to be mandatory. See [Column Details](./column-details.md).
- **Columns that need checking**, such as one with values that don't fit its type, are marked with a warning in **Find column**. See [Check Column Types](./check-column-types.md).

The data view's card shows how much of the item has been audited. An audit is a change, so select **Save** to keep it.

## Related

- [Select and Preview an Item](./select-item.md)
- [Check Column Types](./check-column-types.md)
- [Column Details](./column-details.md)
