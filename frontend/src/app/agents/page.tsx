'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import AgentCard from '@/components/AgentCard'
import CreateAgentModal from '@/components/CreateAgentModal'
import Loading from '@/components/Loading'
import EmptyState from '@/components/EmptyState'
import ErrorMessage from '@/components/ErrorMessage'
import { useAuth } from '@/lib/hooks/useAuth'
import { useAgents } from '@/lib/hooks/useAgents'
import { useToast } from '@/lib/hooks/useToast'
import { Plus, Bot, Search, Filter } from 'lucide-react'
import { generatePrompt } from '@/lib/utils'

export default function Agents() {
  const router = useRouter()
  const { user } = useAuth()
  const { agents, loading, error, createAgent, deleteAgent, toggleAgent, refetch } = useAgents(
    user?.id
  )
  const { showToast } = useToast()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [isCreating, setIsCreating] = useState(false)

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter =
      filterStatus === 'all' ||
      (filterStatus === 'active' && agent.is_active) ||
      (filterStatus === 'inactive' && !agent.is_active)

    return matchesSearch && matchesFilter
  })

  const handleCreateAgent = async (data: any) => {
    if (!user) {
      showToast('error', 'Você precisa estar logado')
      return
    }

    try {
      setIsCreating(true)

      // Gerar prompt se necessário
      let prompt = data.customPrompt

      if (!prompt && data.name) {
        // Chamar API para gerar prompt
        try {
          prompt = await generatePrompt({
            name: data.name,
            businessType: data.businessType,
            tone: data.tone,
            objectives: data.objectives,
          })
        } catch (err) {
          // Fallback: usar os dados diretamente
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

  if (loading) return <Loading text="Carregando agentes..." />
  if (error) return <ErrorMessage message={error} retry={refetch} />

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meus Agentes</h1>
            <p className="text-text-secondary">
              Gerencie seus agentes de IA para atendimento
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Novo Agente
          </button>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary" />
              <input
                type="text"
                placeholder="Buscar agentes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-11"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Todos ({agents.length})
              </button>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'active'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Ativos ({agents.filter((a) => a.is_active).length})
              </button>
              <button
                onClick={() => setFilterStatus('inactive')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'inactive'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Inativos ({agents.filter((a) => !a.is_active).length})
              </button>
            </div>
          </div>
        </div>

        {/* Agents Grid */}
        {filteredAgents.length === 0 ? (
          <EmptyState
            icon={<Bot className="h-8 w-8 text-text-tertiary" />}
            title={searchTerm ? 'Nenhum agente encontrado' : 'Nenhum agente criado'}
            description={
              searchTerm
                ? 'Tente ajustar os filtros ou criar um novo agente'
                : 'Crie seu primeiro agente de IA para começar a automatizar atendimentos'
            }
            action={
              !searchTerm && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Criar Primeiro Agente
                </button>
              )
            }
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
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
