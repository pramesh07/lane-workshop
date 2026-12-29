import argon2
import pytest
from datetime import datetime, timedelta, timezone
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, text
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.config import settings
from app.database import Base, get_db
from app.routers import session, users

COOKIE = "todo_session"
ANA = {"name": "Ana", "email": "ana@example.com", "password": "correct horse"}


class Clock:
    now = datetime(2026, 1, 5, 9, 30, tzinfo=timezone.utc)


@pytest.fixture
def clock():
    return Clock()


@pytest.fixture
def engine():
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    Base.metadata.create_all(engine)
    return engine


@pytest.fixture
def browser(engine, clock):
    """Open a new browser, optionally holding a login cookie. Ana is registered."""
    app = FastAPI()
    app.include_router(users.router)
    app.include_router(session.router)

    # A new database session per request, so that anything left uncommitted is lost.
    def fresh_db():
        with Session(engine) as db:
            yield db

    app.dependency_overrides[get_db] = fresh_db
    app.dependency_overrides[session.get_now] = lambda: clock.now

    def open_browser(cookie=None):
        return TestClient(app, cookies={COOKIE: cookie} if cookie else None)

    assert open_browser().post("/api/users", json=ANA).status_code == 201
    return open_browser


def log_in(client, **changes):
    details = {"email": ANA["email"], "password": ANA["password"]}
    return client.post("/api/session", json=details | changes)


def who(client):
    return client.get("/api/session")


def stored_logins(engine):
    with engine.connect() as connection:
        return [tuple(row) for row in connection.execute(text("SELECT * FROM logins"))]


def cookie_attributes(response):
    [header] = response.headers.get_list("set-cookie")
    return {part.strip().lower() for part in header.split(";")[1:]}


def test_logging_in_gives_a_cookie_that_identifies_the_person(browser, engine):
    ana = browser()

    response = log_in(ana)

    assert response.status_code == 200
    body = response.json()
    assert set(body) == {"id", "name", "email", "created_at"}
    assert (body["name"], body["email"]) == ("Ana", "ana@example.com")
    attributes = cookie_attributes(response)
    assert {"httponly", "samesite=lax", "path=/", "max-age=86400"} <= attributes
    assert "secure" not in attributes

    assert who(ana).status_code == 200
    assert who(ana).json() == body

    first = response.cookies[COOKIE]
    second = log_in(browser()).cookies[COOKIE]
    assert first != second
    assert len(stored_logins(engine)) == 2
    for value in (first, second):
        assert value not in str(stored_logins(engine))

    for stranger in (browser(), browser(cookie="made-up")):
        assert who(stranger).status_code == 401
        assert who(stranger).json() == {"detail": "Not logged in"}


@pytest.mark.parametrize(
    "wrong",
    [
        {"password": "wrong horse"},
        {"password": "Correct horse"},
        {"password": ""},
        {"password": "short-1"},
        {"password": "long-1" * 30},
        {"email": "ben@example.com"},
        {"email": "not-an-email"},
        {"email": ""},
        {"email": "ana@example.com\x00"},
    ],
)
def test_wrong_details_all_get_the_same_refusal(browser, engine, wrong):
    client = browser()

    response = log_in(client, **wrong)

    assert response.status_code == 401
    # Nothing else in the reply, so neither the password nor its stored form.
    assert response.json() == {"detail": "Incorrect email or password"}
    assert "set-cookie" not in response.headers
    assert stored_logins(engine) == []
    assert who(client).status_code == 401


def test_an_unknown_email_costs_the_same_password_check(browser, monkeypatch):
    checks = []
    verify = argon2.PasswordHasher.verify

    def recording_verify(self, hash, password):
        checks.append(argon2.extract_parameters(hash))
        return verify(self, hash, password)

    monkeypatch.setattr(argon2.PasswordHasher, "verify", recording_verify)

    log_in(browser(), password="wrong horse")
    log_in(browser(), email="ben@example.com")

    wrong_password, unknown_email = checks
    assert unknown_email == wrong_password


def test_email_case_and_outer_spaces_are_ignored_but_password_spaces_are_not(browser):
    assert browser().post(
        "/api/users", json=ANA | {"name": "Os", "email": "ος@example.com"}
    ).status_code == 201

    for email in ["ANA@Example.COM", "  ana@example.com ", " Ana@example.com"]:
        response = log_in(browser(), email=email)
        assert response.status_code == 200
        assert response.json()["email"] == "ana@example.com"
    # Registration treats the two lower-case forms of sigma as the same letter.
    for email in ["ΟΣ@example.com", "οσ@example.com", "ος@example.com"]:
        assert log_in(browser(), email=email).status_code == 200

    for password in [" correct horse", "correct horse "]:
        assert log_in(browser(), password=password).status_code == 401


