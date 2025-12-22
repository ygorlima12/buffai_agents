'use client'

import { useState } from 'react'
import { X, Sparkles, FileText, ChevronRight, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImprovedAgentModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  isLoading?: boolean
}

const TONE_OPTIONS = [
  'Profissional',
  'Amigável',
  'Formal',
  'Casual',
  'Empático',
  'Direto',
  'Divertido',
  'Motivador',
]

const LANGUAGE_OPTIONS = ['Simples e clara', 'Técnica', 'Corporativa', 'Jovem', 'Sofisticada']

const OBJECTIVES = [
  'Responder dúvidas',
  'Gerar leads',
  'Agendar reuniões',
  'Suporte técnico',
  'Vendas',
  'Atendimento pós-venda',
]

export default function ImprovedAgentModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: ImprovedAgentModalProps) {
  const [mode, setMode] = useState<'prompt' | 'questions'>('questions')
  const [step, setStep] = useState(1)
  const [showMoreTone, setShowMoreTone] = useState(false)
  const [showMoreObjectives, setShowMoreObjectives] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    businessType: '',
    tone: [] as string[],
    customTone: '',
    language: '',
    objectives: [] as string[],
    customObjectives: '',
    targetAudience: '',
    allowedTopics: '',
    forbiddenTopics: '',
    followUpEnabled: false,
    followUpAttempts: 3,
    followUpInterval: 24,
    customPrompt: '',
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const toggleArrayItem = (array: string[], item: string) => {
    if (array.includes(item)) {
      return array.filter((i) => i !== item)
    }
    return [...array, item]
  }

  const totalSteps = mode === 'questions' ? 5 : 1

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={isLoading ? undefined : onClose} />

      <div className="relative w-full max-w-3xl bg-background-secondary border border-gray-800 rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="text-2xl font-bold">Criar Novo Agente</h2>
            {mode === 'questions' && (
              <p className="text-sm text-text-secondary mt-1">
                Passo {step} de {totalSteps}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Mode Selection */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setMode('questions')}
              disabled={isLoading}
              className={cn(
                'p-4 rounded-xl border-2 transition-all',
                mode === 'questions'
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-800 hover:border-gray-700'
              )}
            >
              <Sparkles className="h-6 w-6 mb-2 mx-auto text-primary" />
              <div className="font-semibold mb-1">Assistente Guiado</div>
              <div className="text-sm text-text-secondary">Responda perguntas simples</div>
            </button>

            <button
              onClick={() => setMode('prompt')}
              disabled={isLoading}
              className={cn(
                'p-4 rounded-xl border-2 transition-all',
                mode === 'prompt'
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-800 hover:border-gray-700'
              )}
            >
              <FileText className="h-6 w-6 mb-2 mx-auto text-secondary" />
              <div className="font-semibold mb-1">Prompt Customizado</div>
              <div className="text-sm text-text-secondary">Escreva seu próprio prompt</div>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'questions' ? (
              <div className="space-y-6">
                {/* Step 1: Basic Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Nome do Agente *
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Atendente Virtual BuffAI"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Tipo do Negócio *
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: E-commerce de roupas femininas"
                        value={formData.businessType}
                        onChange={(e) =>
                          setFormData({ ...formData, businessType: e.target.value })
                        }
                        className="input"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Público-Alvo *
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Mulheres de 25 a 45 anos, classe média"
                        value={formData.targetAudience}
                        onChange={(e) =>
                          setFormData({ ...formData, targetAudience: e.target.value })
                        }
                        className="input"
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Tone */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Tom de Voz * (selecione um ou mais)
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {TONE_OPTIONS.map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                tone: toggleArrayItem(formData.tone, tone),
                              })
                            }
                            className={cn(
                              'p-3 rounded-lg border-2 transition-all text-left',
                              formData.tone.includes(tone)
                                ? 'border-primary bg-primary/10'
                                : 'border-gray-800 hover:border-gray-700'
                            )}
                          >
                            {tone}
                          </button>
                        ))}
                      </div>

                      {showMoreTone && (
                        <div className="mt-4">
                          <label className="block text-sm font-medium mb-2">
                            Descreva outros tons
                          </label>
                          <textarea
                            placeholder="Descreva com suas palavras..."
                            value={formData.customTone}
                            onChange={(e) =>
                              setFormData({ ...formData, customTone: e.target.value })
                            }
                            className="input min-h-[80px]"
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowMoreTone(!showMoreTone)}
                        className="mt-3 text-sm text-primary hover:underline"
                      >
                        {showMoreTone ? 'Ocultar' : 'Adicionar tom customizado'}
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Tipo de Linguagem *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {LANGUAGE_OPTIONS.map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => setFormData({ ...formData, language: lang })}
                            className={cn(
                              'p-3 rounded-lg border-2 transition-all text-left',
                              formData.language === lang
                                ? 'border-primary bg-primary/10'
                                : 'border-gray-800 hover:border-gray-700'
                            )}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Objectives */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Objetivos Principais * (selecione um ou mais)
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {OBJECTIVES.map((obj) => (
                          <button
                            key={obj}
                            type="button"
                            onClick={() =>
                              setFormData({
                                ...formData,
                                objectives: toggleArrayItem(formData.objectives, obj),
                              })
                            }
                            className={cn(
                              'p-3 rounded-lg border-2 transition-all text-left',
                              formData.objectives.includes(obj)
                                ? 'border-primary bg-primary/10'
                                : 'border-gray-800 hover:border-gray-700'
                            )}
                          >
                            {obj}
                          </button>
                        ))}
                      </div>

                      {showMoreObjectives && (
                        <div className="mt-4">
                          <label className="block text-sm font-medium mb-2">
                            Descreva outros objetivos
                          </label>
                          <textarea
                            placeholder="Descreva objetivos específicos..."
                            value={formData.customObjectives}
                            onChange={(e) =>
                              setFormData({ ...formData, customObjectives: e.target.value })
                            }
                            className="input min-h-[80px]"
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowMoreObjectives(!showMoreObjectives)}
                        className="mt-3 text-sm text-primary hover:underline"
                      >
                        {showMoreObjectives ? 'Ocultar' : 'Adicionar objetivos customizados'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Restrictions */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        O que a IA PODE falar/fazer
                      </label>
                      <textarea
                        placeholder="Ex: Fornecer informações sobre produtos, processar pedidos, dar descontos de até 10%..."
                        value={formData.allowedTopics}
                        onChange={(e) =>
                          setFormData({ ...formData, allowedTopics: e.target.value })
                        }
                        className="input min-h-[120px]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        O que a IA NÃO PODE falar/fazer
                      </label>
                      <textarea
                        placeholder="Ex: Não pode dar descontos acima de 10%, não pode compartilhar dados de outros clientes, não pode fazer promessas sobre prazos de entrega..."
                        value={formData.forbiddenTopics}
                        onChange={(e) =>
                          setFormData({ ...formData, forbiddenTopics: e.target.value })
                        }
                        className="input min-h-[120px]"
                      />
                    </div>
                  </div>
                )}

                {/* Step 5: Follow-up */}
                {step === 5 && (
                  <div className="space-y-6">
                    <div>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.followUpEnabled}
                          onChange={(e) =>
                            setFormData({ ...formData, followUpEnabled: e.target.checked })
                          }
                          className="w-5 h-5 rounded border-gray-700"
                        />
                        <div>
                          <span className="font-medium">Ativar Follow-up Automático</span>
                          <p className="text-sm text-text-secondary">
                            Envie mensagens automáticas para clientes inativos
                          </p>
                        </div>
                      </label>
                    </div>

                    {formData.followUpEnabled && (
                      <div className="pl-8 space-y-4 border-l-2 border-primary/30">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Número de tentativas
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="10"
                            value={formData.followUpAttempts}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                followUpAttempts: parseInt(e.target.value),
                              })
                            }
                            className="input"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Intervalo entre tentativas (horas)
                          </label>
                          <input
                            type="number"
                            min="1"
                            max="168"
                            value={formData.followUpInterval}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                followUpInterval: parseInt(e.target.value),
                              })
                            }
                            className="input"
                          />
                          <p className="text-xs text-text-tertiary mt-1">
                            {formData.followUpInterval < 24
                              ? `${formData.followUpInterval} horas`
                              : `${Math.floor(formData.followUpInterval / 24)} dia(s)`}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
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
                  className="input min-h-[300px] resize-none font-mono text-sm"
                  required
                />
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-800">
          {mode === 'questions' ? (
            <div className="flex gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={isLoading}
                  className="btn btn-secondary flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Voltar
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="btn btn-secondary flex-1"
              >
                Cancelar
              </button>

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={isLoading}
                  className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  Próximo
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="btn btn-primary flex-1"
                >
                  {isLoading ? 'Criando...' : 'Criar Agente'}
                </button>
              )}
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="btn btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="btn btn-primary flex-1"
              >
                {isLoading ? 'Criando...' : 'Criar Agente'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
