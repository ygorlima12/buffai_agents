import Link from 'next/link'
import { Bot, Zap, Brain, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-background to-background"></div>

        <nav className="relative z-10 container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gradient">BuffAI</span>
            </div>
            <div className="flex gap-4">
              <Link href="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link href="/signup" className="btn btn-primary">
                Começar Grátis
              </Link>
            </div>
          </div>
        </nav>

        <div className="relative z-10 container mx-auto px-6 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl font-bold mb-6">
              Crie Agentes de IA para{' '}
              <span className="text-gradient">WhatsApp</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8">
              Configure atendimento automatizado com IA em minutos. Sem código, sem complicação.
            </p>
            <Link href="/signup" className="btn btn-primary text-lg px-8 py-3">
              Criar Meu Primeiro Agente
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="card text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Setup Rápido</h3>
            <p className="text-text-secondary">
              Configure seu agente em menos de 5 minutos
            </p>
          </div>

          <div className="card text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">IA Inteligente</h3>
            <p className="text-text-secondary">
              Criação de prompts otimizados automaticamente
            </p>
          </div>

          <div className="card text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">WhatsApp Integrado</h3>
            <p className="text-text-secondary">
              Conecte facilmente com WhatsApp Business
            </p>
          </div>

          <div className="card text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Seguro e Confiável</h3>
            <p className="text-text-secondary">
              Seus dados protegidos com criptografia
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-24">
        <div className="card bg-gradient-primary text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para começar?</h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a centenas de empresas que já automatizaram seu atendimento
          </p>
          <Link href="/signup" className="btn bg-white text-primary hover:bg-gray-100">
            Criar Conta Grátis
          </Link>
        </div>
      </section>
    </div>
  )
}
