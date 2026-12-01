from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.models import user  # noqa: ensure model is registered
from app.routers import auth, deals

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Deals AI API",
    description="Backend for The Peggy Hill Team Deals AI platform",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(deals.router)


@app.get("/health")
def health():
    return {"status": "ok", "service": "deals-ai-api"}
