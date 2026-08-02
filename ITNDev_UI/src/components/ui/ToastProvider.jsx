import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import { cn } from '@/lib/cn'

const ToastContext = createContext(null)

let toastSeq = 0

/**
 * Lightweight toast host — matches existing FormAlert tones (no UI redesign).
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const push = useCallback(
    (tone, title, description = '') => {
      const id = ++toastSeq
      setToasts((prev) => [...prev, { id, tone, title, description }])
      window.setTimeout(() => dismiss(id), 5200)
      return id
    },
    [dismiss],
  )

  const value = useMemo(
    () => ({
      success: (title, description) => push('success', title, description),
      error: (title, description) => push('error', title, description),
      dismiss,
    }),
    [push, dismiss],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex flex-col items-end gap-3 p-4 sm:p-6"
        aria-live="polite"
        aria-relevant="additions"
      >
        {toasts.map((toast) => {
          const isSuccess = toast.tone === 'success'
          const Icon = isSuccess ? CheckCircle2 : AlertCircle
          return (
            <div
              key={toast.id}
              role={isSuccess ? 'status' : 'alert'}
              className={cn(
                'pointer-events-auto flex w-full max-w-md gap-3 rounded-md border px-4 py-3 shadow-elevated',
                isSuccess
                  ? 'border-teal-200 bg-teal-50 text-teal-950'
                  : 'border-red-200 bg-red-50 text-red-950',
              )}
            >
              <Icon
                className={cn(
                  'mt-0.5 h-5 w-5 shrink-0',
                  isSuccess ? 'text-accent-teal' : 'text-red-600',
                )}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-caption font-semibold">{toast.title}</p>
                {toast.description ? (
                  <p className="text-caption opacity-90">{toast.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="shrink-0 rounded p-1 opacity-70 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
