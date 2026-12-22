import csv
import io

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app import crud
from app.database import get_db
from app.routers import tasks

HEADER = ["Title", "Description", "Status", "Created (UTC)", "Updated (UTC)"]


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
