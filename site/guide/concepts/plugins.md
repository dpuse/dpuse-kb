---
title: Plugins
section: Concepts
tags: [plugin, context, connector, presenter, cookbook, tool, extensibility]
audience: user
---

# Plugins

## Understand plugins

DPUse uses **plugins** to add specific capabilities, such as reaching a data source or showing a chart. A plugin is a self-contained module that the app loads only when it's needed. DPUse can then add new data sources and features without changing the core app.

Each type of plugin follows a defined interface. DPUse loads the plugin and calls it through that interface, and the plugin handles the details.

## Know the plugin types

DPUse has five types of plugin. Each has its own list in **Manage Your Plugins**, where you can see the ones available to you.

| Plugin type   | Purpose                                                   |
| ------------- | --------------------------------------------------------- |
| **Context**   | Describes your business as areas, models and events       |
| **Connector** | Reaches a data source, such as Dropbox or a database      |
| **Presenter** | Holds the ready-made presentations you can explore        |
| **Cookbook**  | Holds recipes for building data apps with other tools     |
| **Tool**      | Does a specialist job, such as reading a file or charting |

### Describe your business

Context plugins hold the context models that give data from different systems one shared meaning. A context groups its models into areas, such as finance or human resources. Each model describes entities and the events in their lifecycle. See [Entities and Events](./entities-and-events.md).

### Connect to data sources

Connector plugins link DPUse to your data sources. Each one works with a specific product, such as Dropbox, Google Drive or Microsoft OneDrive. It handles signing in to that product and reading its data.

See [Connectors and Connections](./connectors-vs-connections.md) to learn how connectors and connections work together.

### Explore presentations

Presenter plugins hold the presentations you see in **Explore Presentations**, such as charts and tables.

### Build data apps

Cookbook plugins hold recipes that guide you through building data apps of your own with tools you already know. See the [Cookbooks](/cookbooks/) section.

### Use specialist tools

Tool plugins do specialist jobs for the rest of DPUse. For example, tools read CSV and JSON files, work out a file's text encoding, preview files and draw charts. You don't use a tool directly. DPUse loads it when a connector, a presentation or a screen needs it.

## Know what isn't available yet

You can't add plugins of your own yet. DPUse provides every plugin you see in **Manage Your Plugins**.

## Related

- [Connectors and Connections](./connectors-vs-connections.md)
- [Connector Plugin — Structure and Development](/develop/connector-plugin)
- [Presenter Plugin — Structure and Development](/develop/presenter-plugin)
