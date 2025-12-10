import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function generatePrompt(answers: Record<string, string>): Promise<string> {
  const response = await fetch('/api/generate-prompt', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ answers }),
  })

  if (!response.ok) {
    throw new Error('Failed to generate prompt')
  }

  const data = await response.json()
  return data.prompt
}
