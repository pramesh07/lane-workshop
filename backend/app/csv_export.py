"""Turns tasks into the CSV text of the board export."""

import csv
import io

from app.models import Task

HEADER = ["Title", "Description", "Status", "Created (UTC)", "Updated (UTC)"]


def to_csv(tasks: list[Task]) -> str:
    out = io.StringIO()
    csv.writer(out).writerow(HEADER)
    return out.getvalue()
