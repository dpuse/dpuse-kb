---
title: Manage Your Data
section: Manage Your Account and Settings
tags: [manage data, browser storage, activity, privacy, connections, cookies, local storage, clear data, delete]
audience: user
---

# Manage Your Data

Use **Manage Your Data** to see your data wherever it's kept: in your browser, in your account and in the record of your activity. You can also check how much space DPUse uses in your browser and remove what you no longer want. You don't need to sign in to use it.

## Open Manage Your Data

To open **Manage Your Data**, select the settings button in the bottom-left corner of the Workbench, and then select **Manage your data** under **Workspace** in the menu.

**Manage Your Data** opens over the Workbench, with a list on the left and the details of what you select beside it. On a narrow screen, such as a phone, the list appears first, and the details replace it when you select something.

The list starts with **Overview**, and then has a group for each place your data is kept:

| Group             | What it lists                                                                |
| ----------------- | ---------------------------------------------------------------------------- |
| **This browser**  | Each kind of browser storage, with its size                                  |
| **Your account**  | **Account**, **Connections** and **Sign-in**                                 |
| **Your activity** | **Actions and page views**, **Errors**, **Performance**, **Sign-in history** |

## See all your data at a glance

To see everything in one place, select **Overview** at the top of the list. It has the same three groups as the list, followed by **Other services**:

- **This browser** shows how much space DPUse uses in your browser and what uses it.
- **Your account** and **Your activity** name each part of your data and the service that keeps it, such as **Kept by Cloudflare**. To see a part's details, select its name.
- **Other services** names each service DPUse uses to keep your data, with what it's used for and what it receives.

A part you can't open yet is dimmed.

## Check how much space DPUse uses

To see how much space DPUse uses in your browser, select **Overview**. Under **This browser**, it shows:

- how much of the space the browser allows is in use, as a bar
- **Space allowed**, **Space used** and **Free space**
- **What uses the space**, as a second bar divided by kind of storage, with the size and share of each kind

To see the details of one kind of storage, select its name.

The sizes are the browser's estimates. The browser sets the space allowed from your disk, so it may be different next time.

## See what DPUse keeps in your browser

Under **This browser**, the list has an item for each kind of storage your browser offers, with its size beside it. These are the browser's own names for its storage:

| Item                   | What it holds                                                 |
| ---------------------- | ------------------------------------------------------------- |
| **Cookies**            | The cookies the app can read                                  |
| **Local storage**      | Settings kept in this browser                                 |
| **Session storage**    | Entries for the current tab                                   |
| **IndexedDB**          | Databases, including the one that holds your saved data views |
| **File system (OPFS)** | Files, such as the databases that hold records you've loaded  |

To see an item's details, select it in the list.

- **Cookies**, **Local storage** and **Session storage** list each entry they hold, with its size. To see an entry's value, select the entry.
- **IndexedDB** lists its databases, and **File system (OPFS)** lists its files with their sizes.

Three of the items need a little more explanation:

- **Cookies** shows only the cookies the app can read. Others, such as some sign-in cookies, are hidden from it.
- **Local storage** holds settings such as the appearance and the sizes of the panes. It also holds a random ID for this browser, which lets DPUse show you the activity recorded here.
- **Session storage** belongs to the current tab only, and the browser clears it when you close the tab.

## Review your account

The items under **Your account** are available once you've signed in. Until then they're dimmed.

- **Account** shows your account ID. To change your account, select **Manage your account**.
- **Connections** lists the services you've connected to your account, such as Dropbox. DPUse keeps the access each one gave, so it can read from it for you. It doesn't keep the data held there.
- **Sign-in** shows the email address you sign in with.

Each item also names the service that keeps it, beside **Kept by**.

Today, you can't remove a connection here.

## Review your activity

To see what DPUse has recorded about your use of the app, select an item under **Your activity**. Each one covers the last 30 days:

- **Actions and page views** lists what you did in the app and the pages you opened.
- **Errors** lists the errors the app met while you used it.
- **Performance** shows how quickly the app loaded and responded for you.

Events are listed newest first, each with its type and when it happened. To see everything recorded for an event, including the browser you used and your approximate location, select it. To see older events, select **Show more**.

**Performance** starts with the web vitals, which measure how quickly pages load, respond and settle. It then lists each measurement under **Measurements**.

- Each vital shows its median, 75th percentile and maximum, beside the range Google counts as good. Google judges a vital by its 75th percentile.
- Each vital also shows the figures for all users, so you can tell whether a slow vital is particular to your browser.
- Under each vital are the parts its time went on, and the element or script behind its worst measurement. They show where to look when a vital is slow.
- Each browser performs differently, so the figures are for one browser at a time. To see another browser's figures, choose it in **Browser**, which starts with this one.

What you see depends on whether you've signed in:

- **Signed in**, you see your account's activity. You also see what was recorded without signing in on any browser where you've signed in too.
- **Not signed in**, you see only what was recorded on this browser while no one was signed in.

DPUse keeps activity for 30 days, so older events no longer appear.

Today, **Sign-in history** isn't available, so it's dimmed.

## See what other services receive

DPUse uses other services to run the app and keep your data. To see what each one is used for and what it receives, select **Overview**, and then find **Other services**.

| Service        | Used for                                |
| -------------- | --------------------------------------- |
| **Axiom**      | Recording your activity for 30 days     |
| **Cloudflare** | Hosting DPUse, and storing your account |
| **Hanko**      | Signing you in                          |

## Remove one item from your browser

To remove a database or a file, select **IndexedDB** or **File system (OPFS)** in the list, select the delete button beside the database or file, and then confirm with **Delete**. You can't bring it back.

To empty **Cookies**, **Local storage** or **Session storage**, select it in the list, and then select **Clear cookies**, **Clear local storage** or **Clear session storage**. Confirm with **Clear**.

- Clearing cookies may sign you out.
- Clearing local storage returns your settings to their defaults the next time DPUse loads. Records you loaded to investigate a data view need loading again. This browser also gets a new ID, so your activity no longer shows what was recorded here before while you weren't signed in.

## Remove everything from your browser

To remove everything DPUse keeps in this browser, select **Overview**, select **Clear browser data**, and then confirm with **Clear and reload**.

This removes your data views too, and they aren't saved anywhere else, so you can't bring them back. You may be signed out, and DPUse then reloads. It doesn't remove what's kept in your account or your activity.

To remove only your data views as you sign out of a shared computer, see [Data Privacy and Security](../concepts/data-privacy-security.md).

## Related

- [Data Privacy and Security](../concepts/data-privacy-security.md)
- [Manage Your Account](./manage-account.md)
