import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from backend.database import Base, engine
from backend.routers import usuario, produto, movimentacao, log, categoria

Base.metadata.create_all(bind=engine)
app = FastAPI(title="ALMOX PRO")

if not os.path.exists("uploads"): os.makedirs("uploads")
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# CORS Corrigido para permitir o Vite
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(usuario.router)
app.include_router(produto.router)
app.include_router(movimentacao.router)
app.include_router(log.router)
app.include_router(categoria.router)