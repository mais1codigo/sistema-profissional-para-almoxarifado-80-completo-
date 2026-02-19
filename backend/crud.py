from sqlalchemy.orm import Session
from backend import models, schemas, security
from io import BytesIO
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

def registrar_log(db: Session, email: str, acao: str, detalhe: str):
    novo_log = models.LogAtividade(usuario_email=email, acao=acao, detalhe=detalhe)
    db.add(novo_log); db.commit()

# --- USUÁRIOS ---
def criar_usuario(db: Session, usuario: schemas.UsuarioCreate):
    novo = models.Usuario(nome=usuario.nome, email=usuario.email, senha=security.gerar_hash(usuario.senha))
    db.add(novo); db.commit(); db.refresh(novo)
    registrar_log(db, "SISTEMA", "CADASTRO", f"Novo usuário: {usuario.email}")
    return novo

def autenticar_usuario(db: Session, email: str, senha: str):
    u = db.query(models.Usuario).filter(models.Usuario.email == email).first()
    if u and security.verificar_senha(senha, u.senha): return u
    return None

def buscar_usuario_por_email(db: Session, email: str):
    return db.query(models.Usuario).filter(models.Usuario.email == email).first()

def listar_usuarios(db: Session):
    return db.query(models.Usuario).all()

def deletar_usuario(db: Session, id: int, email_admin: str):
    u = db.query(models.Usuario).filter(models.Usuario.id == id).first()
    if u:
        registrar_log(db, email_admin, "EXCLUSÃO", f"Removeu {u.email}")
        db.delete(u); db.commit(); return True
    return False

# --- PRODUTOS ---
def criar_produto(db: Session, p: schemas.ProdutoCreate, email: str):
    cat_nome = p.categoria_nome.strip().title()
    cat = db.query(models.Categoria).filter(models.Categoria.nome == cat_nome).first()
    if not cat:
        cat = models.Categoria(nome=cat_nome)
        db.add(cat); db.commit(); db.refresh(cat)
    
    novo = models.Produto(
        nome=p.nome, codigo=p.codigo, localizacao=p.localizacao,
        estoque_minimo=p.estoque_minimo, preco_custo=p.preco_custo,
        preco_venda=p.preco_venda, categoria_id=cat.id
    )
    db.add(novo); db.commit(); db.refresh(novo)
    registrar_log(db, email, "CADASTRO PRODUTO", f"Adicionou {p.nome} (SKU: {p.codigo})")
    return novo

def atualizar_produto(db: Session, id: int, dados: schemas.ProdutoUpdate, email: str):
    prod = db.query(models.Produto).filter(models.Produto.id == id).first()
    if not prod: return None
    
    dados_dict = dados.dict(exclude_unset=True)
    if "categoria_nome" in dados_dict:
        nome_cat = dados_dict.pop("categoria_nome")
        cat = db.query(models.Categoria).filter(models.Categoria.nome == nome_cat).first()
        if cat: prod.categoria_id = cat.id

    for chave, valor in dados_dict.items():
        setattr(prod, chave, valor)
    
    db.commit(); db.refresh(prod)
    registrar_log(db, email, "EDIÇÃO", f"Alterou dados de {prod.nome}")
    return prod

def deletar_produto(db: Session, id: int, email: str):
    p = db.query(models.Produto).filter(models.Produto.id == id).first()
    if p:
        p.ativo = False # Soft delete
        db.commit()
        registrar_log(db, email, "EXCLUSÃO", f"Desativou produto: {p.nome}")
        return True
    return False

def calcular_estoque(db: Session, produto_id: int):
    ent = db.query(models.Movimentacao).filter(models.Movimentacao.produto_id == produto_id, models.Movimentacao.tipo == 'entrada').all()
    sai = db.query(models.Movimentacao).filter(models.Movimentacao.produto_id == produto_id, models.Movimentacao.tipo == 'saida').all()
    return sum(e.quantidade for e in ent) - sum(s.quantidade for s in sai)

def listar_produtos(db: Session):
    lista = db.query(models.Produto).filter(models.Produto.ativo == True).all()
    for p in lista: p.estoque_atual = calcular_estoque(db, p.id)
    return lista

def pesquisar_produtos(db: Session, termo: str):
    t = f"%{termo}%"
    lista = db.query(models.Produto).join(models.Categoria).filter(
        models.Produto.ativo==True, 
        (models.Produto.nome.ilike(t)) | (models.Produto.codigo.ilike(t))
    ).all()
    for p in lista: p.estoque_atual = calcular_estoque(db, p.id)
    return lista

# --- MOVIMENTAÇÕES ---
def registrar_movimentacao(db: Session, dados: schemas.MovimentacaoCreate, email: str):
    mov = models.Movimentacao(**dados.dict())
    db.add(mov); db.commit(); db.refresh(mov)
    p = db.query(models.Produto).filter(models.Produto.id == dados.produto_id).first()
    registrar_log(db, email, f"FLUXO {dados.tipo.upper()}", f"{dados.quantidade} un. de {p.nome}")
    return mov

def calcular_valor_patrimonio(db: Session):
    prods = db.query(models.Produto).filter(models.Produto.ativo == True).all()
    custo = sum((calcular_estoque(db, p.id) * p.preco_custo) for p in prods)
    return {"valor_investido": round(custo, 2)}

def consultar_alertas_estoque(db: Session):
    prods = db.query(models.Produto).filter(models.Produto.ativo == True).all()
    return [{"id": p.id, "nome": p.nome, "estoque_atual": calcular_estoque(db, p.id), "estoque_minimo": p.estoque_minimo} 
            for p in prods if calcular_estoque(db, p.id) <= p.estoque_minimo]

def gerar_pdf_compras(db: Session):
    alertas = consultar_alertas_estoque(db)
    buffer = BytesIO(); p = canvas.Canvas(buffer, pagesize=A4)
    p.drawString(100, 800, "LISTA DE COMPRAS - ALMOX PRO")
    y = 750
    for a in alertas:
        p.drawString(100, y, f"{a['nome']} - Atual: {a['estoque_atual']} (Mín: {a['estoque_minimo']})")
        y -= 20
    p.save(); buffer.seek(0); return buffer

# Helpers
def buscar_produto_por_codigo(db: Session, cod: str):
    return db.query(models.Produto).filter(models.Produto.codigo == cod).first()
def listar_logs(db: Session):
    return db.query(models.LogAtividade).order_by(models.LogAtividade.data.desc()).all()
def listar_movimentacoes(db: Session): return db.query(models.Movimentacao).all()
def listar_categorias(db: Session): return db.query(models.Categoria).all()