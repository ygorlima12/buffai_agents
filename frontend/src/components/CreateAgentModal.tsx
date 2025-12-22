'use client'

import { useState } from 'react'
import { X, Sparkles, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CreateAgentModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  isLoading?: boolean
}

export default function CreateAgentModal({ isOpen, onClose, onSubmit, isLoading }: CreateAgentModalProps) {
  const [mode, setMode] = useState<'prompt' | 'questions'>('questions')
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    businessType: '',
    tone: '',
    objectives: '',
    customPrompt: '',
  })

  if (!isOpen) return null

  const questions = [
    {
      id: 'name',
      label: 'Qual o nome do seu agente?',
      placeholder: 'Ex: Atendente BuffAI',
    },
    {
      id: 'businessType',
      label: 'Qual o tipo do seu negócio?',
      placeholder: 'Ex: E-commerce de roupas',
    },
    {
      id: 'tone',
      label: 'Qual tom de voz deseja?',
      placeholder: 'Ex: Profissional e amigável',
    },
    {
      id: 'objectives',
      label: 'Quais os principais objetivos do atendimento?',
      placeholder: 'Ex: Responder dúvidas sobre produtos, processar pedidos',
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-background-secondary border border-gray-800 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold">Criar Novo Agente</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Mode Selection */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setMode('questions')}
              className={cn(
                'p-4 rounded-xl border-2 transition-all',
                mode === 'questions'
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-800 hover:border-gray-700'
              )}
            >
              <Sparkles className="h-6 w-6 mb-2 mx-auto text-primary" />
              <div className="font-semibold mb-1">Assistente Guiado</div>
              <div className="text-sm text-text-secondary">
                Responda perguntas simples
              </div>
            </button>

            <button
              onClick={() => setMode('prompt')}
              className={cn(
                'p-4 rounded-xl border-2 transition-all',
                mode === 'prompt'
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-800 hover:border-gray-700'
              )}
            >
              <FileText className="h-6 w-6 mb-2 mx-auto text-secondary" />
              <div className="font-semibold mb-1">Prompt Customizado</div>
              <div className="text-sm text-text-secondary">
                Escreva seu próprio prompt
              </div>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'questions' ? (
              <div className="space-y-6">
                {questions.map((question, index) => (
                  <div key={question.id}>
                    <label className="block text-sm font-medium mb-2">
                      {question.label}
                    </label>
                    <input
                      type="text"
                      placeholder={question.placeholder}
                      value={formData[question.id as keyof typeof formData]}
                      onChange={(e) =>
                        setFormData({ ...formData, [question.id]: e.target.value })
                      }
                      className="input"
                      required
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Escreva o prompt do seu agente
                </label>
                <textarea
                  placeholder="Ex: Você é um assistente virtual especializado em..."
                  value={formData.customPrompt}
                  onChange={(e) =>
                    setFormData({ ...formData, customPrompt: e.target.value })
                  }
                  className="input min-h-[200px] resize-none"
                  required
                />
              </div>
            )}

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={onClose} className="btn btn-secondary flex-1" disabled={isLoading}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary flex-1" disabled={isLoading}>
                {isLoading ? 'Criando...' : 'Criar Agente'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
