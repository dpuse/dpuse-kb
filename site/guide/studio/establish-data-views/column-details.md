---
title: Column Details
section: Establish Data Views
tags: [data view, column, values, valid, invalid, null, blank, empty, key, unique, mandatory, formats]
audience: user
---

# Column Details

The details of a column tell you what its values look like and how many of them DPUse could read. Use this page to look up what a count, mark or warning means. To open a column's details, select its name in the **Table** tab.

## Read the value counts

The **Values** bar on the **Overview** tab splits a column's values into five kinds. The same bar, smaller, sits under each column's name.

| Kind    | What it means                                             |
| ------- | --------------------------------------------------------- |
| Valid   | Fits the column's type                                    |
| Invalid | Doesn't fit the column's type, so it loads blank          |
| Null    | A word for "no value", such as `NULL`, `NaN` or `#N/A`    |
| Blank   | Only spaces, or empty quotes                              |
| Empty   | Nothing at all, or a record too short to reach the column |

The counts come from the audit. The more of the item you audit, the more they cover. See [Audit an Item](./audit-an-item.md).

## Read the column facts

The **Overview** tab answers four questions about the column, each with **Yes**, **No** or **Unknown**.

| Fact                    | Yes means                                             |
| ----------------------- | ----------------------------------------------------- |
| Appears to be a key     | Every value is unique, and none is missing or invalid |
| Appears to be unique    | No value repeats, leaving out missing ones            |
| Appears to be mandatory | Every record has a value                              |
| Appears to hold codes   | A few values repeat often, or all share one shape     |

A number column also shows its **Unit**, such as a currency.

The answers stay **Unknown** until DPUse has audited the whole item, because a value further on could change them.

## Read the marks on column names

| Mark        | Meaning                           |
| ----------- | --------------------------------- |
| Key         | Appears to be a key               |
| Fingerprint | Appears to be unique              |
| Asterisk    | Appears to be mandatory           |
| Dot on type | You chose the type                |
| ✕ on type   | The column is ignored when loaded |

The key, fingerprint and asterisk appear only after a full audit.

## Look through the values

The **Values** tab lists the column's values, with how often each one appears.

- **Invalid Values** come first, when there are any. The tab's name shows how many in red.
- **Valid Values** follow. Numbers and dates show as a chart of how many fall in each range. Other values show the most common first.
- **Lowest** and **Highest** list the smallest and largest values, so you can spot odd ones at either end. When there are few enough values to list them all, one **In Order** list shows them instead, smallest first.

![The Values tab for the score column, with a chart of the values by range and each value listed in order](./images/column-values.png)

When a column has very many different values, DPUse lists only some of them, and some counts are estimates. The tab says when this happens.

## Check the formats

The **Formats** tab shows the different ways the column's values are written, with the most common first. It also warns you about values that may be read wrongly:

- dates with the day first in some and the month first in others
- numbers with a decimal comma in some and a decimal point in others
- a date order or decimal separator that no value proves, so your browser's setting is used
- yes and no written in more than one way, such as `true` and `no`
- amounts in more than one currency
- percentages mixed with plain numbers
- a few numbers in scientific notation, such as `12E4`, which may be codes

To act on a warning, see [Check Column Types](./check-column-types.md).

## Related

- [Check Column Types](./check-column-types.md)
- [Audit an Item](./audit-an-item.md)
- [Data Types](./data-types.md)
