'use client'

import { ToastProvider } from '@/lib/hooks/useToast'

export function Providers({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>
}
