---
title: Application Architecture
section: Develop
tags: [architecture, workbench, studio, assistant, session, ai, tools]
audience: developer
---

# Application Architecture

The DPUse app, the **Workbench**, has two halves, the Studio and the Assistant, built on one shared core and a session that underlies both. This page describes how they fit together today and where the design is heading. For a user's view of the same screen, see [Find Your Way Around](/guide/getting-started/find-your-way-around).

## Two halves, one core

The **Studio** is the conventional interface: panels, forms, buttons and step-by-step workflows. It fills the left pane.

The **Assistant** is the conversational interface: an AI chat and a library. It fills the right pane.

The two halves are meant to share one functional core. The Studio surfaces it through its screens. The Assistant surfaces it through **tools**, which are capabilities the AI calls on the user's behalf, each described so the AI can reason about when to use it.

The aim is that anything a user can do in the Studio, they can also do through the chat. That isn't true yet. Today the chat's tools can:

- list connectors and connections, and show one in detail
- browse the items in a connection
- preview an item
- tell the local time

The chat can't yet create or save a data view, contextualise data or open a presentation.

## The Studio

The Studio has five options, reached from its option bar and its home screen:

- **Establish Data Views**: connect to a data source, choose an item, check how it's read, and load its records.
- **Contextualise Data**: map data from several data views to the events in a context model.
- **Explore Presentations**: view data through ready-made presentations supplied by presenter plugins.
- **Build Data Apps**: follow cookbook recipes to build apps of your own. This screen is still a placeholder.
- **Manage Configuration**: browse the connectors, context models, presenters, cookbooks and tools available.

The first three form the workflow, shown as steps 1 to 3 on the Studio home screen. The other two support it.

## The Assistant

The Assistant has two parts:

- **Chat**: an AI assistant with access to the tools listed above. It can also answer questions, using the knowledge base as context.
- **Library**: a searchable list of documents, connectors, context models and data views.

## Session

The session underlies both halves. It covers signing in and registering, signing out, account management and session lifecycle handling.

Signing in is optional. A guest can build and save data views, which are kept in the browser. After signing in, the app offers to move them into the account. Connections that need the user's own sign-in, such as Dropbox, are only available to a signed-in user.

## Open questions

> **Open question:** Knowledge management, the process of creating, organising and maintaining the content that the library and chat draw on, isn't yet placed. It may belong in the Studio as a configuration concern, in the Assistant, or in a separate area with its own AI tooling.

## Related

- [Data Positioning](/guide/concepts/data-positioning)
- [Plugins](/guide/concepts/plugins)
