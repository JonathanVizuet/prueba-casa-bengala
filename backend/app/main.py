from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.v1.registrations import router as registrations_router

app = FastAPI(
    title="IA para la Alta Productividad en Software — API",
    description="Backend para el sistema de registro.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", tags=["Health"])
def health():
    return {"status": "ok"}

app.include_router(
    registrations_router,
    prefix="/api/v1",
    tags=["Registrations"],
)