---
title: File Reading Settings
section: Establish Data Views
tags: [data view, file, format, encoding, parser, record delimiter, value delimiter, quote, escape, comment, headers, trim, limit, auto, settings, reading options]
audience: user
---

# File Reading Settings

The reading settings tell DPUse how to turn a file into records. Use this page to look up what each setting and each of its options means. DPUse works out every setting for you, so you only change one when the preview looks wrong.

## Find the settings

Look in the toolbar above the preview, on the **Select Item** step of a data view. Each setting is a list with an icon. The toolbar shows **Format**, **Encoding**, **Value delimiter** and **Headers**, in that order.

![The Format and Encoding lists in the toolbar, outlined, showing Delimited text and utf-8 in grey italics](./images/read-settings.png)

To see every setting in one place, select ![More options icon](./images/setting-more-options.svg) **More options**, the button after the lists. It opens the **Reading Options** dialog, which groups the settings under these headings:

- **Source**: **Format**, **Encoding** and **Parser**
- **Delimiters**: **Value delimiter**, **Record delimiter**, **Quote character** and **Escape character**
- **Structure**: **Lines to skip**, **Comment lines**, **Headers** and **Uneven records**
- **Values**: **Trim spaces**
- **Limits**: **Records to read** and **Longest record**
- **Destination**: **Store**, where the records load

Nothing changes while you work in the dialog. To read the file once with all your changes, select **Apply**. To leave the settings as they were, select **Cancel**.

When the toolbar is short of room, it shows the icons without their values. With even less room, its lists leave the toolbar one at a time, starting with the last. The **Reading Options** dialog always has them all.

To see every setting together, with the **Record delimiter**, open the **Details** tab and find the **Format** section. Each value there is tagged **Auto** when DPUse found it, or **Chosen** when you picked it. The parser is tagged **Default** until you choose one.

A table or an API endpoint has no reading settings, because its source already says how to read it. A setting the source fixes for a file appears as plain text that you can't change.

## Know what Auto means

Leave a setting on **Auto** to use what DPUse found. **Auto** is the first option in the **Format**, **Encoding**, **Value delimiter** and **Headers** lists, and it names the value in use and how DPUse found it:

- **Comma (auto)**: DPUse worked the value out from the file.
- **utf-8-sig (auto, byte order mark)**: the words after the comma say what DPUse went by.
- **utf-8 (auto, assumed, as the text is all ASCII)**: "assumed" means DPUse couldn't tell for certain, so check the preview.

A value in grey italics, in the toolbar or the **Reading Options** dialog, is on **Auto**. Once you choose another option, DPUse keeps your choice with the data view and uses it every time it reads the file.

The **Parser** and **Store** lists have no **Auto**, because DPUse doesn't work these out from the file. Each has a default instead, which is tagged **Default** in the list and is used until you choose another. The settings for quotes, comments, spaces and limits have no **Auto** either, and each starts on the option marked "(default)".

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

To see the text read with each likely encoding, side by side, select ![Compare encodings icon](./images/setting-compare-encodings.svg) **Compare encodings…**, the button after the **Encoding** list. The same button is beside the **Encoding** list in the **Reading Options** dialog.

Some encodings are marked:

- **Iconv**: DPUse needs a moment to load extra support the first time you use one.
- **can't be decoded**: DPUse can't read this encoding yet, so you can't choose it.

Changing the encoding reads the file again. To understand encodings and choose the right one, see [How File Encoding Works](./file-encoding.md).

## Choose the parser

**Parser** is the tool that reads the format. Most files only need the parser DPUse picks, so change it only when a file won't read as it should. You'll find it in the **Reading Options** dialog, under **Source**. Each parser has its own icon, and the list shows the icon of the parser in use.

The list holds every parser, grouped by the format it reads. A parser that doesn't read your file's format is dimmed.

- ![Rust Core CSV Reader icon](./images/parser-rust-core-csv-reader.svg) **Rust Core CSV Reader**: reads delimited text. This is the default.
- ![Adaltas CSV Reader icon](./images/parser-adaltas-csv-reader.svg) **Adaltas CSV Reader**: also reads delimited text. Try it when the default parser reads a file badly.
- ![Papa Parse CSV Reader icon](./images/parser-papaparse-csv-reader.svg) **Papa Parse CSV Reader**: also reads delimited text.
- ![Rust SIMD CSV Reader icon](./images/parser-rust-simd-csv-reader.svg) **Rust SIMD CSV Reader**: also reads delimited text. It doesn't check a file as it reads, so it reports no issues. Use it for a file you know is well formed.
- ![Supacsv CSV Reader icon](./images/parser-supacsv-csv-reader.svg) **Supacsv CSV Reader**: also reads delimited text.
- ![Streamparser JSON Reader icon](./images/parser-streamparser-json-reader.svg) **Streamparser JSON Reader**: reads JSON and JSON Lines, however large the file.

Changing the parser reads the file again. Parsers are plugins, so the list grows as plugins are added. See [Manage Your Plugins](../../settings/manage-plugins.md).

## Check which settings a parser takes

Every parser reads delimited text with a **Value delimiter** and **Headers**. The other settings in the **Reading Options** dialog depend on the parser. A setting the chosen parser doesn't take stays in its place, dimmed, and the file is read with that setting's default.

