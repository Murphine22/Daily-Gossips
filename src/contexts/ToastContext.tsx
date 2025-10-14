import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type Toast = {
  id: string
  title?: string
  message: string
  variant?: 'default' | 'success' | 'error'
  duration?: number
}

type ToastContextValue = {
  show: (input: Omit<Toast, 'id'>) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const show = useCallback((input: Omit<Toast, 'id'>) => {
    const id = crypto.randomUUID()
    const t: Toast = { id, duration: 1800, variant: 'default', ...input }
    setToasts((prev) => [...prev, t])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id))
    }, t.duration)
  }, [])

  const value = useMemo<ToastContextValue>(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] space-y-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`min-w-[220px] max-w-xs rounded-md border shadow bg-white px-3 py-2 text-sm animate-fade-in ${
              t.variant === 'success' ? 'border-green-200' : t.variant === 'error' ? 'border-red-200' : 'border-gray-200'
            }`}
            role="status"
            aria-live="polite"
          >
            {t.title && <div className="font-medium mb-0.5">{t.title}</div>}
            <div className="text-gray-700">{t.message}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
