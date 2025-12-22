'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Loading from '@/components/Loading'
import EmptyState from '@/components/EmptyState'
import ErrorMessage from '@/components/ErrorMessage'
import { useAuth } from '@/lib/hooks/useAuth'
import { useConversations } from '@/lib/hooks/useConversations'
import { useAgents } from '@/lib/hooks/useAgents'
import { MessageSquare, Search, Filter } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Conversations() {
  const router = useRouter()
  const { user } = useAuth()
  const { conversations, loading, error } = useConversations()
  const { agents } = useAgents(user?.id)

  const [searchTerm, setSearchTerm] = useState('')
  const [filterAgent, setFilterAgent] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.customer_phone.includes(searchTerm) ||
      conv.customer_name?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesAgent = filterAgent === 'all' || conv.agent_id === filterAgent
    const matchesStatus = filterStatus === 'all' || conv.status === filterStatus

    return matchesSearch && matchesAgent && matchesStatus
  })

  if (loading) return <Loading text="Carregando conversas..." />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Conversas</h1>
            <p className="text-text-secondary">
              Histórico de atendimentos dos seus agentes
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary" />
              <input
                type="text"
                placeholder="Buscar por telefone ou nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-11"
              />
            </div>

            <select
              value={filterAgent}
              onChange={(e) => setFilterAgent(e.target.value)}
              className="input w-auto"
            >
              <option value="all">Todos os agentes</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input w-auto"
            >
              <option value="all">Todos os status</option>
              <option value="active">Ativo</option>
              <option value="closed">Encerrado</option>
            </select>
          </div>
        </div>

        {/* Conversations List */}
        {filteredConversations.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="h-8 w-8 text-text-tertiary" />}
            title={searchTerm ? 'Nenhuma conversa encontrada' : 'Nenhuma conversa ainda'}
            description={
              searchTerm
                ? 'Tente ajustar os filtros'
                : 'As conversas aparecerão aqui quando seus agentes começarem a atender'
            }
          />
        ) : (
          <div className="card">
            <div className="divide-y divide-gray-800">
              {filteredConversations.map((conv) => (
                <div
                  key={conv.id}
                  className="p-4 hover:bg-background-tertiary transition-colors cursor-pointer"
                  onClick={() => router.push(`/conversations/${conv.id}`)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold">
                        {conv.customer_name || conv.customer_phone}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        Agente: {conv.agent?.name || 'Desconhecido'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          conv.status === 'active'
                            ? 'bg-green-500/10 text-green-500'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}
                      >
                        {conv.status}
                      </span>
                      <p className="text-sm text-text-secondary mt-1">
                        {new Date(conv.updated_at).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
