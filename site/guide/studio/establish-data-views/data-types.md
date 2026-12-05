---
title: Data Types
section: Establish Data Views
tags: [data view, column, data type, subtype, text, number, date, boolean]
audience: user
---

# Data Types

Every column in a data view has a data type, which describes the kind of value it holds. DPUse chooses a type when it reads the item, and you can change it. Use this page to look up the types and subtypes in the **Data type** list.

## Choose a data type

Choose the type that matches the values in a column:

| Type      | Holds                                 |
| --------- | ------------------------------------- |
| Text      | Words, names, codes and identifiers   |
| Number    | Amounts and counts you can add up     |
| Date/Time | Dates, times, or both                 |
| Boolean   | Yes or no, such as `true` and `false` |

A column whose type DPUse can't identify shows **Unknown**. You can't choose Unknown yourself.

## Choose a subtype

A subtype describes more precisely what a column holds. If you choose only the type, DPUse uses Plain text, Integer or Date time.

- **Text**: Plain text, Email, URL, UUID, ULID, IPv4 address, IPv6 address, IP range, MAC address, IBAN, ISBN, Payment card number, Hex colour, JSON, Country code, Currency code, Language code.
- **Number**: Integer, Decimal, Big integer.
- **Date/Time**: Date, Date time, Time.
- **Boolean**: no subtypes.

To change a column's type, see [Check Column Types](./check-column-types.md).

## Related

- [Check Column Types](./check-column-types.md)
- [Column Details](./column-details.md)
