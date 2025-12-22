'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import AgentCard from '@/components/AgentCard'
import CreateAgentModal from '@/components/CreateAgentModal'
import Loading from '@/components/Loading'
import EmptyState from '@/components/EmptyState'
import { useAuth } from '@/lib/hooks/useAuth'
import { useAgents } from '@/lib/hooks/useAgents'
import { useConversations } from '@/lib/hooks/useConversations'
import { useToast } from '@/lib/hooks/useToast'
import { Plus, TrendingUp, Users, MessageSquare, Bot } from 'lucide-react'
import { generatePrompt } from '@/lib/utils'

export default function Dashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const { agents, loading, createAgent, deleteAgent, toggleAgent } = useAgents(user?.id)
  const { conversations } = useConversations()
  const { showToast } = useToast()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)

  const activeAgents = agents.filter((a) => a.is_active)
  const todayConversations = conversations.filter(
    (c) => new Date(c.created_at).toDateString() === new Date().toDateString()
  )
  const uniqueCustomers = new Set(conversations.map((c) => c.customer_phone)).size

  const stats = [
    {
      label: 'Agentes Ativos',
      value: activeAgents.length,
      icon: Bot,
      change: `${agents.length} total`,
      color: 'text-primary',
    },
    {
      label: 'Conversas Hoje',
      value: todayConversations.length,
      icon: MessageSquare,
      change: `${conversations.length} total`,
      color: 'text-secondary',
    },
    {
      label: 'Taxa de Resolução',
      value: '94%',
      icon: TrendingUp,
      change: '+3% esta semana',
      color: 'text-green-500',
    },
    {
      label: 'Usuários Atendidos',
      value: uniqueCustomers,
      icon: Users,
      change: 'únicos',
      color: 'text-accent',
    },
  ]

  const handleCreateAgent = async (data: any) => {
    if (!user) {
      showToast('error', 'Você precisa estar logado')
      return
    }

    try {
      setIsCreating(true)

      let prompt = data.customPrompt

      if (!prompt && data.name) {
        try {
          prompt = await generatePrompt({
            name: data.name,
            businessType: data.businessType,
            tone: data.tone,
            objectives: data.objectives,
          })
        } catch (err) {
          prompt = `Você é ${data.name}, um assistente virtual para ${data.businessType}.
Tom: ${data.tone}.
Objetivos: ${data.objectives}`
        }
      }

      await createAgent({
        user_id: user.id,
        name: data.name,
        description: data.businessType || 'Agente de IA',
        prompt: prompt || '',
        is_active: false,
      })

      showToast('success', 'Agente criado com sucesso!')
      setIsModalOpen(false)
    } catch (err) {
      showToast('error', 'Erro ao criar agente')
      console.error(err)
    } finally {
      setIsCreating(false)
    }
  }

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await toggleAgent(id, currentStatus)
      showToast('success', currentStatus ? 'Agente desativado' : 'Agente ativado')
    } catch (err) {
      showToast('error', 'Erro ao alterar status do agente')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este agente?')) return

    try {
      await deleteAgent(id)
      showToast('success', 'Agente deletado com sucesso')
    } catch (err) {
      showToast('error', 'Erro ao deletar agente')
    }
  }

  const handleEdit = (id: string) => {
    router.push(`/agents/${id}`)
  }

  if (loading) return <Loading text="Carregando dashboard..." />

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-text-secondary">
              Bem-vindo de volta, {user?.user_metadata?.name || 'usuário'}!
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Criar Agente
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-text-secondary mb-2">{stat.label}</div>
                <div className="text-xs text-green-500">{stat.change}</div>
              </div>
            )
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <button onClick={() => router.push('/agents')} className="card-hover text-left">
            <Bot className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-2">Gerenciar Agentes</h3>
            <p className="text-sm text-text-secondary">Ver todos, editar ou criar novos agentes</p>
          </button>

          <button onClick={() => router.push('/whatsapp')} className="card-hover text-left">
            <MessageSquare className="h-8 w-8 text-secondary mb-3" />
            <h3 className="font-semibold mb-2">Conexões WhatsApp</h3>
            <p className="text-sm text-text-secondary">Conectar e gerenciar integrações WhatsApp</p>
          </button>

          <button onClick={() => router.push('/conversations')} className="card-hover text-left">
            <Users className="h-8 w-8 text-accent mb-3" />
            <h3 className="font-semibold mb-2">Ver Conversas</h3>
            <p className="text-sm text-text-secondary">Histórico e análise de atendimentos</p>
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Seus Agentes</h2>
            <button onClick={() => router.push('/agents')} className="text-sm text-primary hover:underline">
              Ver todos
            </button>
          </div>

          {agents.length === 0 ? (
            <EmptyState
              icon={<Bot className="h-8 w-8 text-text-tertiary" />}
              title="Nenhum agente criado"
              description="Crie seu primeiro agente de IA para começar a automatizar atendimentos no WhatsApp"
              action={
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Criar Primeiro Agente
                </button>
              }
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agents.slice(0, 3).map((agent) => (
                <AgentCard
                  key={agent.id}
                  agent={agent}
                  onToggle={() => handleToggle(agent.id, agent.is_active)}
                  onEdit={() => handleEdit(agent.id)}
                  onDelete={() => handleDelete(agent.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <CreateAgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAgent}
        isLoading={isCreating}
      />
    </div>
  )
}
