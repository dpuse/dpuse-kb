---
title: Manage Your Data
section: Manage Your Account and Settings
tags: [manage data, browser storage, activity, privacy, connections, cookies, local storage, clear data, delete]
audience: user
---

# Manage Your Data

Use **Manage Your Data** to see your data wherever it's kept: in your browser, on DPUse's servers, and with the other services DPUse uses. You can also check how much space DPUse uses in your browser and remove what you no longer want. You don't need to sign in to use it.

## Open Manage Your Data

To open **Manage Your Data**, select the settings button in the bottom-left corner of the Workbench, and then select **Manage your data** under **Workspace** in the menu.

**Manage Your Data** opens over the Workbench, with a list on the left and the details of what you select beside it. On a narrow screen, such as a phone, the list appears first, and the details replace it when you select something.

The list has three sections:

| Section                        | What it shows                                                      |
| ------------------------------ | ------------------------------------------------------------------ |
| **In this browser**            | What DPUse keeps on this device, and the space it uses             |
| **Sent to DPUse**              | **Activity**, **Account** and **Connections**                      |
| **Shared with other services** | **Cloudflare**, **Hanko**, **Axiom**, **Anthropic** and **OpenAI** |

## Check how much space DPUse uses

To see how much space DPUse uses in your browser, select **Overview** under **In this browser**. It shows:

- how much of the space the browser allows is in use, as a bar
- **Space allowed**, **Space used** and **Free space**
- **What uses the space**, as a second bar divided by kind of storage

The sizes are the browser's estimates. The browser sets the space allowed from your disk, so it may be different next time.

## See what DPUse keeps in your browser

Under **In this browser**, the list groups what DPUse keeps by where the browser stores it. These are the browser's own names for its storage:

| Group                  | What it holds                                                 |
| ---------------------- | ------------------------------------------------------------- |
| **Key-value storage**  | **Cookies**, **Local storage** and **Session storage**        |
| **IndexedDB**          | Databases, including the one that holds your saved data views |
| **File system (OPFS)** | Files, such as the databases that hold records you've loaded  |

To see an item's details, such as its size, select it in the list. **Cookies**, **Local storage** and **Session storage** also list each entry they hold.

- **Cookies** shows only the cookies the app can read. Others, such as some sign-in cookies, are hidden from it.
- **Local storage** holds settings kept in this browser, such as the appearance and the sizes of the panes. It also holds a random ID for this browser, which lets DPUse show you the activity recorded here.
- **Session storage** belongs to the current tab only, and the browser clears it when you close the tab.

## Review your activity

To see what DPUse has recorded about your use of the app, select **Activity** under **Sent to DPUse**. It has two tabs, both covering the last 30 days:

- **Events** lists each event, newest first. Each one shows its type, such as **Performance** or **Error**, and when it happened. Select an event to see everything recorded for it, including the browser you used and your approximate location. Select **Show more** to see older events.
- **Web vitals** shows the median, 75th percentile and maximum of each web vital, which measures how quickly pages load, respond and settle. Each browser performs differently, so the figures are for one browser at a time. To see another browser's figures, choose it in **Browser**, which starts with this one. Beside each one is the range Google counts as good. Google judges a vital by its 75th percentile. Under each vital are the parts its time went on, such as the wait for the server, and the element or script behind its worst measurement. They show where to look when a vital is slow. A vital with no measurements shows **Unknown**.

- **Signed in**, you see your account's activity. You also see what was recorded without signing in on any browser where you've signed in too.
- **Not signed in**, you see only what was recorded on this browser while no one was signed in.

DPUse keeps activity for 30 days, so older events no longer appear.

## Review your account and connections

**Account** and **Connections** are available once you've signed in. Until then they're dimmed.

- **Account** shows your email address and account ID. To change your account, select **Manage your account**.
- **Connections** lists the services you've connected to your account, such as Dropbox. DPUse keeps the access each one gave, so it can read from it for you. It doesn't keep the data held there.

Today, you can't remove a connection here.

## See what other services receive

DPUse uses other services to run the app. To see what one is used for and what it receives, select it under **Shared with other services**.

| Service        | Used for                                   |
| -------------- | ------------------------------------------ |
| **Cloudflare** | Hosting the app and DPUse's servers        |
| **Hanko**      | Signing you in                             |
| **Axiom**      | Keeping your activity for 30 days          |
| **Anthropic**  | Answering in the Assistant with its models |
| **OpenAI**     | Answering in the Assistant with its models |

## Remove one item from your browser

To remove a database or a file, select it in the list, select **Delete**, and then confirm with **Delete**. You can't bring it back.

To empty **Cookies**, **Local storage** or **Session storage**, select it in the list, and then select **Clear cookies**, **Clear local storage** or **Clear session storage**. Confirm with **Clear**.

- Clearing cookies may sign you out.
- Clearing local storage returns your settings to their defaults the next time DPUse loads. Records you loaded to investigate a data view need loading again. This browser also gets a new ID, so **Activity** no longer shows what was recorded here before while you weren't signed in.

## Remove everything from your browser

To remove everything DPUse keeps in this browser, select **Overview**, select **Clear all data**, and then confirm with **Clear and reload**.

This removes your data views too, and they aren't saved anywhere else, so you can't bring them back. You may be signed out, and DPUse then reloads.

To remove only your data views as you sign out of a shared computer, see [Data Privacy and Security](../concepts/data-privacy-security.md).

## Related

- [Data Privacy and Security](../concepts/data-privacy-security.md)
- [Manage Your Account](./manage-account.md)
