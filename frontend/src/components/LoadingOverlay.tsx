'use client'

import { createPortal } from 'react-dom'
import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

interface LoadingOverlayProps {
  message?: string
  isOpen: boolean
}

export function LoadingOverlay({ message = 'Carregando...', isOpen }: LoadingOverlayProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-background-secondary border border-gray-800 rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
            <Loader2 className="h-8 w-8 text-white animate-spin" />
          </div>
          <h3 className="text-xl font-bold mb-2">{message}</h3>
          <p className="text-text-secondary text-center text-sm">
            Por favor, aguarde...
          </p>
        </div>
      </div>
    </div>,
    document.body
  )
}
