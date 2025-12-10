'use client'

import { Bot, MoreVertical, Power, Edit } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AgentCardProps {
  agent: {
    id: string
    name: string
    description: string
    is_active: boolean
    created_at: string
  }
  onToggle?: (id: string) => void
  onEdit?: (id: string) => void
}

export default function AgentCard({ agent, onToggle, onEdit }: AgentCardProps) {
  return (
    <div className="card-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{agent.name}</h3>
            <p className="text-sm text-text-secondary">
              Criado em {new Date(agent.created_at).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>

        <button className="p-2 hover:bg-background-tertiary rounded-lg transition-colors">
          <MoreVertical className="h-5 w-5 text-text-secondary" />
        </button>
      </div>

      <p className="text-text-secondary mb-4 line-clamp-2">{agent.description}</p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              'w-2 h-2 rounded-full',
              agent.is_active ? 'bg-green-500' : 'bg-gray-500'
            )}
          />
          <span className="text-sm text-text-secondary">
            {agent.is_active ? 'Ativo' : 'Inativo'}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit?.(agent.id)}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
          >
            <Edit className="h-4 w-4 text-text-secondary" />
          </button>
          <button
            onClick={() => onToggle?.(agent.id)}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
          >
            <Power className="h-4 w-4 text-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  )
}
