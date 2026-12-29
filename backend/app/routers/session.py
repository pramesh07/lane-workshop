from datetime import datetime, timezone
from typing import Annotated

from fastapi import APIRouter, Cookie, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app import crud
from app.config import settings
from app.database import get_db
from app.models import User
from app.routers.users import PrivateInputRoute
from app.schemas import LoginIn, UserOut

COOKIE_NAME = "todo_session"
LoginCookie = Annotated[str | None, Cookie(alias=COOKIE_NAME)]

router = APIRouter(prefix="/api/session", tags=["session"], route_class=PrivateInputRoute)


def get_now() -> datetime:
    return datetime.now(timezone.utc)


def get_current_user(
    token: LoginCookie = None,
    db: Session = Depends(get_db),
    now: datetime = Depends(get_now),
) -> User:
    user = crud.get_login_user(db, token, now) if token else None
    if user is None:
        raise HTTPException(status_code=401, detail="Not logged in")
    return user


@router.post("", response_model=UserOut)
def log_in(
    login_in: LoginIn,
    response: Response,
    db: Session = Depends(get_db),
    now: datetime = Depends(get_now),
):
    try:
        user, token = crud.create_login(db, login_in, now)
    except crud.IncorrectLogin:
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    response.set_cookie(
        COOKIE_NAME,
        token,
        max_age=int(crud.LOGIN_LIFETIME.total_seconds()),
        httponly=True,
        samesite="lax",
        secure=settings.session_cookie_secure,
    )
    return user


@router.get("", response_model=UserOut)
def read_current_login(user: User = Depends(get_current_user)):
    return user


@router.delete("", status_code=204)
def log_out(response: Response, token: LoginCookie = None, db: Session = Depends(get_db)):
    if token:
        crud.delete_login(db, token)
    response.delete_cookie(
        COOKIE_NAME, httponly=True, samesite="lax", secure=settings.session_cookie_secure
    )
