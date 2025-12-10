'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { QrCode, CheckCircle, XCircle, Smartphone } from 'lucide-react'

export default function WhatsApp() {
  const [connections, setConnections] = useState([
    {
      id: '1',
      agent_name: 'Atendente Principal',
      phone_number: '+55 11 99999-9999',
      is_connected: true,
      connected_at: new Date().toISOString(),
    },
  ])

  const [showQR, setShowQR] = useState(false)

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Conexões WhatsApp</h1>
            <p className="text-text-secondary">
              Conecte e gerencie suas integrações com WhatsApp Business
            </p>
          </div>
          <button
            onClick={() => setShowQR(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <QrCode className="h-5 w-5" />
            Nova Conexão
          </button>
        </div>

        {/* Connection Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {connections.map((connection) => (
            <div key={connection.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-green-500" />
                </div>
                {connection.is_connected ? (
                  <div className="flex items-center gap-2 text-green-500">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">Conectado</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-500">
                    <XCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">Desconectado</span>
                  </div>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-2">{connection.agent_name}</h3>
              <p className="text-text-secondary text-sm mb-4">
                {connection.phone_number}
              </p>

              <div className="pt-4 border-t border-gray-800">
                <div className="text-xs text-text-tertiary">
                  Conectado em{' '}
                  {new Date(connection.connected_at).toLocaleDateString('pt-BR')}
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button className="btn btn-secondary flex-1 text-sm">
                  Desconectar
                </button>
                <button className="btn btn-primary flex-1 text-sm">
                  Ver Logs
                </button>
              </div>
            </div>
          ))}

          {/* New Connection Card */}
          <button
            onClick={() => setShowQR(true)}
            className="card-hover border-2 border-dashed border-gray-700 hover:border-primary/50 flex items-center justify-center min-h-[280px] group"
          >
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
              <div className="font-semibold mb-1">Nova Conexão</div>
              <div className="text-sm text-text-secondary">
                Escaneie o QR Code
              </div>
            </div>
          </button>
        </div>

        {/* QR Code Modal */}
        {showQR && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80" onClick={() => setShowQR(false)} />

            <div className="relative w-full max-w-md bg-background-secondary border border-gray-800 rounded-2xl shadow-2xl p-6">
              <h3 className="text-xl font-bold mb-4 text-center">
                Conectar WhatsApp
              </h3>

              <div className="bg-white p-6 rounded-xl mb-4">
                <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="h-32 w-32 text-gray-400" />
                </div>
              </div>

              <div className="space-y-3 text-sm text-text-secondary mb-6">
                <p>1. Abra o WhatsApp no seu celular</p>
                <p>2. Vá em Configurações → Aparelhos conectados</p>
                <p>3. Toque em "Conectar um aparelho"</p>
                <p>4. Aponte seu celular para esta tela para escanear o código</p>
              </div>

              <button
                onClick={() => setShowQR(false)}
                className="btn btn-secondary w-full"
              >
                Fechar
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
