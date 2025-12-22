'use client'

import { useState } from 'react'
import { Bot, MoreVertical, Power, Edit, Trash2, MessageSquare } from 'lucide-react'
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
  onDelete?: (id: string) => void
}

export default function AgentCard({ agent, onToggle, onEdit, onDelete }: AgentCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="card-hover" onClick={() => onEdit?.(agent.id)}>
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

        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowMenu(!showMenu)
            }}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
          >
            <MoreVertical className="h-5 w-5 text-text-secondary" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-10 z-20 w-48 bg-background-secondary border border-gray-800 rounded-lg shadow-lg overflow-hidden">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit?.(agent.id)
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-background-tertiary transition-colors flex items-center gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Editar
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggle?.(agent.id)
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-background-tertiary transition-colors flex items-center gap-2"
                >
                  <Power className="h-4 w-4" />
                  {agent.is_active ? 'Desativar' : 'Ativar'}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete?.(agent.id)
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-background-tertiary transition-colors flex items-center gap-2 text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                  Deletar
                </button>
              </div>
            </>
          )}
        </div>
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

        <button
          onClick={(e) => {
            e.stopPropagation()
            onEdit?.(agent.id)
          }}
          className="flex items-center gap-1 text-sm text-primary hover:underline"
        >
          <MessageSquare className="h-4 w-4" />
          Ver detalhes
        </button>
      </div>
    </div>
  )
}
