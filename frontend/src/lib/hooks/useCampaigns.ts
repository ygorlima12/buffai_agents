'use client'

import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../supabase'

export interface Campaign {
  id: string
  user_id: string
  agent_id?: string
  name: string
  description?: string
  preview_message: string
  status: 'draft' | 'active' | 'paused' | 'completed'
  target_audience?: string
  start_date?: string
  end_date?: string
  created_at: string
  updated_at: string
  agent?: {
    name: string
  }
}

export interface CampaignMetrics {
  id: string
  campaign_id: string
  date: string
  messages_sent: number
  messages_delivered: number
  messages_read: number
  responses_received: number
  conversions: number
  created_at: string
}

export function useCampaigns(userId?: string) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCampaigns = useCallback(async () => {
    if (!userId) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('campaigns')
        .select(`
          *,
          agent:ai_agents(name)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setCampaigns(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar campanhas')
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchCampaigns()
  }, [fetchCampaigns])

  const createCampaign = async (
    campaignData: Omit<Campaign, 'id' | 'created_at' | 'updated_at'>
  ) => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .insert(campaignData)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao criar campanha')
    }
  }

  const updateCampaign = async (id: string, updates: Partial<Campaign>) => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar campanha')
    }
  }

  const deleteCampaign = async (id: string) => {
    try {
      const { error } = await supabase.from('campaigns').delete().eq('id', id)

      if (error) throw error
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao deletar campanha')
    }
  }

  return {
    campaigns,
    loading,
    error,
    createCampaign,
    updateCampaign,
    deleteCampaign,
    refetch: fetchCampaigns,
  }
}

export function useCampaignMetrics(campaignId?: string) {
  const [metrics, setMetrics] = useState<CampaignMetrics[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMetrics = async () => {
      if (!campaignId) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const { data, error: fetchError } = await supabase
          .from('campaign_metrics')
          .select('*')
          .eq('campaign_id', campaignId)
          .order('date', { ascending: false })

        if (fetchError) throw fetchError

        setMetrics(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar métricas')
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
  }, [campaignId])

  return { metrics, loading, error }
}
