---
title: Supported File Formats
section: Establish Data Views
tags: [data view, file, format, csv, json, json lines, excel, parquet]
audience: user
---

# Supported File Formats

DPUse can read some file formats as data today, and it recognises others that it can't read yet. Use this page to check whether DPUse can read your file. The **Format** list in the **Select Item** step marks each format in the same way. Each format has its own icon, which the list and the toolbar show.

## Check a format

| Format                                                                                   | Group       | Can DPUse read it?            |
| ---------------------------------------------------------------------------------------- | ----------- | ----------------------------- |
| ![Delimited text icon](./images/format-dtv.svg) Delimited text (CSV, TSV…)               | Text        | Yes                           |
| ![JSON icon](./images/format-json.svg) JSON                                              | Text        | Yes                           |
| ![JSON Lines icon](./images/format-jsonl.svg) JSON Lines (JSONL)                         | Text        | Yes                           |
| ![XML icon](./images/format-xml.svg) XML                                                 | Text        | Not yet                       |
| ![Excel icon](./images/format-xlsx.svg) Excel (XLSX, XLSM)                               | Spreadsheet | Not yet                       |
| ![OpenDocument spreadsheet icon](./images/format-ods.svg) OpenDocument spreadsheet (ODS) | Spreadsheet | Not yet                       |
| ![Arrow icon](./images/format-arrow.svg) Arrow                                           | Binary      | Not yet                       |
| ![Avro icon](./images/format-avro.svg) Avro                                              | Binary      | Not yet                       |
| ![Parquet icon](./images/format-parquet.svg) Parquet                                     | Binary      | Not yet                       |
| ![SPSS icon](./images/format-sav.svg) SPSS (SAV)                                         | Binary      | Not yet                       |
| ![SQLite icon](./images/format-sqlite.svg) SQLite                                        | Binary      | Not yet                       |
| ![Markdown icon](./images/format-markdown.svg) Markdown (MD)                             | Document    | Shown as text, not as records |

DPUse names a file it doesn't recognise at all, such as a PDF, by its type. You can preview the file, but you can't use it in a data view.

## Know what "Not yet" means

A format marked "Not yet" is one that DPUse recognises and names, but can't read as records yet. These formats are dimmed in the **Format** list. If you select a file in one of these formats, **Explore** stays dimmed.

To use the data now, save it from its own app as delimited text, such as CSV, and select that file instead.

## Related

- [How DPUse Reads a File](./reading-a-file.md)
- [Select and Preview an Item](./select-item.md)
- [Choose the Table in a File](./choose-a-table.md)