| Setting                                               | Rust Core | Adaltas | Papa Parse | Supacsv |
| ----------------------------------------------------- | --------- | ------- | ---------- | ------- |
| **Record delimiter**                                  | No        | Yes     | No         | No      |
| **Quote character** and **Escape character**          | Yes       | Yes     | Yes        | No      |
| **Allow stray quotes inside a value**                 | No        | Yes     | No         | No      |
| **Lines to skip**                                     | No        | Yes     | No         | Yes     |
| **Comment lines**                                     | Yes       | Yes     | Yes        | No      |
| **Uneven records**                                    | No        | Yes     | No         | No      |
| **Skip empty lines**, **Skip records with no values** | No        | Yes     | No         | No      |
| **Trim spaces**                                       | No        | Yes     | No         | No      |
| **Records to read**                                   | No        | Yes     | Yes        | Yes     |
| **Longest record**                                    | No        | Yes     | No         | No      |

A parser that isn't in the table takes none of these settings.

To use a setting that's dimmed, choose a parser that takes it in the **Parser** list first.

## Choose the record delimiter

**Record delimiter** is the character that ends each record, which is usually the end of a line. Only delimited text has one. DPUse finds it for you, so leave it on **Auto** unless the file ends its records another way. You'll find it in the **Reading Options** dialog, under **Delimiters**, and in the **Format** section of the **Details** tab.

The list holds these options, after **Auto**:

- ![Newline icon](./images/record-delimiter-lf.svg) **Newline (LF)**: the line ending that macOS and Linux use.
- ![Carriage return and newline icon](./images/record-delimiter-crlf.svg) **Carriage return and newline (CRLF)**: the line ending that Windows uses.
- ![Carriage return icon](./images/record-delimiter-cr.svg) **Carriage return (CR)**: the line ending of some older files.
- **Other…**: a delimiter you type in the field beside the list, such as `|` or `~~`.

Only the **Adaltas CSV Reader** reads with a record delimiter you choose. With any other parser the list is dimmed, and the parser finds the line endings itself.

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

- **Rust Core CSV Reader** and **Rust SIMD CSV Reader** read a delimiter of one character, and only a plain English letter, digit or symbol.
- **Adaltas CSV Reader**, **Papa Parse CSV Reader** and **Supacsv CSV Reader** read a delimiter of any length.

When the delimiter is too long for the parser in use, DPUse doesn't read the file, and the **Value delimiter** list is marked with a warning. To read the file, shorten the delimiter or choose another delimited text parser in the **Reading Options** dialog.

## Choose the quote and escape characters

**Quote character** is the character that wraps a value holding a delimiter or a line ending, as in `"Smith, Ada"`. Only delimited text has one. You'll find it in the **Reading Options** dialog, under **Delimiters**.

- **Double quote (default)**: the `"` character, which most files use.
- **Single quote**: the `'` character.
- **None**: no value is quoted, so a quote is read as part of its value.
- **Other…**: a character you type in the field beside the list.

**Escape character** says how a quote is written inside a quoted value.

- **Same as quote (default)**: the quote is written twice, as in `"She said ""yes"""`.
- **Backslash (\\)**: the quote follows a backslash, as in `"She said \"yes\""`.
- **Other…**: a character you type in the field beside the list.

To keep a record that has a quote in the middle of an unquoted value, such as `5" nail`, select **Allow stray quotes inside a value**. Without it, DPUse leaves that record out and reports an issue.

The **Rust Core CSV Reader** reads a quote or escape character that's one plain English letter, digit or symbol. When what you type is too long for the parser, the field shows why and **Apply** is dimmed. With **None** as the quote character, the escape character and stray quotes don't apply, so both are dimmed.

## Skip lines and comments

Use the **Structure** settings in the **Reading Options** dialog when a file holds lines that aren't records. Only delimited text has them.

- **Lines to skip**: the number of lines to leave out at the start of the file, such as a title above the column names.
- **Comment lines**: the character that starts a line to leave out. Choose **None (default)**, **Hash (#)**, or **Other…** to type a character. Only a line that starts with the character is left out.
- **Skip empty lines**: leaves out a line with nothing on it. Without it, an empty line is read as a record with one empty value.
- **Skip records with no values**: leaves out a record whose values are all empty, such as `,,`.

## Choose what happens to uneven records

**Uneven records** says what DPUse does with a record that has fewer or more values than the first record. You'll find it in the **Reading Options** dialog, under **Structure**.

- **Keep and report as an issue (default)**: the record is read, and DPUse counts it as uneven.
- **Leave out records with fewer values**
- **Leave out records with more values**
- **Leave out records with fewer or more values**

## Trim spaces around values

**Trim spaces** says which spaces around a value are left out. You'll find it in the **Reading Options** dialog, under **Values**.

- **None (default)**: every value is kept as written.
- **At both ends of a value**
- **At the start of a value**
- **At the end of a value**

## Limit how much is read

Use the **Limits** settings in the **Reading Options** dialog to stop reading early. Leave a field empty for no limit.

- **Records to read**: reading stops after this many records. A header line counts as one of them, so 100 reads the header and 99 records.
- **Longest record**: the most characters a record may have. Reading stops at the first longer record, and DPUse reports an issue. Use it to catch a quote that was never closed before it takes in the rest of the file.

A limit applies to the preview, the audit and the load alike, so a data view with **Records to read** set never holds more than that.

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
