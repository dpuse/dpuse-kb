---
title: Select a Connection
section: Establish Data Views
tags: [data view, connection, select connection, authentication, step 1]
audience: user
---

# Select a Connection

**Select Connection** is the first step of a data view. Use it to choose the connection that reaches your data, such as a file store or a database. The steps that follow depend on the connection you choose.

## Choose a connection

Choose the connection that reaches the data you want to work with.

1. In the list of connections, select the one you want. Its detail opens beside the list.
2. Select **Select**, or select the arrow on the connection's card.

DPUse moves to the next step, **Select Item**. **Select** stays dimmed until you've chosen a connection.

Some connections are ready to use without signing in. **DPUse File Store Emulator** is one of them, and it holds sample files you can try.

If you choose a different connection for a saved data view, DPUse clears the item and everything after it. Choose the saved connection again to get them back. Nothing changes permanently until you select **Save**.

## Check a connection's details

Use the detail beside the list to learn about the selected connection. It shows:

- its description
- **Authentication**: whether it needs you to sign in
- **Used By**: the data views that use it
- **Connector**: the name, version and category of the connector behind it

![The detail of the DPUse File Store Emulator connection in the Select Connection step, with its description and its Authentication, Used By and Connector sections](./images/select-connection.png)

For the difference between a connector and a connection, see [Connectors and Connections](../../concepts/connectors-vs-connections.md).

## Sign in to a connection again

A connection to your own account, such as Dropbox, needs you to sign in to that service. If the connection stops working, sign in again:

1. Select the connection.
2. Under **Authentication**, select **Reauthenticate**.

A connection that doesn't need you to sign in shows "Authentication is not required."

## See which data views use a connection

Use **Used By** to see every data view that uses the selected connection. Select one to go to it in your list or diagram. The data view you're working on is marked "(this data view)".

Check this list before you change a connection that other data views rely on.

## Know what isn't available yet

For now, use the connections that are already listed. The **Connection** button for adding a connection, and the **Hide Connection** and **Delete Connection** buttons, don't work yet.

## Related

- [Establish Data Views](./index.md)
- [Select and Preview an Item](./select-item.md)
- [Connectors](/connectors/)
