import pytest
from pydantic import ValidationError
from app.schemas.registration import RegistrationCreate

VALID_PAYLOAD = {
    "name": "Jarrett Vizuet",
    "email": "jarrett_vizuet@outlook.com",
    "message": "Me interesa aprender sobre IA aplicada al desarrollo.",
}

def test_valid_registration():
    schema = RegistrationCreate(**VALID_PAYLOAD)
    assert schema.name == "Jarrett Vizuet"
    assert schema.email == "jarrett_vizuet@outlook.com"

def test_name_too_short():
    with pytest.raises(ValidationError) as exc:
        RegistrationCreate(**{**VALID_PAYLOAD, "name": "A"})
    assert "al menos 2 caracteres" in str(exc.value)

def test_name_too_long():
    with pytest.raises(ValidationError):
        RegistrationCreate(**{**VALID_PAYLOAD, "name": "A" * 101})

def test_invalid_email():
    with pytest.raises(ValidationError):
        RegistrationCreate(**{**VALID_PAYLOAD, "email": "not-an-email"})

def test_message_too_short():
    with pytest.raises(ValidationError) as exc:
        RegistrationCreate(**{**VALID_PAYLOAD, "message": "Corto"})
    assert "al menos 10 caracteres" in str(exc.value)

def test_message_too_long():
    with pytest.raises(ValidationError):
        RegistrationCreate(**{**VALID_PAYLOAD, "message": "A" * 501})