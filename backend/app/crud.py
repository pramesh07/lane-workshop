import hashlib
import secrets
import uuid
from datetime import datetime, timedelta

from sqlalchemy import delete, func, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from app.models import Login, Task, TaskStatus, User
from app.passwords import hash_password, verify_password
from app.schemas import (
    LoginIn,
    TaskCreate,
    TaskMove,
    TaskUpdate,
    UserCreate,
    normalize_email,
)


def get_tasks(db: Session) -> list[Task]:
    stmt = select(Task).order_by(Task.status, Task.position)
    return list(db.execute(stmt).scalars().all())


def get_task(db: Session, task_id: uuid.UUID) -> Task | None:
    return db.get(Task, task_id)


def _next_position(db: Session, status: TaskStatus) -> float:
    max_position = db.execute(
        select(func.max(Task.position)).where(Task.status == status)
    ).scalar()
    return (max_position or 0) + 1


def create_task(db: Session, task_in: TaskCreate) -> Task:
    task = Task(
        title=task_in.title,
        description=task_in.description,
        status=task_in.status,
        position=_next_position(db, task_in.status),
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def update_task(db: Session, task: Task, task_in: TaskUpdate) -> Task:
    data = task_in.model_dump(exclude_unset=True)
    for field, value in data.items():
        setattr(task, field, value)
    db.commit()
    db.refresh(task)
    return task


def move_task(db: Session, task: Task, move_in: TaskMove) -> Task:
    task.status = move_in.status
    task.position = move_in.position
    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task: Task) -> None:
    db.delete(task)
    db.commit()


class EmailAlreadyRegistered(Exception):
    pass


def create_user(db: Session, user_in: UserCreate) -> User:
    # Skipping the conflict, rather than letting the insert fail, covers two requests
    # arriving together and keeps the hash out of PostgreSQL's log of failed statements.
    stmt = (
        insert(User)
        .values(
            name=user_in.name,
            email=user_in.email,
            password_hash=hash_password(user_in.password),
        )
        .on_conflict_do_nothing(index_elements=[User.email])
        .returning(User)
    )
    user = db.execute(stmt).scalar_one_or_none()
    db.commit()
    if user is None:
        raise EmailAlreadyRegistered
    db.refresh(user)
    return user


LOGIN_LIFETIME = timedelta(hours=24)


class IncorrectLogin(Exception):
    pass


# Checked when the email is unknown, so that the reply takes as long as for a wrong password.
_UNKNOWN_USER_HASH = hash_password(secrets.token_urlsafe(32))


def _hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def _get_user_by_email(db: Session, email: str) -> User | None:
    try:
        stmt = select(User).where(User.email == normalize_email(email))
    except ValueError:
        return None
    return db.execute(stmt).scalar_one_or_none()


def create_login(db: Session, login_in: LoginIn, now: datetime) -> tuple[User, str]:
    """Return the user and the secret that proves this login."""
    user = _get_user_by_email(db, login_in.email)
    password_hash = user.password_hash if user else _UNKNOWN_USER_HASH
    if not verify_password(login_in.password, password_hash) or user is None:
        raise IncorrectLogin

    db.execute(delete(Login).where(Login.created_at <= now - LOGIN_LIFETIME))
    token = secrets.token_urlsafe(32)
    db.add(Login(token_hash=_hash_token(token), user_id=user.id, created_at=now))
    db.commit()
    db.refresh(user)
    return user, token


def get_login_user(db: Session, token: str, now: datetime) -> User | None:
    stmt = (
        select(User)
        .join(Login)
        .where(Login.token_hash == _hash_token(token), Login.created_at > now - LOGIN_LIFETIME)
    )
    return db.execute(stmt).scalar_one_or_none()


def delete_login(db: Session, token: str) -> None:
    db.execute(delete(Login).where(Login.token_hash == _hash_token(token)))
    db.commit()
