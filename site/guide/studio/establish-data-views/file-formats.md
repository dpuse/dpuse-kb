---
title: Supported File Formats
section: Establish Data Views
tags: [data view, file, format, csv, json, json lines, excel, parquet]
audience: user
---

# Supported File Formats

DPUse can read some file formats as data today, and it recognises others that it can't read yet. Use this page to check whether DPUse can read your file. The **Format** list in the item step marks each format in the same way.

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

DPUse names a file it doesn't recognise at all, such as a PDF, by its type. You can preview the file, but you can't use it in a data view.

## Know what "Not yet" means

A format marked "Not yet" is one that DPUse recognises and names, but can't read as records yet. These formats are dimmed in the **Format** list. If you select a file in one of these formats, **Explore** stays dimmed.

To use the data now, save it from its own app as delimited text, such as CSV, and select that file instead.

## Related

- [How DPUse Reads a File](./reading-a-file.md)
- [Select and Preview an Item](./select-item.md)
- [Choose the Table in a File](./choose-a-table.md)
