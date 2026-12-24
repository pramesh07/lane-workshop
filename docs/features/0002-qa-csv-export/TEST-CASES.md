---
approved_by: "Pramesh Karmacharya"
approved_at: "2026-12-24"
approved_sha256: "b1a470bb87215f6ec0bbfda81ab83be5a5dfaa30db4fbe4cf57cd76024ff1707"
---
# Test Cases 0002 — CSV export of the board
> Gate 2. One `## TSD S-0002.nn — TC-nn: <Test Case Name>` section per case, each its own
> story id; each becomes one QA task, frozen at `lane start`. Use `###` or plain bold lines inside
> a case, never `##`. How to write and break them down: `.lane/assists/qa-test-cases.md`.
> Execution fields (Actual Result, Status, Executed Date, Screenshot / Evidence) are not written
> here — the case's storyboard and QA report record them.

## TSD S-0002.01 — TC-01: Export button downloads a CSV file
**Description:** Checks that the board header's Export button produces a CSV download.
**Prerequisites:** The case creates one task, `qa-tc-01-download`.

**Test Steps:**
1. Given the board is open with the task `qa-tc-01-download` in To Do
2. When I click **Export** in the board header

**Input Data:** Title: qa-tc-01-download
**Expected Result:** One file downloads, its name ends in `.csv`, and it contains a row titled `qa-tc-01-download`.
**Labels:** positive-flow,automated
**References:** S-0001.01 AC-1

## TSD S-0002.02 — TC-02: Each task exports as one complete row
**Description:** Checks the header row and the five values of a task in each of the four columns.
**Prerequisites:** The case creates four tasks, one in each column; only the To Do task has no description.

**Test Steps:**
1. Given `qa-tc-02-todo` is in To Do with no description
2. And `qa-tc-02-progress`, `qa-tc-02-review` and `qa-tc-02-done` are in In Progress, In Review and Done with a description
3. When I click **Export**
4. And I open the downloaded file as text

**Input Data:** Titles: as in the steps; Description (three tasks): qa description
**Expected Result:** The first row is a header for title, description, status, created date and updated date. Each of the four titles has exactly one row, with its column name as status, its description (an empty cell for `qa-tc-02-todo`) and non-empty created and updated dates.
**Labels:** positive-flow,automated
**References:** S-0001.01 AC-2, AC-3

## TSD S-0002.03 — TC-03: Rows follow board order
**Description:** Checks that rows are ordered by column, then top to bottom within a column.
**Prerequisites:** The case creates two tasks in To Do and one in each other column.

**Test Steps:**
1. Given `qa-tc-03-done`, `qa-tc-03-review` and `qa-tc-03-progress` are in Done, In Review and In Progress
2. And `qa-tc-03-todo-a` and `qa-tc-03-todo-b` are in To Do
3. When I note which of the two To Do tasks is higher on the board
4. And I click **Export** and open the file

**Input Data:** Titles: as in the steps
**Expected Result:** Among the case's rows the order is: the two To Do tasks in their on-screen top-to-bottom order, then `qa-tc-03-progress`, `qa-tc-03-review`, `qa-tc-03-done`.
**Labels:** positive-flow,automated
**References:** S-0001.01 AC-4

## TSD S-0002.04 — TC-04: Failed export shows an error
**Description:** Checks that a failed export tells the user and downloads nothing.
**Prerequisites:** The case creates one task, `qa-tc-04-failure`.

**Test Steps:**
1. Given the board is open with the task `qa-tc-04-failure`
2. And the browser is set to offline
3. When I click **Export**

**Input Data:** Title: qa-tc-04-failure
**Expected Result:** An error message about the failed export is visible on the board page and no file is downloaded.
**Labels:** negative-flow,automated
**Comments:** The PRD gives no message text.
**References:** S-0001.01 AC-6

## TSD S-0002.05 — TC-05: File opens correctly in a spreadsheet
**Description:** Checks by eye that values land in the right columns in Excel or Google Sheets.
**Prerequisites:** The case creates two tasks.

**Test Steps:**
1. Given `qa-tc-05-first` is in To Do and `qa-tc-05-second` is in Done, each with a description
2. When I click **Export**
3. And I open the downloaded file in Excel or Google Sheets

**Input Data:** Titles: as in the steps; Description: qa, spreadsheet check
**Expected Result:** Each of the two tasks is in one row, with title, description, status and both dates each under its own header.
**Labels:** positive-flow,manual,ux
**References:** S-0001.02 AC-1

