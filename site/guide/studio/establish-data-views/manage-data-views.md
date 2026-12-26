---
title: Manage Your Data Views
section: Establish Data Views
tags: [data view, save, discard, rename, delete, refresh, item changed]
audience: user
---

# Manage Your Data Views

Use this page to open, rename, save and delete your data views, and to know what to do when the item behind one changes. Everything here starts in **Establish Data Views**, the first option in the Studio.

## Open a data view

Open a data view to carry on working with it.

1. In **Establish Data Views**, select a data view in the list or the diagram. Its detail opens beside it.
2. Select **Open** at the bottom of the screen.

DPUse opens the data view at **Explore Data**. If its records haven't been loaded yet, it opens at the **Select Item** step instead, so you can check the item first.

You can also open a data view by selecting it twice in quick succession, or by selecting the arrow on its card.

![The detail of a data view, with its connection, folder, item and store, and its columns](./images/data-view-detail.png)

The numbered arrows beside the connection, the item and the store take you to the step that changes each one: **1** to **Select Connection**, **2** to **Select Item** and **3** to **Explore Data**.

## See the whole Columns table

Expand the **Columns** table when it's too wide for the detail. The table lists each column of the data view with its type, its values and its formats, and it scrolls sideways when it doesn't fit.

To see the table at the full width of the screen, select the expand button on the right of the **Columns** heading. The table opens in a dialog. To close the dialog, select the ✕ or press Escape.

The expand button is dimmed while the whole table is already in view. The dialog shows the same columns as the detail. A data view with more than ten columns shows its first ten, so to see every column in the dialog, first select the link under the table, such as **Show all 24 columns**.

The **Details** tab of **Select Item** and of **Explore Data** shows the same table, with the same button.

## Rename or describe a data view

Give a data view a clear name and description, so you and others remember what it shows and what it's for.

1. Select the data view to show its detail.
2. Select the pencil beside its name.
3. Change the **Label** or the **Description**.
4. Select **Save**.

![The edit dialog, with the Label and Description fields and the Save button](./images/edit-data-view.png)

If you close the dialog without saving, DPUse drops your edits.

## Save or discard your changes

Use **Save** and **Discard**, in the pill at the bottom of the screen, to keep or drop your changes. DPUse holds your changes in the page until you save them.

- **Save** keeps your changes. It's dimmed until you've opened an item, because a data view needs one.
- **Discard** drops your changes after you confirm. A saved data view returns to how it was, and a new data view is lost.

Both buttons are dimmed while records are loading, so wait for the load to finish or stop it.

Moving between the steps of one data view keeps your changes. If you leave the data view with unsaved changes, DPUse asks **Discard Changes?**. Select **Stay** to go back, or **Discard** to drop your changes. If you reload the page or close the tab, your browser warns you first.

Signing in or out drops any unsaved changes, so save before you do either.

## Refresh a data view when its item changes

Refresh a saved data view when the item behind it changes at its source. DPUse tells you with a notice on **Select Item** and on **Explore Data**: "This item was changed on… This data view shows the earlier version."

- Select **Refresh** to read the item again. DPUse keeps your reading choices and audits the same amount as before. When you refresh from **Explore Data**, DPUse then loads the records again.
- Select **Ignore** to hide the notice. It returns when you reload the page or when the item changes again.

If the item's columns have changed, DPUse resets the column types you chose and tells you. Check the column types, then audit the item again. See [Check Column Types](./check-column-types.md).

A refresh counts as a change, so select **Save** to keep it.

## Delete a data view

Delete a data view you no longer need.

1. Select the data view to show its detail.
2. At the bottom of the detail, select **Delete Data View**.
3. Select **Delete** to confirm.

You can't undo a deletion.

## Know where your data views are kept

DPUse keeps your data views in this browser. If you aren't signed in, anyone who uses this browser while signed out can see them. When you sign in, DPUse offers to move them into your account. See [Set Up Your Optional Account](../../getting-started/account-setup.md).

## Related

- [Establish Data Views](./index.md)
- [Select and Preview an Item](./select-item.md)
- [Load and Explore Data](./explore-data.md)
