# Documentação da API BuffAI

## Base URL

```
http://localhost:8000/api
```

## Autenticação

A API usa Supabase Auth. Inclua o token JWT no header:

```
Authorization: Bearer <token>
```

## Endpoints

### Prompts

#### POST /prompts/generate

Gera um prompt otimizado baseado nas respostas do usuário.

**Request:**
```json
{
  "name": "Atendente Virtual",
  "business_type": "E-commerce de roupas",
  "tone": "Profissional e amigável",
  "objectives": "Responder dúvidas sobre produtos, processar pedidos"
}
```

**Response:**
```json
{
  "prompt": "Você é o Atendente Virtual, um assistente...",
  "estimated_tokens": 250
}
```

### Agentes

#### POST /agents/

Cria um novo agente de IA.

**Request:**
```json
{
  "user_id": "uuid",
  "name": "Atendente Principal",
  "description": "Agente principal para atendimento",
  "prompt": "Você é um assistente virtual...",
  "is_active": true
}
```

**Response:**
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "name": "Atendente Principal",
  "description": "Agente principal para atendimento",
  "prompt": "Você é um assistente virtual...",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-01T00:00:00Z"
}
```

#### GET /agents/?user_id={user_id}

Lista todos os agentes de um usuário.

**Response:**
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "name": "Atendente Principal",
    ...
  }
]
```

#### GET /agents/{agent_id}

Obtém um agente específico.

#### PATCH /agents/{agent_id}

Atualiza um agente.

**Request:**
```json
{
  "name": "Novo nome",
  "is_active": false
}
```

#### DELETE /agents/{agent_id}

Deleta um agente.

#### POST /agents/{agent_id}/toggle

Ativa/desativa um agente.

### WhatsApp

#### POST /whatsapp/connect

Cria uma nova conexão WhatsApp.

**Request:**
```json
{
  "user_id": "uuid",
  "agent_id": "uuid",
  "phone_number": "+5511999999999"
}
```

**Response:**
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "agent_id": "uuid",
  "phone_number": "+5511999999999",
  "qr_code": "base64_encoded_qr",
  "is_connected": false
}
```

#### GET /whatsapp/connections?user_id={user_id}

Lista todas as conexões de um usuário.

#### GET /whatsapp/connections/{connection_id}

Obtém uma conexão específica.

#### DELETE /whatsapp/connections/{connection_id}

Remove uma conexão WhatsApp.

#### POST /whatsapp/webhook

Webhook para receber mensagens do WhatsApp.

## Códigos de Status

- `200` - Sucesso
- `201` - Criado
- `400` - Bad Request
- `401` - Não autorizado
- `404` - Não encontrado
- `500` - Erro interno do servidor

## Rate Limiting

A API não possui rate limiting configurado atualmente. Recomenda-se implementar em produção.

## Exemplos de Uso

### Python

```python
import requests

url = "http://localhost:8000/api/prompts/generate"
data = {
    "name": "Atendente",
    "business_type": "E-commerce",
    "tone": "Amigável",
    "objectives": "Atender clientes"
}

response = requests.post(url, json=data)
print(response.json())
```

### JavaScript

```javascript
const response = await fetch('http://localhost:8000/api/prompts/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Atendente',
    business_type: 'E-commerce',
    tone: 'Amigável',
    objectives: 'Atender clientes'
  })
});

const data = await response.json();
console.log(data);
```

## Documentação Interativa

Acesse `http://localhost:8000/docs` para a documentação interativa Swagger.
