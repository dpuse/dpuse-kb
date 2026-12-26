---
title: Check Column Types
section: Establish Data Views
tags: [data view, column, data type, decimal separator, date order, null, ignore column]
audience: user
---

# Check Column Types

DPUse works out what kind of data each column holds, such as text, numbers or dates. When it gets a type wrong, dates load in the wrong order or numbers load as text. Check and change column types in the **Select Item** step, before you load the data.

## Open a column's details

1. In the **Select Item** step, select the **Table** tab.
2. Select a column's name. Its details open over the table.

To jump to a column by name, select the search icon (**Find a column**) and type part of its name. Use the arrows in the details to move to the previous or next column.

![The details of the joined column, with its value counts, its facts and its Data type set to Date (auto)](./images/column-detail.png)

## Change a column's data type

The **Data type** list starts with **Auto**, followed by the type DPUse detected. To change the type, choose another type or subtype. For the full list, see [Data Types](./data-types.md).

When your choice differs from what DPUse detected, the details show "Detected as…" below the list. If some values don't fit the type you chose, a warning shows how many, such as "12 values do not fit the chosen type and will load empty." Either change the type back or accept that those values will load empty.

Changing a column's type doesn't make DPUse read the file again.

## Set the decimal separator

Set the decimal separator when numbers such as `1,500` could mean one and a half or fifteen hundred. For a number column, choose **Decimal point** or **Decimal comma** under **Decimal separator**.

## Set the date order

Set the date order when dates such as `03/04/2026` could mean 3 April or 4 March. For a date column, choose **Day first** or **Month first** under **Date order**. The choice is dimmed when no date in the column could be read either way.

## Read missing values as empty

A text column can hold words that mean "no value", such as `NA`, `N/A` or `None`, and values that contain only spaces. Use these options to read them as empty:

- **Read NA, N/A, None and the like as empty**
- **Read blank values as empty**

Each option shows how many such values it found.

## Leave a column out of the load

Select **Ignore column when loading** to keep a column out of the records you load. The column stays in the preview, dimmed, so you can change your mind later.

## Find columns that need checking

Select **Find a column** to see which columns need checking. A warning beside a column's name means it has values that don't fit its type, or values written in more than one format. Open the column's details and review the **Formats** tab. See [Column Details](./column-details.md).

You can't change column types while an audit is running. Column types count as a change to the data view, so select **Save** to keep them.

## Related

- [Data Types](./data-types.md)
- [Column Details](./column-details.md)
- [Audit an Item](./audit-an-item.md)
