from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# AJUSTE SUA SENHA AQUI SE FOR DIFERENTE DE '275489'
DATABASE_URL = "postgresql+psycopg2://postgres:275489@localhost:5432/almoxarifado_db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()