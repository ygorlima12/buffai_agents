'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

export interface Conversation {
  id: string
  agent_id: string
  customer_phone: string
  customer_name?: string
  status: string
  created_at: string
  updated_at: string
  agent?: {
    name: string
  }
  _count?: {
    messages: number
  }
}

export interface Message {
  id: string
  conversation_id: string
  sender_type: 'customer' | 'agent'
  content: string
  metadata?: any
  created_at: string
}

export function useConversations(agentId?: string) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true)
        setError(null)

        let query = supabase
          .from('conversations')
          .select(`
            *,
            agent:ai_agents(name)
          `)
          .order('updated_at', { ascending: false })

        if (agentId) {
          query = query.eq('agent_id', agentId)
        }

        const { data, error: fetchError } = await query

        if (fetchError) throw fetchError

        setConversations(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar conversas')
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [agentId])

  return { conversations, loading, error }
}

export function useMessages(conversationId?: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMessages = async () => {
      if (!conversationId) {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)

        const { data, error: fetchError } = await supabase
          .from('messages')
          .select('*')
          .eq('conversation_id', conversationId)
          .order('created_at', { ascending: true })

        if (fetchError) throw fetchError

        setMessages(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar mensagens')
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()

    // Subscribe to new messages
    if (conversationId) {
      const channel = supabase
        .channel(`messages_${conversationId}`)
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'messages',
            filter: `conversation_id=eq.${conversationId}`,
          },
          (payload) => {
            setMessages((prev) => [...prev, payload.new as Message])
          }
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    }
  }, [conversationId])

  return { messages, loading, error }
}
