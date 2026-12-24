import os
from fastapi import FastAPI, HTTPException
from sqlalchemy import create_engine, text
from sqlalchemy.exc import SQLAlchemyError

app = FastAPI(title="Three-Tier Demo API", version="1.0.0")
DATABASE_URL = os.environ["DATABASE_URL"]
engine = create_engine(DATABASE_URL, pool_pre_ping=True)


@app.get("/health")
def health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"status": "healthy", "database": "connected"}
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=503, detail="Database unavailable") from exc


@app.get("/users")
def get_users():
    try:
        with engine.connect() as connection:
            result = connection.execute(
                text("SELECT id, name, email FROM users ORDER BY id")
            )
            return [dict(row._mapping) for row in result]
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=503, detail="Unable to query users") from exc


@app.get("/")
def home():
    return {"message": "Three-tier backend is running", "docs": "/docs"}
