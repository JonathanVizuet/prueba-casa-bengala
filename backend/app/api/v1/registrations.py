from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.registration import (
    RegistrationCreate,
    RegistrationResponse,
    RegistrationListResponse,
)
from app.services.registration import create_registration, get_registrations

router = APIRouter()

@router.post(
    "/registrations",
    response_model=RegistrationResponse,
    status_code=201,
    summary="Register a new attendee",
    description="Receives name, email and message. Validates and persists the registration.",
)
def register(payload: RegistrationCreate, db: Session = Depends(get_db)):
    return create_registration(db, payload)

@router.get(
    "/registrations",
    response_model=RegistrationListResponse,
    status_code=200,
    summary="Get all registrations",
    description="Returns the full list of registered attendees ordered by date.",
)
def list_registrations(db: Session = Depends(get_db)):
    registrations = get_registrations(db)
    return RegistrationListResponse(
        total=len(registrations),
        registrations=registrations,
    )