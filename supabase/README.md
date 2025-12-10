# Supabase Database Schema

## Estrutura do Banco de Dados

### Tabelas Principais

#### `users`
Extensão da tabela `auth.users` do Supabase com informações adicionais do perfil.

#### `ai_agents`
Armazena os agentes de IA criados pelos usuários.

#### `whatsapp_connections`
Gerencia as conexões WhatsApp vinculadas aos agentes.

#### `conversations`
Registra as conversas entre clientes e agentes.

#### `messages`
Armazena todas as mensagens trocadas nas conversas.

#### `prompts`
Histórico de prompts gerados pela IA.

## Como Aplicar as Migrations

### Usando Supabase CLI

1. Instale o Supabase CLI:
```bash
npm install -g supabase
```

2. Faça login:
```bash
supabase login
```

3. Link ao seu projeto:
```bash
supabase link --project-ref your-project-ref
```

4. Aplique as migrations:
```bash
supabase db push
```

### Usando Supabase Dashboard

1. Acesse o Dashboard do Supabase
2. Vá em "SQL Editor"
3. Copie e cole o conteúdo de `migrations/001_initial_schema.sql`
4. Execute o script

## Row Level Security (RLS)

Todas as tabelas possuem RLS habilitado para garantir que:
- Usuários só podem acessar seus próprios dados
- Agentes só podem acessar conversas e mensagens relacionadas a eles
- Dados sensíveis estão protegidos

## Índices

Índices foram criados nas colunas mais consultadas para otimizar performance:
- IDs de usuários
- IDs de agentes
- Status de agentes ativos
- Números de telefone
- Timestamps de mensagens
