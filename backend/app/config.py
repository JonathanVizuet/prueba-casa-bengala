from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    ALLOWED_ORIGINS: str = "http://localhost:5173"
    APP_ENV: str = "development"

    class Config:
        env_file = ".env"

settings = Settings()