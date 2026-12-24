"""Turns tasks into the CSV text of the board export."""

import csv
import io
from datetime import datetime, timezone

from app.models import Task, TaskStatus

HEADER = ["Title", "Description", "Status", "Created (UTC)", "Updated (UTC)"]
STATUS_NAMES = {
    TaskStatus.TODO: "To Do",
    TaskStatus.IN_PROGRESS: "In Progress",
    TaskStatus.IN_REVIEW: "In Review",
    TaskStatus.DONE: "Done",
}
# Spreadsheets need the mark to read the file as UTF-8.
BYTE_ORDER_MARK = "\ufeff"
# A spreadsheet may run text starting with one of these as a formula.
_FORMULA_LEADS = ("=", "+", "-", "@", "\t", "\r")


# Board order: columns left to right, then top to bottom, older first on a tie.
_COLUMN = {status: index for index, status in enumerate(STATUS_NAMES)}


def _board_order(task: Task) -> tuple[int, float, datetime]:
    return (_COLUMN[task.status], task.position, task.created_at)


def _utc(moment: datetime) -> str:
    return moment.astimezone(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")


def _as_text(value: str) -> str:
    return f"'{value}" if value.startswith(_FORMULA_LEADS) else value


def _row(task: Task) -> list[str]:
    return [
        _as_text(task.title),
        _as_text(task.description or ""),
        STATUS_NAMES[task.status],
        _utc(task.created_at),
        _utc(task.updated_at),
    ]


def to_csv(tasks: list[Task]) -> str:
    out = io.StringIO()
    writer = csv.writer(out)
    writer.writerow(HEADER)
    writer.writerows(_row(task) for task in sorted(tasks, key=_board_order))
    return BYTE_ORDER_MARK + out.getvalue()
