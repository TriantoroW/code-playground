import os
import sqlite3
from datetime import datetime


class ProjectStore:
    def __init__(self, db_path: str = "./data/playground.db"):
        os.makedirs(os.path.dirname(db_path) or ".", exist_ok=True)
        self.conn = sqlite3.connect(db_path)
        self.conn.row_factory = sqlite3.Row
        self._init()

    def _init(self):
        self.conn.executescript("""
            CREATE TABLE IF NOT EXISTS projects (
                id TEXT PRIMARY KEY, name TEXT, language TEXT,
                created_at TEXT, updated_at TEXT
            );
            CREATE TABLE IF NOT EXISTS files (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id TEXT, name TEXT, content TEXT, language TEXT,
                FOREIGN KEY (project_id) REFERENCES projects(id)
            );
            CREATE TABLE IF NOT EXISTS runs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                project_id TEXT, file_name TEXT, language TEXT,
                code TEXT, output TEXT, exit_code INTEGER,
                tokens_used INTEGER, created_at TEXT,
                FOREIGN KEY (project_id) REFERENCES projects(id)
            );
        """)
        self.conn.commit()

    def save_run(self, project_id: str, file_name: str, language: str, code: str, output: str, exit_code: int, tokens: int = 0):
        self.conn.execute(
            "INSERT INTO runs (project_id,file_name,language,code,output,exit_code,tokens_used,created_at) VALUES (?,?,?,?,?,?,?,?)",
            (project_id, file_name, language, code, output, exit_code, tokens, datetime.utcnow().isoformat()),
        )
        self.conn.commit()

    def get_stats(self) -> dict:
        runs = self.conn.execute("SELECT COUNT(*) FROM runs").fetchone()[0]
        projects = self.conn.execute("SELECT COUNT(*) FROM projects").fetchone()[0]
        tokens = self.conn.execute("SELECT COALESCE(SUM(tokens_used),0) FROM runs").fetchone()[0]
        return {"total_runs": runs, "total_projects": projects, "total_tokens": tokens}

    def close(self):
        self.conn.close()
