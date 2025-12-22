'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

export interface WhatsAppConnection {
  id: string
  user_id: string
  agent_id: string
  phone_number: string
  qr_code?: string
  is_connected: boolean
  instance_id?: string
  created_at: string
  updated_at: string
  agent?: {
    name: string
  }
}

export function useWhatsAppConnections(userId?: string) {
  const [connections, setConnections] = useState<WhatsAppConnection[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchConnections = async () => {
    if (!userId) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('whatsapp_connections')
        .select(`
          *,
          agent:ai_agents(name)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setConnections(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar conexões')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchConnections()

    // Subscribe to changes
    const channel = supabase
      .channel('whatsapp_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'whatsapp_connections',
          filter: userId ? `user_id=eq.${userId}` : undefined,
        },
        () => {
          fetchConnections()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId])

  const createConnection = async (
    agentId: string,
    phoneNumber: string
  ): Promise<WhatsAppConnection> => {
    if (!userId) throw new Error('Usuário não autenticado')

    try {
      const { data, error } = await supabase
        .from('whatsapp_connections')
        .insert({
          user_id: userId,
          agent_id: agentId,
          phone_number: phoneNumber,
        })
        .select()
        .single()

      if (error) throw error

      return data
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao criar conexão')
    }
  }

  const deleteConnection = async (id: string) => {
    try {
      const { error } = await supabase
        .from('whatsapp_connections')
        .delete()
        .eq('id', id)

      if (error) throw error
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao deletar conexão')
    }
  }

  return {
    connections,
    loading,
    error,
    createConnection,
    deleteConnection,
    refetch: fetchConnections,
  }
}
