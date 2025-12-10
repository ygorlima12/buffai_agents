# Guia de Configuração - BuffAI

## Pré-requisitos

- Node.js 18+ e npm/yarn
- Python 3.11+
- Conta no Supabase
- Conta OpenAI (API Key)
- n8n (self-hosted ou cloud)
- Evolution API ou similar para WhatsApp

## Passo 1: Clone e Configuração Inicial

```bash
git clone <repo-url>
cd buffai_agents
```

## Passo 2: Configurar Supabase

### 2.1 Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Aguarde o provisionamento

### 2.2 Aplicar Migrations

```bash
cd supabase
supabase link --project-ref your-project-ref
supabase db push
```

Ou pelo Dashboard:
1. Vá em SQL Editor
2. Cole o conteúdo de `supabase/migrations/001_initial_schema.sql`
3. Execute

### 2.3 Configurar Autenticação

No Supabase Dashboard:
1. Authentication > Providers
2. Habilite Email/Password
3. Configure URL de redirecionamento: `http://localhost:3000/api/auth/callback`

## Passo 3: Configurar Frontend

```bash
cd frontend

# Copiar variáveis de ambiente
cp ../.env.example .env.local

# Editar .env.local com suas credenciais
nano .env.local

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:3000`

## Passo 4: Configurar Backend

```bash
cd backend

# Criar ambiente virtual
python -m venv venv
source venv/bin/activate  # No Windows: venv\Scripts\activate

# Copiar variáveis de ambiente
cp .env.example .env

# Editar .env com suas credenciais
nano .env

# Instalar dependências
pip install -r requirements.txt

# Rodar servidor
python -m app.main
```

O backend estará disponível em `http://localhost:8000`
Documentação da API: `http://localhost:8000/docs`

## Passo 5: Configurar n8n

### 5.1 Instalação do n8n

```bash
npm install -g n8n
```

### 5.2 Iniciar n8n

```bash
n8n start
```

Ou usando Docker:

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### 5.3 Configurar Credenciais

1. Acesse `http://localhost:5678`
2. Vá em Settings > Credentials
3. Adicione:
   - **OpenAI**: Sua API key
   - **Supabase**: Header Auth com `apikey: your_supabase_anon_key`

### 5.4 Importar Template

1. Import from File
2. Selecione `n8n-workflows/whatsapp-agent-template.json`
3. Ative o workflow

### 5.5 Habilitar API do n8n

```bash
export N8N_API_KEY=your_custom_api_key
n8n start
```

## Passo 6: Configurar WhatsApp (Evolution API)

### 6.1 Instalação do Evolution API

```bash
docker run -d \
  --name evolution-api \
  -p 8080:8080 \
  -e AUTHENTICATION_API_KEY=your_api_key \
  atendai/evolution-api:latest
```

### 6.2 Configurar no Backend

Edite `.env` do backend:

```env
WHATSAPP_API_URL=http://localhost:8080
WHATSAPP_API_KEY=your_api_key
```

## Passo 7: Variáveis de Ambiente

### Frontend (.env.local)

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)

```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJxxx...
SUPABASE_SERVICE_KEY=eyJxxx...
OPENAI_API_KEY=sk-xxx...
N8N_URL=http://localhost:5678
N8N_API_KEY=your_n8n_api_key
WHATSAPP_API_URL=http://localhost:8080
WHATSAPP_API_KEY=your_whatsapp_api_key
```

## Passo 8: Testar o Sistema

1. Acesse `http://localhost:3000`
2. Crie uma conta
3. Faça login
4. Crie um novo agente
5. Conecte o WhatsApp
6. Teste enviando mensagens

## Troubleshooting

### Erro de CORS

Certifique-se que o backend está configurado com o URL correto do frontend no CORS.

### Erro de Autenticação Supabase

Verifique:
- URLs corretas
- API Keys corretas
- Callback URL configurado

### Erro ao gerar prompts

Verifique:
- OpenAI API Key válida
- Créditos disponíveis na conta OpenAI

### Erro no n8n

Verifique:
- n8n está rodando
- API Key configurada
- Credenciais adicionadas

## Próximos Passos

- Configure domínio personalizado
- Configure SSL/TLS
- Deploy em produção
- Monitore logs e métricas
- Configure backup do banco

## Suporte

Para problemas ou dúvidas, entre em contato com a equipe BuffAI.
