---
title: How DPUse Reads a File
section: Establish Data Views
tags: [file, preview, format, encoding, data view]
audience: user
---

# How DPUse Reads a File

When you open a file in a data view, DPUse examines it and works out how to read it. It shows what it found in the **Format** and **Encoding** options above the preview. This page explains how DPUse decides, so you can tell when to change its choice.

## Know what DPUse works out

DPUse works out two things about a file:

- **Format** ─ what kind of file it is, such as delimited text (CSV), JSON or Excel.
- **Encoding** ─ how the file stores its letters and symbols. If DPUse gets the encoding wrong, letters such as `é` or `ü` come out wrong. See [How File Encoding Works](./file-encoding.md).

You can change either one, because what DPUse finds is a starting point, not a final answer.

## Allow for large files

Keep in mind that the preview covers only the start of a file. To show you a preview quickly, DPUse reads only about the first 64 KB, which is enough for most files.

This matters for a large file, because the preview doesn't include anything further down, such as an accented name on line 50,000. DPUse reads the whole file later, when you audit or load it.

## Follow how DPUse decides

DPUse works through these steps in order.

**1. It checks whether the file is a known type.** Many file types, such as Excel, Parquet, SQLite and XML, start with a pattern DPUse recognises. When DPUse finds one, it knows the format for certain, and the **Format** list shows that it found the format from the "file content".

**2. If not, it treats the file as text and works out the encoding.** It must know the encoding before it can read any text. See [How File Encoding Works](./file-encoding.md).

**3. It reads the text, then works out the format from it.** It checks the text in this order:

| What the text looks like                       | Format shown               |
| ---------------------------------------------- | -------------------------- |
| One JSON object or list                        | JSON                       |
| One JSON object or list on each line           | JSON Lines (JSONL)         |
| A markdown file, by its type or its `.md` name | Markdown (MD)              |
| Anything else                                  | Delimited text (CSV, TSV…) |

Delimited text comes last, because DPUse can read almost any text that way. For delimited text, DPUse then works out the **Value delimiter**, the character between values, such as a comma. It also works out whether the first line holds column names, which it shows in the **Headers** option.

Because DPUse works out the encoding before the format, a wrong encoding can also lead to a wrong format.

## See what DPUse found

Check the toolbar above the preview to see the **Format** and **Encoding** DPUse is using, which appear where there's room. A value in grey italics is one DPUse found for you, rather than one you chose.

![The Format and Encoding lists in the toolbar, outlined, showing Delimited text and utf-8 in grey italics](./images/read-settings.png)

To see how DPUse found a value, open the **Format** or **Encoding** list. The first choice, **Auto**, shows what DPUse found and how, in brackets. For example:

- **JSON (auto, JSON syntax)** ─ the text is valid JSON.
- **utf-8-sig (auto, byte order mark)** ─ the file starts with a marker that names its encoding.

DPUse uses Auto until you choose something else.

## Fix a preview that looks wrong

Work through these checks in order, because fixing one problem can fix the next.

1. **Letters look wrong**, such as `CafÃ©` or `Caf�` for `Café`. Change the encoding first. See [How File Encoding Works](./file-encoding.md).
2. **The format is wrong.** Choose the right one in the **Format** list. When a JSON file appears as delimited text, it usually has a mistake in the part DPUse previewed.
3. **The columns are wrong.** Check the **Value delimiter** and **Headers** options.

Some formats are marked as not supported yet. DPUse recognises these files but can't read them as data yet.
