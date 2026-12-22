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


def _utc(moment: datetime) -> str:
    return moment.astimezone(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")


def _row(task: Task) -> list[str]:
    return [
        task.title,
        task.description or "",
        STATUS_NAMES[task.status],
        _utc(task.created_at),
        _utc(task.updated_at),
    ]


def to_csv(tasks: list[Task]) -> str:
    out = io.StringIO()
    writer = csv.writer(out)
    writer.writerow(HEADER)
    writer.writerows(_row(task) for task in tasks)
    return out.getvalue()
