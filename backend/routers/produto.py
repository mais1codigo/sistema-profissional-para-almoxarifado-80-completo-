from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend import crud, schemas, security
from backend.database import get_db

router = APIRouter(prefix="/produtos", tags=["Produtos"])

@router.get("/")
def listar(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.listar_produtos(db)

@router.post("/")
def criar(produto: schemas.ProdutoCreate, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    if crud.buscar_produto_por_codigo(db, produto.codigo):
        raise HTTPException(status_code=400, detail="Este código SKU já existe!")
    return crud.criar_produto(db, produto, u) # PASSANDO O EMAIL 'u'

@router.put("/{produto_id}")
def editar(produto_id: int, dados: schemas.ProdutoUpdate, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    res = crud.atualizar_produto(db, produto_id, dados, u) # PASSANDO O EMAIL 'u'
    if not res: raise HTTPException(status_code=404, detail="Não encontrado")
    return res

@router.delete("/{produto_id}")
def excluir(produto_id: int, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    if crud.deletar_produto(db, produto_id, u): return {"msg": "Removido"}
    raise HTTPException(status_code=404, detail="Não encontrado")

@router.get("/pesquisa")
def pesquisar(q: str, db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.pesquisar_produtos(db, q)

@router.get("/patrimonio")
def ver_patrimonio(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.calcular_valor_patrimonio(db)

@router.get("/alertas")
def alertas(db: Session = Depends(get_db), u: str = Depends(security.obter_usuario_logado)):
    return crud.consultar_alertas_estoque(db)