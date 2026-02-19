from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend import crud, schemas, security
from backend.database import get_db

router = APIRouter(prefix="/categorias", tags=["Categorias"])

@router.get("/")
def listar_categorias_cadastradas(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.listar_categorias(db)