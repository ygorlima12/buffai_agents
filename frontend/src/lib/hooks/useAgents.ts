'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

export interface Agent {
  id: string
  user_id: string
  name: string
  description: string
  prompt: string
  is_active: boolean
  n8n_workflow_id?: string
  created_at: string
  updated_at: string
}

export function useAgents(userId?: string) {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAgents = async () => {
    if (!userId) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('ai_agents')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setAgents(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar agentes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAgents()

    // Subscribe to changes
    const channel = supabase
      .channel('agents_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'ai_agents',
          filter: userId ? `user_id=eq.${userId}` : undefined,
        },
        () => {
          fetchAgents()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId])

  const createAgent = async (agentData: Omit<Agent, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('ai_agents')
        .insert(agentData)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao criar agente')
    }
  }

  const updateAgent = async (id: string, updates: Partial<Agent>) => {
    try {
      const { data, error } = await supabase
        .from('ai_agents')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar agente')
    }
  }

  const deleteAgent = async (id: string) => {
    try {
      const { error } = await supabase.from('ai_agents').delete().eq('id', id)

      if (error) throw error
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao deletar agente')
    }
  }

  const toggleAgent = async (id: string, currentStatus: boolean) => {
    return updateAgent(id, { is_active: !currentStatus })
  }

  return {
    agents,
    loading,
    error,
    createAgent,
    updateAgent,
    deleteAgent,
    toggleAgent,
    refetch: fetchAgents,
  }
}

export function useAgent(agentId?: string) {
  const [agent, setAgent] = useState<Agent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAgent = async () => {
      if (!agentId) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const { data, error: fetchError } = await supabase
          .from('ai_agents')
          .select('*')
          .eq('id', agentId)
          .single()

        if (fetchError) throw fetchError

        setAgent(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar agente')
      } finally {
        setLoading(false)
      }
    }

    fetchAgent()
  }, [agentId])

  return { agent, loading, error }
}
