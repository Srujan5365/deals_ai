import { useEffect, useState } from 'react'

interface ToastProps {
  message: string
  onDismiss: () => void
}

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4500)
    return () => clearTimeout(timer)
  }, [message, onDismiss])

  return (
    <div className="fixed bottom-6 right-6 bg-nav text-white px-5 py-3.5 rounded-lg shadow-xl max-w-sm z-50 text-sm leading-snug animate-fade-in">
      {message}
    </div>
  )
}

interface ToastManagerProps {
  message: string | null
  onDismiss: () => void
}

export function ToastManager({ message, onDismiss }: ToastManagerProps) {
  if (!message) return null
  return <Toast message={message} onDismiss={onDismiss} />
}

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const show = (text: string) => setMsg(text)
  const dismiss = () => setMsg(null)
  return { msg, show, dismiss }
}
