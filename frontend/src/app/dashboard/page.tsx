'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import AgentCard from '@/components/AgentCard'
import CreateAgentModal from '@/components/CreateAgentModal'
import { Plus, TrendingUp, Users, MessageSquare, Bot } from 'lucide-react'

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [agents, setAgents] = useState([
    {
      id: '1',
      name: 'Atendente Principal',
      description: 'Agente principal para atendimento geral e suporte ao cliente',
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ])

  const stats = [
    {
      label: 'Agentes Ativos',
      value: '3',
      icon: Bot,
      change: '+2 este mês',
      color: 'text-primary',
    },
    {
      label: 'Conversas Hoje',
      value: '127',
      icon: MessageSquare,
      change: '+15% vs ontem',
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
      value: '1.2k',
      icon: Users,
      change: '+240 este mês',
      color: 'text-accent',
    },
  ]

  const handleCreateAgent = (data: any) => {
    console.log('Creating agent:', data)
    // Aqui você vai integrar com a API
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-text-secondary">
              Gerencie seus agentes e acompanhe o desempenho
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

        {/* Stats */}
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

        {/* Agents */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Seus Agentes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}

            {/* Empty State / Create Card */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="card-hover border-2 border-dashed border-gray-700 hover:border-primary/50 flex items-center justify-center min-h-[200px] group"
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <div className="font-semibold mb-1">Criar Novo Agente</div>
                <div className="text-sm text-text-secondary">
                  Configure em minutos
                </div>
              </div>
            </button>
          </div>
        </div>
      </main>

      <CreateAgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateAgent}
      />
    </div>
  )
}
