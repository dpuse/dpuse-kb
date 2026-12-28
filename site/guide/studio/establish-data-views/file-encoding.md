---
title: How File Encoding Works
section: Establish Data Views
tags: [file, encoding, character set, utf-8, preview, data view]
audience: user
---

# How File Encoding Works

If a preview shows `CafÃ©` or `Caf�` where the file says `Café`, DPUse is reading the file with the wrong encoding. This page explains what an encoding is, how DPUse picks one and how to choose the right one yourself.

## Understand encodings

A computer stores text as numbers, and an encoding is the table that says which number stands for which letter. Most tables agree on plain English letters, digits and common punctuation. They disagree on everything else, such as `é`, `ß`, `ж` or `中`.

When DPUse reads a file with a different table from the one it was saved with, plain English text still looks right, but other letters come out wrong:

- `CafÃ©` ─ the file was saved as UTF-8 and read as windows-1252.
- `Caf�` ─ the file was saved as windows-1252 and read as UTF-8. The `�` marks a character DPUse couldn't read.

Most files today use **UTF-8**, which covers every language. Older files, and files saved from older programs or some versions of Excel, often use a regional encoding, such as **windows-1252** for Western European languages.

## Follow how DPUse picks an encoding

DPUse looks at the start of the file, about the first 64 kB, and uses the first answer it finds:

1. **The file names its encoding.** Some programs write a short marker at the start of a file, called a byte order mark, to say which encoding they used. DPUse trusts this marker.
2. **The text is plain English characters only.** These characters read the same in almost every encoding, so DPUse assumes UTF-8.
3. **The text is valid UTF-8.** Text in another encoding is very unlikely to be valid UTF-8 by chance, so DPUse uses UTF-8.
4. **Otherwise, DPUse guesses.** It compares the text with patterns from many languages, picks the most likely encoding and shows how confident it is, such as "87% confidence".

The guess is good when the text has many accented or non-English letters. It's weak when there are only a few, so check the preview whenever DPUse has guessed.

XML files work differently. An XML file names its encoding on its first line, so DPUse uses that encoding.

## Check what DPUse picked

Open the **Encoding** list to check the encoding DPUse picked. The first choice, **Auto**, shows the encoding and the reason for it, in brackets. For example:

| Auto shows                                      | Which means                                                 |
| ----------------------------------------------- | ----------------------------------------------------------- |
| byte order mark                                 | The file named its encoding.                                |
| assumed, as the text is all ASCII               | Plain English characters only, so UTF-8 is assumed.         |
| valid UTF-8                                     | The text is valid UTF-8.                                    |
| 87% confidence                                  | DPUse guessed, and this is how sure it is.                  |
| assumed, as no detected encoding can be decoded | DPUse couldn't read any encoding it guessed, so used UTF-8. |
| XML declaration                                 | The XML file named its encoding.                            |
| XML default                                     | The XML file named none, so UTF-8, as XML requires.         |

Encodings appear by their short names, such as `utf-8` or `windows-1252`.

The **Encoding** option shows a warning when the preview has characters DPUse couldn't read (`�`), or when DPUse assumed the encoding rather than finding it. A warning means the encoding is worth checking, but it doesn't always mean the encoding is wrong.

## Allow for large files

Keep in mind that DPUse picks the encoding from the start of the file only, about the first 64 kB. If the start holds only plain English characters, DPUse can't tell the encoding yet, so it assumes UTF-8 and shows a warning. An accented name further down may then come out wrong.

DPUse reads the whole file when you audit or load it, using the same encoding as the preview. If the audit shows odd characters, choose the encoding yourself.

## Choose an encoding yourself

Choose the encoding yourself when the preview or the audit shows letters that look wrong.

1. To compare the likely encodings, select **Compare encodings…**, the button with two arrows beside the **Encoding** list. A window shows the preview read with each encoding DPUse thinks is likely, along with how many characters each one couldn't read.
2. Choose the encoding whose text looks right and has the fewest unreadable characters. Check a few names or words with accents. To see the records instead of the text, select **Table** above the preview.
3. Select **Apply**.

![The Compare Encodings window for windows-1252_names.csv, with the likely encodings on the left and the file's text read with windows-1252 on the right](./images/compare-encodings.png)

If none of the likely encodings looks right, choose one from the full **Encoding** list, which is grouped by language or region, such as Western, Cyrillic or Japanese.

DPUse saves your choice with the data view and uses it whenever it reads the file.

Some encodings in the list are marked:

- **Iconv** ─ DPUse needs a moment to load extra support the first time you use one of these.
- **can't be decoded** ─ DPUse can't read this encoding yet, so you can't choose it.

In the **Encoding** list and the Compare Encodings window, a mark before **Iconv** shows whether that extra support is loaded. It's an arrow before the support loads, a turning circle while it loads and a tick once it's loaded.

## Avoid encoding problems

Save files as **UTF-8** whenever you can, because it covers every language and DPUse recognises it reliably. In Excel, choose **CSV UTF-8** when you save as CSV.
