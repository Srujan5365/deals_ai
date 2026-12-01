"""Run once to seed demo users into the database."""
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import SessionLocal, engine, Base
from app.models.user import User
from app.auth.jwt import hash_password

Base.metadata.create_all(bind=engine)

SEED_USERS = [
    {"email": "coordinator@peggyhill.com", "name": "Deals Coordinator", "initials": "DC", "role": "coordinator", "password": "demo123"},
    {"email": "accounting@peggyhill.com",  "name": "Accounting Team",   "initials": "AT", "role": "accounting",  "password": "demo123"},
    {"email": "headoffice@peggyhill.com",  "name": "Head Office",       "initials": "HO", "role": "head_office", "password": "demo123"},
    {"email": "admin@peggyhill.com",       "name": "Admin User",        "initials": "AU", "role": "admin",       "password": "demo123"},
]

db = SessionLocal()
try:
    for u in SEED_USERS:
        existing = db.query(User).filter(User.email == u["email"]).first()
        if existing:
            print(f"  skip  {u['email']} (already exists)")
        else:
            db.add(User(
                email=u["email"],
                name=u["name"],
                initials=u["initials"],
                role=u["role"],
                hashed_password=hash_password(u["password"]),
            ))
            print(f"  added {u['email']}")
    db.commit()
    print("Seed complete.")
finally:
    db.close()
