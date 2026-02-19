from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend import crud, security
from backend.database import get_db

router = APIRouter(prefix="/historico", tags=["Auditoria"])

@router.get("/")
def listar_atividades(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.listar_logs(db)