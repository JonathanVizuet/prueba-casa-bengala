from datetime import datetime
from pydantic import BaseModel, EmailStr, field_validator

class RegistrationCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

    @field_validator('name')
    @classmethod
    def validate_name(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 2:
            raise ValueError('El nombre debe tener al menos 2 caracteres.')
        if len(v) > 100:
            raise ValueError('El nombre no puede exceder 100 caracteres.')
        return v

    @field_validator('message')
    @classmethod
    def validate_message(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 10:
            raise ValueError('El mensaje debe tener al menos 10 caracteres.')
        if len(v) > 500:
            raise ValueError('El mensaje no puede exceder 500 caracteres.')
        return v

class RegistrationResponse(BaseModel):
    id: int
    name: str
    email: str
    registered_at: datetime

    model_config = {"from_attributes": True}

class RegistrationListResponse(BaseModel):
    total: int
    registrations: list[RegistrationResponse]