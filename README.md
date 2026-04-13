# IA para la Alta Productividad en Software

Landing page interactiva para el evento digital "IA para la Alta Productividad en Software", desarrollada como prueba técnica para Casa Bengala.

**Documentación completa:** [Notion] https://www.notion.so/Challenge-Web-Developer-Casa-Bengala-33d83ffea94880138cbad248293ac2b0?source=copy_link

**Repositorio:** https://github.com/JonathanVizuet/prueba-casa-bengala.git

---

## Tech Stack

| Layer    | Technology                   |
|----------|------------------------------|
| Frontend | React JS · Vite · TypeScript |
| Backend  | Python · FastAPI             |
| Database | MySQL                        |
| ORM      | SQLAlchemy · Alembic         |

---

## Prerequisites

| Tool    | Version  |
|---------|----------|
| Node.js | >= 18.x  |
| Python  | >= 3.11  |
| MySQL   | >= 8.0   |

---

## Local Setup

### 1 · Clone the repository

```bash
git clone 
cd prueba-casa-bengala
```

### 2 · Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Crear la DB con MySQL, el ORM solo construirá la tabla:
mysql -u root -e "CREATE DATABASE ai_dev_summit;"
alembic upgrade head
uvicorn app.main:app --reload
```

API disponible en: http://localhost:8000
Swagger UI en: http://localhost:8000/docs

### 3 · Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

App disponible en: http://localhost:5173

---

## Testing

### Backend
```bash
cd backend
source .venv/bin/activate
pytest tests/ -v
```

### Frontend
```bash
cd frontend
npm test
```

---

## API Reference

| Method | Endpoint                  | Description               |
|--------|---------------------------|---------------------------|
| GET    | /health                   | Server health check       |
| POST   | /api/v1/registrations     | Submit event registration |
| GET    | /api/v1/registrations     | List all registrations    |

Documentación interactiva: http://localhost:8000/docs

---

Documentación completa de arquitectura: [Notion] https://www.notion.so/Challenge-Web-Developer-Casa-Bengala-33d83ffea94880138cbad248293ac2b0?source=copy_link