---
title: Application Architecture
section: Develop
tags: [architecture, workbench, studio, assistant, session, ai, tools]
audience: developer
---

# Application Architecture

The DPUse app, the **Workbench**, gives users two ways to work with their data, the Studio and the Assistant, built on one shared core and a session that underlies both. This page describes how they fit together today and where the design is heading. For a user's view of the same screen, see [Find Your Way Around](/guide/getting-started/find-your-way-around).

## Two ways to work, one core

The **Studio** is the conventional interface: panels, forms, buttons and step-by-step workflows. It fills the left pane.

The **Assistant** is the conversational interface. It fills the right pane and holds the AI chat.

The **Library** is a side panel docked to the right of both, for searching and browsing the help. It has its own button, so it opens beside the Studio, the Assistant or both.

The Studio and the chat share one functional core. The Studio surfaces it through its screens. The chat surfaces it through **tools**, which are capabilities the AI calls on the user's behalf, each described so the AI can reason about when to use it. The tools are client tools: they run in the browser and call the same engine worker as the Studio.

The aim is that anything a user can do in the Studio, they can also do through the chat. That isn't true yet. Today the chat's tools can:

- list connectors and connections, and show one in detail
- browse the items in a connection
- preview an item
- tell the local time

The chat can't yet add or save a data view, contextualise data or open a presentation.

## The Studio

The Studio has four options, reached from its option bar and its home screen:

- **Establish Data Views**: connect to a data source, choose an item, check how it's read, and load its records.
- **Contextualise Data**: browse context models and create event queries. Linking an event query to data views isn't built yet.
- **Explore Presentations**: view ready-made presentations supplied by presenter plugins. They render each presenter's sample data, not the user's.
- **Build Data Apps**: follow cookbook recipes to build apps of your own. This screen is still a placeholder.

The first three form the workflow, shown as steps 1 to 3 on the Studio home screen. The fourth supports it.

## The Assistant

The Assistant holds the chat: an AI assistant with access to the tools listed above. It can also answer questions, using the knowledge base as context.

## The Library

The Library is a search and browse panel over the pages published on the DPUse website, arranged by the site's own navigation. It opens beside the Studio, the Assistant or both. When all three are open, a screen at least 1280px wide shows them all, and a narrower one shows the Library beside whichever of the Studio and the Assistant was used last.

## Session

The session underlies both the Studio and the Assistant. It covers signing in, signing out, account management and session lifecycle handling, all reached from the Workspace menu that the round button in the bottom-left corner opens. The same menu opens **Manage your plugins**, a dialog for browsing the context, connector, presenter, cookbook and tool plugins available, and **Manage your data**, for what DPUse keeps in the browser, the activity it records and the other services it uses. Both are sections of one Workspace dialog, whose first section, **General settings**, holds the same appearance, language and region settings as the menu. They're kept in the browser, not the account. Registering, the social and passkey sign-in buttons, session refresh and every **Manage your account** panel except **Preferences** aren't built yet. When a session expires, the user is signed out without a notice.

Signing in is optional. Data views and event queries are kept in the browser, in one store shared by everyone who uses it, signed in or not. Connections that need the user's own sign-in, such as Dropbox, are only available to a signed-in user.

## Open questions

> **Open question:** Knowledge management, the process of creating, organising and maintaining the content that the library and chat draw on, isn't yet placed. It may belong in the Studio as a configuration concern, in the Assistant, or in a separate area with its own AI tooling.

## Related

- [Data Positioning](/guide/concepts/data-positioning)
- [Plugins](/guide/concepts/plugins)
