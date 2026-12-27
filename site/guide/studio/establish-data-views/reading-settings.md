---
title: File Reading Settings
section: Establish Data Views
tags: [data view, file, format, encoding, parser, record delimiter, value delimiter, headers, auto, settings]
audience: user
---

# File Reading Settings

The reading settings tell DPUse how to turn a file into records. Use this page to look up what each setting and each of its options means. DPUse works out every setting for you, so you only change one when the preview looks wrong.

## Find the settings

Look in the toolbar above the preview, on the **Select Item** step of a data view. Each setting is a list with an icon. The toolbar shows **Format**, **Encoding**, **Value delimiter** and **Headers**, in that order.

![The Format and Encoding lists in the toolbar, outlined, showing Delimited text and utf-8 in grey italics](./images/read-settings.png)

To find the other settings, select ![More options icon](./images/setting-more-options.svg) **More options**, the button after the lists. It opens a panel with:

- **Record delimiter**, which you can see but not change
- **Parser**
- the store that the records load into

When the toolbar is short of room, it shows the icons without their values. With even less room, its lists move into the **More options** panel one at a time, starting with the last, and appear there above the other settings.

To see every setting together, with the **Record delimiter**, open the **Details** tab and find the **Format** section. Each value there is tagged **Auto** when DPUse found it, or **Chosen** when you picked it. The parser is tagged **Default** until you choose one.

A table or an API endpoint has no reading settings, because its source already says how to read it. A setting the source fixes for a file appears as plain text that you can't change.

## Know what Auto means

Leave a setting on **Auto** to use what DPUse found. **Auto** is the first option in the **Format**, **Encoding**, **Value delimiter** and **Headers** lists, and it names the value in use and how DPUse found it:

- **Comma (auto)**: DPUse worked the value out from the file.
- **utf-8-sig (auto, byte order mark)**: the words after the comma say what DPUse went by.
- **utf-8 (auto, assumed, as the text is all ASCII)**: "assumed" means DPUse couldn't tell for certain, so check the preview.

A value in grey italics, in the toolbar or the **More options** panel, is on **Auto**. Once you choose another option, DPUse keeps your choice with the data view and uses it every time it reads the file.

The **Parser** list and the store list have no **Auto**, because DPUse doesn't work these out from the file. Each has a default instead, which is tagged **Default** in the list and is used until you choose another.

## ![Format icon](./images/setting-format.svg) Choose the format

**Format** is the kind of file, such as delimited text or JSON. It comes first because it decides which of the other settings apply. Its icon is the format's own, and the icon here is the one for delimited text.

The list groups the formats under **Text**, **Spreadsheet**, **Binary** and **Document**, after **Auto**:

- ![Delimited text icon](./images/format-dtv.svg) **Delimited text (CSV, TSV…)**: text with one record on each line and a character, such as a comma, between values.
- ![JSON icon](./images/format-json.svg) **JSON**: text holding one object or list.
- ![JSON Lines icon](./images/format-jsonl.svg) **JSON Lines (JSONL)**: text with one JSON object or list on each line.
- ![XML icon](./images/format-xml.svg) **XML**: text marked up with tags.
- ![Excel icon](./images/format-xlsx.svg) **Excel (XLSX, XLSM)**: a spreadsheet from Microsoft Excel.
- ![OpenDocument spreadsheet icon](./images/format-ods.svg) **OpenDocument spreadsheet (ODS)**: a spreadsheet from an app such as LibreOffice.
- ![Arrow icon](./images/format-arrow.svg) **Arrow**: a binary file of columns.
- ![Avro icon](./images/format-avro.svg) **Avro**: a binary file of records.
- ![Parquet icon](./images/format-parquet.svg) **Parquet**: a compressed binary file of columns.
- ![SPSS icon](./images/format-sav.svg) **SPSS (SAV)**: a data file from SPSS.
- ![SQLite icon](./images/format-sqlite.svg) **SQLite**: a database held in one file.
- ![Markdown icon](./images/format-markdown.svg) **Markdown (MD)**: a document, which DPUse shows as text and not as records.

A dimmed format is one DPUse recognises but can't read yet. To check whether DPUse can read a format, see [Supported File Formats](./file-formats.md).

Changing the format reads the file again.

## ![Encoding icon](./images/setting-encoding.svg) Choose the encoding

**Encoding** is how the file stores its letters and symbols. A wrong encoding shows letters such as `é` as `Ã©` or `�`. Only text formats have an encoding.

The list holds these options, after **Auto**:

- **Detected**: the encodings DPUse thinks are likely, each with how confident it is, such as "windows-1252 (87%)".
- **Every other encoding**, grouped by language or region, such as Western, Cyrillic or Japanese.

To see the text read with each likely encoding, side by side, select ![Compare encodings icon](./images/setting-compare-encodings.svg) **Compare encodings…**, the button after the **Encoding** list. When the **Encoding** list moves into the **More options** panel, the button moves with it.

Some encodings are marked:

- **Iconv**: DPUse needs a moment to load extra support the first time you use one.
- **can't be decoded**: DPUse can't read this encoding yet, so you can't choose it.

Changing the encoding reads the file again. To understand encodings and choose the right one, see [How File Encoding Works](./file-encoding.md).

## Choose the parser

