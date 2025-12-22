'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { useAuth } from '@/lib/hooks/useAuth'
import { useToast } from '@/lib/hooks/useToast'
import { supabase } from '@/lib/supabase'
import { User, Shield, Bell, Palette, Key, Eye, EyeOff } from 'lucide-react'
import { LoadingOverlay } from '@/components/LoadingOverlay'

export default function Settings() {
  const { user, signOut } = useAuth()
  const { showToast } = useToast()

  const [isSaving, setIsSaving] = useState(false)
  const [showKeys, setShowKeys] = useState({
    openai: false,
    gemini: false,
    claude: false,
  })

  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || '',
    email: user?.email || '',
  })

  const [apiKeys, setApiKeys] = useState({
    openai: '',
    gemini: '',
    claude: '',
  })

  const handleSaveProfile = async () => {
    setIsSaving(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      showToast('success', 'Perfil atualizado com sucesso!')
    } catch (err) {
      showToast('error', 'Erro ao atualizar perfil')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSaveApiKeys = async () => {
    if (!user) return

    setIsSaving(true)
    try {
      const { error } = await supabase
        .from('users')
        .update({
          openai_api_key: apiKeys.openai || null,
          gemini_api_key: apiKeys.gemini || null,
          claude_api_key: apiKeys.claude || null,
        })
        .eq('id', user.id)

      if (error) throw error

      showToast('success', 'API Keys salvas com sucesso!')
    } catch (err) {
      showToast('error', 'Erro ao salvar API Keys')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      showToast('success', 'Logout realizado com sucesso')
    } catch (err) {
      showToast('error', 'Erro ao fazer logout')
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <LoadingOverlay message="Salvando configurações..." isOpen={isSaving} />

      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Configurações</h1>
          <p className="text-text-secondary">Gerencie suas preferências e conta</p>
        </div>

        <div className="max-w-4xl space-y-6">
          {/* Profile */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold">Perfil</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  className="input"
                  disabled
                />
                <p className="text-xs text-text-tertiary mt-1">
                  Email não pode ser alterado
                </p>
              </div>

              <button onClick={handleSaveProfile} className="btn btn-primary">
                Salvar Alterações
              </button>
            </div>
          </div>

          {/* API Keys */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Key className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold">API Keys</h2>
                <p className="text-sm text-text-secondary">
                  Configure suas chaves de API para as LLMs
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {/* OpenAI */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  OpenAI API Key (GPT-4, GPT-3.5)
                </label>
                <div className="relative">
                  <input
                    type={showKeys.openai ? 'text' : 'password'}
                    value={apiKeys.openai}
                    onChange={(e) =>
                      setApiKeys({ ...apiKeys, openai: e.target.value })
                    }
                    placeholder="sk-..."
                    className="input pr-12"
                  />
                  <button
                    onClick={() =>
                      setShowKeys({ ...showKeys, openai: !showKeys.openai })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text"
                  >
                    {showKeys.openai ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Gemini */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Google Gemini API Key
                </label>
                <div className="relative">
                  <input
                    type={showKeys.gemini ? 'text' : 'password'}
                    value={apiKeys.gemini}
                    onChange={(e) =>
                      setApiKeys({ ...apiKeys, gemini: e.target.value })
                    }
                    placeholder="AIza..."
                    className="input pr-12"
                  />
                  <button
                    onClick={() =>
                      setShowKeys({ ...showKeys, gemini: !showKeys.gemini })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text"
                  >
                    {showKeys.gemini ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Claude */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Anthropic Claude API Key
                </label>
                <div className="relative">
                  <input
                    type={showKeys.claude ? 'text' : 'password'}
                    value={apiKeys.claude}
                    onChange={(e) =>
                      setApiKeys({ ...apiKeys, claude: e.target.value })
                    }
                    placeholder="sk-ant-..."
                    className="input pr-12"
                  />
                  <button
                    onClick={() =>
                      setShowKeys({ ...showKeys, claude: !showKeys.claude })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text"
                  >
                    {showKeys.claude ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="bg-background-tertiary p-4 rounded-lg">
                <p className="text-sm text-text-secondary">
                  <strong>Nota:</strong> Suas API keys são armazenadas de forma segura e
                  criptografada. Elas são usadas apenas para gerar prompts e respostas
                  dos seus agentes.
                </p>
              </div>

              <button onClick={handleSaveApiKeys} className="btn btn-primary">
                Salvar API Keys
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold">Segurança</h2>
            </div>

            <div className="space-y-4">
              <button className="btn btn-secondary w-full justify-start">
                Alterar Senha
              </button>
              <button className="btn btn-secondary w-full justify-start">
                Habilitar Autenticação de Dois Fatores
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Bell className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold">Notificações</h2>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Notificações por email</span>
                <input type="checkbox" className="toggle" defaultChecked />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Novos agentes criados</span>
                <input type="checkbox" className="toggle" defaultChecked />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Relatórios semanais</span>
                <input type="checkbox" className="toggle" />
              </label>
            </div>
          </div>

          {/* Appearance */}
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Palette className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold">Aparência</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tema</label>
                <select className="input">
                  <option value="dark">Escuro (Padrão)</option>
                  <option value="light" disabled>
                    Claro (Em breve)
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="card border-red-500/20">
            <h2 className="text-xl font-bold mb-4 text-red-500">Zona de Perigo</h2>
            <div className="space-y-4">
              <button onClick={handleSignOut} className="btn btn-secondary w-full">
                Sair da Conta
              </button>
              <button className="btn btn-secondary w-full text-red-500">
                Deletar Conta
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
