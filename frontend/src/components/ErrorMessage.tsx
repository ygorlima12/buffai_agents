import { AlertCircle } from 'lucide-react'

interface ErrorMessageProps {
  message: string
  retry?: () => void
}

export default function ErrorMessage({ message, retry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
        <AlertCircle className="h-8 w-8 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold mb-2">Ops! Algo deu errado</h3>
      <p className="text-text-secondary text-center max-w-md mb-6">{message}</p>
      {retry && (
        <button onClick={retry} className="btn btn-primary">
          Tentar Novamente
        </button>
      )}
    </div>
  )
}
