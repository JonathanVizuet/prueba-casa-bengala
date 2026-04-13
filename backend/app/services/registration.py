from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException, status
from app.models.registration import Registration
from app.schemas.registration import RegistrationCreate

def get_registrations(db: Session) -> list[Registration]:
    return db.query(Registration).order_by(Registration.registered_at.desc()).all()

def create_registration(db: Session, payload: RegistrationCreate) -> Registration:
    registration = Registration(
        name=payload.name,
        email=payload.email,
        message=payload.message,
    )

    db.add(registration)

    try:
        db.commit()
        db.refresh(registration)
        return registration
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ya existe un registro con este correo electrónico.",
        )