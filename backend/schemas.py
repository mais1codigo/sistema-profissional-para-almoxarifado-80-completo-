from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class UsuarioCreate(BaseModel):
    nome: str
    email: str
    senha: str

class ProdutoCreate(BaseModel):
    nome: str
    codigo: str
    localizacao: str
    estoque_minimo: int
    preco_custo: float
    preco_venda: float
    categoria_nome: str

class ProdutoUpdate(BaseModel):
    nome: Optional[str] = None
    codigo: Optional[str] = None
    localizacao: Optional[str] = None
    estoque_minimo: Optional[int] = None
    preco_custo: Optional[float] = None
    preco_venda: Optional[float] = None
    categoria_nome: Optional[str] = None

class MovimentacaoCreate(BaseModel):
    produto_id: int
    tipo: str
    quantidade: int
    observacao: Optional[str] = ""

class CategoriaResponse(BaseModel):
    id: int
    nome: str
    class Config:
        from_attributes = True