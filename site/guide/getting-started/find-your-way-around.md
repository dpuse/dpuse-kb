---
title: Find Your Way Around
section: Get Started
tags: [workbench, studio, assistant, session, layout, navigation]
audience: user
---

# Find Your Way Around

The DPUse **Workbench** opens in your browser and gives you two ways to work with your data: the **Studio** on the left and the **Assistant** on the right. This page shows you where everything is:

- ![Studio button](./images/studio-button.svg) [Use the Studio](#use-the-studio) to work with your data through screens and menus.
- ![Assistant button](./images/assistant-button.svg) [Use the Assistant](#use-the-assistant) to chat with an AI and search this help.
- ![Switch icon](./images/switch-sections.svg) [Switch between the Studio and the Assistant](#switch-between-the-studio-and-the-assistant), or show them side by side.
- ![Manage Plugins icon](./images/option-manage-plugins.svg) [Manage your plugins](#manage-your-plugins), which the Studio's options rely on.
- ![Session button](./images/session-button.svg) [Manage your session](#manage-your-session) to sign in and change the appearance or language.

## ![Studio button](./images/studio-button.svg) Use the Studio

Use the Studio to work with your data through its screens and menus.

To show the Studio, select **Studio** in the top-left corner. On a wide screen, the option bar runs down the Studio's left edge, below the **Studio** button. It holds an icon for each of the Studio's five options.

<WorkbenchDiagram scene="studio-button" description="The Studio button, outlined, in the top-left corner of the Workbench, above the option bar and beside the Studio's title" />

On a narrow screen, such as a phone, the option bar is hidden to leave room for the screen you're working on. To show or hide it, select **Studio** while the Studio is showing. The option bar also closes when you choose an option.

<WorkbenchDiagram scene="option-bar-narrow" description="The option bar open over the Studio on a phone, with the Studio button that opens it outlined in the top-left corner" />

The options are:

- ![Establish Data Views icon](./images/option-establish-data-views.svg) **Establish Data Views**: Choose a connection to a data source and an item to work with, then audit the item and load its records.
- ![Contextualise Data icon](./images/option-contextualise-data.svg) **Contextualise Data**: Map your data to the events in a context model, so data from different systems can be combined and compared. Today, you can browse context models and create event queries.
- ![Explore Presentations icon](./images/option-explore-presentations.svg) **Explore Presentations**: See data through ready-made presentations, such as charts and tables. Today, they show sample data rather than your own.
- ![Build Data Apps icon](./images/option-build-data-apps.svg) **Build Data Apps**: Follow recipes to build apps of your own. This screen is still being built.
- ![Manage Plugins icon](./images/option-manage-plugins.svg) **Manage Plugins**: See the plugins that the other options rely on.

The Studio's home screen lists the same options. The first three are numbered as steps 1 to 3, because you usually work through them in that order.

To establish your first data view, follow the [Quick Start Tutorial](./quick-start.md).

## ![Assistant button](./images/assistant-button.svg) Use the Assistant

Use the Assistant to work with your data by chatting, and to search for help.

To show the Assistant, select **Assistant** in the top-right corner.

<WorkbenchDiagram scene="assistant-button" description="The Assistant button, outlined, in the top-right corner of the Workbench" />

The Assistant holds two panels, **Chat** and **Library**:

- **Chat**: Ask the AI, in plain language, to work with your data or to explain DPUse. It does the work with the same tools the Studio uses, in your browser. Today it can list your connections and connectors, list a connection's items and preview an item. It can't yet establish or save a data view for you.
- **Library**: Search and browse this help, and the connectors, context models and data views available to you. Show it beside the Chat or the Studio to look things up while you work.

When the Assistant is wide enough, the **Chat** and **Library** buttons sit beside the **Assistant** button, and both panels can appear side by side. Select a panel's button to show it, and select it again to hide it while the other panel is showing. The last panel showing always stays open.

<WorkbenchDiagram scene="chat-library-buttons" description="The Chat and Library buttons, outlined, beside the Assistant button in the top-right corner" />

When the Assistant is narrower, you see one panel at a time. A switch labelled **Chat** and **Library** takes the place of the Assistant's title, and you select a side to bring that panel to the front.

## ![Switch icon](./images/switch-sections.svg) Switch between the Studio and the Assistant

On a wide screen, the Studio and the Assistant can appear side by side, each with its button in its own top corner. Drag the divider between them to change how much room each one has.

<WorkbenchDiagram scene="sections-wide" description="The tops of the Studio and the Assistant side by side, with the Studio button outlined on the left and the Assistant button outlined on the right" />

- To show a section beside the other, select its button.
- To hide a section while both are showing, select its button again.
- When only one section is showing, its button does nothing, so the screen is never empty. To hide that section, first show the other one.

On a narrow screen, such as a phone, you see one section at a time, and both buttons stay at the top of the screen.

- To switch to the Studio, select **Studio** in the top-left corner. When the Studio is already showing, **Studio** shows or hides the option bar instead.

    <WorkbenchDiagram scene="assistant-narrow" description="The Assistant on a phone, with the Studio button outlined in the top-left corner" />

- To switch to the Assistant, select **Assistant** in the top-right corner. When the Assistant is already showing, **Assistant** does nothing.

    <WorkbenchDiagram scene="studio-narrow" description="The Studio on a phone, with the Assistant button outlined in the top-right corner" />

## ![Manage Plugins icon](./images/option-manage-plugins.svg) Manage your plugins

Use **Manage Plugins** to see the plugins that the Studio's options rely on. A plugin adds something to DPUse, such as a way to reach a data source or a set of ready-made presentations.

To open it, select **Manage Plugins** at the bottom of the option bar. Its icon sits apart from the other options, because it supports them rather than being a step.

<WorkbenchDiagram scene="plugins-option" description="The Manage Plugins icon, outlined, at the bottom of the option bar, above the session button" />

On a narrow screen, such as a phone, select **Studio** first to show the option bar. You can also open it from the Studio's home screen, under **Plugins**.

The screen has a tab for each kind of plugin, and its home tab lists them too.

![The Manage Plugins screen, with its row of tabs outlined above the Contexts, Connectors, Presenters, Cookbooks and Tools cards](./images/manage-plugins.png)

Each tab lists one kind of plugin:

- **Contexts**: Plugins that describe your business as areas, models, entities and events. Select a context to browse its areas and models.
- **Connectors**: Plugins that reach your data sources, such as file stores, databases and applications.
- **Presenters**: Plugins that hold the ready-made presentations you can explore.
- **Cookbooks**: Plugins with recipes for building data apps in the tools you already use.
- **Tools**: Plugins that do specialist jobs, such as reading files and drawing charts.

To see a plugin's details, such as its version and links to its website and documentation, select it in the list. A connector also shows whether it needs a DPUse account, how it signs in, what it can do and which of your connections use it.

Today, you can see the plugins available to you, but you can't add or hide them.

## ![Session button](./images/session-button.svg) Manage your session

To open the **Session** menu, select the session button in the bottom-left corner. The button shows a grey outline of a person until you sign in.

<WorkbenchDiagram scene="session-button" description="The session button, outlined, in the bottom-left corner of the Workbench" />

From the **Session** menu, you can:

- **Sign in / Register** to keep your work in your account
- **Manage account** and **Manage data**
- change the **Appearance** to **System**, **Light** or **Dark**, and change the **Language**
- **Sign out**

You don't need to sign in to get started. See [Set Up Your Optional Account](./account-setup.md) for what an account gives you.
