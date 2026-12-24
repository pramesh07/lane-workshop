## TSD S-0001.02 — Open the file correctly and safely  (PRD §S-0001.02)
| Aspect | Spec |
|--------|------|
| Interfaces | The file returned by `GET /api/tasks/export`. |
| Data / State | UTF-8 starting with a byte-order mark; comma-separated; CRLF row endings; standard CSV quoting (RFC 4180): a value containing a comma, double quote or line break is quoted, and inner double quotes are doubled. |
| Behavior | Reading the file as CSV returns each title and description exactly as stored, with one exception: a value beginning with `=`, `+`, `-`, `@`, tab or carriage return is prefixed with a single quote (`'`) so a spreadsheet treats it as text. The prefix applies to the exported file only; stored tasks are not changed. Text is never truncated, although a spreadsheet may itself cut a cell longer than 32,767 characters. |
| Access | Same as S-0001.01. |
| Boundaries | Spreadsheet applications (Excel, Google Sheets). |
| Tests | unit: commas, quotes, line breaks, non-English text, and each formula-leading character in title and description. integration: reading the endpoint's response back as CSV returns the stored values. smoke: open an exported file containing those cases in Excel or Google Sheets. |
