'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Loading from '@/components/Loading'
import EmptyState from '@/components/EmptyState'
import ErrorMessage from '@/components/ErrorMessage'
import { useAuth } from '@/lib/hooks/useAuth'
import { useCampaigns } from '@/lib/hooks/useCampaigns'
import { useToast } from '@/lib/hooks/useToast'
import { Plus, TrendingUp, Users, MessageSquare, Calendar, MoreVertical } from 'lucide-react'

export default function Campaigns() {
  const router = useRouter()
  const { user } = useAuth()
  const { campaigns, loading, error, deleteCampaign } = useCampaigns(user?.id)
  const { showToast } = useToast()

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || campaign.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar esta campanha?')) return

    try {
      await deleteCampaign(id)
      showToast('success', 'Campanha deletada com sucesso')
    } catch (err) {
      showToast('error', 'Erro ao deletar campanha')
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-gray-500/10 text-gray-500',
      active: 'bg-green-500/10 text-green-500',
      paused: 'bg-yellow-500/10 text-yellow-500',
      completed: 'bg-blue-500/10 text-blue-500',
    }

    const labels = {
      draft: 'Rascunho',
      active: 'Ativa',
      paused: 'Pausada',
      completed: 'Concluída',
    }

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    )
  }

  if (loading) return <Loading text="Carregando campanhas..." />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Campanhas</h1>
            <p className="text-text-secondary">
              Crie e gerencie campanhas de marketing com seus agentes
            </p>
          </div>
          <button
            onClick={() => router.push('/campaigns/new')}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Nova Campanha
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <TrendingUp className="h-6 w-6 text-primary mb-2" />
            <div className="text-2xl font-bold mb-1">
              {campaigns.filter((c) => c.status === 'active').length}
            </div>
            <div className="text-sm text-text-secondary">Campanhas Ativas</div>
          </div>

          <div className="card">
            <Users className="h-6 w-6 text-secondary mb-2" />
            <div className="text-2xl font-bold mb-1">
              {campaigns.reduce((acc, c) => acc + (c.status === 'active' ? 1 : 0), 0) * 150}
            </div>
            <div className="text-sm text-text-secondary">Pessoas Alcançadas</div>
          </div>

          <div className="card">
            <MessageSquare className="h-6 w-6 text-accent mb-2" />
            <div className="text-2xl font-bold mb-1">
              {campaigns.reduce((acc, c) => acc + (c.status === 'active' ? 1 : 0), 0) * 120}
            </div>
            <div className="text-sm text-text-secondary">Mensagens Enviadas</div>
          </div>

          <div className="card">
            <Calendar className="h-6 w-6 text-green-500 mb-2" />
            <div className="text-2xl font-bold mb-1">{campaigns.length}</div>
            <div className="text-sm text-text-secondary">Total de Campanhas</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Buscar campanhas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input flex-1"
            />

            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'active'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Ativas
              </button>
              <button
                onClick={() => setFilterStatus('draft')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === 'draft'
                    ? 'bg-primary text-white'
                    : 'bg-background-tertiary text-text-secondary hover:text-text'
                }`}
              >
                Rascunhos
              </button>
            </div>
          </div>
        </div>

        {/* Campaigns List */}
        {filteredCampaigns.length === 0 ? (
          <EmptyState
            icon={<TrendingUp className="h-8 w-8 text-text-tertiary" />}
            title={searchTerm ? 'Nenhuma campanha encontrada' : 'Nenhuma campanha criada'}
            description={
              searchTerm
                ? 'Tente ajustar os filtros'
                : 'Crie sua primeira campanha para começar a engajar clientes'
            }
            action={
              !searchTerm && (
                <button
                  onClick={() => router.push('/campaigns/new')}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Plus className="h-5 w-5" />
                  Criar Primeira Campanha
                </button>
              )
            }
          />
        ) : (
          <div className="card">
            <div className="divide-y divide-gray-800">
              {filteredCampaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="p-4 hover:bg-background-tertiary transition-colors cursor-pointer"
                  onClick={() => router.push(`/campaigns/${campaign.id}`)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{campaign.name}</h3>
                      <p className="text-sm text-text-secondary">
                        Agente: {campaign.agent?.name || 'Não atribuído'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(campaign.status)}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(campaign.id)
                        }}
                        className="p-2 hover:bg-background-tertiary rounded-lg"
                      >
                        <MoreVertical className="h-5 w-5 text-text-secondary" />
                      </button>
                    </div>
                  </div>

                  {campaign.description && (
                    <p className="text-sm text-text-secondary mb-3">{campaign.description}</p>
                  )}

                  <div className="flex items-center gap-4 text-sm text-text-tertiary">
                    {campaign.start_date && (
                      <span>
                        Início: {new Date(campaign.start_date).toLocaleDateString('pt-BR')}
                      </span>
                    )}
                    {campaign.end_date && (
                      <span>
                        Fim: {new Date(campaign.end_date).toLocaleDateString('pt-BR')}
                      </span>
                    )}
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
