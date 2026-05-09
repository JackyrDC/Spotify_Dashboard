import os
import sqlite3
import httpx
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

ROOT = Path(__file__).parent.parent
load_dotenv(ROOT / ".env")

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

HF_TOKEN = os.getenv("HF_TOKEN")
HF_URL = "https://router.huggingface.co/v1/chat/completions"
DB_PATH = ROOT / "data" / "spotify.db"

class QueryRequest(BaseModel):
    question: str

def query_db(sql: str) -> list:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(sql).fetchall()
        return [dict(row) for row in rows]
    except Exception as e:
        return [{"error": str(e)}]
    finally:
        conn.close()

def generate_sql(question: str) -> str:
    schema = """
    CREATE TABLE spotify_tracks (
        track_id TEXT, track_name TEXT, artists TEXT, album_name TEXT,
        popularity INTEGER, duration_s REAL, explicit INTEGER,
        danceability REAL, energy REAL, key INTEGER, loudness REAL,
        mode INTEGER, speechiness REAL, acousticness REAL,
        instrumentalness REAL, liveness REAL, valence REAL,
        tempo REAL, time_signature INTEGER, track_genre TEXT
    );
    """
    prompt = f"""You are an expert SQL generator for SQLite.
Given this schema:
{schema}
Generate ONLY a valid SQLite SQL query for this question. No explanations, no markdown, just the SQL.
Question: {question}
SQL:"""

    response = httpx.post(
        HF_URL,
        headers={"Authorization": f"Bearer {HF_TOKEN}"},
        json={
            "model": "google/gemma-2-2b-it:featherless-ai",
            "messages": [{"role": "user", "content": prompt}],
            "max_tokens": 150,
            "temperature": 0.1,
        },
    )
    response.raise_for_status()
    sql = response.json()["choices"][0]["message"]["content"].strip()
    if "```" in sql:
        sql = sql.split("```")[1].replace("sql", "").strip()
    return sql

@app.post("/api/query")
async def handle_query(request: QueryRequest):
    try:
        sql = generate_sql(request.question)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"SQL generation failed: {e}")
    results = query_db(sql)
    return {
        "question": request.question,
        "sql": sql,
        "results": results
    }

@app.get("/health")
async def health():
    return {"status": "ok"}