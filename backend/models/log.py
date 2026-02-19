from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from backend.database import Base

class LogAtividade(Base):
    __tablename__ = "logs_atividade"
    __table_args__ = {'extend_existing': True}

    id = Column(Integer, primary_key=True, index=True)
    usuario_email = Column(String)
    acao = Column(String)
    detalhe = Column(String)
    data = Column(DateTime, default=datetime.utcnow)