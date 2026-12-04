---
title: Load and Explore Data
section: Establish Data Views
tags: [data view, explore data, load, store, records, transform, step 3]
audience: user
---

# Load and Explore Data

**Explore Data** is the third step of a data view. DPUse loads every record of your item into a store in your browser, and you look through them. It's where you confirm that the data view gives you the data you expect.

## Load the data

When you select **Explore** in the item step, DPUse moves here and starts loading straight away.

If you arrive another way, such as from the steps along the top, DPUse doesn't load by itself:

- "This data has not been loaded yet." Select **Load data**.
- "This data view has changed since this data was loaded." Select **Load again**.

While records load, the status at the bottom shows how many have loaded and how long it has taken. Select **Stop** to end the load early. DPUse keeps any records it loaded before. Select **Try again** to start again.

If DPUse finds that the item's columns have changed since its preview, it loads nothing and asks you to check the item. Go back to the item step, check the preview, then load again.

## Choose where the records are stored

DPUse keeps your records in a store inside your browser. They aren't sent anywhere else.

If more than one store is available, choose one from the list in the toolbar. The first choice, marked **(auto)**, is the store DPUse uses by default. Choosing another store loads the records into it.

Only one tab or window can use the store at a time. If another has it open, select **Use it here** to move it to this tab. The records loaded in the other tab will need loading again there.

Some private browser windows have no storage, so you can't load records in them.

## Browse the records

Use the two tabs at the right of the toolbar:

- **Table** shows the records. Scroll to see more. Columns you chose to ignore aren't shown.
- **Details** shows a summary of the data view: its item, how it's read, and what the audit and load found.

![The Explore Data step after loading all records of engagements.csv, with the records in the Table tab and the Table and Details tabs outlined](./images/explore-data.png)

## Look at a column

Select a column's name to see its details, or use **Find a column**. The details show the column's values and formats. See [Column Details](./column-details.md).

You can't change a column's type here. Select **Change how this column is read** to go back to the item step with that column open. See [Check Column Types](./check-column-types.md).

## Fix records that didn't load

When something goes wrong, DPUse lists it above the table:

- **Records that couldn't be read**, such as "3 records could not be read, so they were not loaded." The first few are listed with where they are.
- **Characters that couldn't be read** with the chosen encoding. They load as `�`. See [How File Encoding Works](./file-encoding.md).
- **Values that didn't fit their column's type**, which loaded blank. Select **Check this column** to fix the column in the item step.

After a fix, load the data again.

## Try the Transform panel

Select **Transform** in the toolbar to open a panel for shaping the records. It's an early version: it shows sample column names rather than your own, and **Apply** is dimmed, so it doesn't change your records yet.

The panel has five parts, each built up with **+**:

- **Select Columns**: pick the columns to show, and drag them into order.
- **Filter Rows**: keep only records that meet conditions, such as a status equal to a value.
- **Group Rows**: group records by one or more columns.
- **Filter Row Groups**: keep only groups that meet conditions.
- **Sort Rows**: sort by one or more columns, each ascending or descending.

Select **✕** to close the panel.

## Related

- [Select and Preview an Item](./select-item.md)
- [Column Details](./column-details.md)
- [Manage Your Data Views](./manage-data-views.md)
