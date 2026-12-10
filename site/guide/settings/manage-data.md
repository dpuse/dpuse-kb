---
title: Manage Your Data
section: Manage Your Account and Settings
tags: [manage data, browser storage, space, cookies, local storage, clear data, delete]
audience: user
---

# Manage Your Data

Use **Manage Data** to see what DPUse keeps in your browser, check how much space it uses, and remove what you no longer want. You don't need to sign in to use it.

## Open Manage Data

To open **Manage Data**, select the settings button in the bottom-left corner of the Workbench, and then select **Manage data** in the **Settings** menu.

**Manage Data** opens over the Workbench, with a list on the left and the details of what you select beside it. On a narrow screen, such as a phone, the list appears first, and the details replace it when you select something.

## Check how much space DPUse uses

To see how much space DPUse uses, select **Overview** at the top of the list. It shows:

- how much of the space the browser allows is in use, as a bar
- **What uses the space**, as a second bar divided by kind of storage
- **Space used**, **Free space** and **Space allowed**

The sizes are the browser's estimates. The browser sets the space allowed from your disk, so it may be different next time.

## See what DPUse keeps

The list groups what DPUse keeps by where the browser stores it. These are the browser's own names for its storage:

| Group                  | What it holds                                                 |
| ---------------------- | ------------------------------------------------------------- |
| **Key-value storage**  | **Cookies**, **Local storage** and **Session storage**        |
| **IndexedDB**          | Databases, including the one that holds your saved data views |
| **File system (OPFS)** | Files, such as the databases that hold records you've loaded  |

To see an item's details, such as its size, select it in the list. **Cookies**, **Local storage** and **Session storage** also list each entry they hold.

- **Cookies** shows only the cookies the app can read. Others, such as some sign-in cookies, are hidden from it.
- **Local storage** holds settings kept in this browser, such as the appearance and the sizes of the panes.
- **Session storage** belongs to the current tab only, and the browser clears it when you close the tab.

## Remove one item

To remove a database or a file, select it in the list, select **Delete**, and then confirm with **Delete**. You can't bring it back.

To empty **Cookies**, **Local storage** or **Session storage**, select it in the list, and then select **Clear cookies**, **Clear local storage** or **Clear session storage**. Confirm with **Clear**.

- Clearing cookies may sign you out.
- Clearing local storage returns your settings to their defaults the next time DPUse loads. Records you loaded to investigate a data view need loading again.

## Remove everything

To remove everything DPUse keeps in this browser, select **Overview**, select **Clear all data**, and then confirm with **Clear and reload**.

This removes your data views too, and they aren't saved anywhere else, so you can't bring them back. You may be signed out, and DPUse then reloads.

To remove only your data views as you sign out of a shared computer, see [Data Privacy and Security](../concepts/data-privacy-security.md).

## Related

- [Data Privacy and Security](../concepts/data-privacy-security.md)
- [Manage Your Account](./manage-account.md)
