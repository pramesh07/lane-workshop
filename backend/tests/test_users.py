import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, event, select
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app import database
from app.models import User
from app.passwords import verify_password
from app.routers import tasks, users

VALID = {"name": "Ana", "email": "ana@example.com", "password": "correct horse"}


@pytest.fixture
def db():
    """An in-memory database, so the unique rule really runs without PostgreSQL."""
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    User.__table__.create(engine)
    with Session(engine) as session:
        yield session


@pytest.fixture
def client(db):
    app = FastAPI()
    app.include_router(users.router)
    app.include_router(tasks.router)
    app.dependency_overrides[database.get_db] = lambda: db
    return TestClient(app)


def register(client, **changes):
    return client.post("/api/users", json=VALID | changes)


def stored(db):
    return list(db.execute(select(User).order_by(User.email)).scalars())


def test_registering_stores_an_account_and_protects_the_password(client, db):
    password = " Pass word " + "x" * 117
    assert len(password) == 128

    response = register(client, name="  Ana Rai ", email=" Ana@Example.COM ", password=password)
    register(client, email="ben@example.com", password=password)

    assert response.status_code == 201
    body = response.json()
    assert set(body) == {"id", "name", "email", "created_at"}
    assert (body["name"], body["email"]) == ("Ana Rai", "ana@example.com")

    ana, ben = stored(db)
    assert (str(ana.id), ana.name, ana.email) == (body["id"], "Ana Rai", "ana@example.com")
    assert password not in ana.password_hash
    assert ana.password_hash != ben.password_hash
    assert verify_password(password, ana.password_hash)
    assert not verify_password(password[:-1] + "y", ana.password_hash)
    assert not verify_password(password.strip(), ana.password_hash)
    # Otherwise a failed insert would print the hash into the logs.
    assert database.engine.hide_parameters


def test_an_email_can_have_only_one_account(client, db):
    first = register(client)
    assert first.status_code == 201
    password_hash = stored(db)[0].password_hash

    for email in ["ana@example.com", "ANA@Example.com", "  ana@example.com "]:
        response = register(client, name="Impostor", email=email, password="another password")
        assert response.status_code == 409
        assert response.json() == {"detail": "Email already registered"}

    [user] = stored(db)
    assert (user.name, user.password_hash) == ("Ana", password_hash)
    # The refusals leave the session usable.
    assert register(client, email="ben@example.com").status_code == 201


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("name", ""),
        ("name", "   "),
        ("name", "x" * 101),
        ("name", "An\x00a"),
        ("email", ""),
        ("email", "ana"),
        ("email", "ana@"),
        ("email", "ana@example"),
        ("email", "an a@example.com"),
        ("email", "Ana <ana@example.com>"),
        ("email", "ana@example.com\x00"),
        ("password", ""),
        ("password", "x" * 7),
        ("password", "x" * 129),
        *[(field, None) for field in VALID],
    ],
)
def test_invalid_details_are_refused_and_nothing_is_stored(client, db, field, value):
    response = register(client, **{field: value})

    assert response.status_code == 422
    assert [error["loc"] for error in response.json()["detail"]] == [["body", field]]
    assert stored(db) == []


@pytest.mark.parametrize("field", VALID)
def test_missing_details_are_refused_and_nothing_is_stored(client, db, field):
    response = client.post("/api/users", json={k: v for k, v in VALID.items() if k != field})

    assert response.status_code == 422
    assert [error["loc"] for error in response.json()["detail"]] == [["body", field]]
    assert stored(db) == []


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("name", "x"),
        ("name", "  " + "x" * 100 + "  "),
        ("password", "x" * 8),
        ("password", " " * 8),
        ("password", "x" * 128),
    ],
)
def test_details_exactly_on_the_limits_are_accepted(client, field, value):
    assert register(client, **{field: value}).status_code == 201


def test_refusals_never_repeat_what_was_submitted(client):
    secret = "hunter2-secret"
    refused = [
        register(client, name="", password=secret),
        register(client, email=f"{secret}!!", password=secret),
        register(client, password=secret * 10),
        register(client, password=[secret]),
        client.post("/api/users", json={"password": secret}),
        client.post("/api/users", json=[secret]),
        client.post("/api/users", json=secret),
        client.post("/api/users", content=f'{{"password": "{secret}"'),
        client.post("/api/users", content=f'{{"password": "{secret}"}}', headers={"Content-Type": "text/plain"}),
    ]

    for response in refused:
        assert response.status_code == 422
        assert secret not in response.text
        for error in response.json()["detail"]:
            assert {"type", "loc", "msg"} <= set(error)
            assert "input" not in error

    # The tasks endpoints keep their usual replies.
    [error] = client.post("/api/tasks", json={"title": ""}).json()["detail"]
    assert error["input"] == ""


def test_refusing_a_duplicate_causes_no_database_error(client, db):
    # PostgreSQL logs a failed statement in full, which would include the password hash.
    errors = []
    event.listen(db.get_bind(), "handle_error", errors.append)
    register(client)

    assert register(client).status_code == 409
    assert errors == []


def test_letter_case_is_ignored_for_greek_sigma(client):
    # Sigma has two lower-case forms, and Python picks one by position in the word.
    assert register(client, email="ΟΣ@example.com").status_code == 201

    assert register(client, email="οσ@example.com").status_code == 409
    assert register(client, email="ος@example.com").status_code == 409


def test_unknown_extra_fields_are_ignored(client):
    response = register(client, role="admin")
    assert response.status_code == 201
    assert "role" not in response.json()


def test_password_letter_case_matters(client, db):
    register(client, password="Correct Horse")
    assert not verify_password("correct horse", stored(db)[0].password_hash)


def test_the_domain_is_never_changed_to_a_different_one(client):
    # In domain names the two forms of sigma are different letters.
    for email in ["info@βόλος.com", "info@βόλοσ.com"]:
        response = register(client, email=email)
        assert response.status_code == 201
        assert response.json()["email"] == email


@pytest.mark.parametrize("password", ["short-1", "long-1" * 30])
def test_a_password_refused_for_its_length_is_not_repeated(client, password):
    response = register(client, password=password)
    assert response.status_code == 422
    assert password not in response.text
