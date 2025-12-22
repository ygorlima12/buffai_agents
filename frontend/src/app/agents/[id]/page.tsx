'use client'

import { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Loading from '@/components/Loading'
import ErrorMessage from '@/components/ErrorMessage'
import { useAgent, useAgents } from '@/lib/hooks/useAgents'
import { useAuth } from '@/lib/hooks/useAuth'
import { useToast } from '@/lib/hooks/useToast'
import { useConversations } from '@/lib/hooks/useConversations'
import {
  ArrowLeft,
  Save,
  Power,
  Trash2,
  MessageSquare,
  TrendingUp,
  Users,
  Clock,
} from 'lucide-react'

export default function AgentDetails() {
  const router = useRouter()
  const params = useParams()
  const agentId = params.id as string

  const { user } = useAuth()
  const { agent, loading, error } = useAgent(agentId)
  const { updateAgent, deleteAgent, toggleAgent } = useAgents(user?.id)
  const { conversations } = useConversations(agentId)
  const { showToast } = useToast()

  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    prompt: '',
  })

  // Load form data when agent loads
  useState(() => {
    if (agent) {
      setFormData({
        name: agent.name,
        description: agent.description,
        prompt: agent.prompt,
      })
    }
  })

  const handleSave = async () => {
    if (!agent) return

    try {
      setIsSaving(true)
      await updateAgent(agent.id, formData)
      showToast('success', 'Agente atualizado com sucesso!')
      setIsEditing(false)
    } catch (err) {
      showToast('error', 'Erro ao atualizar agente')
    } finally {
      setIsSaving(false)
    }
  }

  const handleToggle = async () => {
    if (!agent) return

    try {
      await toggleAgent(agent.id, agent.is_active)
      showToast('success', agent.is_active ? 'Agente desativado' : 'Agente ativado')
    } catch (err) {
      showToast('error', 'Erro ao alterar status')
    }
  }

  const handleDelete = async () => {
    if (!agent) return
    if (!confirm('Tem certeza que deseja deletar este agente?')) return

    try {
      await deleteAgent(agent.id)
      showToast('success', 'Agente deletado')
      router.push('/agents')
    } catch (err) {
      showToast('error', 'Erro ao deletar agente')
    }
  }

  if (loading) return <Loading text="Carregando agente..." />
  if (error || !agent) return <ErrorMessage message={error || 'Agente não encontrado'} />

  const stats = [
    {
      label: 'Conversas',
      value: conversations.length,
      icon: MessageSquare,
      color: 'text-primary',
    },
    {
      label: 'Taxa de Resposta',
      value: '94%',
      icon: TrendingUp,
      color: 'text-green-500',
    },
    {
      label: 'Usuários Atendidos',
      value: conversations.filter((c, i, arr) => arr.findIndex(a => a.customer_phone === c.customer_phone) === i).length,
      icon: Users,
      color: 'text-secondary',
    },
    {
      label: 'Tempo Médio',
      value: '2.5min',
      icon: Clock,
      color: 'text-accent',
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/agents')}
              className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold mb-2">{agent.name}</h1>
              <p className="text-text-secondary flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    agent.is_active ? 'bg-green-500' : 'bg-gray-500'
                  }`}
                />
                {agent.is_active ? 'Ativo' : 'Inativo'}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleToggle}
              className="btn btn-secondary flex items-center gap-2"
            >
              <Power className="h-4 w-4" />
              {agent.is_active ? 'Desativar' : 'Ativar'}
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-secondary text-red-500 flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Deletar
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card">
                <Icon className={`h-6 w-6 mb-2 ${stat.color}`} />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Content Tabs */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Agent Info */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Informações do Agente</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn btn-secondary text-sm"
                  >
                    Editar
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setIsEditing(false)
                        setFormData({
                          name: agent.name,
                          description: agent.description,
                          prompt: agent.prompt,
                        })
                      }}
                      className="btn btn-secondary text-sm"
                      disabled={isSaving}
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleSave}
                      className="btn btn-primary text-sm flex items-center gap-2"
                      disabled={isSaving}
                    >
                      <Save className="h-4 w-4" />
                      {isSaving ? 'Salvando...' : 'Salvar'}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="input"
                    />
                  ) : (
                    <p className="text-text-secondary">{agent.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  {isEditing ? (
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="input min-h-[80px]"
                    />
                  ) : (
                    <p className="text-text-secondary">{agent.description}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Prompt</label>
                  {isEditing ? (
                    <textarea
                      value={formData.prompt}
                      onChange={(e) =>
                        setFormData({ ...formData, prompt: e.target.value })
                      }
                      className="input min-h-[200px] font-mono text-sm"
                    />
                  ) : (
                    <pre className="text-text-secondary bg-background-tertiary p-4 rounded-lg overflow-x-auto text-sm">
                      {agent.prompt}
                    </pre>
                  )}
                </div>
              </div>
            </div>

            {/* Recent Conversations */}
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Conversas Recentes</h2>
              {conversations.length === 0 ? (
                <p className="text-text-secondary text-center py-8">
                  Nenhuma conversa ainda
                </p>
              ) : (
                <div className="space-y-3">
                  {conversations.slice(0, 5).map((conv) => (
                    <div
                      key={conv.id}
                      className="flex items-center justify-between p-3 bg-background-tertiary rounded-lg hover:bg-background-tertiary/70 transition-colors cursor-pointer"
                      onClick={() => router.push(`/conversations/${conv.id}`)}
                    >
                      <div>
                        <p className="font-medium">
                          {conv.customer_name || conv.customer_phone}
                        </p>
                        <p className="text-sm text-text-secondary">
                          {new Date(conv.created_at).toLocaleString('pt-BR')}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          conv.status === 'active'
                            ? 'bg-green-500/10 text-green-500'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}
                      >
                        {conv.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Metadata */}
            <div className="card">
              <h3 className="font-bold mb-4">Detalhes</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-text-secondary">Criado em:</span>
                  <p className="font-medium">
                    {new Date(agent.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div>
                  <span className="text-text-secondary">Última atualização:</span>
                  <p className="font-medium">
                    {new Date(agent.updated_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                {agent.n8n_workflow_id && (
                  <div>
                    <span className="text-text-secondary">Workflow ID:</span>
                    <p className="font-mono text-xs">{agent.n8n_workflow_id}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="font-bold mb-4">Ações Rápidas</h3>
              <div className="space-y-2">
                <button className="w-full btn btn-secondary text-sm justify-start">
                  Ver todas as conversas
                </button>
                <button className="w-full btn btn-secondary text-sm justify-start">
                  Exportar dados
                </button>
                <button className="w-full btn btn-secondary text-sm justify-start">
                  Testar agente
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
