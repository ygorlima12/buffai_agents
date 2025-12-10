# Guia de Deploy - BuffAI

## Opções de Deploy

### 1. Frontend (Next.js)

#### Vercel (Recomendado)

```bash
cd frontend
npm install -g vercel
vercel
```

Configurar variáveis de ambiente no Vercel Dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_API_URL`

#### Netlify

```bash
cd frontend
npm run build
netlify deploy --prod
```

#### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t buffai-frontend .
docker run -p 3000:3000 buffai-frontend
```

### 2. Backend (FastAPI)

#### Railway

1. Crie conta no Railway
2. New Project > Deploy from GitHub
3. Selecione o repositório
4. Configure variáveis de ambiente
5. Deploy

#### Render

```bash
# render.yaml
services:
  - type: web
    name: buffai-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.11.0
```

#### Docker

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t buffai-backend .
docker run -p 8000:8000 --env-file .env buffai-backend
```

#### VPS (Ubuntu)

```bash
# Atualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Python
sudo apt install python3.11 python3.11-venv -y

# Clonar repositório
git clone <repo-url>
cd buffai_agents/backend

# Criar ambiente virtual
python3.11 -m venv venv
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Instalar supervisor
sudo apt install supervisor -y

# Configurar supervisor
sudo nano /etc/supervisor/conf.d/buffai.conf
```

Configuração do Supervisor:
```ini
[program:buffai]
directory=/home/user/buffai_agents/backend
command=/home/user/buffai_agents/backend/venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8000
user=user
autostart=true
autorestart=true
stderr_logfile=/var/log/buffai/err.log
stdout_logfile=/var/log/buffai/out.log
environment=PATH="/home/user/buffai_agents/backend/venv/bin"
```

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start buffai
```

### 3. n8n

#### n8n Cloud

1. Crie conta em [n8n.cloud](https://n8n.cloud)
2. Importe o template
3. Configure credenciais
4. Ative workflows

#### Self-hosted (Docker)

```yaml
# docker-compose.yml
version: '3.8'
services:
  n8n:
    image: n8nio/n8n
    restart: always
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=your_password
      - N8N_HOST=n8n.yourdomain.com
      - N8N_PROTOCOL=https
      - NODE_ENV=production
      - WEBHOOK_URL=https://n8n.yourdomain.com/
    volumes:
      - n8n_data:/home/node/.n8n

volumes:
  n8n_data:
```

```bash
docker-compose up -d
```

### 4. WhatsApp (Evolution API)

#### Docker

```yaml
# docker-compose.yml
version: '3.8'
services:
  evolution-api:
    image: atendai/evolution-api:latest
    restart: always
    ports:
      - "8080:8080"
    environment:
      - AUTHENTICATION_API_KEY=your_secure_key
      - DATABASE_CONNECTION_URI=mongodb://mongo:27017/evolution
    depends_on:
      - mongo

  mongo:
    image: mongo:latest
    restart: always
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

## Configuração de Domínio e SSL

### Nginx

```nginx
# /etc/nginx/sites-available/buffai

# Frontend
server {
    listen 80;
    server_name app.buffai.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Backend
server {
    listen 80;
    server_name api.buffai.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Certbot (SSL)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d app.buffai.com -d api.buffai.com
```

## Variáveis de Ambiente - Produção

### Frontend
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
NEXT_PUBLIC_API_URL=https://api.buffai.com
```

### Backend
```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJxxx...
SUPABASE_SERVICE_KEY=eyJxxx...
OPENAI_API_KEY=sk-xxx...
N8N_URL=https://n8n.buffai.com
N8N_API_KEY=your_n8n_api_key
WHATSAPP_API_URL=https://whatsapp.buffai.com
WHATSAPP_API_KEY=your_whatsapp_api_key
API_HOST=0.0.0.0
API_PORT=8000
DEBUG=False
```

## Monitoramento

### Logs

```bash
# Backend logs
tail -f /var/log/buffai/out.log

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Uptime Monitoring

Recomendações:
- UptimeRobot
- Pingdom
- StatusCake

## Backup

### Supabase

Configure backup automático no dashboard do Supabase.

### Arquivos

```bash
# Backup diário
0 2 * * * tar -czf /backups/buffai-$(date +\%Y\%m\%d).tar.gz /home/user/buffai_agents
```

## Checklist de Deploy

- [ ] Configurar variáveis de ambiente
- [ ] Aplicar migrations do Supabase
- [ ] Deploy do frontend
- [ ] Deploy do backend
- [ ] Configurar n8n
- [ ] Configurar Evolution API
- [ ] Configurar domínios
- [ ] Configurar SSL
- [ ] Testar autenticação
- [ ] Testar criação de agentes
- [ ] Testar conexão WhatsApp
- [ ] Configurar monitoring
- [ ] Configurar backups
- [ ] Documentar acessos e credenciais
