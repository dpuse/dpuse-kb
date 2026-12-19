---
title: DPUse Browser Files (OPFS)
section: connectors
category: fileStore
tags: [connector, fileStore, dpuse-connector-opfs]
audience: user
---

<ConnectorHeader title="DPUse Browser Files (OPFS)" category="File Store">
<template #icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hard-drive-icon lucide-hard-drive"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg></template>
</ConnectorHeader>

<Badge type="info" text="v1.1.105" /> <Badge type="danger" text="Alpha" />

Reads the files you add to DPUse, which are kept in this browser's private file system (OPFS). Files stay on this device and are never sent anywhere. Any tab can read them at the same time.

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

- **Identifier:** `dpuse-connector-opfs`
- [GitHub](https://github.com/dpuse/dpuse-connector-opfs)
