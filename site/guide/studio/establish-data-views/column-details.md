---
title: Column Details
section: Establish Data Views
tags: [data view, column, values, valid, invalid, null, blank, empty, key, unique, mandatory, categories, formats]
audience: user
---

# Column Details

A column's details show what its values look like and how many of them DPUse could read. Use this page to look up what a count, mark or warning means. To open a column's details, select its name in the **Table** tab.

## Read the value counts

The **Values** bar on the **Overview** tab splits a column's values into five kinds. A smaller version of the same bar appears under each column's name.

| Kind    | What it means                                             |
| ------- | --------------------------------------------------------- |
| Valid   | Fits the column's type                                    |
| Invalid | Doesn't fit the column's type, so it loads blank          |
| Null    | A word for "no value", such as `NULL`, `NaN` or `#N/A`    |
| Blank   | Only spaces, or empty quotes                              |
| Empty   | Nothing at all, or a record too short to reach the column |

The counts come from the audit, so the more of the item you audit, the more values they cover. See [Audit an Item](./audit-an-item.md).

## Read the column facts

The **Overview** tab makes four statements about the column. Each one covers a fact about its values:

| Fact       | What it means                                         |
| ---------- | ----------------------------------------------------- |
| Key        | Every value is unique, and none is missing or invalid |
| Unique     | No value repeats, leaving out missing ones            |
| Mandatory  | Every record has a value                              |
| Categories | A few values repeat across many records               |

The first words of a statement tell you how sure DPUse is:

| Statement begins        | How sure DPUse is                          |
| ----------------------- | ------------------------------------------ |
| **Is**                  | Settled, because every record was audited  |
| **Is not**              | Settled, because a value already breaks it |
| **Appears to**          | True in the records audited so far         |
| **Could not determine** | DPUse couldn't work it out                 |

A single repeated or missing value is enough to show that a column isn't unique or mandatory, so **Is not** can appear before the whole item is audited.

The statement about categories is always a guess from the values, so it only ever reads **Appears to hold categories** or **Does not appear to hold categories**. It reads **Too few values to identify categories** when the column has too few values to judge, or when you haven't audited the whole item yet.

A number column also shows its **Unit**, such as a currency.

## Read the marks on column names

Each mark on a column's name has one meaning:

| Mark        | Meaning                           |
| ----------- | --------------------------------- |
| Key         | Appears to be a key               |
| Fingerprint | Appears to be unique              |
| Asterisk    | Appears to be mandatory           |
| Dot on type | You chose the type                |
| ✕ on type   | The column is ignored when loaded |

The key, fingerprint and asterisk appear only after a full audit.

## Look through the values

The **Values** tab lists the column's values and how often each one appears.

- **Invalid Values** come first, if there are any. The tab's name shows their count in red.
- **Valid Values** follow. Numbers and dates appear as a chart of how many values fall in each range. Other values are listed with the most common first.
- **Lowest** and **Highest** list the smallest and largest values, so you can spot unusual ones at either end. When there are few enough values to list them all, a single **In Order** list shows them instead, smallest first.

![The Values tab for the score column, with a chart of the values by range and each value listed in order](./images/column-values.png)

When a column has a very large number of different values, DPUse lists only some of them, and some counts are estimates. The tab tells you when this happens.

## Check the formats

The **Formats** tab shows the different ways the column's values are written, with the most common first. It also warns you about values that may be read incorrectly:

- dates with the day first in some and the month first in others
- numbers with a decimal comma in some and a decimal point in others
- a date order or decimal separator that no value confirms, so DPUse uses your **Region** setting
- yes and no written in more than one way, such as `true` and `no`
- amounts in more than one currency
- percentages mixed with plain numbers
- a few numbers in scientific notation, such as `12E4`, which may be codes

To act on a warning, see [Check Column Types](./check-column-types.md).

## Related

- [Check Column Types](./check-column-types.md)
- [Audit an Item](./audit-an-item.md)
- [Data Types](./data-types.md)
