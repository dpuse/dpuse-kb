---
title: Supported File Formats
section: Establish Data Views
tags: [data view, file, format, csv, json, json lines, excel, parquet]
audience: user
---

# Supported File Formats

DPUse can read some file formats as data today, and recognises others it can't read yet. Use this page to check whether DPUse can read your file. The **Format** list in the item step marks each format the same way.

## Check a format

| Format                         | Group       | Can DPUse read it?            |
| ------------------------------ | ----------- | ----------------------------- |
| Delimited text (CSV, TSV…)     | Text        | Yes                           |
| JSON                           | Text        | Yes                           |
| JSON Lines (JSONL)             | Text        | Yes                           |
| XML                            | Text        | Not yet                       |
| Excel (XLSX, XLSM)             | Spreadsheet | Not yet                       |
| OpenDocument spreadsheet (ODS) | Spreadsheet | Not yet                       |
| Arrow                          | Binary      | Not yet                       |
| Avro                           | Binary      | Not yet                       |
| Parquet                        | Binary      | Not yet                       |
| SPSS (SAV)                     | Binary      | Not yet                       |
| SQLite                         | Binary      | Not yet                       |
| Markdown (MD)                  | Document    | Shown as text, not as records |

A file DPUse doesn't recognise at all, such as a PDF, is named by its type. You can preview it, but you can't use it in a data view.

## Know what "Not yet" means

DPUse recognises the file and tells you its format, but can't read it as records yet. In the **Format** list, these formats are dimmed. If you select such a file, **Explore** stays dimmed.

To use the data now, save it from its own app as delimited text, such as CSV, and select that file instead.

## Related

- [How DPUse Reads a File](./reading-a-file.md)
- [Select and Preview an Item](./select-item.md)
- [Choose the Table in a File](./choose-a-table.md)
