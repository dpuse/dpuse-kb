---
title: SQL Database (Kysely)
section: connectors
category: database
tags: [connector, database, dpuse-connector-kysely]
audience: user
---

<ConnectorHeader title="SQL Database (Kysely)" category="Database">
<template #icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 132"><rect x="2" y="2" width="128" height="128" rx="16" fill="#fff" stroke="#121212" stroke-width="4"/><path d="M41.2983 109V23.9091H46.4918V73.31H47.0735L91.9457 23.9091H98.8427L61.9062 64.1694L98.5103 109H92.0288L58.5824 67.9087L46.4918 81.2873V109H41.2983Z" fill="#000"/></svg></template>
<template #iconDark><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 132"><rect x="2" y="2" width="128" height="128" rx="16" fill="#fff" stroke="#121212" stroke-width="4"/><path d="M41.2983 109V23.9091H46.4918V73.31H47.0735L91.9457 23.9091H98.8427L61.9062 64.1694L98.5103 109H92.0288L58.5824 67.9087L46.4918 81.2873V109H41.2983Z" fill="#000"/></svg></template>
</ConnectorHeader>

<Badge type="info" text="v1.0.1" /> <Badge type="danger" text="Alpha" />

Reads tables from SQL databases, such as PostgreSQL, MySQL, SQL Server and SQLite, through one connector. PGlite runs in this browser, and server databases are reached through the DPUse API. Placeholder: no actions are implemented yet.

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

- **Identifier:** `dpuse-connector-kysely`
- [GitHub](https://github.com/dpuse/dpuse-connector-kysely)
- [Vendor website](https://kysely.dev/)
- [Vendor documentation](https://kysely.dev/docs/intro)
