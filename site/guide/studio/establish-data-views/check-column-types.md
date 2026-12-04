---
title: Check Column Types
section: Establish Data Views
tags: [data view, column, data type, decimal separator, date order, null, ignore column]
audience: user
---

# Check Column Types

DPUse works out what kind of data each column holds, such as text, numbers or dates. When it gets one wrong, dates load in the wrong order or numbers load as text. You check and change column types in the item step, before you load the data.

## Open a column's details

1. In the item step, select the **Table** tab.
2. Select a column's name. Its details open over the table.

To jump to a column by name, select the search icon (**Find a column**) and type part of its name. Use the arrows in the details to move to the previous or next column.

![The details of the joined column, with its value counts, its facts and its Data type set to Date (auto)](./images/column-detail.png)

## Change a column's data type

The **Data type** list starts on **Auto**, followed by the type DPUse detected. Choose another type or subtype to change it. For the full list, see [Data Types](./data-types.md).

When your choice differs from what DPUse found, the details say "Detected as…" below the list. If some values don't fit the type you chose, a warning says how many, such as "12 values do not fit the chosen type and will load empty." Change the type back, or accept that those values will load empty.

Changing a column's type doesn't read the file again.

## Set the decimal separator

For a number column, choose **Decimal point** or **Decimal comma** under **Decimal separator**. Check it when numbers such as `1,500` could mean one and a half or fifteen hundred.

## Set the date order

For a date column, choose **Day first** or **Month first** under **Date order**. Check it when dates such as `03/04/2026` could mean 3 April or 4 March. The choice is dimmed when no date in the column could be read either way.

## Read missing values as empty

A text column can hold words that mean "no value", such as `NA`, `N/A` or `None`. It can also hold values that are only spaces. You can tell DPUse to read these as empty:

- **Read NA, N/A, None and the like as empty**
- **Read blank values as empty**

Each says how many it found.

## Leave a column out of the load

Select **Ignore column when loading** to keep a column out of the records you load. The column stays in the preview, dimmed, so you can change your mind.

## Find columns that need checking

Select **Find a column**. A warning beside a column's name means it needs checking: it has values that don't fit its type, or values written in more than one format. Open its details and look at the **Formats** tab. See [Column Details](./column-details.md).

You can't change column types while an audit is running. Column types are a change to the data view, so select **Save** to keep them.

## Related

- [Data Types](./data-types.md)
- [Column Details](./column-details.md)
- [Audit an Item](./audit-an-item.md)
