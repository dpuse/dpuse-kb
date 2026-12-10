---
title: Quick Start Tutorial
section: Get Started
tags: [setup, workflow, first steps, data view]
audience: user
---

# Quick Start Tutorial

This quick start guides you through establishing your first data view with sample files that come with DPUse. You'll choose a file, check how DPUse reads it, load its records and save your work. You don't need an account to follow it.

## Start a data view

Start a data view to bring data into DPUse. You build one in **Establish Data Views**, the first area of the Studio.

1. In the Studio, select **Establish Data Views**.
2. To establish a data view, select **Data View**.

The new data view opens at its first step, **Select Connection**. The steps along the top show where you are.

## Choose a connection

Choose a connection to tell DPUse which data source to reach, such as a Dropbox account or a database. Some connections are ready to use without signing in, including **DPUse File Store Emulator**. It holds sample files, so it's a safe place to start.

1. In the list of connections, select **DPUse File Store Emulator**.
2. Select **Select**.

DPUse moves to the next step, **Select File**, and lists the connection's folders.

## Pick a file and check the preview

In the **Select File** step, choose the file you want and check that DPUse reads it correctly.

1. Open **Application**, then **HR**, then **Workforce**.
2. Select **engagements.csv**. DPUse shows its first records as a table.
3. Check **Format** and **Encoding** above the preview. DPUse works these out for you.

If the preview looks wrong, see [How DPUse Reads a File](../studio/establish-data-views/reading-a-file.md). If letters look garbled, such as `CafÃ©` instead of `Café`, see [How File Encoding Works](../studio/establish-data-views/file-encoding.md).

## Load the data

When the preview looks right, load every record in the file.

1. Select **Explore**.
2. DPUse moves to the **Explore Data** step and loads the records. You can select **Stop** to end the load early.
3. Scroll through the records to check them.

## Save your data view

Save your data view to keep it. DPUse doesn't keep it until you do.

1. Select **Save**.

Your data view now appears in the list in **Establish Data Views**. If you aren't signed in, DPUse keeps it in this browser, and anyone using this browser while signed out can see it. When you sign in, DPUse offers to move it into your account. Select **Move to account** to do that.

## Sign in to keep your work

Sign in to keep your data views in your account. Signing in also lets you use connections that need your own sign-in, such as Dropbox or Google Drive.

1. Select the round settings button in the bottom-left corner of the Workbench.
2. In the **Settings** menu, select **Sign in / Register**.
3. Sign in with the email address and password for your DPUse account.

For more about accounts, see [Set Up Your Optional Account](./account-setup.md).

## Keep going

- **Contextualise Data**: Relate your data to the business events it describes.
- **Explore Presentations**: Browse the presentations available to you.
- **Assistant**: Ask an AI to work with your data or to explain DPUse.
- **Library**: Search and browse this help beside your work.
- [Connectors](/connectors/): See every data source DPUse can connect to.
