---
title: Select a Connection
section: Establish Data Views
tags: [data view, connection, select connection, authentication, step 1]
audience: user
---

# Select a Connection

**Select Connection** is the first step of a data view. You choose the connection that reaches your data, such as a file store or a database. The steps after it depend on what you choose here.

## Choose a connection

1. In the list of connections, select the one you want. Its detail opens beside the list.
2. Select **Select**, or the arrow on the connection's card.

DPUse moves to the next step, **Select File**. **Select** stays dimmed until you've picked a connection.

Some connections are ready to use without signing in. **DPUse File Store Emulator** is one of them, and holds sample files you can try.

If you pick a different connection for a saved data view, DPUse clears the item and everything after it. Pick the saved connection again to get them back. Nothing changes for good until you select **Save**.

## Check a connection's details

The detail beside the list tells you about the selected connection:

- its description
- **Authentication**: whether it needs you to sign in
- **Used By**: the data views that use it
- **Connector**: the name, version and category of the connector behind it

![The Select Connection step, with DPUse File Store Emulator selected in the list of connections and its detail beside it](./images/select-connection.png)

For the difference between a connector and a connection, see [Connectors and Connections](../../concepts/connectors-vs-connections.md).

## Sign in to a connection again

A connection to your own account, such as Dropbox, needs you to sign in to that service. If it stops working, sign in again:

1. Select the connection.
2. Under **Authentication**, select **Reauthenticate**.

A connection that doesn't need you to sign in says "Authentication is not required."

## See which data views use a connection

Under **Used By**, the detail lists every data view that uses the selected connection. Select one to go to it in your list or diagram. The data view you're working on is marked "(this data view)".

Check this list before you change a connection that other data views rely on.

## Know what isn't available yet

The **Connection** button for adding a connection, and the **Hide Connection** and **Delete Connection** buttons, don't work yet. For now, you can use the connections that are already listed.

## Related

- [Establish Data Views](./index.md)
- [Select and Preview an Item](./select-item.md)
- [Connectors](/connectors/)
