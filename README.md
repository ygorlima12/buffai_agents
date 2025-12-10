# BuffAI - Plataforma de Configuração de IAs para WhatsApp

## 🚀 Sobre o Projeto

BuffAI é uma plataforma moderna e intuitiva que permite empresários e desenvolvedores configurarem agentes de IA para atendimento no WhatsApp de forma simples e rápida.

## ✨ Funcionalidades

- 🤖 **Criação Fácil de Agentes**: Crie agentes de IA através de prompts personalizados ou respondendo perguntas guiadas
- 💬 **Integração WhatsApp**: Conecte seu WhatsApp Business facilmente
- 🧠 **IA Generativa**: Sistema inteligente que gera prompts otimizados a partir das suas respostas
- 📊 **Dashboard Intuitivo**: Interface limpa e moderna com tema dark (roxo/azul escuro)
- 🔒 **Autenticação Segura**: Sistema de login integrado com Supabase
- ⚡ **Backend Robusto**: Agentes hospedados e gerenciados via n8n

## 🛠️ Tecnologias

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase Auth

### Backend
- Python 3.11+
- FastAPI
- OpenAI API (geração de prompts)
- n8n (workflow automation)

### Database
- Supabase (PostgreSQL)

## 📁 Estrutura do Projeto

```
buffai_agents/
├── frontend/          # Aplicação Next.js
│   ├── src/
│   │   ├── app/      # App Router
│   │   ├── components/
│   │   └── lib/
│   └── package.json
├── backend/          # API Python
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   └── services/
│   └── requirements.txt
├── supabase/         # Schemas e migrations
│   └── migrations/
├── n8n-workflows/    # Templates n8n
└── docs/            # Documentação
```

## 🚀 Como Começar

### Pré-requisitos

- Node.js 18+
- Python 3.11+
- Conta Supabase
- Conta OpenAI (para geração de prompts)
- n8n instalado

### Instalação

1. Clone o repositório:
```bash
git clone <repo-url>
cd buffai_agents
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com suas credenciais
```

3. Instale as dependências do frontend:
```bash
cd frontend
npm install
```

4. Instale as dependências do backend:
```bash
cd backend
pip install -r requirements.txt
```

5. Configure o Supabase:
```bash
# Execute as migrations
cd supabase
supabase db push
```

6. Inicie os serviços:
```bash
# Terminal 1 - Frontend
cd frontend && npm run dev

# Terminal 2 - Backend
cd backend && uvicorn app.main:app --reload
```

## 📊 Banco de Dados

### Tabelas Principais

- `users` - Usuários da plataforma
- `ai_agents` - Agentes de IA criados
- `whatsapp_connections` - Conexões WhatsApp
- `conversations` - Histórico de conversas
- `prompts` - Prompts gerados

## 🎨 Design System

O projeto utiliza um tema dark com paleta:
- Background: `#0a0a0a` (preto)
- Primary: `#8b5cf6` (roxo)
- Secondary: `#3b82f6` (azul)
- Accent: `#6366f1` (indigo)

## 📝 Licença

Este projeto é proprietário da BuffAI.

## 🤝 Contribuindo

Entre em contato com a equipe BuffAI para informações sobre contribuição.

---

Desenvolvido com ❤️ pela equipe BuffAI
