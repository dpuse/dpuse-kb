---
title: Load and Explore Data
section: Establish Data Views
tags: [data view, explore data, load, store, records, transform, step 3]
audience: user
---

# Load and Explore Data

**Explore Data** is the third step of a data view. DPUse loads every record of your item into a store in your browser, so you can look through them. Use this step to confirm that the data view gives you the data you expect.

## Load the data

When you select **Explore** in the **Select Item** step, DPUse opens **Explore Data** and starts loading straight away.

If you arrive another way, such as from the steps along the top, DPUse doesn't load the data by itself. Instead, it shows one of these messages:

- "This data has not been loaded yet." Select **Load data**.
- "This data view has changed since this data was loaded." Select **Load again**.

While records load, the status at the bottom shows how many have loaded and how long it has taken. Select **Stop** to end the load early. DPUse keeps any records it loaded before. Select **Try again** to start again.

If DPUse finds that the item's columns have changed since its preview, it loads nothing and asks you to check the item. Go back to the **Select Item** step, check the preview, and then load the data again.

## Choose where the records are stored

DPUse keeps your records in a store inside your browser and doesn't send them anywhere else.

If more than one store is available, choose one from the list in the toolbar. The store DPUse uses unless you choose another is tagged **Default** in the list. Choosing another store loads the records into it.

Only one tab or window can use the store at a time. If another tab or window has it open, select **Use it here** to move the store to this tab. The other tab will then need to load its records again.

Some private browser windows have no storage, so you can't load records in them.

## Browse the records

Use the two tabs at the right of the toolbar to browse your records:

- **Table**: Shows the records. Scroll to see more. Columns you chose to ignore don't appear.
- **Details**: Shows a summary of the data view, including its item, how the item is read, and what the audit and load found. To see its **Columns** table at full width, see [Manage Your Data Views](./manage-data-views.md#see-the-whole-columns-table).

![The Explore Data step after loading all records of engagements.csv, with the records in the Table tab and the Table and Details tabs outlined](./images/explore-data.png)

## Look at a column

Select a column's name, or use **Find a column**, to open the column's details. The details show its values and formats. See [Column Details](./column-details.md).

You can't change a column's type here. Select **Change how this column is read** to return to the **Select Item** step with that column open. See [Check Column Types](./check-column-types.md).

## Fix records that didn't load

When something goes wrong, DPUse lists the problem above the table:

- **Records that couldn't be read**, such as "3 records could not be read, so they were not loaded." The first few are listed with their location.
- **Characters that couldn't be read** with the chosen encoding. These load as `�`. See [How File Encoding Works](./file-encoding.md).
- **Values that didn't fit their column's type**, which loaded blank. Select **Check this column** to fix the column in the **Select Item** step.

After you make a fix, load the data again.

## Try the Transform panel

Select **Transform** in the toolbar to open a panel for shaping your records. The panel is an early version. It shows sample column names rather than your own, and **Apply** is dimmed, so it doesn't change your records yet.

The panel has five parts, and you build up each one with **+**:

- **Select Columns**: Choose the columns to show, and drag them into order.
- **Filter Rows**: Keep only the records that meet conditions, such as a status equal to a value.
- **Group Rows**: Group records by one or more columns.
- **Filter Row Groups**: Keep only the groups that meet conditions.
- **Sort Rows**: Sort by one or more columns, each in ascending or descending order.

Select **✕** to close the panel.

## Related

- [Select and Preview an Item](./select-item.md)
- [Column Details](./column-details.md)
- [Manage Your Data Views](./manage-data-views.md)