## TSD S-0002.06 — TC-06: Special characters are preserved
**Description:** Checks commas, quotes, line breaks and non-English text in a title and description.
**Prerequisites:** The case creates one task with the input text.

**Test Steps:**
1. Given I create a task with the title and description from Input Data
2. When I click **Export**
3. And I read the task's row with a CSV reader

**Input Data:** Title: qa-tc-06, "quoted" नेपाली 日本語 é; Description: two lines, `first, line` and `second "line"`
**Expected Result:** The task is one row whose title and description match the input exactly, including the line break, with status, created date and updated date in their own columns.
**Labels:** edge-case,automated
**References:** S-0001.02 AC-2

## TSD S-0002.07 — TC-07: Formula-like text is not executed
**Description:** Checks that text starting with a formula character stays plain text.
**Prerequisites:** The case creates four tasks with the input titles.

**Test Steps:**
1. Given I create four tasks with the titles from Input Data
2. And each has the description `=2+3`
3. When I click **Export**
4. And I open the file in Excel or Google Sheets

**Input Data:** Titles: =1+1 qa-tc-07-eq; +1+1 qa-tc-07-plus; -1+1 qa-tc-07-minus; @SUM(1,1) qa-tc-07-at
**Expected Result:** All four titles and descriptions show as text containing the typed characters; no cell shows a calculated value, a formula error or a formula in the formula bar.
**Labels:** edge-case,manual,security
**Comments:** A visible leading quote mark that keeps the cell as text is acceptable.
**References:** S-0001.02 AC-3

## TSD S-0002.08 — TC-08: Double-click Export gives complete files
**Description:** Checks that two quick clicks cause no error and no partial file.
**Prerequisites:** The case creates one task, `qa-tc-08-double`.

**Test Steps:**
1. Given the board is open with the task `qa-tc-08-double`
2. When I double-click **Export**
3. And I open every downloaded file

**Input Data:** Title: qa-tc-08-double
**Expected Result:** At least one file downloads, every downloaded file has the header row and one `qa-tc-08-double` row, and no error message is shown.
**Labels:** edge-case,automated
**Comments:** The PRD does not say whether a double-click gives one file or two; both pass.
**References:** S-0001.01 AC-1, AC-2

## TSD S-0002.09 — TC-09: Export reflects an edited and moved task
**Description:** Checks that a second export carries the latest values.
**Prerequisites:** The case creates one task, `qa-tc-09-before`, in To Do.

**Test Steps:**
1. Given I have exported the board with `qa-tc-09-before` in To Do
2. When I rename the task to `qa-tc-09-after`
3. And I move it to Done
4. And I click **Export** again and open the new file

**Input Data:** Old title: qa-tc-09-before; New title: qa-tc-09-after
**Expected Result:** The new file has one `qa-tc-09-after` row with status `Done`, no `qa-tc-09-before` row, the same created date as the first file and a later updated date.
**Labels:** positive-flow,automated
**References:** S-0001.01 AC-2, AC-3

## TSD S-0002.10 — TC-10: Export works on retry after failure
**Description:** Checks that a failed export does not block the next one.
**Prerequisites:** The case creates one task, `qa-tc-10-retry`.

**Test Steps:**
1. Given the board is open with the task `qa-tc-10-retry` and the browser is offline
2. When I click **Export** and see the error message
3. And I set the browser back online
4. And I click **Export** again without reloading

**Input Data:** Title: qa-tc-10-retry
**Expected Result:** A `.csv` file downloads with a `qa-tc-10-retry` row, and the earlier error message is no longer shown.
**Labels:** negative-flow,automated
**Comments:** Assumed the old error clears on success.
**References:** S-0001.01 AC-6, AC-1

## TSD S-0002.11 — TC-11: Long multi-line text stays in one row
**Description:** Checks that long text is not cut off or split across rows.
**Prerequisites:** The case creates one task with the input text.

**Test Steps:**
1. Given I create a task with the title and description from Input Data
2. When I click **Export**
3. And I read the task's row with a CSV reader

**Input Data:** Title: `qa-tc-11-` followed by `a` repeated to 200 characters; Description: 20 lines, each `line NN, ` followed by 90 `b` characters
**Expected Result:** The task is one row and both the title and the description match the input character for character.
**Labels:** edge-case,automated
**Comments:** The PRD states no length limits; if the app rejects this input, record the limit.
**References:** S-0001.02 AC-2
