---
title: How DPUse Reads a File
section: Establish Data Views
tags: [file, preview, format, encoding, data view]
audience: user
---

# How DPUse Reads a File

When you open a file in a data view, DPUse looks at it and works out how to read it. It shows what it found in the **Format** and **Encoding** options above the preview. This page explains how DPUse decides, so you can tell when to step in.

## Know what DPUse works out

DPUse works out two things about a file:

- **Format** ─ what kind of file it is, such as delimited text (CSV), JSON or Excel.
- **Encoding** ─ how the file stores its letters and symbols. If DPUse gets the encoding wrong, letters such as `é` or `ü` come out wrong. See [How File Encoding Works](./file-encoding.md).

You can change either one. What DPUse finds is a starting point, not a final answer.

## Allow for large files

To show you a preview quickly, DPUse reads only the start of the file, about the first 64 KB. That's enough for most files.

This matters for a large file. The preview doesn't see anything further down, such as an accented name on row 50,000. DPUse reads the whole file later, when you audit or load it.

## Follow how DPUse decides

DPUse works through these steps in order.

**1. It checks whether the file is a known type.** Many file types, such as Excel, Parquet, SQLite and XML, start with a pattern DPUse recognises. When it finds one, it knows the format for certain. The **Format** list then says it found the format from the "file content".

**2. If not, it treats the file as text and works out the encoding.** It must know the encoding before it can read any text. See [How File Encoding Works](./file-encoding.md).

**3. It reads the text, then works out the format from it.** It checks the text in this order:

| What the text looks like                       | Format shown               |
| ---------------------------------------------- | -------------------------- |
| One JSON object or list                        | JSON                       |
| One JSON object or list on each line           | JSON Lines (JSONL)         |
| A markdown file, by its type or its `.md` name | Markdown (MD)              |
| Anything else                                  | Delimited text (CSV, TSV…) |

Delimited text comes last, because DPUse can read almost any text that way. For delimited text, DPUse then works out the **Value delimiter**, the character between values, such as a comma. It also works out whether the first row holds column names, shown in the **Headers** option.

DPUse works out the encoding before the format. So when the encoding is wrong, the format can be wrong too.

## See what DPUse found

Where there's room, the toolbar above the preview shows the **Format** and **Encoding** DPUse is using. A value in grey italics is one DPUse found for you, rather than one you chose.

![The Format and Encoding lists in the toolbar, outlined, showing Delimited text and utf-8 in grey italics](./images/read-settings.png)

To see how DPUse found it, open the **Format** or **Encoding** list. The first choice is **Auto**. It shows what DPUse found, and how, in brackets. For example:

- **JSON (auto, JSON syntax)** ─ the text is valid JSON.
- **utf-8-sig (auto, byte order mark)** ─ the file starts with a marker that names its encoding.

DPUse uses Auto until you choose something else.

## Fix a preview that looks wrong

Work through these in order, because fixing one can fix the next.

1. **Letters look wrong**, such as `CafÃ©` or `Caf�` for `Café`. Change the encoding first. See [How File Encoding Works](./file-encoding.md).
2. **The format is wrong.** Choose the right one in the **Format** list. A JSON file shown as delimited text usually has a mistake in the part DPUse previewed.
3. **The columns are wrong.** Check the **Value delimiter** and **Headers** options.

Some formats are marked as not supported yet. DPUse recognises these files but can't read them as data yet.
