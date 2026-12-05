---
title: Connectors
section: connectors
tags: [connector, overview]
audience: user
---

A connector is a plugin that lets DPUse work with a specific product as a data source, such as Dropbox or a database. It works like a driver. DPUse provides the connectors, and you use one through a connection to an account or source.

## See how connectors work

Each connector offers a standard set of actions for its data source, such as listing items, previewing an item and loading its records. You choose a connection in the **Select Connection** step of **Establish Data Views**, and DPUse uses its connector to reach your data.

## Check a connector's status

A connector that's still being developed shows a status tag beside its name:

| Status tag            | Meaning                                   |
| --------------------- | ----------------------------------------- |
| **alpha**             | An early version, which may change a lot  |
| **beta**              | Mostly complete, but may still change     |
| **release-candidate** | Nearly ready, with final checks under way |
| No tag                | Generally available                       |

## Related

- [Connectors and Connections](/guide/concepts/connectors-vs-connections): Understand the difference between a connector and a connection.
- [Plugins](/guide/concepts/plugins): See how connectors fit among the other types of plugin.
