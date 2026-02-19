📦 Almox Pro - Gestão de Almoxarifado Profissional

O **Almox Pro** é um sistema completo de gestão de estoque e patrimônio, desenvolvido com foco em performance, auditoria detalhada e interface SaaS Premium. 

## 🚀 Funcionalidades Principais

- **🔒 Autenticação Robusta:** Login via JWT (Tokens) com senhas criptografadas.
- **🛡️ Auditoria Total (Logs):** Cada ação no sistema (cadastrar, excluir, movimentar) registra quem fez e quando fez.
- **📊 Dashboard Inteligente:** Gráficos de evolução de fluxo e cards com valores de patrimônio em tempo real.
- **📦 Gestão de Estoque:** Controle de entradas e saídas, cálculo automático de saldo e alertas de reposição urgente.
- **📄 Relatórios:** Geração automática de lista de compras em PDF para itens com estoque baixo.
- **♻️ Soft Delete:** Produtos não são apagados permanentemente para preservar o histórico financeiro e de auditoria.

## 🛠️ Tecnologias Utilizadas

### Backend
- **FastAPI** (Python 3.10+)
- **SQLAlchemy** (ORM)
- **PostgreSQL** (Banco de dados profissional)
- **JWT & Passlib** (Segurança)
- **ReportLab** (Geração de PDFs)

### Frontend
- **React** (Vite)
- **Tailwind CSS 4.0** (Design Moderno/SaaS)
- **Lucide React** (Ícones)
- **Recharts** (Gráficos)
- **Axios** (Comunicação com API)

## 🔧 Como Executar o Projeto

### 1. Clonar o repositório

git clone https://github.com/mais1codigo/sistema-profissional-para-almoxarifado-80-completo-.git
cd sistema-profissional-para-almoxarifado-80-completo-
2. Configurar o Backend
code
Bash
# Entre na pasta e instale as dependências
cd backend
pip install -r ../requirements.txt

# Configure sua conexão no arquivo database.py
# Rode o servidor
uvicorn backend.main:app --reload
3. Configurar o Frontend
code
Bash
# Em outro terminal, entre na pasta frontend
cd frontend
npm install
npm run dev