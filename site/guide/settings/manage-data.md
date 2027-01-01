---
title: Manage Your Data
section: Manage Your Account and Settings
tags: [manage data, browser storage, activity, app health, issues, errors, privacy, connections, cookies, local storage, clear data, delete]
audience: user
---

# Manage Your Data

Use **Manage your data** to see your data wherever it's kept: in your browser, in the services you've connected and in the record of your activity. You can also follow the issues you've had, check how much space DPUse uses in your browser and remove what you no longer want. You don't need to sign in to use it.

## Open Manage your data

To open **Manage your data**, select the Workspace button in the bottom-left corner of the Workbench, and then select **Manage your data** in the Workspace menu.

**Manage your data** opens over the Workbench, with a list on the left and the details of what you select beside it. On a narrow screen, such as a phone, the list appears first, and the details replace it when you select something. To return to the list, select the Workspace icon at the start of the row under the header.

The list starts with **Overview**, and then has four groups:

| Group                | What it lists                                  |
| -------------------- | ---------------------------------------------- |
| **This browser**     | Each kind of browser storage, with its size    |
| **Your connections** | **Connections**, the services you've connected |
| **Your activity**    | **Session history** and **Usage history**      |
| **App health**       | **Issues** and **Interface performance**       |

Your personal details and the ways you sign in are in [Manage Your Account](./manage-account.md).

## See all your data at a glance

To see everything in one place, select **Overview** at the top of the list. It has the same four groups as the list, followed by the services DPUse uses:

- **This browser** shows how much space DPUse uses in your browser and what uses it.
- **Your connections**, **Your activity** and **App health** name each part of your data and the service that keeps it, such as **Kept by Cloudflare**. To see a part's details, select its name.
- **Services DPUse uses** says what each service is used for and what it receives.

A part you can't open is dimmed.

## Check how much space DPUse uses

To see how much space DPUse uses in your browser, select **Overview**. Under **This browser**, it shows:

- **How much space is used**, as a bar that shows how much of the space the browser allows is in use
- **Space allowed**, **Space used** and **Free space**
- **What uses the space**, as a second bar divided by kind of storage, with the size and share of each kind

To see the details of one kind of storage, select its name.

The sizes are the browser's estimates. The browser sets the space allowed from your disk, so it may be different next time.

## See what DPUse keeps in your browser

Under **This browser**, the list has an item for each kind of storage your browser offers, with its size beside it. An item shows **Unknown** where the browser doesn't report its size. These are the browser's own names for its storage:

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
- **Local storage** holds settings such as the appearance, the language, the region and the sizes of the panes. It also holds a random ID for this browser, which lets DPUse show you the activity recorded here.
- **Session storage** belongs to the current tab only, and the browser clears it when you close the tab.

## Review your connections

To see the services you've connected to your account, such as Dropbox, select **Connections** under **Your connections**. It's available once you've signed in. Until then it's dimmed.

For each connection, you see its ID and your account ID at that service. DPUse also keeps the access each one gave, so it can read from it for you. That access stays on DPUse's servers and is never shown. DPUse doesn't keep the data held at the service.

Today, you can't remove a connection here.

## Check the status of an issue

To find out whether a problem you've had is fixed, select **Issues** under **App health**. It lists the issues you've had in the last 30 days, with the most recent first. You don't need to report them, because DPUse records them for you.

An issue that happens several times is listed once. Under its name, you see how many times it happened to you and when it last happened. Beside its name is its status:

| Status                | What it means                        |
| --------------------- | ------------------------------------ |
| **Open**              | Reported to DPUse, but not fixed yet |
| **Fixed**             | Fixed in the latest version          |
| **Happened again**    | Fixed before, but it has come back   |
| **No action planned** | Reviewed, with no change planned     |
| **Unknown**           | The status isn't available           |

If you still see an issue that's **Fixed**, reload the app to get the latest version.

To see an issue's details, select it. They show when it first and last happened, and **What went wrong** lists the error you met. Where other errors led to it, they're listed too, with the cause last.

What you see depends on whether you've signed in:

- **Signed in**, you see your account's issues from every browser. You also see those that happened in this browser while no one was signed in.
- **Not signed in**, you see only the issues that happened in this browser while no one was signed in.

## Analyse your activity

To review how DPUse has performed for you, select **Interface performance** under **App health**. It's worked out from the events in your **Usage history**.

**Interface performance** shows your Web Vitals, which are Google's metrics for measuring how a web app performs for real users. They're widely adopted across the industry.

| Metric                          | What it measures                                |
| ------------------------------- | ----------------------------------------------- |
| Largest Contentful Paint (LCP)  | Time until the main content is visible          |
| Interaction to Next Paint (INP) | Delay before the app responds to an interaction |
| Cumulative Layout Shift (CLS)   | How much visible content shifts unexpectedly    |
| First Contentful Paint (FCP)    | Time until the first content is visible         |
| Time to First Byte (TTFB)       | Time until the server starts to respond         |

The first three are the Core Web Vitals, which Google uses to assess a page. The other two help to diagnose them.

To see how the app is performing at a glance, check the tiles under **Your ratings**. Each tile gives one metric's rating: **Very good**, **Good**, **Needs improvement** or **Poor**. A metric with no measurements yet shows **Unknown**.

For a short guide to the charts without leaving the page, select the help button beside the introduction. The guide opens in place, and its **Read the full guide** button opens this page.

