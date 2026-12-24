import csv
import io
from datetime import datetime, timedelta, timezone

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app import crud
from app.database import get_db
from app.models import Task, TaskStatus
from app.routers import tasks

HEADER = ["Title", "Description", "Status", "Created (UTC)", "Updated (UTC)"]
CREATED = datetime(2026, 1, 5, 9, 30, tzinfo=timezone.utc)


@pytest.fixture
def export(monkeypatch):
    """Call the export endpoint with the given tasks stored; no database needed."""

    def run(stored):
        monkeypatch.setattr(crud, "get_tasks", lambda db: stored)
        app = FastAPI()
        app.include_router(tasks.router)
        app.dependency_overrides[get_db] = lambda: None
        return TestClient(app).get("/api/tasks/export")

    return run


def rows(response):
    return list(csv.reader(io.StringIO(response.content.decode("utf-8-sig"), newline="")))


def test_empty_board_downloads_header_only_file(export):
    response = export([])

    assert response.status_code == 200
    assert response.headers["content-type"] == "text/csv; charset=utf-8"
    assert response.headers["content-disposition"] == 'attachment; filename="todo-board.csv"'
    assert rows(response) == [HEADER]


def task(title, *, status=TaskStatus.TODO, position=1.0, description=None, created=CREATED, updated=CREATED):
    return Task(
        title=title,
        description=description,
        status=status,
        position=position,
        created_at=created,
        updated_at=updated,
    )


def test_each_task_is_one_row_with_readable_values(export):
    nepal = timezone(timedelta(hours=5, minutes=45))
    response = export(
        [
            task("Write docs", updated=datetime(2026, 3, 2, 4, 15, 9, 500000, tzinfo=nepal)),
            task("Build", status=TaskStatus.IN_PROGRESS, description="the thing"),
            task("Check", status=TaskStatus.IN_REVIEW),
            task("Ship", status=TaskStatus.DONE),
        ]
    )

    stamp = "2026-01-05 09:30:00"
    assert rows(response)[1:] == [
        ["Write docs", "", "To Do", stamp, "2026-03-01 22:30:09"],
        ["Build", "the thing", "In Progress", stamp, stamp],
        ["Check", "", "In Review", stamp, stamp],
        ["Ship", "", "Done", stamp, stamp],
    ]


def test_rows_follow_column_then_position_then_age(export):
    older = datetime(2026, 1, 1, tzinfo=timezone.utc)
    response = export(
        [
            task("done", status=TaskStatus.DONE),
            task("review", status=TaskStatus.IN_REVIEW),
            task("todo second", position=2.0),
            task("progress", status=TaskStatus.IN_PROGRESS),
            task("todo tie newer", position=1.5),
            task("todo tie older", position=1.5, created=older),
            task("todo first", position=0.5),
        ]
    )

    assert [row[0] for row in rows(response)[1:]] == [
        "todo first",
        "todo tie older",
        "todo tie newer",
        "todo second",
        "progress",
        "review",
        "done",
    ]


def test_file_has_byte_order_mark_crlf_rows_and_standard_quoting(export):
    response = export([task("Milk, eggs", description='Say "hi"')])

    stamp = b"2026-01-05 09:30:00"
    assert response.content == (
        b"\xef\xbb\xbfTitle,Description,Status,Created (UTC),Updated (UTC)\r\n"
        b'"Milk, eggs","Say ""hi""",To Do,' + stamp + b"," + stamp + b"\r\n"
    )


@pytest.mark.parametrize("lead", ["=", "+", "-", "@", "\t", "\r"])
def test_formula_leading_text_is_prefixed_in_the_file_only(export, lead):
    value = f"{lead}1+1"
    stored = [
        task(value, description=value, position=1.0),
        task("plain = text", description="a-b", position=2.0),
    ]

    response = export(stored)

    assert [row[:2] for row in rows(response)[1:]] == [
        [f"'{value}", f"'{value}"],
        ["plain = text", "a-b"],
    ]
    assert (stored[0].title, stored[0].description) == (value, value)
