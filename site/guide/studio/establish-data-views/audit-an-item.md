---
title: Audit an Item
section: Establish Data Views
tags: [data view, audit, column types, issues, key, unique, mandatory]
audience: user
---

# Audit an Item

A preview reads only the start of an item. An audit reads further, up to the whole item, and checks every value it reads. Audit an item before you load it, so you can trust its column types and spot problems early.

## Know why to audit

Use an audit to find what a preview can't see. Say a file has 50,000 records and the preview shows the first few hundred. The preview can't see a date written another way on record 30,000, or a column that's empty near the end, but an audit can.

An audit:

- counts the values in each column again, across everything it reads
- finds issues beyond the preview, such as a quote that's never closed
- can find a header line the preview missed
- tells you whether a column appears to be a key, unique or mandatory, once it has read the whole item

DPUse doesn't audit for you, so you decide when to audit and how much to read.

## Choose how much to audit

1. In the **Select Item** step, select **Audit**.
2. Choose a size, or choose **All** to audit the whole item.

Any size larger than the item is dimmed. A larger audit takes longer, but it tells you more.

![The Audit menu open below the toolbar, with the Audit button outlined and sizes from 64 KiB to All](./images/audit-menu.png)

## Follow an audit

While an audit runs, the status at the bottom shows how many records it has read and how long it has taken.

- Select **Stop** to end the audit early. DPUse keeps what it has read so far.
- While an audit runs, you can't change how the item is read or its column types, and **Explore** is dimmed.
- If you select another item or leave the step, the audit stops and DPUse discards its results.

When the audit finishes, the status shows how many records it read and how many issues it found.

## Audit an item again

To audit an item again, select **Audit** and choose a size. The same sizes stay in the list after an audit, even one of the whole item, so you can audit less of it next time.

## Read the results

An audit's results appear in three places:

- **Issues** appear above the tabs. See [Select and Preview an Item](./select-item.md).
- **Column marks** appear on the column names after a full audit. A key marks a column that appears to be a key, and an asterisk marks one that appears to be mandatory. See [Column Details](./column-details.md).
- **Columns that need checking**, such as one with values that don't fit its type, are marked with a warning in **Find column**. See [Check Column Types](./check-column-types.md).

The data view's card shows how much of the item has been audited. An audit counts as a change, so select **Save** to keep it.

## Related

- [Select and Preview an Item](./select-item.md)
- [Check Column Types](./check-column-types.md)
- [Column Details](./column-details.md)
