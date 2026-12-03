---
title: Quick Start Tutorial
section: Getting Started
tags: [setup, workflow, first steps, data view]
audience: user
---

# Quick Start Tutorial

This quick start walks you through your first data view, using sample files that come with DPUse. You'll pick a file, check how DPUse reads it, load its records and save your work. You don't need an account to follow it.

## Start a data view

A data view is how you bring data into DPUse. You build one in **Establish Data Views**, the first area of the Studio.

1. In the Studio, select **Establish Data Views**.
2. Select **Data View** to add a new data view.

The new data view opens at its first step, **Select Connection**. The steps along the top show where you are.

## Choose a connection

A connection is how DPUse reaches a data source, such as a Dropbox account or a database. Some connections are ready to use without signing in. **DPUse File Store Emulator** is one of them. It holds sample files, so it's a safe place to start.

1. In the list of connections, select **DPUse File Store Emulator**.
2. Select **Select**.

DPUse moves to the next step, **Select File**, and lists the connection's folders.

## Pick a file and check the preview

In the **Select File** step, you choose the file you want and check that DPUse reads it correctly.

1. Open **Application**, then **HR**, then **Workforce**.
2. Select **engagements.csv**. DPUse shows its first records as a table.
3. Check **Format** and **Encoding** above the preview. DPUse works these out for you.

If the preview looks wrong, see [How DPUse Reads a File](../studio/establish-data-views/reading-a-file.md). If letters look garbled, such as `CafÃ©` instead of `Café`, see [How File Encoding Works](../studio/establish-data-views/file-encoding.md).

## Load the data

When the preview looks right, you load every record in the file.

1. Select **Explore**.
2. DPUse moves to the **Explore Data** step and loads the records. You can select **Stop** to end the load early.
3. Scroll through the records to check them.

## Save your data view

DPUse doesn't keep your data view until you save it.

1. Select **Save**.

Your data view now appears in the list in **Establish Data Views**. If you aren't signed in, DPUse keeps it in this browser. Anyone using this browser while signed out can see it. When you sign in, DPUse offers to move it into your account. Select **Move to account** to do that.

## Sign in to keep your work

Signing in keeps your data views in your account. It also lets you use connections that need your own sign-in, such as Dropbox or Google Drive.

1. Select the session button.
2. Sign in with Apple, GitHub, Google, Microsoft or your email address.

For more about accounts, see [Account Setup](./account-setup.md).

## Keep going

- **Contextualise Data**: Relate your data to the business events it describes.
- **Explore Presentations**: Browse the presentations available to you.
- **Assistant**: Ask questions in the chat, or search these pages in the library.
- [Connectors](/connectors/): See every data source DPUse can connect to.
