from fastapi import FastAPI
from sqlalchemy import create_engine, text

app = FastAPI()

DATABASE_URL = "postgresql+psycopg2://appuser:apppassword123@postgres:5432/appdb"

engine = create_engine(DATABASE_URL)

@app.get("/")
def home():
    return {"message": "Backend is running"}

@app.get("/users")
def get_users():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT * FROM users"))
        return [dict(row._mapping) for row in result]