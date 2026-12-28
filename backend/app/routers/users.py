from fastapi import APIRouter, Depends, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.routing import APIRoute
from sqlalchemy.orm import Session

from app import crud
from app.database import get_db
from app.schemas import UserCreate, UserOut


class PrivateInputRoute(APIRoute):
    """Leave submitted values out of 422 replies, which by default would repeat passwords."""

    def get_route_handler(self):
        handler = super().get_route_handler()

        async def handle(request):
            try:
                return await handler(request)
            except RequestValidationError as exc:
                raise RequestValidationError(
                    [{k: v for k, v in error.items() if k != "input"} for error in exc.errors()]
                ) from None

        return handle


router = APIRouter(prefix="/api/users", tags=["users"], route_class=PrivateInputRoute)


@router.post("", response_model=UserOut, status_code=201)
def register_user(user_in: UserCreate, db: Session = Depends(get_db)):
    try:
        return crud.create_user(db, user_in)
    except crud.EmailAlreadyRegistered:
        raise HTTPException(status_code=409, detail="Email already registered")
