'use client'

import { useParams, useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Loading from '@/components/Loading'
import ErrorMessage from '@/components/ErrorMessage'
import { useMessages } from '@/lib/hooks/useConversations'
import { ArrowLeft, User, Bot } from 'lucide-react'

export default function ConversationDetails() {
  const router = useRouter()
  const params = useParams()
  const conversationId = params.id as string

  const { messages, loading, error } = useMessages(conversationId)

  if (loading) return <Loading text="Carregando mensagens..." />
  if (error) return <ErrorMessage message={error} />

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.push('/conversations')}
            className="p-2 hover:bg-background-tertiary rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold mb-2">Conversa</h1>
            <p className="text-text-secondary">{messages.length} mensagens</p>
          </div>
        </div>

        {/* Messages */}
        <div className="max-w-4xl mx-auto">
          <div className="card">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.sender_type === 'agent' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender_type === 'agent'
                        ? 'bg-gradient-primary'
                        : 'bg-background-tertiary'
                    }`}
                  >
                    {message.sender_type === 'agent' ? (
                      <Bot className="h-5 w-5 text-white" />
                    ) : (
                      <User className="h-5 w-5 text-text-secondary" />
                    )}
                  </div>

                  <div
                    className={`flex-1 ${
                      message.sender_type === 'agent' ? 'text-right' : ''
                    }`}
                  >
                    <div
                      className={`inline-block p-3 rounded-lg max-w-2xl ${
                        message.sender_type === 'agent'
                          ? 'bg-gradient-primary text-white'
                          : 'bg-background-tertiary'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                    <p className="text-xs text-text-tertiary mt-1">
                      {new Date(message.created_at).toLocaleString('pt-BR')}
                    </p>
                  </div>
                </div>
              ))}

              {messages.length === 0 && (
                <p className="text-center text-text-secondary py-12">
                  Nenhuma mensagem ainda
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
