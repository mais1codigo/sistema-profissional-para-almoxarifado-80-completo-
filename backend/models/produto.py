from sqlalchemy import Column, Integer, String, Boolean, Float, ForeignKey
from sqlalchemy.orm import relationship
from backend.database import Base

class Produto(Base):
    __tablename__ = "produtos"
    __table_args__ = {'extend_existing': True}

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    codigo = Column(String, unique=True, index=True)
    localizacao = Column(String)
    estoque_minimo = Column(Integer)
    preco_custo = Column(Float, default=0.0)
    preco_venda = Column(Float, default=0.0)
    ativo = Column(Boolean, default=True)
    imagem_url = Column(String, nullable=True) # Novo campo para foto

    categoria_id = Column(Integer, ForeignKey("categorias.id"))
    categoria = relationship("Categoria", back_populates="produtos")
    movimentacoes = relationship("Movimentacao", back_populates="produto")