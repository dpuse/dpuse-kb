---
title: Manage Your Data Views
section: Establish Data Views
tags: [data view, save, discard, rename, delete, refresh, item changed]
audience: user
---

# Manage Your Data Views

This page shows you how to open, rename, save and delete your data views, and what to do when the item behind one changes. Everything here starts in **Establish Data Views**, the first option in the Studio.

## Open a data view

1. In **Establish Data Views**, select a data view in the list or the diagram. Its detail opens beside it.
2. Select **Open** at the bottom of the screen.

DPUse opens the data view at **Explore Data**. If its records haven't been loaded yet, it opens at the item step instead, so you can check the item first.

You can also open a data view by selecting it twice in quick succession, or with the arrow on its card.

![The detail of a data view, with its connection, folder, item and store, and its columns](./images/data-view-detail.png)

The numbered arrows beside the connection, the item and the store go to the step that changes them: **1** to **Select Connection**, **2** to the item step and **3** to **Explore Data**.

## Rename or describe a data view

1. Select the data view to show its detail.
2. Select the pencil beside its name.
3. Change the **Label** or the **Description**.
4. Select **Save**.

![The edit dialog, with the Label and Description fields and the Save button](./images/edit-data-view.png)

If you close the dialog without saving, your edits are dropped. A description helps you and others remember what the data view shows and what it's for.

## Save or discard your changes

DPUse keeps your changes in the page until you save them. **Save** and **Discard** sit in the pill at the bottom of the screen.

- **Save** keeps your changes. It's dimmed until you've opened an item, because a data view needs one.
- **Discard** drops your changes. DPUse asks you to confirm first. A saved data view goes back to how it was. A new data view is lost.

Both are dimmed while records are loading. Wait for the load to finish, or stop it.

Moving between the steps of one data view keeps your changes. Leaving the data view with unsaved changes asks **Discard Changes?**. Select **Stay** to go back, or **Discard** to drop them. If you reload the page or close the tab, your browser warns you first.

Signing in or out drops any unsaved changes, so save before you do either.

## Refresh a data view when its item changes

When the item behind a saved data view changes at its source, DPUse shows a notice on the item step and on **Explore Data**: "This item was changed on… This data view shows the earlier version."

- Select **Refresh** to read the item again. DPUse keeps your reading choices and audits the same amount as before. From **Explore Data**, it then loads the records again.
- Select **Ignore** to hide the notice. It comes back when you reload the page or the item changes again.

If the item's columns have changed, DPUse resets the column types you chose and says so. Check them, then audit the item again. See [Check Column Types](./check-column-types.md).

A refresh is a change, so select **Save** to keep it.

## Delete a data view

1. Select the data view to show its detail.
2. At the bottom of the detail, select **Delete Data View**.
3. Select **Delete** to confirm.

You can't undo this.

## Know where your data views are kept

DPUse keeps your data views in this browser. If you aren't signed in, anyone using this browser while signed out can see them. When you sign in, DPUse offers to move them into your account. See [Account Setup](../../getting-started/account-setup.md).

## Related

- [Establish Data Views](./index.md)
- [Select and Preview an Item](./select-item.md)
- [Load and Explore Data](./explore-data.md)
