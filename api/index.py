import json
import os
import sqlite3
import time
import uuid
import shutil
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="LibraryOS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

root = Path(__file__).resolve().parent

def load_catalog():
    candidates = [
        root / "layouts",
        root.parent / "code/frontend/src/components/Library3D/layouts",
        Path.cwd() / "code/frontend/src/components/Library3D/layouts",
    ]
    for dir_path in candidates:
        if (dir_path / "floor1.json").exists():
            cat = {}
            for f in range(1, 6):
                f_path = dir_path / f"floor{f}.json"
                if f_path.exists():
                    seats = json.loads(f_path.read_text(encoding="utf-8-sig")).get("seats", [])
                    for s in seats:
                        cat[s["id"]] = dict(s, floor=f)
            return cat
    return {}

catalog = load_catalog()

def get_db_path():
    if os.environ.get("LIBRARY_DB"):
        return os.environ["LIBRARY_DB"]
    if os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"):
        tmp_db = Path("/tmp/library.sqlite3")
        if not tmp_db.exists():
            seed = root.parent / "code/backend/library.sqlite3"
            if seed.exists():
                try:
                    shutil.copy2(seed, tmp_db)
                except Exception:
                    pass
        return str(tmp_db)
    local_db = root.parent / "code/backend/library.sqlite3"
    return str(local_db if local_db.exists() else root / "library.sqlite3")

class Command(BaseModel):
    studentId: str
    seatId: str = ""
    sessionId: str = ""
    durationMin: int = 120

def transact(action=None, cmd=None):
    db_path = get_db_path()
    conn = sqlite3.connect(db_path, timeout=10)
    try:
        conn.execute("CREATE TABLE IF NOT EXISTS bookings (seat TEXT PRIMARY KEY, student TEXT UNIQUE, id TEXT UNIQUE, data TEXT)")
        conn.execute("BEGIN IMMEDIATE")
        now = int(time.time() * 1000)
        sessions = {}
        for seat, raw in conn.execute("SELECT seat,data FROM bookings").fetchall():
            s = json.loads(raw)
            deadline = min(s["plannedEndAt"], s.get("breakEndsAt") or s["plannedEndAt"], s.get("holdEndsAt") or s["plannedEndAt"])
            if now >= deadline:
                conn.execute("DELETE FROM bookings WHERE seat=?", (seat,))
            else:
                sessions[seat] = s
        if action in ("book", "book-now"):
            if cmd.seatId not in catalog or cmd.durationMin not in (60, 120, 180):
                raise HTTPException(400, "Invalid seat or duration")
            if cmd.seatId in sessions or any(s["studentId"] == cmd.studentId for s in sessions.values()):
                raise HTTPException(409, "Seat or student already has an active reservation")
            s = dict(
                id=uuid.uuid4().hex,
                seatId=cmd.seatId,
                studentId=cmd.studentId,
                status="reserved",
                startTime=now,
                durationMin=cmd.durationMin,
                plannedEndAt=now + cmd.durationMin * 60000,
                holdEndsAt=now + 300000
            )
            if action == "book-now":
                s.update(status="checked_in", holdEndsAt=None)
            sessions[cmd.seatId] = s
            conn.execute("INSERT INTO bookings VALUES (?,?,?,?)", (cmd.seatId, cmd.studentId, s["id"], json.dumps(s)))
        elif action:
            s = next((v for v in sessions.values() if v["id"] == cmd.sessionId and v["studentId"] == cmd.studentId), None)
            if not s:
                raise HTTPException(409, "Session has expired or is unavailable")
            if action == "checkout":
                del sessions[s["seatId"]]
                conn.execute("DELETE FROM bookings WHERE id=?", (s["id"],))
            else:
                transitions = {
                    "checkin": ("reserved", "checked_in"),
                    "break": ("checked_in", "on_break"),
                    "resume": ("on_break", "checked_in")
                }
                if action not in transitions or s["status"] != transitions[action][0]:
                    raise HTTPException(409, "Session status has changed")
                s.update(
                    status=transitions[action][1],
                    holdEndsAt=None,
                    breakEndsAt=now + 1800000 if action == "break" else None
                )
                if action == "checkin":
                    s.update(startTime=now, plannedEndAt=now + s["durationMin"] * 60000)
                conn.execute("UPDATE bookings SET data=? WHERE id=?", (json.dumps(s), s["id"]))
        conn.commit()
        return sessions
    finally:
        conn.close()

@app.get("/api/sessions")
@app.get("/sessions")
def sessions():
    return transact()

@app.post("/api/sessions/{action}")
@app.post("/sessions/{action}")
def update(action: str, cmd: Command):
    return transact(action, cmd)

@app.get("/api/seats")
@app.get("/seats")
def seats():
    active = transact()
    return [dict(s, status=active.get(k, {}).get("status", "available")) for k, s in catalog.items()]

class ChatPost(BaseModel):
    studentId: str
    message: str

def chat_connection(floor):
    if floor not in range(1, 6):
        raise HTTPException(404, "Unknown floor")
    db_path = get_db_path()
    conn = sqlite3.connect(db_path, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("""CREATE TABLE IF NOT EXISTS floor_chat (
        id INTEGER PRIMARY KEY, floor INTEGER NOT NULL, sender TEXT NOT NULL,
        message TEXT NOT NULL, sent_at INTEGER NOT NULL)""")
    conn.execute("CREATE INDEX IF NOT EXISTS floor_chat_room ON floor_chat(floor,id)")
    return conn

@app.get("/api/floors/{floor}/chat")
@app.get("/floors/{floor}/chat")
def read_chat(floor: int):
    conn = chat_connection(floor)
    try:
        rows = conn.execute("SELECT id,sender,message,sent_at FROM floor_chat WHERE floor=? ORDER BY id DESC LIMIT 100", (floor,)).fetchall()
        return [dict(row) for row in reversed(rows)]
    finally:
        conn.close()

@app.post("/api/floors/{floor}/chat", status_code=201)
@app.post("/floors/{floor}/chat", status_code=201)
def post_chat(floor: int, post: ChatPost):
    message, sender = post.message.strip(), post.studentId.strip()
    if not message or len(message) > 500 or not sender or len(sender) > 64:
        raise HTTPException(422, "Enter a message of up to 500 characters and a valid student ID")
    conn = chat_connection(floor)
    try:
        with conn:
            sent_at = int(time.time() * 1000)
            row = conn.execute("INSERT INTO floor_chat(floor,sender,message,sent_at) VALUES(?,?,?,?)",
                               (floor, sender, message, sent_at))
            return dict(id=row.lastrowid, sender=sender, message=message, sent_at=sent_at)
    finally:
        conn.close()

@app.get("/api/health")
@app.get("/health")
def health():
    return {"status": "ok", "catalog_seats": len(catalog)}
