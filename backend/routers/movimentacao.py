from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend import crud, schemas, security
from backend.database import get_db

router = APIRouter(prefix="/movimentacoes", tags=["Movimentações"])

@router.get("/")
def listar(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.listar_movimentacoes(db)

@router.post("/")
def registrar(mov: schemas.MovimentacaoCreate, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.registrar_movimentacao(db, mov, u)