To ask about your own results, select **Ask the Assistant** in the guide. The dialog closes and the Assistant opens with a question that already includes your results, so you can change the question before you send it. To return to your results, select **Back to Interface performance** at the top of the Assistant.

Under the tiles, each metric has a chart with the detail behind its rating:

- Each metric has two bars, **All users** and **You**, so you can tell whether a slow result is specific to your browser.
- The marker on each bar is the 75th percentile, which is the value Google assesses. It means 75% of visits performed at least this well.
- The colours of each bar show Google's ranges: green for good, yellow for needs improvement and red for poor. The darker green section is the range DPUse counts as very good, which is stricter than Google's good range.
- The metric's rating appears again beside its name, or **Unknown** when the metric has no measurements yet.
- The median and the 95th percentile appear under each bar. The median represents a typical visit and the 95th percentile represents the slowest visits. The thin line across the bar spans the two.
- The small block beside each figure has the colour of the range the figure falls in, so you can see how each one rates without finding it on the bar. To see the range's name, point to the figure.
- **Your breakdown** shows where your time was spent, which helps you find the cause of a slow result. Each part is measured separately, so the parts don't add up to the total. Cumulative Layout Shift is a score, not a time, so it has no breakdown.
- Results are for one browser at a time, because performance varies between browsers. To see another browser's results, select it in **Browser**, which starts with this one.

## Review your usage history

To see every event DPUse has recorded about your use of the app, select **Usage history** under **Your activity**. Axiom is the service that stores these events, and it keeps them for 30 days. DPUse also keeps a copy with Cloudflare for 90 days. Today, you can see only the last 30 days.

Each event has one of four types, and each type has its own colour:

| Type            | What it records              |
| --------------- | ---------------------------- |
| **Error**       | An error the app encountered |
| **Action**      | Something you did in the app |
| **Page view**   | A page you opened            |
| **Performance** | A Web Vitals measurement     |

- **Filter by type.** Under the chart, each type is listed with a count of its events. To hide a type, select it, and a line appears through its name. To show it again, select it once more.
- **Filter by date.** The chart shows the number of events recorded each day, coloured by type. To see one day's events, select that day. To choose a longer period, drag across the chart. To return to the full 30 days, select **Show every day**.
- **Browse the events.** Events are listed newest first, each with its time, type and a summary. Older events load as you scroll.
- **Inspect an event.** To see everything recorded for an event, including the browser you used and your approximate location, select it. The event's type then appears after **Usage history** in the row under the header. To close the event, select **Usage history** in that row.

What you see depends on whether you've signed in:

- **Signed in**, you see your account's events. You also see what was recorded without signing in on any browser where you've signed in too.
- **Not signed in**, you see only what was recorded on this browser while no one was signed in.

## Preview your session history

To see the kind of session history Hanko keeps, select **Session history** under **Your activity**. Hanko is the service that signs you in. Today, the page shows example events, not your own, because DPUse can't read your events from Hanko yet.

**Session history** is available once you've signed in. Until then it's dimmed.

Each event belongs to one of four groups, and each group has its own colour:

| Group              | What it records                                    |
| ------------------ | -------------------------------------------------- |
| **Sign-in**        | A sign-in, or a step in one                        |
| **Sign-out**       | A sign-out                                         |
| **Account change** | A change to your account, such as an added passkey |
| **Failure**        | An attempt that failed                             |

- **Filter the events.** To hide a group, select it under the chart, and a line appears through its name. To show it again, select it once more. To see one day's events, select that day in the chart. To choose a longer period, drag across the chart. To return to the full 30 days, select **Show every day**.
- **Inspect an event.** Each event shows its name, its time and the IP address it came from, which is the network address of the device's connection. To see everything recorded for an event, including the browser used, select it.

## See what third-party services receive

DPUse uses third-party services to run the app and keep your data. To see what each one is used for and what it receives, select **Overview** and go to **Services DPUse uses**.

| Service          | Used for                                                                            |
| ---------------- | ----------------------------------------------------------------------------------- |
| **Axiom**        | Recording your activity for 30 days                                                 |
| **Better Stack** | Grouping errors so they can be fixed                                                |
| **Cloudflare**   | Hosting DPUse, storing your account and keeping a copy of your activity for 90 days |
| **Hanko**        | Signing you in                                                                      |

## Remove one item from your browser

To remove a database or a file, select **IndexedDB** or **File system (OPFS)** in the list, select the delete button beside the database or file, and then confirm with **Delete**. You can't bring it back.

To empty **Cookies**, **Local storage** or **Session storage**, select it in the list, and then select **Clear cookies**, **Clear local storage** or **Clear session storage**. Confirm with **Clear**.

- Clearing cookies may sign you out.
- Clearing local storage returns your settings to their defaults the next time DPUse loads. Records you loaded to investigate a data view need loading again. This browser also gets a new ID, so your activity and issues no longer show what was recorded here before while you weren't signed in.

## Remove everything from your browser

To remove everything DPUse keeps in this browser, select **Overview**, select **Clear browser data**, and then confirm with **Clear and reload**.

This removes your data views too, and they aren't saved anywhere else, so you can't bring them back. You may be signed out, and DPUse then reloads. It doesn't remove your account, your connections or your activity.

For what to remove on a shared computer, see [Data Privacy and Security](../concepts/data-privacy-security.md).

## Related

- [Data Privacy and Security](../concepts/data-privacy-security.md)
- [Manage Your Account](./manage-account.md)
