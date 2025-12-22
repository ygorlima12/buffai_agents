-- Adicionar campos de API keys na tabela users
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS openai_api_key TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS gemini_api_key TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS claude_api_key TEXT;

-- Adicionar campos de restrições e follow-up nos agentes
ALTER TABLE public.ai_agents ADD COLUMN IF NOT EXISTS allowed_topics TEXT[];
ALTER TABLE public.ai_agents ADD COLUMN IF NOT EXISTS forbidden_topics TEXT[];
ALTER TABLE public.ai_agents ADD COLUMN IF NOT EXISTS follow_up_enabled BOOLEAN DEFAULT false;
ALTER TABLE public.ai_agents ADD COLUMN IF NOT EXISTS follow_up_config JSONB DEFAULT '{"attempts": 3, "interval_hours": 24, "messages": []}'::jsonb;

-- Criar tabela de campanhas
CREATE TABLE IF NOT EXISTS public.campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    agent_id UUID REFERENCES public.ai_agents(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    description TEXT,
    preview_message TEXT NOT NULL,
    status TEXT DEFAULT 'draft', -- draft, active, paused, completed
    target_audience TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Criar tabela de métricas de campanhas
CREATE TABLE IF NOT EXISTS public.campaign_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID NOT NULL REFERENCES public.campaigns(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    messages_sent INTEGER DEFAULT 0,
    messages_delivered INTEGER DEFAULT 0,
    messages_read INTEGER DEFAULT 0,
    responses_received INTEGER DEFAULT 0,
    conversions INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(campaign_id, date)
);

-- Criar índices
CREATE INDEX IF NOT EXISTS idx_campaigns_user_id ON public.campaigns(user_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_agent_id ON public.campaigns(agent_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON public.campaigns(status);
CREATE INDEX IF NOT EXISTS idx_campaign_metrics_campaign_id ON public.campaign_metrics(campaign_id);
CREATE INDEX IF NOT EXISTS idx_campaign_metrics_date ON public.campaign_metrics(date);

-- Adicionar trigger de updated_at para campaigns
CREATE TRIGGER update_campaigns_updated_at BEFORE UPDATE ON public.campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies para campaigns
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own campaigns" ON public.campaigns
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own campaigns" ON public.campaigns
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own campaigns" ON public.campaigns
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own campaigns" ON public.campaigns
    FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies para campaign_metrics
ALTER TABLE public.campaign_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view metrics from own campaigns" ON public.campaign_metrics
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.campaigns
            WHERE campaigns.id = campaign_metrics.campaign_id
            AND campaigns.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create metrics for own campaigns" ON public.campaign_metrics
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.campaigns
            WHERE campaigns.id = campaign_metrics.campaign_id
            AND campaigns.user_id = auth.uid()
        )
    );
