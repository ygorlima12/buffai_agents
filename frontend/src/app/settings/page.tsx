'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import { useAuth } from '@/lib/hooks/useAuth'
import { useToast } from '@/lib/hooks/useToast'
import { User, Mail, Shield, Bell, Palette } from 'lucide-react'

export default function Settings() {
  const { user, signOut } = useAuth()
  const { showToast } = useToast()

  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || '',
    email: user?.email || '',
  })

  const handleSaveProfile = async () => {
    showToast('success', 'Perfil atualizado com sucesso!')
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
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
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
