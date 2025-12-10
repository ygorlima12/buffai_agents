# Guia de Setup - Windows

## Pré-requisitos

Antes de começar, instale:

1. **Node.js 18+**: https://nodejs.org/
2. **Python 3.11+**: https://www.python.org/downloads/
3. **Git**: https://git-scm.com/download/win

## Passo 1: Clone o Repositório

```powershell
git clone <repo-url>
cd buffai_agents
```

## Passo 2: Execute o Setup Automático

```powershell
.\scripts\setup.bat
```

Este script vai:
- ✅ Verificar se Node.js e Python estão instalados
- ✅ Instalar dependências do frontend
- ✅ Criar ambiente virtual Python e instalar dependências do backend
- ✅ Criar arquivos `.env` de exemplo

## Passo 3: Configure as Variáveis de Ambiente

### Frontend (`frontend\.env.local`)

Abra o arquivo e configure:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_aqui
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (`backend\.env`)

Abra o arquivo e configure:

```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_KEY=sua_chave_anon_aqui
SUPABASE_SERVICE_KEY=sua_chave_service_aqui
OPENAI_API_KEY=sua_chave_openai_aqui
N8N_URL=http://localhost:5678
N8N_API_KEY=sua_chave_n8n
WHATSAPP_API_URL=http://localhost:8080
WHATSAPP_API_KEY=sua_chave_whatsapp
```

## Passo 4: Configure o Supabase

### 4.1 Criar Projeto

1. Acesse https://supabase.com
2. Crie um novo projeto
3. Anote as credenciais:
   - Project URL
   - Anon/Public Key
   - Service Role Key

### 4.2 Aplicar Migrations

Pelo Supabase Dashboard:

1. Vá em **SQL Editor**
2. Abra o arquivo `supabase\migrations\001_initial_schema.sql` no seu editor
3. Copie todo o conteúdo
4. Cole no SQL Editor do Supabase
5. Clique em **Run** (ou Ctrl+Enter)
6. Aguarde a confirmação "Success"

### 4.3 Configurar Autenticação

No Supabase Dashboard:

1. Vá em **Authentication** > **Providers**
2. Habilite **Email**
3. Em **Configuration** > **Site URL**: `http://localhost:3000`
4. Em **Redirect URLs**, adicione: `http://localhost:3000/api/auth/callback`

## Passo 5: Inicie o Projeto

```powershell
.\scripts\start.bat
```

Isso vai abrir duas janelas:
- ✅ Backend (FastAPI) em http://localhost:8000
- ✅ Frontend (Next.js) em http://localhost:3000

O navegador abrirá automaticamente!

## Passo 6 (Opcional): Configure n8n e WhatsApp

### n8n Local

1. Instale globalmente:
```powershell
npm install -g n8n
```

2. Inicie:
```powershell
n8n start
```

3. Acesse http://localhost:5678
4. Configure credenciais (OpenAI, Supabase)
5. Importe o workflow de `n8n-workflows\whatsapp-agent-template.json`

### Evolution API (WhatsApp)

Com Docker Desktop instalado:

```powershell
docker run -d --name evolution-api -p 8080:8080 -e AUTHENTICATION_API_KEY=sua_chave_aqui atendai/evolution-api:latest
```

## Problemas Comuns

### Erro: "Python não encontrado"

Certifique-se que Python está no PATH:
```powershell
python --version
```

Se não funcionar, reinstale o Python marcando "Add Python to PATH"

### Erro: "npm não encontrado"

Certifique-se que Node.js está instalado:
```powershell
node --version
npm --version
```

### Erro ao instalar dependências Python

Pode precisar do Visual Studio Build Tools:
https://visualstudio.microsoft.com/visual-cpp-build-tools/

### Porta 3000 ou 8000 já em uso

Feche outros programas usando essas portas ou altere em:
- Frontend: `frontend\package.json` (adicione `-p 3001` no script dev)
- Backend: `backend\.env` (mude `API_PORT=8001`)

### Erro de CORS

Verifique se o `NEXT_PUBLIC_API_URL` está configurado corretamente no `.env.local`

## Comandos Úteis

### Apenas Frontend
```powershell
cd frontend
npm run dev
```

### Apenas Backend
```powershell
cd backend
venv\Scripts\activate
python -m app.main
```

### Ver logs do Backend
A janela do backend mostrará os logs em tempo real

### Reinstalar dependências

Frontend:
```powershell
cd frontend
rmdir /s /q node_modules
npm install
```

Backend:
```powershell
cd backend
rmdir /s /q venv
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

## Próximos Passos

1. Acesse http://localhost:3000
2. Crie uma conta
3. Faça login
4. Crie seu primeiro agente
5. Conecte o WhatsApp (se configurou Evolution API)

## Precisa de Ajuda?

Consulte a documentação completa em `docs\SETUP.md` ou reporte issues no GitHub.
