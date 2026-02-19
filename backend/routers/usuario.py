from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend import crud, schemas, security
from backend.database import get_db

router = APIRouter(prefix="/usuarios", tags=["Usuários"])

@router.post("/")
def cadastrar(usuario: schemas.UsuarioCreate, db: Session = Depends(get_db)):
    if crud.buscar_usuario_por_email(db, usuario.email):
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    return crud.criar_usuario(db, usuario)

@router.post("/login")
def login(form_data: security.OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.autenticar_usuario(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=401, detail="Email ou senha incorretos")
    token = security.criar_token_acesso(data={"sub": user.email})
    return {"access_token": token, "token_type": "bearer"}

@router.get("/")
def listar(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.listar_usuarios(db)

@router.delete("/{usuario_id}")
def remover(usuario_id: int, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    if crud.deletar_usuario(db, usuario_id, u):
        return {"msg": "Removido"}
    raise HTTPException(status_code=404, detail="Não encontrado")