**Parser** is the tool that reads the format. Most files only need the parser DPUse picks, so change it only when a file won't read as it should. You'll find it in the **More options** panel. Each parser has its own icon, and the panel shows the icon of the parser in use.

The list holds every parser, grouped by the format it reads. A parser that doesn't read your file's format is dimmed.

- ![Rust Core CSV Parser icon](./images/parser-rust-csv-core-parser.svg) **Rust Core CSV Parser**: reads delimited text. This is the default.
- ![Adaltas CSV Parser icon](./images/parser-adaltas-csv-parser.svg) **Adaltas CSV Parser**: also reads delimited text. Try it when the default parser reads a file badly.
- ![Papa Parse CSV Parser icon](./images/parser-papaparse-csv-parser.svg) **Papa Parse CSV Parser**: also reads delimited text.
- ![Rust SIMD CSV Parser icon](./images/parser-rust-simd-csv-parser.svg) **Rust SIMD CSV Parser**: also reads delimited text. It doesn't check a file as it reads, so it reports no issues. Use it for a file you know is well formed.
- ![Supacsv CSV Parser icon](./images/parser-supacsv-parser.svg) **Supacsv CSV Parser**: also reads delimited text.
- ![Streamparser JSON Parser icon](./images/parser-streamparser-json-parser.svg) **Streamparser JSON Parser**: reads JSON and JSON Lines, however large the file.

Changing the parser reads the file again. Parsers are plugins, so the list grows as plugins are added. See [Manage Your Plugins](../../settings/manage-plugins.md).

## Check the record delimiter

**Record delimiter** is the character that ends each record, which is usually the end of a line. Only delimited text has one. DPUse finds it for you, and today you can't change it. It appears in the **More options** panel and in the **Format** section of the **Details** tab, as one of these:

- ![Newline icon](./images/record-delimiter-lf.svg) **Newline (LF)**: the line ending that macOS and Linux use.
- ![Carriage return and newline icon](./images/record-delimiter-crlf.svg) **Carriage return and newline (CRLF)**: the line ending that Windows uses.
- ![Carriage return icon](./images/record-delimiter-cr.svg) **Carriage return (CR)**: the line ending of some older files.

"Not detected" means DPUse found no line ending in the file.

## ![Value delimiter icon](./images/setting-value-delimiter.svg) Choose the value delimiter

**Value delimiter** is the character between the values of a record. Only delimited text has one. When the columns look wrong, such as every value in one column, the value delimiter is usually the cause.

In the toolbar, the setting's icon is the mark of the delimiter in use. The list holds these options, after **Auto**:

- ![Comma mark](./images/value-delimiter-comma.svg) **Comma**: the usual delimiter of a CSV file.
- ![Semicolon mark](./images/value-delimiter-semicolon.svg) **Semicolon**: common where a comma is the decimal separator, as in much of Europe.
- ![Tab mark](./images/value-delimiter-tab.svg) **Tab**: the delimiter of a TSV file.
- ![Vertical bar mark](./images/value-delimiter-vertical-bar.svg) **Vertical bar**: the `|` character, often used in exports from databases.
- ![Space mark](./images/value-delimiter-space.svg) **Space**: one space between values.
- ![Colon mark](./images/value-delimiter-colon.svg) **Colon**: the `:` character.
- ![Underscore mark](./images/value-delimiter-underscore.svg) **Underscore**: the `_` character.
- ![Exclamation mark](./images/value-delimiter-exclamation-mark.svg) **Exclamation mark**: the `!` character.
- ![Unit separator mark](./images/value-delimiter-unit-separator.svg) **Unit separator (0x1F)**: a character you can't see, made for separating values.
- **Other…**: a delimiter you type, such as `~` or `||`.

Changing the value delimiter reads the file again.

## Type a value delimiter of your own

To read a file whose delimiter isn't in the list, select **Other…** in the **Value delimiter** list. A field appears beside the list. Type the delimiter, and then press Enter or move to another setting. DPUse reads the file again, and the list then shows what you typed, such as "Other (||)".

How long the delimiter can be depends on the parser:

- **Rust Core CSV Parser** and **Rust SIMD CSV Parser** read a delimiter of one character, and only a plain English letter, digit or symbol.
- **Adaltas CSV Parser**, **Papa Parse CSV Parser** and **Supacsv CSV Parser** read a delimiter of any length.

When the delimiter is too long for the parser in use, DPUse doesn't read the file, and the **Value delimiter** list is marked with a warning. To read the file, shorten the delimiter or choose another delimited text parser in the **More options** panel.

## Choose whether the file has headers

**Headers** says whether the first line holds the column names. Only delimited text has this setting. The setting's icon shows the option in use.

- ![Headers icon](./images/headers-yes.svg) **Headers**: the first line names the columns, and the records start on the second line.
- ![No headers icon](./images/headers-no.svg) **No headers**: the first line is a record, and DPUse names the columns "Column 1", "Column 2" and so on.

Changing **Headers** doesn't read the file again, because it only changes how the first line is shown and counted.

## Related

- [Select and Preview an Item](./select-item.md)
- [How DPUse Reads a File](./reading-a-file.md)
- [How File Encoding Works](./file-encoding.md)
- [Supported File Formats](./file-formats.md)
