---
title: DPUse Local Files
section: connectors
category: fileStore
tags: [connector, fileStore, dpuse-connector-local-files]
audience: user
---

<ConnectorHeader title="DPUse Local Files" category="File Store">
<template #icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-open-icon lucide-folder-open"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg></template>
</ConnectorHeader>

<Badge type="info" text="v1.0.11" /> <Badge type="danger" text="Alpha" />

Reads files straight from folders you choose on your computer. Nothing is copied, so DPUse always reads the files as they are now. Works in Chrome and Edge, which may ask you to allow access again after you close the tab.

## Authentication

Does not require authentication and can be used without creating a DPUse Account.

## Supported Operations

Supports the following operations implemented by the Connector API.

|Action|Supported|
|:----|:-------:|
| Audit Object Content |  |
| Close Store |  |
| Create Folder |  |
| Create Object |  |
| Describe Connection |  |
| Drop Folder |  |
| Drop Object |  |
| Find Object |  |
| Get Info |  |
| Get Object |  |
| Get Readable Stream |  |
| Get Record |  |
| Index Object Structure |  |
| List Nodes |  |
| List Object Structure Entries |  |
| Load Object Records |  |
| Open Store |  |
| Preview Object |  |
| Query Records |  |
| Remove Records |  |
| Rename Node |  |
| Retrieve Records |  |
| Upsert Records |  |
| Write Object Content |  |

## Links

- **Identifier:** `dpuse-connector-local-files`
- [GitHub](https://github.com/dpuse/dpuse-connector-local-files)
