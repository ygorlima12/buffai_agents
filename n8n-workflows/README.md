# n8n Workflows

## Template de Agente WhatsApp

O arquivo `whatsapp-agent-template.json` contém o template base para criar workflows de agentes no n8n.

### Funcionalidades do Workflow

1. **Webhook** - Recebe mensagens do WhatsApp
2. **Load Agent Config** - Busca configurações do agente no Supabase
3. **Save Customer Message** - Salva mensagem do cliente no banco
4. **OpenAI** - Gera resposta usando o prompt do agente
5. **Send WhatsApp Message** - Envia resposta via WhatsApp
6. **Save Agent Response** - Salva resposta do agente no banco
7. **Respond to Webhook** - Retorna confirmação

### Como Importar

1. Acesse seu n8n
2. Clique em "Import from File"
3. Selecione o arquivo `whatsapp-agent-template.json`
4. Configure as credenciais:
   - OpenAI API
   - Supabase (Header Auth com apikey)

### Variáveis de Ambiente Necessárias

Configure no n8n:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

### Customização

O template usa placeholders:
- `{{agentId}}` - ID do agente (substituído automaticamente via API)
- Prompt do agente é carregado dinamicamente do Supabase

### Integração com a API

A API BuffAI cria workflows automaticamente usando este template quando um novo agente é criado.
