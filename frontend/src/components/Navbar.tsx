'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bot, LayoutDashboard, MessageSquare, Settings, LogOut, TrendingUp, MessagesSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/agents', label: 'Agentes', icon: Bot },
    { href: '/campaigns', label: 'Campanhas', icon: TrendingUp },
    { href: '/conversations', label: 'Conversas', icon: MessagesSquare },
    { href: '/whatsapp', label: 'WhatsApp', icon: MessageSquare },
    { href: '/settings', label: 'Configurações', icon: Settings },
  ]

  return (
    <nav className="bg-background-secondary border-b border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-gradient">BuffAI</span>
            </Link>

            <div className="hidden md:flex gap-1">
              {links.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg transition-all',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-secondary hover:text-text hover:bg-background-tertiary'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          <button className="flex items-center gap-2 text-text-secondary hover:text-text transition-colors">
            <LogOut className="h-4 w-4" />
            <span className="hidden md:inline">Sair</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
