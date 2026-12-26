---
title: Database Connectors
section: connectors
---

# Database Connectors

- [DuckDB (OPFS)](/connectors/dpuse-connector-duckdb-wasm) — Stores data views for investigation in a DuckDB database saved in the browser's private file system (OPFS). Data stays on this device. Only one tab can use it at a time. Faster than SQLite for grouping large data, but a larger download (about 8 MB) and more memory (about 200–400 MB).
- [IndexedDB (Dexie)](/connectors/dpuse-connector-dexie-js) — Provides access to local IndexedDB databases in the browser via the Dexie.js wrapper library. It is intended for local-first, offline-capable data storage and supports read/write operations. Each database may optionally be synced with Dexie Cloud, in which case access is governed by that database's own authentication and realm permissions; unsynced databases require no authentication and are scoped to the local device only. It can also keep data views for investigation, which every tab can use at once. It answers grouping and sorting in memory, so it suits smaller data than SQLite or DuckDB.
- [MongoDB](/connectors/dpuse-connector-mongodb) — Reads collections from a MongoDB database. Placeholder: no actions are implemented yet.
- [MotherDuck](/connectors/dpuse-connector-motherduck) — Reads tables from your MotherDuck cloud databases, using DuckDB in this browser. Placeholder: no actions are implemented yet.
- [SQL Database (Kysely)](/connectors/dpuse-connector-kysely) — Reads tables from SQL databases, such as PostgreSQL, MySQL, SQL Server and SQLite, through one connector. PGlite runs in this browser, and server databases are reached through the DPUse API. Placeholder: no actions are implemented yet.
- [SQLite (OPFS)](/connectors/dpuse-connector-sqlite-wasm) — Stores data views for investigation in a SQLite database saved in the browser's private file system (OPFS). Data stays on this device. Only one tab can use it at a time. Lighter than DuckDB: a small download and little memory, with slower grouping on large data.
