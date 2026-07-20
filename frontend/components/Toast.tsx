'use client'

import { useEffect } from 'react'
import { XCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  onClose: () => void
}

export default function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed bottom-6 right-6 z-50 flex items-start gap-3 px-4 py-3 rounded-lg shadow-lg border animate-fade-in-up max-w-sm"
      style={{
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
        color: '#DC2626',
      }}
    >
      <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <p className="text-sm font-medium leading-relaxed flex-1">{message}</p>
      <button
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
