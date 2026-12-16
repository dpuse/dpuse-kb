---
title: Connectors and Connections
section: Concepts
tags: [connector, connection, plugin, vendor, product, data source]
audience: user
---

# Connectors and Connections

Connectors are one type of DPUse plugin. For an overview of how plugins work, see [Plugins](./plugins.md).

## Know how DPUse names data sources

Before you read about connector plugins, it helps to know how DPUse describes external data sources.

A **vendor** is an organisation that provides one or more data products, such as Dropbox, Google or Microsoft.

A **product** is a specific service from a vendor that holds or provides data. For example:

| Vendor    | Product            |
| --------- | ------------------ |
| Dropbox   | Dropbox            |
| Google    | Google Drive       |
| Microsoft | Microsoft OneDrive |

Connector plugins connect DPUse to a specific **product** from a specific **vendor**. There's one connector plugin per product, so there's a Dropbox connector, a Google Drive connector, a Microsoft OneDrive connector and so on.

## Understand connector plugins

A connector plugin is a module that DPUse loads while it runs, so it can communicate with a particular vendor product. It works like a driver. A database driver handles everything needed to talk to a specific database engine. In the same way, a connector plugin handles everything needed to talk to a specific vendor product: the sign-in steps, the API protocol, the data structures the product provides, and the operations DPUse can perform on it.

The plugin itself doesn't hold any account credentials. It provides the ability to communicate with a product, and a connection provides the details the plugin needs to open a channel.

Not all connector plugins need you to sign in. Some, such as the Application Emulator and File Store Emulator, connect to local or simulated data sources that have no accounts or credentials. These plugins still need a connection, but that connection holds no credentials, and there's only ever one per plugin.

DPUse provides the connector plugins, so you don't install or create them. To see which ones are available, select the settings button in the bottom-left corner, select **Manage your plugins**, and then open the **Connectors** tab.

## Understand connections

A **connection** is the stored configuration that a connector plugin uses to open a live channel to a data source. What it contains depends on the plugin:

- For plugins that connect to external vendor products, the connection holds credentials and account identifiers, which are the details needed to sign in to a specific account
- For plugins that connect to local or simulated sources, such as emulators, the connection holds only the few settings needed to identify the plugin, and no credentials

When DPUse needs to reach data, it loads the relevant connector plugin and passes it the connection's configuration. The plugin uses that configuration to open a live channel. The connection is the stored configuration, and the plugin knows how to use it.

**Authenticated connectors** can have one connection for each account you sign in to. For example, the Dropbox connector can hold a connection to your personal Dropbox account and another to your work account. DPUse names them after the connector, such as "Dropbox" and "Dropbox (2)", and you can't rename them yet. If you sign in to the same account again, DPUse replaces that account's connection rather than adding a second one.

**Unauthenticated connectors** support exactly one connection per plugin, because there are no accounts to tell apart. The Application Emulator and File Store Emulator are examples of this type.

Choose a connection in the **Select Connection** step of **Establish Data Views**. You can't yet add, hide or delete a connection there.

## See how connections feed data views

When you establish a data view, you choose a connection as its source. The data view uses that connection, and so its connector plugin, to fetch data from the product and show it.

This means:

- When you sign in to a connection again, every data view that uses it carries on working, without being set up again.
- Each connection's **Used By** list shows the data views that rely on it.

## Related

- [Plugins](./plugins.md)
- [Connector Plugin — Structure and Development](/develop/connector-plugin)
- [Data Positioning](./data-positioning.md)