def test_a_login_ends_24_hours_after_it_was_made(browser, clock):
    made = clock.now
    ana = browser(cookie=log_in(browser()).cookies[COOKIE])

    for hours in (1, 12, 23):
        clock.now = made + timedelta(hours=hours)
        assert who(ana).status_code == 200
    clock.now = made + timedelta(hours=24) - timedelta(microseconds=1)
    assert who(ana).status_code == 200

    for after in (timedelta(0), timedelta(microseconds=1), timedelta(days=30)):
        clock.now = made + timedelta(hours=24) + after
        assert who(ana).status_code == 401
        assert who(ana).json() == {"detail": "Not logged in"}


def test_expired_logins_are_deleted_at_the_next_login(browser, engine, clock):
    log_in(browser())
    clock.now += timedelta(hours=1)
    newer = browser(cookie=log_in(browser()).cookies[COOKIE])
    assert len(stored_logins(engine)) == 2

    # Exactly 24 hours after the first login.
    clock.now += timedelta(hours=23)
    log_in(browser())

    assert len(stored_logins(engine)) == 2
    assert who(newer).status_code == 200


def test_logging_out_ends_that_login_everywhere_and_no_other(browser, engine):
    laptop, phone = browser(), browser()
    copy = browser(cookie=log_in(laptop).cookies[COOKIE])
    log_in(phone)
    assert who(copy).status_code == 200

    response = laptop.delete("/api/session")

    assert response.status_code == 204
    assert response.content == b""
    assert {"max-age=0", "path=/", "httponly", "samesite=lax"} <= cookie_attributes(response)
    assert COOKIE not in laptop.cookies
    assert who(laptop).status_code == 401
    assert who(copy).status_code == 401
    assert who(phone).status_code == 200

    for stranger in (browser(), browser(cookie="made-up"), copy):
        assert stranger.delete("/api/session").status_code == 204
    assert len(stored_logins(engine)) == 1


def test_malformed_input_names_the_field_and_never_repeats_what_was_submitted(browser):
    secret = "hunter2-secret"
    email = ANA["email"]
    refused = [
        ({"password": secret}, ["body", "email"]),
        ({"email": email}, ["body", "password"]),
        ({"email": None, "password": secret}, ["body", "email"]),
        ({"email": [secret], "password": secret}, ["body", "email"]),
        ({"email": email, "password": None}, ["body", "password"]),
        ({"email": email, "password": [secret]}, ["body", "password"]),
        ([secret], ["body"]),
        (secret, ["body"]),
    ]

    for body, field in refused:
        response = browser().post("/api/session", json=body)
        assert response.status_code == 422
        assert [error["loc"] for error in response.json()["detail"]] == [field]
        assert secret not in response.text
        assert email not in response.text
        assert "set-cookie" not in response.headers


def test_the_cookie_is_secure_when_the_setting_is_on(browser, monkeypatch):
    monkeypatch.setenv("SESSION_COOKIE_SECURE", "true")
    assert type(settings)().session_cookie_secure is True

    monkeypatch.setattr(settings, "session_cookie_secure", True)
    client = browser()
    assert "secure" in cookie_attributes(log_in(client))
    assert "secure" in cookie_attributes(client.delete("/api/session"))


@pytest.mark.parametrize("email", ["ana@example.com", "ben@example.com"])
def test_a_password_that_is_not_valid_text_is_refused(browser, email):
    # Half of a surrogate pair: allowed by JSON, but not a character.
    body = f'{{"email": "{email}", "password": "hunter2-secret\\ud800"}}'

    response = browser().post("/api/session", content=body)

    assert response.status_code == 422
    assert [error["loc"] for error in response.json()["detail"]] == [["body", "password"]]
    assert "hunter2-secret" not in response.text


def test_each_login_identifies_its_own_person(browser):
    ben = {"name": "Ben", "email": "ben@example.com", "password": "battery staple"}
    assert browser().post("/api/users", json=ben).status_code == 201
    anas, bens = browser(), browser()
    log_in(anas)
    log_in(bens, email=ben["email"], password=ben["password"])

    assert who(anas).json()["email"] == "ana@example.com"
    assert who(bens).json()["email"] == "ben@example.com"


def test_anyone_logging_in_deletes_everyones_expired_logins(browser, engine, clock):
    ben = {"name": "Ben", "email": "ben@example.com", "password": "battery staple"}
    assert browser().post("/api/users", json=ben).status_code == 201
    log_in(browser())

    clock.now += timedelta(hours=24)
    log_in(browser(), email=ben["email"], password=ben["password"])

    assert len(stored_logins(engine)) == 1
